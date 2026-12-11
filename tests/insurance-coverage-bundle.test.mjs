// Flow contract: reuse shared test fixtures and canonical types; do not introduce duplicated literals.
import assert from 'node:assert/strict'
import test from 'node:test'
import { CoverageClaim, InsurancePlanClaim } from 'fhir-data-utils-ts/claims'
import { FhirVersions } from 'fhir-data-utils-ts'
import { REPOSITORY_SAFE_EXAMPLES } from '../dist/repository-privacy.js'
import { buildInsuranceCoverageBundle } from '../dist/insurance-coverage-bundle.js'

const subject = 'Patient/example'
const payer = 'Organization/example'
const plan = 'InsurancePlan/example'
const coverageClaims = {
  [CoverageClaim.Identifier]: 'example-policy',
  [CoverageClaim.Status]: 'active',
  [CoverageClaim.Beneficiary]: subject,
  [CoverageClaim.Payor]: payer,
  [CoverageClaim.InsurancePlan]: plan,
  [CoverageClaim.CostToBeneficiary]: '[{"amount":0,"currency":"EUR"},{"percentage":20}]',
}
const input = {
  baseUrl: REPOSITORY_SAFE_EXAMPLES.httpsBaseUrl,
  subject: { resourceType: 'Patient', id: 'example' },
  insurer: { resourceType: 'Organization', id: 'example', name: 'Example insurer' },
  plan: { id: 'example', claims: { [InsurancePlanClaim.Identifier]: 'example-plan', [InsurancePlanClaim.Name]: 'Example plan', [InsurancePlanClaim.OwnedBy]: payer } },
  coverage: { id: 'example', claims: coverageClaims },
}
const resource = (bundle, type) => bundle.entry.find(entry => entry.resource.resourceType === type).resource

test('projects the same covered beneficiary to an R4 or R5 Bundle with plan and costs', () => {
  const r4 = buildInsuranceCoverageBundle(input, FhirVersions.R401)
  const r5 = buildInsuranceCoverageBundle(input, FhirVersions.R5)
  assert.equal(r4.type, 'collection')
  assert.deepEqual(r4.entry.map(entry => entry.resource.resourceType), ['Patient', 'Organization', 'InsurancePlan', 'Coverage'])
  assert.deepEqual(resource(r4, 'Coverage').payor, [{ reference: payer }])
  assert.equal(resource(r4, 'Coverage').class[0].value, 'example-plan')
  assert.equal(resource(r5, 'Coverage').insurancePlan.reference, plan)
  assert.equal(resource(r5, 'Coverage').insurer.reference, payer)
  for (const bundle of [r4, r5]) {
    assert.equal(resource(bundle, 'Coverage').beneficiary.reference, subject)
    assert.deepEqual(resource(bundle, 'Coverage').costToBeneficiary[0].valueMoney, { value: 0, currency: 'EUR' })
    assert.equal(JSON.stringify(bundle).includes('meta.claims'), false)
  }
})

test('rejects a different beneficiary, insurer or plan instead of silently rebinding', () => {
  for (const claim of [CoverageClaim.Beneficiary, CoverageClaim.Payor, CoverageClaim.InsurancePlan]) {
    assert.throws(() => buildInsuranceCoverageBundle({
      ...input,
      coverage: { ...input.coverage, claims: { ...coverageClaims, [claim]: 'Organization/other' } },
    }, FhirVersions.R401), /mismatch/)
  }
})

test('prepares an R4 SMART Health Card signing payload with resolvable beneficiary and payer references', async () => {
  const { prepareInsuranceCoverageHealthCard } = await import('../dist/insurance-coverage-bundle.js')
  const prepared = prepareInsuranceCoverageHealthCard(input, {
    issuer: REPOSITORY_SAFE_EXAMPLES.httpsBaseUrl,
    notBefore: REPOSITORY_SAFE_EXAMPLES.organizationScopedResources.slotStartEpochSeconds,
    kid: 'example-key',
  })
  assert.equal(prepared.payload.vc.credentialSubject.fhirVersion, FhirVersions.R401)
  const bundle = prepared.payload.vc.credentialSubject.fhirBundle
  assert.deepEqual(bundle.entry.map(entry => entry.fullUrl), ['resource:0', 'resource:1', 'resource:2', 'resource:3'])
  assert.equal(resource(bundle, 'Coverage').beneficiary.reference, 'resource:0')
  assert.equal(resource(bundle, 'Coverage').payor[0].reference, 'resource:1')
  assert.equal(resource(bundle, 'Coverage').class[0].value, 'example-plan')
  assert.ok(prepared.signingBytes.length > 0)
})
