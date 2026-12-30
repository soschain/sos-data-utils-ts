import { CommunicationClaim, ObservationStatuses, ResourceTypesFhirR4 } from 'fhir-data-utils-ts';
import { buildVitalSignObservation, ObservationClaim, type VitalSignObservationGraph } from 'fhir-data-utils-ts/vital-sign-observations';
import { BundleTypes } from './bundle-contract.js';
import { GatewayRouteFormats, GatewayRouteSections } from './gateway-response-contract.js';
import { REPOSITORY_SAFE_EXAMPLES } from './repository-privacy.js';

export const IncidentWearableCommunicationReference = 'urn:soschain:operation:incident-wearable';
export const IncidentWearableCommandMaxEncodedLength = 2048;

export type IncidentWearableLinkCommand = Readonly<{ operation: 'link'; deviceId: string; label: string }>;
export type IncidentWearableStartCommand = Readonly<{ operation: 'start'; deviceId: string; incidentId: string; requestId: string }>;
export type IncidentWearableStopCommand = Readonly<{ operation: 'stop'; deviceId: string }>;
export type IncidentWearableRecordCommand = Readonly<{
  operation: 'record'; deviceId: string; resource: IncidentWearableObservationInput;
}>;
export type IncidentWearableCommand = IncidentWearableLinkCommand | IncidentWearableStartCommand
  | IncidentWearableStopCommand | IncidentWearableRecordCommand;

const UUID_PATTERN = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u;

export function readIncidentWearableLinkCommand(value: unknown): IncidentWearableLinkCommand {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new TypeError('Expected an incident wearable link command.');
  }
  const command = value as Record<string, unknown>;
  const { operation, deviceId, label } = command;
  if (Object.keys(command).length !== 3 || !Object.hasOwn(command, 'operation')
    || !Object.hasOwn(command, 'deviceId') || !Object.hasOwn(command, 'label')
    || operation !== 'link' || typeof deviceId !== 'string' || !UUID_PATTERN.test(deviceId)
    || typeof label !== 'string' || label.length > 120 || label.trim().length === 0) {
    throw new TypeError('Invalid incident wearable link command.');
  }
  return { operation, deviceId, label: label.trim() };
}

export function buildIncidentWearableLinkBundle(input: Readonly<{
  operationId: string;
  subjectDid: string;
  deviceId: string;
  label: string;
}>) {
  const { operationId, subjectDid, deviceId, label } = input;
  return buildIncidentWearableCommandBundle({ operationId, subjectDid, command: { operation: 'link', deviceId, label } });
}

export function readIncidentWearableCommand(value: unknown): IncidentWearableCommand {
  if (typeof value !== 'object' || value === null || Array.isArray(value) || !Object.hasOwn(value, 'operation')) {
    throw new TypeError('Expected an incident wearable command.');
  }
  const command = value as Record<string, unknown>;
  const { operation, deviceId, incidentId, requestId, resource } = command;
  if (operation === 'link') return readIncidentWearableLinkCommand(command);
  if (operation === 'stop' && Object.keys(command).length === 2 && Object.hasOwn(command, 'deviceId')
    && typeof deviceId === 'string') {
    return { operation, deviceId: identifier(deviceId, 'device') };
  }
  if (operation === 'start' && Object.keys(command).length === 4
    && ['deviceId', 'incidentId', 'requestId'].every(field => Object.hasOwn(command, field))
    && typeof deviceId === 'string' && UUID_PATTERN.test(deviceId)
    && typeof incidentId === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/u.test(incidentId)
    && typeof requestId === 'string' && UUID_PATTERN.test(requestId)) {
    return { operation, deviceId, incidentId, requestId };
  }
  if (operation === 'record' && Object.keys(command).length === 3
    && Object.hasOwn(command, 'deviceId') && Object.hasOwn(command, 'resource')
    && typeof deviceId === 'string') {
    return { operation, deviceId: identifier(deviceId, 'device'), resource: readIncidentWearableObservation(resource) };
  }
  throw new TypeError('Invalid incident wearable command.');
}

export function buildIncidentWearableCommandBundle(input: Readonly<{
  operationId: string;
  subjectDid: string;
  command: IncidentWearableCommand;
}>) {
  const { operationId, subjectDid } = input;
  if (typeof operationId !== 'string' || !UUID_PATTERN.test(operationId)) {
    throw new TypeError('Invalid incident wearable operation identifier.');
  }
  requireIncidentSubjectDid(subjectDid);
  const command = readIncidentWearableCommand(input.command);
  const bytes = new TextEncoder().encode(JSON.stringify(command));
  if (Math.ceil(bytes.length / 3) * 4 > IncidentWearableCommandMaxEncodedLength) {
    throw new TypeError('Incident wearable command attachment exceeds its size limit.');
  }
  const payload = btoa(String.fromCharCode(...bytes));
  return {
    resourceType: ResourceTypesFhirR4.Bundle,
    type: BundleTypes.batch,
    data: [{
      type: 'Communication-v5.0.0',
      request: { method: 'POST', url: ResourceTypesFhirR4.Communication },
      resource: {
        resourceType: ResourceTypesFhirR4.Communication,
        meta: { claims: {
          [CommunicationClaim.Identifier]: operationId,
          [CommunicationClaim.Status]: 'completed',
          [CommunicationClaim.Subject]: subjectDid,
          [CommunicationClaim.ContentReference]: IncidentWearableCommunicationReference,
          [CommunicationClaim.ContentAttachmentType]: 'application/json',
          [CommunicationClaim.ContentAttachmentData]: payload,
        } },
      },
    }],
  } as const;
}

export const INCIDENT_WEARABLE_LINK_SIGNED_BODY_EXAMPLE = buildIncidentWearableLinkBundle({
  operationId: REPOSITORY_SAFE_EXAMPLES.resourceUuid,
  subjectDid: REPOSITORY_SAFE_EXAMPLES.didWeb,
  deviceId: REPOSITORY_SAFE_EXAMPLES.wearableUuid,
  label: 'Example Bluetooth heart-rate sensor',
});

export const INCIDENT_WEARABLE_START_SIGNED_BODY_EXAMPLE = buildIncidentWearableCommandBundle({
  operationId: REPOSITORY_SAFE_EXAMPLES.organizationScopedResources.scheduleUuid,
  subjectDid: REPOSITORY_SAFE_EXAMPLES.didWeb,
  command: {
    operation: 'start',
    deviceId: REPOSITORY_SAFE_EXAMPLES.wearableUuid,
    incidentId: 'synthetic-incident',
    requestId: REPOSITORY_SAFE_EXAMPLES.resourceUuid,
  },
});

export const INCIDENT_WEARABLE_STOP_SIGNED_BODY_EXAMPLE = buildIncidentWearableCommandBundle({
  operationId: REPOSITORY_SAFE_EXAMPLES.organizationScopedResources.departmentUuid,
  subjectDid: REPOSITORY_SAFE_EXAMPLES.didWeb,
  command: { operation: 'stop', deviceId: REPOSITORY_SAFE_EXAMPLES.wearableUuid },
});

export const IncidentDeviceObservationActions = Object.freeze({
  Capture: '_incident-capture',
  Latest: '_incident-latest',
} as const);

export type IncidentDeviceObservationAction = typeof IncidentDeviceObservationActions[keyof typeof IncidentDeviceObservationActions];

export type IncidentDeviceObservationResource = Readonly<{
  resourceType: typeof ResourceTypesFhirR4.Observation;
  id: string;
  meta: Readonly<{ claims: VitalSignObservationGraph['primary']['claims'] }>;
}>;

export type IncidentWearableObservationInput = Readonly<{
  resourceType: typeof ResourceTypesFhirR4.Observation;
  id?: string;
  meta: Readonly<{ claims: Record<string, unknown> }>;
}>;

function object(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
}

/** Reads the claims envelope. Device, patient and grant authorization belong to the Gateway. */
export function readIncidentWearableObservation(value: unknown): IncidentWearableObservationInput {
  const resource = object(value);
  const meta = object(resource?.meta);
  const claims = object(meta?.claims);
  const { id } = resource ?? {};
  if (resource?.resourceType !== ResourceTypesFhirR4.Observation || !meta || !claims
    || Object.keys(resource).some(field => !['resourceType', 'meta', 'id'].includes(field))
    || Object.keys(meta).some(field => field !== 'claims')
    || (id !== undefined && (typeof id !== 'string' || id !== claims[ObservationClaim.Identifier]))) {
    throw new TypeError('Invalid incident device observation.');
  }
  return { resourceType: ResourceTypesFhirR4.Observation, ...(typeof id === 'string' && { id }), meta: { claims } };
}

export type IncidentDeviceCapture = Readonly<{
  subjectDid: string;
  deviceId: string;
  resource: IncidentDeviceObservationResource;
}>;

export type IncidentDeviceRead = Readonly<{
  subjectDid: string;
  incidentId: string;
}>;

export type IncidentDeviceReading = Readonly<{
  sourceId: string;
  resource: IncidentDeviceObservationResource;
}>;

function identifier(value: string, label: string): string {
  if (typeof value !== 'string' || !/^[A-Za-z0-9.-]{1,64}$/u.test(value) || value === '.' || value === '..') {
    throw new TypeError(`Invalid ${label} identifier.`);
  }
  return value;
}

function requireIncidentSubjectDid(value: string): void {
  if (typeof value !== 'string' || !value.startsWith('did:web:')
    || value.length > 1024 || /\s/u.test(value)) {
    throw new TypeError('Invalid incident subject DID.');
  }
}

/** The resource is a transport projection of canonical flat Observation claims. */
export function projectIncidentDeviceObservation(observation: VitalSignObservationGraph): IncidentDeviceObservationResource {
  return {
    resourceType: ResourceTypesFhirR4.Observation,
    id: observation.primary.entryId,
    meta: { claims: observation.primary.claims },
  };
}

/** Constructs the capture wire shape without asserting controller or responder authority. */
export function buildIncidentDeviceCapture(input: Readonly<{
  subjectDid: string;
  patientId: string;
  deviceId: string;
  readingId: string;
  measuredAt: string;
  heartRate: number;
}>): IncidentDeviceCapture {
  const patientId = identifier(input.patientId, 'patient');
  const deviceId = identifier(input.deviceId, 'device');
  const readingId = identifier(input.readingId, 'reading');
  requireIncidentSubjectDid(input.subjectDid);
  return {
    subjectDid: input.subjectDid,
    deviceId,
    resource: projectIncidentDeviceObservation(buildVitalSignObservation({
      kind: 'heart-rate',
      entryId: readingId,
      subjectReference: `Patient/${patientId}`,
      deviceReference: `Device/${deviceId}`,
      measuredAt: input.measuredAt,
      status: ObservationStatuses.Preliminary,
      value: input.heartRate,
    })),
  };
}

export const INCIDENT_WEARABLE_RECORD_SIGNED_BODY_EXAMPLE = buildIncidentWearableCommandBundle({
  operationId: REPOSITORY_SAFE_EXAMPLES.organizationScopedResources.departmentUuid,
  subjectDid: REPOSITORY_SAFE_EXAMPLES.didWeb,
  command: {
    operation: 'record',
    deviceId: REPOSITORY_SAFE_EXAMPLES.wearableUuid,
    resource: buildIncidentDeviceCapture({
      subjectDid: REPOSITORY_SAFE_EXAMPLES.didWeb,
      patientId: REPOSITORY_SAFE_EXAMPLES.resourceUuid,
      deviceId: REPOSITORY_SAFE_EXAMPLES.wearableUuid,
      readingId: REPOSITORY_SAFE_EXAMPLES.organizationScopedResources.scheduleUuid,
      measuredAt: '2026-01-01T12:00:00.000Z',
      heartRate: 82,
    }).resource,
  },
});

export function buildIncidentDeviceGatewayPath(
  context: Readonly<{ tenantId: string; jurisdiction: string; sector: string }>,
  action: IncidentDeviceObservationAction,
): string {
  const tenant = identifier(context.tenantId, 'tenant');
  const jurisdiction = identifier(context.jurisdiction, 'jurisdiction');
  const sector = identifier(context.sector, 'sector');
  if (!Object.values(IncidentDeviceObservationActions).includes(action)) {
    throw new TypeError('Invalid incident device action.');
  }
  return `/${tenant}/cds-${jurisdiction}/v1/${sector}/${GatewayRouteSections.Individual}/${GatewayRouteFormats.FhirApi}/${ResourceTypesFhirR4.Observation}/${action}`;
}
