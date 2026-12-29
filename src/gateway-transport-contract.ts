import {SchemaOrgServiceClaim} from 'antifraud-data-utils-ts/organization-service-catalog'
import type {BundleJsonApi,BundleEntry} from './bundle-contract.js'

export type GatewayNetworkKind='test'|'local-network'|'test-network'|'network'
export type RouteContext=Readonly<{tenantId:string;jurisdiction:string;sector:string}>
export type HostRouteContext=Readonly<{
  jurisdiction:string;hostNetwork?:string;hostNetworkOrTenantSector?:string;sector?:string
  controllerDid?:string;hostDid?:string
}>
export type AppInfo=Readonly<{appId:string;appVersion?:string;appType:string;sector:string}>
export type PollOptions=Readonly<{timeoutMs?:number;intervalMs?:number}>
export type SubmitAndPollResult=Readonly<{
  submit:Readonly<{status:number;location?:string;body:unknown}>
  poll:Readonly<{status:number;body:unknown;attempts:number}>
}>
export type LegalOrganizationOrderInput=Readonly<{
  offerId:string;jurisdiction?:string;hostNetwork?:string;hostNetworkOrTenantSector?:string;sector?:string
  dataType?:string;additionalClaims?:Readonly<Record<string,unknown>>;timeoutSeconds?:number;intervalSeconds?:number
}>
export type OrganizationVerificationBinding=Readonly<{
  did?:string;email?:string;telephone?:string;sameAs?:string;url?:string;publicKeyJwk?:Readonly<Record<string,unknown>>
  jwks?:Readonly<{keys:ReadonlyArray<Readonly<Record<string,unknown>>>}>
}>
/** The signed Local Network transaction refers to a PDF retained by its authority. */
export type OrganizationAdmissionApplicationProof=Readonly<{applicationId:string;pdfSha256:string}>
export type LegalOrganizationVerificationTransactionInput=Readonly<{
  claims:Readonly<Record<string,unknown>>;controller:OrganizationVerificationBinding
  organization?:OrganizationVerificationBinding
  legalRepresentativePayload?:Readonly<{email?:string;telephone?:string;sameAs?:string}>
  verification?:Readonly<{resourceType?:string;applicationProof?:OrganizationAdmissionApplicationProof}>
  organizationTestNetworkCredential?:object;testNetworkCredentials?:readonly object[];attachments?:readonly unknown[]
}>
export type OrganizationVerificationBundle=BundleJsonApi<BundleEntry>&{attachments?:unknown[]}

/** Claims-first verification intent; public controller binding and signed-document evidence remain distinct. */
export function buildLegalOrganizationVerificationTransactionBundle(input:LegalOrganizationVerificationTransactionInput):OrganizationVerificationBundle{
  const sector=input.claims[SchemaOrgServiceClaim.Category]
  if(typeof sector!=='string'||!sector.trim())throw new TypeError('organization_verification_sector_required')
  const resourceType=input.verification?.resourceType?.trim()||'contract'
  const suppliedProof=input.verification?.applicationProof
  let applicationProof:OrganizationAdmissionApplicationProof|undefined
  if(suppliedProof!==undefined){
    if(!suppliedProof||typeof suppliedProof!=='object'||Array.isArray(suppliedProof)
      ||typeof suppliedProof.applicationId!=='string'||!/^[a-zA-Z0-9._:-]{1,200}$/u.test(suppliedProof.applicationId)
      ||typeof suppliedProof.pdfSha256!=='string'||!/^[a-fA-F0-9]{64}$/u.test(suppliedProof.pdfSha256)){
      throw new TypeError('organization_application_proof_invalid')
    }
    if(resourceType!=='contract'||input.organizationTestNetworkCredential||input.testNetworkCredentials?.length){
      throw new TypeError('organization_application_proof_profile_invalid')
    }
    applicationProof={applicationId:suppliedProof.applicationId,pdfSha256:suppliedProof.pdfSha256.toLowerCase()}
  }
  const bundle:OrganizationVerificationBundle={resourceType:'Bundle',type:'collection',total:1,data:[{
    type:'Organization-verification-transaction-request-v1.0',resource:{
      meta:{claims:structuredClone(input.claims)},controller:structuredClone(input.controller),
      ...(input.organization?{organization:structuredClone(input.organization)}:{}),
      ...(input.legalRepresentativePayload?{legalRepresentativePayload:structuredClone(input.legalRepresentativePayload)}:{}),
      verification:{resourceType,...(applicationProof?{applicationProof}:{})},
      ...(input.organizationTestNetworkCredential?{organizationTestNetworkCredential:structuredClone(input.organizationTestNetworkCredential)}:{}),
      ...(input.testNetworkCredentials?.length?{testNetworkCredentials:structuredClone(input.testNetworkCredentials)}:{}),
    },
  }]}
  if(input.attachments?.length)bundle.attachments=structuredClone([...input.attachments])
  return bundle
}
