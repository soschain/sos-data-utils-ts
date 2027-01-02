// Flow contract: a subject-pinned DICOM import uses the shared route and registers its confirmed studies through a claims-first Communication attachment.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CommunicationClaim, ImagingStudyClaim } from 'fhir-data-utils-ts/claims';
import { REPOSITORY_SAFE_EXAMPLES as safe } from '../dist/repository-privacy.js';
import {
  buildPersonalImagingStudyPath,
  buildPersonalImagingStudyScope,
  buildPersonalImagingStudyImport,
  buildPersonalImagingStudyRegistration,
  buildPersonalDicomWebPath,
  buildDicomStoreInstanceResponse,
  readPersonalImagingStudyRegistration,
  parsePersonalImagingStudyScope,
  PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE,
} from '../dist/personal-imaging-study-contract.js';

test('personal imaging scope grants only the exact subject and import operations', () => {
  const subject = `did:web:${safe.domain}:subject`;
  const scope = buildPersonalImagingStudyScope(subject);
  assert.equal(parsePersonalImagingStudyScope(scope), subject);
  for (const invalid of [scope.replace('.crus?', '.cruds?'), `${scope}&subject=${subject}`, `${scope} ${scope}`]) {
    assert.equal(parsePersonalImagingStudyScope(invalid), undefined);
  }
});

test('one indexed Communication carries one claims-first collection of confirmed imaging imports', () => {
  const [example] = PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE.manifest;
  const subjectDid = `${safe.didWeb}:subject`;
  const studies = [
    { id: Buffer.alloc(32, 42).toString('base64url'), studyUid: example.studyUid },
    { id: Buffer.alloc(32, 43).toString('base64url'), studyUid: `${example.studyUid}.2` },
  ];
  const bundle = buildPersonalImagingStudyRegistration({ operationId: safe.resourceUuid, subjectDid, studies });
  assert.equal(bundle.type, 'batch');
  assert.equal(bundle.data.length, 1);
  const [entry] = bundle.data;
  const claims = entry.resource.meta.claims;
  assert.equal(claims[CommunicationClaim.Subject], subjectDid);
  const attachment = JSON.parse(Buffer.from(claims[CommunicationClaim.ContentAttachmentData], 'base64').toString('utf8'));
  assert.equal(attachment.type, 'collection');
  assert.deepEqual(attachment.entry.map(({ resource }) => resource.id), studies.map(study => study.id));
  assert.deepEqual(readPersonalImagingStudyRegistration(claims), { subjectDid, studies });
  assert.throws(() => readPersonalImagingStudyRegistration({ ...claims, [CommunicationClaim.ContentReference]: `ImagingStudy/${studies[1].id}` }));
  assert.throws(() => buildPersonalImagingStudyRegistration({ operationId: safe.resourceUuid, subjectDid, studies: [studies[0], studies[0]] }));
});

test('an encoded DID authority port survives the SMART scope round trip', () => {
  const subject = `did:web:${safe.domain}%3A3200:subject`;
  const scope = buildPersonalImagingStudyScope(subject);
  assert.equal(parsePersonalImagingStudyScope(scope), subject);
  assert.throws(() => buildPersonalImagingStudyScope(`did:web:${safe.domain}%X0:subject`));
});

test('personal imaging route and claims-first example use the canonical resource', () => {
  const base = buildPersonalImagingStudyPath({ tenantId: safe.tenantId, jurisdiction: 'CA', sector: 'health-care' });
  assert.match(base, /\/v1\/health-care\/individual\/org\.hl7\.fhir\.api\/ImagingStudy$/u);
  const { resource, manifest } = PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE;
  assert.deepEqual(Object.keys(resource.meta.claims), [ImagingStudyClaim.Identifier]);
  assert.ok(manifest.every(instance => resource.meta.claims[ImagingStudyClaim.Identifier].endsWith(instance.studyUid)));
  assert.throws(() => buildPersonalImagingStudyPath({ tenantId: '../', jurisdiction: 'CA', sector: 'health-care' }));
});

test('builds the DICOMweb studies service path and standard STOW instance receipt', () => {
  const [identity] = PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE.manifest;
  const sopClassUid = '1.2.840.10008.5.1.4.1.1.4'; // MR Image Storage
  const base = buildPersonalDicomWebPath({ tenantId: safe.tenantId, jurisdiction: 'CA', sector: 'health-care' });
  assert.match(base, /\/v1\/health-care\/dicomWeb\/studies$/u);
  assert.deepEqual(buildDicomStoreInstanceResponse(identity.instanceUid, sopClassUid), {
    '00081199': { vr: 'SQ', Value: [{
      '00081150': { vr: 'UI', Value: [sopClassUid] },
      '00081155': { vr: 'UI', Value: [identity.instanceUid] },
    }] },
  });
});

test('a folder reselected in a different order produces the same import manifest', () => {
  const [first] = PERSONAL_IMAGING_STUDY_IMPORT_EXAMPLE.manifest;
  const second = { ...first, instanceUid: `${first.instanceUid}.2` };
  const unsorted = [second, first];
  assert.deepEqual(buildPersonalImagingStudyImport(first.studyUid, unsorted),
    buildPersonalImagingStudyImport(first.studyUid, [first, second]));
  assert.deepEqual(unsorted, [second, first]);
});
