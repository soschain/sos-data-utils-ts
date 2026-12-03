import { ObservationStatuses, ResourceTypesFhirR4 } from 'fhir-data-utils-ts';
import { buildVitalSignObservation, type VitalSignObservationGraph } from 'fhir-data-utils-ts/vital-sign-observations';
import { GatewayRouteFormats, GatewayRouteSections } from './gateway-response-contract.js';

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
  if (typeof input.subjectDid !== 'string' || !input.subjectDid.startsWith('did:web:')
    || input.subjectDid.length > 1024 || /\s/u.test(input.subjectDid)) {
    throw new TypeError('Invalid incident subject DID.');
  }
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
