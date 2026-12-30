import { CommunicationClaim, ObservationStatuses, ResourceTypesFhirR4 } from 'fhir-data-utils-ts';
import { buildVitalSignObservation, type VitalSignObservationGraph } from 'fhir-data-utils-ts/vital-sign-observations';
import { BundleTypes } from './bundle-contract.js';
import { GatewayRouteFormats, GatewayRouteSections } from './gateway-response-contract.js';
import { REPOSITORY_SAFE_EXAMPLES } from './repository-privacy.js';

export const IncidentWearableCommunicationReference = 'urn:soschain:operation:incident-wearable';

export type IncidentWearableLinkCommand = Readonly<{ operation: 'link'; deviceId: string; label: string }>;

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
  if (!UUID_PATTERN.test(operationId)) throw new TypeError('Invalid incident wearable operation identifier.');
  requireIncidentSubjectDid(subjectDid);
  const command = readIncidentWearableLinkCommand({
    operation: 'link', deviceId, label,
  });
  const bytes = new TextEncoder().encode(JSON.stringify(command));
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
