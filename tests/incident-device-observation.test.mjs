// Flow contract: Personal uses bounded Communication commands to link a wearable and start or stop sharing, uploads a claims-first heart-rate Observation and Professional performs an incident-scoped lookup through the same SOS contract.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CommunicationClaim } from 'fhir-data-utils-ts';
import { ObservationClaim, VitalSignCode, VitalSignUnit } from 'fhir-data-utils-ts/vital-sign-observations';
import { GatewayRouteFormats } from '../dist/gateway-response-contract.js';
import {
  buildIncidentDeviceCapture, buildIncidentDeviceGatewayPath, IncidentDeviceObservationActions,
} from '../dist/incident-device-observation.js';
import {
  INCIDENT_DEVICE_CAPTURE_EXAMPLE, INCIDENT_DEVICE_READ_EXAMPLE,
  INCIDENT_DEVICE_WITHDRAW_EXAMPLE, INCIDENT_WEARABLE_LINK_EXAMPLE, INCIDENT_WEARABLE_SHARE_EXAMPLE,
} from '../dist/gateway-resource-flow-examples.js';
import { REPOSITORY_SAFE_EXAMPLES as safe } from '../dist/repository-privacy.js';

test('accepts the exact wearable linking command and rejects additional authority or invalid device data', async () => {
  const { IncidentWearableCommunicationReference, readIncidentWearableLinkCommand } = await import('../dist/incident-device-observation.js');
  const deviceId = safe.wearableUuid;
  const command = { operation: 'link', deviceId, label: '  SOSChain Vitals  ' };
  assert.equal(IncidentWearableCommunicationReference, 'urn:soschain:operation:incident-wearable');
  assert.deepEqual(readIncidentWearableLinkCommand(command), { operation: 'link', deviceId, label: 'SOSChain Vitals' });
  for (const invalid of [
    null, [], { ...command, subjectDid: safe.subjectCardProviders.humanIndexDid },
    { ...command, operation: 'share' }, { ...command, deviceId: 'foreign' },
    { ...command, label: ' ' }, { ...command, label: 'a'.repeat(121) },
  ]) {
    assert.throws(() => readIncidentWearableLinkCommand(invalid), TypeError);
  }
});

test('writes a claims-only wearable link Bundle with a UTF-8 attachment', async () => {
  const { buildIncidentWearableLinkBundle, INCIDENT_WEARABLE_LINK_SIGNED_BODY_EXAMPLE } = await import('../dist/incident-device-observation.js');
  const bundle = buildIncidentWearableLinkBundle({
    operationId: safe.resourceUuid, subjectDid: safe.didWeb, deviceId: safe.wearableUuid, label: ' Pulsómetro ',
  });
  const entries = bundle.data;
  assert.equal(bundle.type, 'batch');
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].request, { method: 'POST', url: 'Communication' });
  assert.deepEqual(Object.keys(entries[0].resource), ['resourceType', 'meta']);
  const claims = entries[0].resource.meta.claims;
  assert.equal(claims[CommunicationClaim.Identifier], safe.resourceUuid);
  assert.equal(claims[CommunicationClaim.Subject], safe.didWeb);
  const payload = Buffer.from(claims[CommunicationClaim.ContentAttachmentData], 'base64').toString('utf8');
  assert.deepEqual(JSON.parse(payload), { operation: 'link', deviceId: safe.wearableUuid, label: 'Pulsómetro' });
  assert.equal(INCIDENT_WEARABLE_LINK_SIGNED_BODY_EXAMPLE.data.length, 1);
});

test('binds a start command to one incident and preserves its separate request and receipt identifiers', async () => {
  const { buildIncidentWearableCommandBundle, readIncidentWearableCommand } = await import('../dist/incident-device-observation.js');
  const { incidentId, deviceId, requestId } = INCIDENT_WEARABLE_SHARE_EXAMPLE;
  const operationId = safe.organizationScopedResources.scheduleUuid;
  const command = { operation: 'start', incidentId, deviceId, requestId };
  const bundle = buildIncidentWearableCommandBundle({ operationId, subjectDid: safe.didWeb, command });
  assert.equal(bundle.data.length, 1);
  const claims = bundle.data[0].resource.meta.claims;
  assert.equal(claims[CommunicationClaim.Identifier], operationId);
  const payload = Buffer.from(claims[CommunicationClaim.ContentAttachmentData], 'base64').toString('utf8');
  assert.deepEqual(readIncidentWearableCommand(JSON.parse(payload)), command);
  for (const invalid of [
    { ...command, responderDid: safe.subjectCardProviders.humanIndexDid },
    { ...command, incidentId: 'short' }, { ...command, requestId: '-' }, { ...command, deviceId: 'invalid' },
    { operation: 'start', incidentId, deviceId },
  ]) {
    assert.throws(() => readIncidentWearableCommand(invalid), TypeError);
  }
});

test('stops only the authenticated installation and device scope without accepting an authority selector', async () => {
  const { readIncidentWearableCommand } = await import('../dist/incident-device-observation.js');
  const stop = { operation: 'stop', deviceId: 'synthetic-monitor' };
  assert.deepEqual(readIncidentWearableCommand(stop), stop);
  for (const invalid of [
    { ...stop, incidentId: INCIDENT_DEVICE_READ_EXAMPLE.incidentId },
    { ...stop, subjectDid: safe.didWeb }, { ...stop, deviceId: '..' },
  ]) {
    assert.throws(() => readIncidentWearableCommand(invalid), TypeError);
  }
});

test('records one claims-first Observation in a bounded command without accepting an authority selector', async () => {
  const { buildIncidentWearableCommandBundle, readIncidentWearableCommand } = await import('../dist/incident-device-observation.js');
  const { deviceId, resource } = INCIDENT_DEVICE_CAPTURE_EXAMPLE;
  const operationId = safe.organizationScopedResources.scheduleUuid;
  const command = { operation: 'record', deviceId, resource };
  const bundle = buildIncidentWearableCommandBundle({ operationId, subjectDid: safe.didWeb, command });
  const claims = bundle.data[0].resource.meta.claims;
  assert.equal(claims[CommunicationClaim.Identifier], operationId);
  const payload = Buffer.from(claims[CommunicationClaim.ContentAttachmentData], 'base64').toString('utf8');
  assert.deepEqual(readIncidentWearableCommand(JSON.parse(payload)), command);

  for (const invalid of [
    { ...command, subjectDid: safe.didWeb },
    { ...command, grantId: 'synthetic-grant' },
    { ...command, deviceId: '..' },
    { ...command, resource: [resource] },
    { ...command, resource: { ...resource, resourceType: 'Communication' } },
    { ...command, resource: { ...resource, subject: { reference: `Patient/${safe.resourceUuid}` } } },
    { ...command, resource: { ...resource, meta: { claims: [] } } },
  ]) {
    assert.throws(() => readIncidentWearableCommand(invalid), TypeError);
  }
});

test('builds the capture through canonical vital-sign claims without an attester or native clinical fields', () => {
  const capture = INCIDENT_DEVICE_CAPTURE_EXAMPLE;
  const { resource } = capture;
  assert.equal(resource.resourceType, 'Observation');
  assert.deepEqual(Object.keys(resource).sort(), ['id', 'meta', 'resourceType']);
  assert.deepEqual(Object.keys(resource.meta), ['claims']);
  assert.equal(resource.meta.claims[ObservationClaim.Code], VitalSignCode.heartRate);
  assert.equal(resource.meta.claims[ObservationClaim.ValueQuantityUnit], VitalSignUnit.heartRate);
  assert.equal(resource.meta.claims[ObservationClaim.Device], `Device/${capture.deviceId}`);
  assert.equal(resource.meta.claims[ObservationClaim.Performer], undefined);
  assert.equal(INCIDENT_DEVICE_READ_EXAMPLE.subjectDid, capture.subjectDid);
  assert.deepEqual(INCIDENT_DEVICE_WITHDRAW_EXAMPLE, { subjectDid: capture.subjectDid, deviceId: capture.deviceId });
  assert.equal(INCIDENT_WEARABLE_LINK_EXAMPLE.deviceId, capture.deviceId);
  assert.equal(INCIDENT_WEARABLE_LINK_EXAMPLE.subjectDid, capture.subjectDid);
  assert.deepEqual(Object.keys(INCIDENT_WEARABLE_LINK_EXAMPLE).sort(), ['deviceId', 'label', 'subjectDid']);
  assert.equal(INCIDENT_WEARABLE_SHARE_EXAMPLE.deviceId, capture.deviceId);
  assert.equal(INCIDENT_WEARABLE_SHARE_EXAMPLE.incidentId, INCIDENT_DEVICE_READ_EXAMPLE.incidentId);
  assert.match(INCIDENT_WEARABLE_SHARE_EXAMPLE.requestId, /^[0-9a-f-]{36}$/u);
});

test('does not let a caller select another resource kind through a capture command or route', () => {
  assert.throws(() => buildIncidentDeviceCapture({
    subjectDid: INCIDENT_DEVICE_CAPTURE_EXAMPLE.subjectDid,
    patientId: safe.resourceUuid, deviceId: 'not/a/resource/id', readingId: 'synthetic-reading',
    measuredAt: '2026-12-03T12:00:04Z', heartRate: 72,
  }), /device/i);

  assert.equal(buildIncidentDeviceGatewayPath({
    tenantId: safe.tenantId, jurisdiction: 'CA-BC', sector: 'health-care',
  }, IncidentDeviceObservationActions.Capture),
    `/${safe.tenantId}/cds-CA-BC/v1/health-care/individual/${GatewayRouteFormats.FhirApi}/Observation/_incident-capture`);
});
