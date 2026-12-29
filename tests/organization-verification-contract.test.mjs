// Flow contract: organization verification carries explicit public bindings and governed business claims while document evidence stays at the message boundary; constructing the bundle grants no admission or activation.
import assert from 'node:assert/strict'
import test from 'node:test'
import {createHash} from 'node:crypto'
import {buildLegalOrganizationVerificationTransactionBundle} from '../dist/gateway-transport-contract.js'
import {REPOSITORY_SAFE_EXAMPLES as safe} from '../dist/repository-privacy.js'
import {SchemaOrgServiceClaim} from 'antifraud-data-utils-ts/organization-service-catalog'

test('builds isolated verification data without collapsing evidence into business claims',()=>{
  const input={claims:{[SchemaOrgServiceClaim.Category]:safe.sector},controller:{did:safe.didWeb,email:safe.individualEmail},attachments:[{id:'synthetic-evidence'}]}
  const bundle=buildLegalOrganizationVerificationTransactionBundle(input)
  assert.equal(bundle.data[0].resource.verification.resourceType,'contract')
  assert.equal(bundle.data[0].resource.controller.did,safe.didWeb)
  assert.deepEqual(bundle.attachments,input.attachments)
  assert.equal(Object.hasOwn(bundle.data[0].resource,'attachments'),false)
  bundle.data[0].resource.meta.claims[SchemaOrgServiceClaim.Category]='changed'
  assert.equal(input.claims[SchemaOrgServiceClaim.Category],safe.sector)
  assert.throws(()=>buildLegalOrganizationVerificationTransactionBundle({...input,claims:{}}))
})

test('preserves the reviewed Local Network application reference without forwarding the PDF',()=>{
  const pdfSha256=createHash('sha256').update('Synthetic application document').digest('hex')
  const applicationProof={applicationId:safe.resourceUuid,pdfSha256:pdfSha256.toUpperCase(),pdf:'Synthetic application document'}
  const input={claims:{[SchemaOrgServiceClaim.Category]:safe.sector},controller:{did:safe.didWeb},verification:{resourceType:'contract',applicationProof}}
  const result=buildLegalOrganizationVerificationTransactionBundle(input).data[0].resource
  assert.deepEqual(result.verification,{resourceType:'contract',applicationProof:{applicationId:safe.resourceUuid,pdfSha256}})
  assert.equal(Object.hasOwn(result.meta.claims,'applicationProof'),false)
  assert.notEqual(result.verification.applicationProof,applicationProof)
})

test('rejects invalid application references and ambiguous admission profiles',()=>{
  const proof={applicationId:safe.resourceUuid,pdfSha256:createHash('sha256').update('Synthetic application document').digest('hex')}
  const input={claims:{[SchemaOrgServiceClaim.Category]:safe.sector},controller:{did:safe.didWeb}}
  for(const applicationProof of [null,[],{...proof,applicationId:'contains whitespace'},{...proof,pdfSha256:'wrong'}]){
    assert.throws(()=>buildLegalOrganizationVerificationTransactionBundle({...input,verification:{applicationProof}}),/organization_application_proof_invalid/u)
  }
  for(const overlay of [
    {organizationTestNetworkCredential:{}},
    {testNetworkCredentials:[{}]},
    {verification:{resourceType:'certificate',applicationProof:proof}},
  ]){
    assert.throws(()=>buildLegalOrganizationVerificationTransactionBundle({...input,verification:{applicationProof:proof},...overlay}),/organization_application_proof_profile_invalid/u)
  }
})
