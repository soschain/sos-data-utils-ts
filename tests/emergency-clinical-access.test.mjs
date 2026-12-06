// Flow contract: reuse shared test fixtures and canonical types; do not introduce duplicated literals.
// Demo and the Gateway share emergency eligibility for the same patient sector and read scope.
import assert from 'node:assert/strict'
import test from 'node:test'
import { DataspaceSectors } from '../dist/dataspace-sectors.js'
import { HealthcareActorRoles } from '../dist/healthcare-roles.js'
import { REPOSITORY_SAFE_EXAMPLES as example } from '../dist/repository-privacy.js'
import { evaluateBreakGlassPolicy } from '../dist/emergency-clinical-access.js'

const scope = (subject, access = 'rs') => `organization/Composition.${access}?${new URLSearchParams({ subject, section: '*' })}`
const human = { routeSector: DataspaceSectors.HealthCare, subjectKind: 'human', professionalRole: HealthcareActorRoles.Paramedic,
  requestedScope: scope(example.subjectCardProviders.humanIndexDid), reasonCode: 'life-threatening' }
const animal = { routeSector: DataspaceSectors.AnimalCare, subjectKind: 'animal', professionalRole: HealthcareActorRoles.Veterinarian,
  requestedScope: scope(example.subjectCardProviders.animalIndexDid), reasonCode: 'animal-emergency' }

test('authorizes full-record read access for a qualifying human or veterinary emergency', () => {
  assert.deepEqual(evaluateBreakGlassPolicy(human), { allowed: true, maxLifetimeSeconds: 900 })
  assert.deepEqual(evaluateBreakGlassPolicy(animal), { allowed: true, maxLifetimeSeconds: 900 })
})

test('rejects write scopes, cross-species access and ordinary workforce roles', () => {
  assert.deepEqual(evaluateBreakGlassPolicy({ ...human, requestedScope: scope(example.subjectCardProviders.humanIndexDid, 'ru') }),
    { allowed: false, reason: 'read_only_scope_required' })
  assert.deepEqual(evaluateBreakGlassPolicy({ ...animal, professionalRole: HealthcareActorRoles.Paramedic }),
    { allowed: false, reason: 'professional_role_not_authorized' })
  assert.deepEqual(evaluateBreakGlassPolicy({ ...human, professionalRole: HealthcareActorRoles.NursingProfessional }),
    { allowed: false, reason: 'professional_role_not_authorized' })
  assert.deepEqual(evaluateBreakGlassPolicy({ ...human, routeSector: DataspaceSectors.HealthResearch }),
    { allowed: false, reason: 'research_sector_forbidden' })
  assert.deepEqual(evaluateBreakGlassPolicy({ ...animal, subjectKind: 'other' }),
    { allowed: false, reason: 'subject_kind_mismatch' })
})
