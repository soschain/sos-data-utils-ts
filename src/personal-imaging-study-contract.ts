import { ResourceTypesFhirR4 } from 'fhir-data-utils-ts';
import { CommunicationClaim, ImagingStudyClaim } from 'fhir-data-utils-ts/claims';
import { BundleTypes } from './bundle-contract.js';
import { GatewayRouteFormats, GatewayRouteSections } from './gateway-response-contract.js';

export type DicomInstanceIdentity = Readonly<{ studyUid: string; seriesUid: string; instanceUid: string }>;

export const personalImagingStudyImportAction = '_import';
export const personalImagingStudyCompleteAction = '_complete';
export const dicomMediaType = 'application/dicom';
export const dicomJsonMediaType = 'application/dicom+json';
export const dicomWebStudiesPath = '/dicomWeb/studies';
export const dicomStudyIdentifierPrefix = 'urn:dicom:uid|urn:oid:';
export const maxPersonalImagingStudyInstances = 2048;
export const maxDicomInstanceBytes = 64 * 1024 * 1024;
const maxRegistrationStudies = 32;
const registrationMediaType = 'application/fhir+json';
const studyReferencePrefix = `${ResourceTypesFhirR4.ImagingStudy}/`;
const operationIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu;
export type PersonalImagingStudyRegistration = Readonly<{ id: string; studyUid: string }>;

export function isPersonalImagingImportId(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/u.test(value);
}

export function isDicomUid(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 64 && /^(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*))+$/u.test(value);
}

export const personalImagingStudyResourcePath =
  `/${GatewayRouteSections.Individual}/${GatewayRouteFormats.FhirApi}/${ResourceTypesFhirR4.ImagingStudy}`;

type RouteContext = Readonly<{ tenantId: string; jurisdiction: string; sector: string }>;

function personalImagingTenantPath(input: RouteContext): string {
  const { tenantId, jurisdiction, sector } = input;
  if (!/^[A-Za-z0-9-]+$/u.test(tenantId) || !/^[A-Za-z]{2}(?:-[A-Za-z0-9]{1,3})?$/u.test(jurisdiction)
    || !/^[a-z0-9-]+$/u.test(sector)) throw new TypeError('Invalid personal imaging gateway route.');
  return `/${tenantId}/cds-${jurisdiction}/v1/${sector}`;
}

export function buildPersonalImagingStudyPath(input: RouteContext): string {
  return `${personalImagingTenantPath(input)}${personalImagingStudyResourcePath}`;
}

export function buildPersonalDicomWebPath(input: RouteContext): string {
  return `${personalImagingTenantPath(input)}${dicomWebStudiesPath}`;
}

const referencedSopSequence = '00081199';
const referencedSopClassUid = '00081150';
const referencedSopInstanceUid = '00081155';

export function buildDicomStoreInstanceResponse(instanceUid: string, sopClassUid: string) {
  if (!isDicomUid(instanceUid) || !isDicomUid(sopClassUid)) throw new TypeError('Invalid STOW instance UIDs.');
  return { [referencedSopSequence]: { vr: 'SQ', Value: [{
    [referencedSopClassUid]: { vr: 'UI', Value: [sopClassUid] },
    [referencedSopInstanceUid]: { vr: 'UI', Value: [instanceUid] },
  }] } };
}

export function confirmsDicomStoreInstance(response: unknown, instanceUid: string): boolean {
  try {
    const values = exactRecord(exactRecord(response, referencedSopSequence)[referencedSopSequence], 'vr', 'Value');
    if (values.vr !== 'SQ' || !Array.isArray(values.Value) || values.Value.length !== 1) return false;
    const item = exactRecord(values.Value[0], referencedSopClassUid, referencedSopInstanceUid);
    const readUid = (key: string) => {
      const { vr, Value } = exactRecord(item[key], 'vr', 'Value');
      return vr === 'UI' && Array.isArray(Value) && Value.length === 1 && isDicomUid(Value[0]) ? Value[0] : undefined;
    };
    return isDicomUid(instanceUid) && readUid(referencedSopInstanceUid) === instanceUid && !!readUid(referencedSopClassUid);
  } catch {
    return false;
  }
}

const scopeHead = `organization/${ResourceTypesFhirR4.ImagingStudy}.crus?`;
const subjectDidPattern = /^did:web:(?:[A-Za-z0-9.:_-]|%[0-9A-Fa-f]{2})+$/u;

export function isPersonalImagingStudySubject(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 1023 && subjectDidPattern.test(value);
}

export function buildPersonalImagingStudyScope(subject: string): string {
  if (!isPersonalImagingStudySubject(subject)) throw new TypeError('An exact subject DID is required.');
  return `${scopeHead}${new URLSearchParams({ subject })}`;
}

export function parsePersonalImagingStudyScope(scope: unknown): string | undefined {
  if (typeof scope !== 'string' || !scope.startsWith(scopeHead)) return undefined;
  const subject = new URLSearchParams(scope.slice(scopeHead.length)).get('subject');
  if (!isPersonalImagingStudySubject(subject)) return undefined;
  return scope === buildPersonalImagingStudyScope(subject) ? subject : undefined;
}

export function orderPersonalImagingManifest(manifest: readonly DicomInstanceIdentity[]): DicomInstanceIdentity[] {
  const compare = (left: string, right: string) => left === right ? 0 : left < right ? -1 : 1;
  return [...manifest].sort((left, right) => compare(left.studyUid, right.studyUid)
    || compare(left.seriesUid, right.seriesUid) || compare(left.instanceUid, right.instanceUid));
}

export function buildPersonalImagingStudyImport(studyUid: string, manifest: readonly DicomInstanceIdentity[]) {
  if (!isDicomUid(studyUid)) throw new TypeError('Invalid DICOM Study Instance UID.');
  return {
    resource: {
      resourceType: ResourceTypesFhirR4.ImagingStudy,
      meta: { claims: { [ImagingStudyClaim.Identifier]: `${dicomStudyIdentifierPrefix}${studyUid}` } },
    },
    manifest: orderPersonalImagingManifest(manifest),
  };
}

function requireRegistrationStudies(studies: readonly PersonalImagingStudyRegistration[]) {
  if (!studies.length || studies.length > maxRegistrationStudies
    || studies.some(study => !isPersonalImagingImportId(study.id) || !isDicomUid(study.studyUid))
    || new Set(studies.map(study => study.id)).size !== studies.length
    || new Set(studies.map(study => study.studyUid)).size !== studies.length) {
    throw new TypeError('Invalid imaging registration studies.');
  }
}

export function isPersonalImagingStudyRegistration(claims: Record<string, unknown>): boolean {
  const reference = claims[CommunicationClaim.ContentReference];
  return typeof reference === 'string' && reference.startsWith(studyReferencePrefix);
}

export function buildPersonalImagingStudyRegistration(input: Readonly<{
  operationId: string; subjectDid: string; studies: readonly PersonalImagingStudyRegistration[];
}>) {
  const { operationId, subjectDid, studies } = input;
  if (!operationIdPattern.test(operationId) || !isPersonalImagingStudySubject(subjectDid)) {
    throw new TypeError('Invalid imaging registration identity.');
  }
  requireRegistrationStudies(studies);
  const collection = {
    resourceType: ResourceTypesFhirR4.Bundle,
    type: BundleTypes.collection,
    entry: studies.map(({ id, studyUid }) => ({ resource: {
      id,
      resourceType: ResourceTypesFhirR4.ImagingStudy,
      meta: { claims: { [ImagingStudyClaim.Identifier]: `${dicomStudyIdentifierPrefix}${studyUid}` } },
    } })),
  };
  return {
    resourceType: ResourceTypesFhirR4.Bundle,
    type: BundleTypes.batch,
    data: [{
      type: ResourceTypesFhirR4.Communication,
      request: { method: 'POST', url: ResourceTypesFhirR4.Communication },
      resource: {
        resourceType: ResourceTypesFhirR4.Communication,
        meta: { claims: {
          [CommunicationClaim.Identifier]: operationId,
          [CommunicationClaim.Status]: 'completed',
          [CommunicationClaim.Subject]: subjectDid,
          [CommunicationClaim.ContentReference]: `${studyReferencePrefix}${studies[0].id}`,
          [CommunicationClaim.ContentAttachmentType]: registrationMediaType,
          [CommunicationClaim.ContentAttachmentData]: btoa(JSON.stringify(collection)),
        } },
      },
    }],
  } as const;
}

function exactRecord(value: unknown, ...keys: string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)
    || Object.keys(value).length !== keys.length || !keys.every(key => Object.hasOwn(value, key))) {
    throw new TypeError('Invalid imaging registration attachment.');
  }
  return value as Record<string, unknown>;
}

export function readPersonalImagingStudyRegistration(claims: Record<string, unknown>) {
  const subjectDid = claims[CommunicationClaim.Subject];
  const payload = claims[CommunicationClaim.ContentAttachmentData];
  const operationId = claims[CommunicationClaim.Identifier];
  if (!isPersonalImagingStudySubject(subjectDid) || typeof operationId !== 'string' || !operationIdPattern.test(operationId)
    || claims[CommunicationClaim.Status] !== 'completed' || claims[CommunicationClaim.ContentAttachmentType] !== registrationMediaType
    || typeof payload !== 'string' || payload.length > 16_384) {
    throw new TypeError('Invalid imaging registration Communication.');
  }
  const { resourceType, type, entry } = exactRecord(JSON.parse(atob(payload)), 'resourceType', 'type', 'entry');
  if (resourceType !== ResourceTypesFhirR4.Bundle || type !== BundleTypes.collection || !Array.isArray(entry)
    || !entry.length || entry.length > maxRegistrationStudies) throw new TypeError('Invalid imaging registration collection.');
  const studies = entry.map((item: unknown) => {
    const { resource } = exactRecord(item, 'resource');
    const { id, resourceType, meta } = exactRecord(resource, 'id', 'resourceType', 'meta');
    const { claims } = exactRecord(meta, 'claims');
    const identifier = exactRecord(claims, ImagingStudyClaim.Identifier)[ImagingStudyClaim.Identifier];
    if (resourceType !== ResourceTypesFhirR4.ImagingStudy || !isPersonalImagingImportId(id)
      || typeof identifier !== 'string' || !identifier.startsWith(dicomStudyIdentifierPrefix)) {
      throw new TypeError('Invalid imaging registration entry.');
    }
    return { id, studyUid: identifier.slice(dicomStudyIdentifierPrefix.length) };
  });
  requireRegistrationStudies(studies);
  if (claims[CommunicationClaim.ContentReference] !== `${studyReferencePrefix}${studies[0].id}`) {
    throw new TypeError('Invalid imaging registration reference.');
  }
  return { subjectDid, studies };
}

export const PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE = buildPersonalImagingStudyImport('2.25.2026', [
  { studyUid: '2.25.2026', seriesUid: '2.25.202601', instanceUid: '2.25.20260101' },
]);
