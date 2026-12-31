import { ResourceTypesFhirR4 } from 'fhir-data-utils-ts';
import { ImagingStudyClaim } from 'fhir-data-utils-ts/claims';
import { GatewayRouteFormats, GatewayRouteSections } from './gateway-response-contract.js';

export type DicomInstanceIdentity = Readonly<{ studyUid: string; seriesUid: string; instanceUid: string }>;

export const personalImagingStudyImportAction = '_import';
export const personalImagingStudyCompleteAction = '_complete';
export const dicomMediaType = 'application/dicom';
export const dicomStudyIdentifierPrefix = 'urn:dicom:uid|urn:oid:';
export const maxPersonalImagingStudyInstances = 2048;
export const maxDicomInstanceBytes = 64 * 1024 * 1024;

export function isDicomUid(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 64 && /^(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*))+$/u.test(value);
}

export const personalImagingStudyResourcePath =
  `/${GatewayRouteSections.Individual}/${GatewayRouteFormats.FhirApi}/${ResourceTypesFhirR4.ImagingStudy}`;

export function buildPersonalImagingStudyPath(input: Readonly<{ tenantId: string; jurisdiction: string; sector: string }>): string {
  const { tenantId, jurisdiction, sector } = input;
  if (!/^[A-Za-z0-9-]+$/u.test(tenantId) || !/^[A-Za-z]{2}(?:-[A-Za-z0-9]{1,3})?$/u.test(jurisdiction)
    || !/^[a-z0-9-]+$/u.test(sector)) throw new TypeError('Invalid personal imaging gateway route.');
  return `/${tenantId}/cds-${jurisdiction}/v1/${sector}${personalImagingStudyResourcePath}`;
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

export function buildPersonalImagingStudyImport(studyUid: string, manifest: readonly DicomInstanceIdentity[]) {
  if (!isDicomUid(studyUid)) throw new TypeError('Invalid DICOM Study Instance UID.');
  return {
    resource: {
      resourceType: ResourceTypesFhirR4.ImagingStudy,
      meta: { claims: { [ImagingStudyClaim.Identifier]: `${dicomStudyIdentifierPrefix}${studyUid}` } },
    },
    manifest,
  };
}

export const PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE = buildPersonalImagingStudyImport('2.25.2026', [
  { studyUid: '2.25.2026', seriesUid: '2.25.202601', instanceUid: '2.25.20260101' },
]);
