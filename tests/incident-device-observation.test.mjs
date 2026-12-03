// Flow contract: Personal uploads one claims-first heart-rate Observation and Professional performs an incident-scoped lookup through the same SOS contract.
import assert from 'node:assert/strict';
import { test } from 'node:test';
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
