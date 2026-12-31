// Flow contract: the personal imaging client uses an exact subject-pinned permission and one consistent gateway route for resumable DICOM imports.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ImagingStudyClaim } from 'fhir-data-utils-ts/claims';
import { REPOSITORY_SAFE_EXAMPLES as safe } from '../dist/repository-privacy.js';
import {
  buildPersonalImagingStudyPath,
  buildPersonalImagingStudyScope,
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
