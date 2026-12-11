import { DataspaceSectors } from './dataspace-sectors.js'
import { AnimalEmergencyProfile } from './gateway-profile-values.js'
import { getHealthcareRoleByClaim, HealthcareActorRoles } from './healthcare-roles.js'

export type BreakGlassSubjectKind = 'human' | 'animal'
export type BreakGlassReasonCode = 'life-threatening' | 'serious-imminent-harm' | 'unconscious-or-incapacitated' | 'animal-emergency'
export type BreakGlassRequest = Readonly<{
  incidentId: string
  subjectKind: BreakGlassSubjectKind
  reasonCode: BreakGlassReasonCode
  justification: string
}>

export type BreakGlassPolicyInput = Readonly<{
  routeSector: string
  subjectKind: BreakGlassSubjectKind
  professionalRole: string
  requestedScope: string
  reasonCode: BreakGlassReasonCode
}>

export type BreakGlassPolicyDecision = Readonly<{ allowed: true; maxLifetimeSeconds: number }>
  | Readonly<{ allowed: false; reason: string }>

const humanRoles: ReadonlySet<string> = new Set([
  HealthcareActorRoles.MedicalDoctors, HealthcareActorRoles.GeneralistMedicalPractitioner,
  HealthcareActorRoles.SpecialistMedicalPractitioner, HealthcareActorRoles.Paramedic,
])
const humanReasons: ReadonlySet<string> = new Set([
  'life-threatening', 'serious-imminent-harm', 'unconscious-or-incapacitated',
])
const researchSectors: ReadonlySet<string> = new Set([
  DataspaceSectors.HealthResearch, DataspaceSectors.AnimalResearch, DataspaceSectors.OneHealthResearch,
])

/** Scope and occupation eligibility only. A host verifies the current employee and records the emergency before release. */
export function evaluateBreakGlassPolicy(input: BreakGlassPolicyInput): BreakGlassPolicyDecision {
  const routeSector = input.routeSector.trim().toLowerCase()
  if (researchSectors.has(routeSector)) return { allowed: false, reason: 'research_sector_forbidden' }
  if (input.subjectKind !== 'human' && input.subjectKind !== 'animal') return { allowed: false, reason: 'subject_kind_mismatch' }
  const scopes = input.requestedScope.trim().split(/\s+/u)
  if (!scopes.every(scope => /\.(?:r|rs)$/iu.test(scope.split('?')[0] ?? ''))) {
    return { allowed: false, reason: 'read_only_scope_required' }
  }
  const role = getHealthcareRoleByClaim(input.professionalRole)?.claim
  if (input.subjectKind === 'human') {
    if (routeSector !== DataspaceSectors.HealthCare) return { allowed: false, reason: 'human_sector_mismatch' }
    if (!role || !humanRoles.has(role)) return { allowed: false, reason: 'professional_role_not_authorized' }
    if (!humanReasons.has(input.reasonCode)) return { allowed: false, reason: 'reason_subject_mismatch' }
    return { allowed: true, maxLifetimeSeconds: 900 }
  }
  if (routeSector !== DataspaceSectors.AnimalCare) return { allowed: false, reason: 'animal_sector_mismatch' }
  if (role !== HealthcareActorRoles.Veterinarian) return { allowed: false, reason: 'professional_role_not_authorized' }
  if (input.reasonCode !== AnimalEmergencyProfile.ReasonCode) return { allowed: false, reason: 'reason_subject_mismatch' }
  return { allowed: true, maxLifetimeSeconds: AnimalEmergencyProfile.MaxLifetimeSeconds }
}
