import { FhirVersions } from 'fhir-data-utils-ts'
import { CoverageClaim, InsurancePlanClaim } from 'fhir-data-utils-ts/claims'
import {
  coverageFlatToFhirR4,
  coverageFlatToFhirR5,
  identifierFromValue,
  insurancePlanFlatToFhir,
  type FhirResource,
  type FlatClaims,
} from 'fhir-data-utils-ts/converters'
import { prepareSmartHealthCard, type PreparedSmartHealthCard } from './smart-health-card.js'

type Subject = Readonly<{ resourceType: 'Patient'; id: string }>
type Insurer = Readonly<{ resourceType: 'Organization'; id: string; name?: string }>
type IndexedResource = Readonly<{ id: string; claims: FlatClaims }>

export type InsuranceCoverageBundleInput = Readonly<{
  baseUrl: string
  subject: Subject
  insurer: Insurer
  plan: IndexedResource
  coverage: IndexedResource
}>

const fhirId = /^[A-Za-z0-9.-]{1,64}$/
const coverageStatuses = new Set(['active', 'cancelled', 'draft', 'entered-in-error'])
const classSystem = 'http://terminology.hl7.org/CodeSystem/coverage-class'

/**
 * Assembles an issuer-supplied coverage snapshot for FHIR exchange. The caller
 * authorizes the source records, signs the snapshot and timestamps that assertion.
 * Private policy files, access links and current payer balances are separate.
 */
export function buildInsuranceCoverageBundle(
  input: InsuranceCoverageBundleInput,
  version: typeof FhirVersions.R401 | typeof FhirVersions.R5,
): FhirResource {
  if (version !== FhirVersions.R401 && version !== FhirVersions.R5) {
    throw new TypeError('Unsupported insurance Bundle FHIR version')
  }
  const base = new URL(input.baseUrl)
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash) {
    throw new TypeError('Insurance Bundle requires an HTTPS FHIR base')
  }
  if (input.subject.resourceType !== 'Patient' || input.insurer.resourceType !== 'Organization' ||
      [input.subject.id, input.insurer.id, input.plan.id, input.coverage.id].some(id => !fhirId.test(id))) {
    throw new TypeError('Insurance Bundle requires FHIR subject, insurer, plan and coverage identities')
  }
  const beneficiary = `Patient/${input.subject.id}`
  const insurer = `Organization/${input.insurer.id}`
  const plan = `InsurancePlan/${input.plan.id}`
  const claims = input.coverage.claims
  if (claims[CoverageClaim.Beneficiary] !== beneficiary ||
      claims[CoverageClaim.Payor] !== insurer ||
      claims[CoverageClaim.InsurancePlan] !== plan ||
      input.plan.claims[InsurancePlanClaim.OwnedBy] !== insurer) {
    throw new TypeError('Insurance Bundle source mismatch')
  }
  const planIdentifier = identifierFromValue(input.plan.claims[InsurancePlanClaim.Identifier])
  if (!planIdentifier || !identifierFromValue(claims[CoverageClaim.Identifier]) ||
      !coverageStatuses.has(claims[CoverageClaim.Status] ?? '')) {
    throw new TypeError('Insurance Bundle requires policy and plan identifiers and a Coverage status')
  }

  const fullBase = base.href.replace(/\/$/, '')
  const subjectResource = { resourceType: 'Patient', id: input.subject.id }
  const insurerResource = { resourceType: 'Organization', id: input.insurer.id, name: input.insurer.name }
  const planResource = { ...insurancePlanFlatToFhir(input.plan.claims), id: input.plan.id }
  const r5 = version === FhirVersions.R5
  const coverage = { ...(r5 ? coverageFlatToFhirR5(claims) : coverageFlatToFhirR4(claims)) }
  if (!r5) {
    // R4 relates plan identifiers through Coverage.class. Preserve other classes.
    const classes = (coverage.class ?? []) as Array<{ type: { text?: string }; value: string }>
    coverage.class = [
      ...classes.filter(item => item.type.text !== 'plan'),
      { type: { coding: [{ system: classSystem, code: 'plan' }] }, value: planIdentifier.value },
    ]
  }
  const coverageResource = { ...coverage, id: input.coverage.id }
  return {
    resourceType: 'Bundle',
    type: 'collection',
    entry: [subjectResource, insurerResource, planResource, coverageResource].map(resource => ({
      fullUrl: `${fullBase}/${resource.resourceType}/${resource.id}`,
      resource,
    })),
  }
}

/** Builds the R4 compact signing input for a payer-authorized coverage snapshot. */
export function prepareInsuranceCoverageHealthCard(
  input: InsuranceCoverageBundleInput,
  signer: Readonly<{ issuer: string; kid: string; notBefore: number }>,
): PreparedSmartHealthCard {
  return prepareSmartHealthCard({
    ...signer,
    fhirVersion: FhirVersions.R401,
    fhirBundle: buildInsuranceCoverageBundle(input, FhirVersions.R401),
  })
}
