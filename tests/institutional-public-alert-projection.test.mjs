// Flow contract: map a verified publication to its FHIR dissemination request, keeping public topics and explicitly authorized private recipients distinct and retaining revision identity on withdrawal.
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildInstitutionalPublication } from 'antifraud-data-utils-ts/institutional-publication';
import { CommunicationRequestClaim } from 'fhir-data-utils-ts/claims';
import * as data from '../dist/index.js';
import { humanDonationNotificationTopics, PublicAlertOperationalClaim } from '../dist/public-notifications.js';
import { REPOSITORY_SAFE_EXAMPLES as examples } from '../dist/repository-privacy.js';

const jurisdiction = 'CA-BC';
const sector = 'health-care';
const topic = humanDonationNotificationTopics(jurisdiction).find((item) => item.label === 'Plasma').datasetName;
const publishedAt = '2026-10-20T18:00:00.000Z';
const notice = {
  id: examples.resourceUuid, version: 'notice-version-1', action: 'publish',
  publisher: examples.didWeb, organization: examples.tenantId, jurisdiction, sector, topic,
  audience: { type: 'public' }, title: 'Collection appointments', text: 'Appointments are available.',
  publishedAt, changedAt: publishedAt, expiresAt: '2026-10-22T18:00:00.000Z',
  actor: 'urn:example:publisher',
};
const authority = {
  publisher: examples.didWeb, organization: examples.tenantId, jurisdiction, sector, datasetName: topic,
  subjectGroupReference: 'Group/example-group', requesterPractitionerRoleReference: 'PractitionerRole/example-role',
  recipientTopicEndpointReference: 'Endpoint/example-topic', informationProviderReference: 'Organization/example-organization',
  payloadDocumentReference: 'DocumentReference/example-content',
};
const project = (value, route = authority) =>
  data.projectInstitutionalPublicAlertToCommunicationRequest(buildInstitutionalPublication(value), route, { priority: 'routine', attachments: [] });

test('projects an active public version and uses server-selected clinical references', () => {
  const { publicationId, publicationVersion, claims } = project(notice);
  assert.equal(publicationId, notice.id);
  assert.equal(publicationVersion, notice.version);
  assert.equal(claims[CommunicationRequestClaim.Identifier], `urn:uuid:${notice.id}`);
  assert.equal(claims[CommunicationRequestClaim.Status], 'active');
  assert.equal(claims[CommunicationRequestClaim.AuthoredOn], notice.publishedAt);
  assert.equal(claims[CommunicationRequestClaim.OccurrencePeriodEnd], notice.expiresAt);
  assert.equal(claims[CommunicationRequestClaim.PayloadReference], authority.payloadDocumentReference);
  assert.equal(claims[CommunicationRequestClaim.Requester], authority.requesterPractitionerRoleReference);
  assert.equal(claims[PublicAlertOperationalClaim.DatasetName], topic);
  assert.ok(!Object.values(claims).includes(notice.actor));
});

test('projects withdrawal using the same FHIR request and preserves the source revision separately', () => {
  const withdrawn = project({...notice, action: 'withdraw', version: 'notice-version-2',
    previousVersion: notice.version, changedAt: '2026-10-21T18:00:00.000Z'});
  const published = project(notice);
  assert.equal(withdrawn.publicationId, published.publicationId);
  assert.notEqual(withdrawn.publicationVersion, published.publicationVersion);
  assert.deepEqual(withdrawn.claims, {...published.claims, [CommunicationRequestClaim.Status]: 'revoked'});
});

test('rejects private, unbounded or foreign publications before providing a FHIR public request', () => {
  for (const changes of [
    { audience: { type: 'organization', recipients: ['urn:example:group'] } },
    { publisher: 'urn:example:other-publisher' },
    { organization: 'urn:example:other-organization' },
    { sector: 'animal-care' },
    { jurisdiction: 'CA-ON' },
    { topic: humanDonationNotificationTopics(jurisdiction)[0].datasetName },
  ]) assert.throws(() => project({...notice, ...changes}), /institutional_public_alert_authority_mismatch/);
  assert.throws(() => project({...notice, expiresAt: undefined}), /institutional_public_alert_validity_or_identifier_invalid/);
});

test('projects an organization dissemination request to the exact verified FHIR recipients', () => {
  const {datasetName, recipientTopicEndpointReference, ...scope} = authority;
  const employee = 'urn:example:employee-one';
  const member = 'urn:example:member-one';
  const group = 'urn:example:group-one';
  const internalTopic = 'staff-notices';
  const internalNotice = {...notice, topic:internalTopic, audience:{type:'organization', recipients:[member, employee, group]}};
  const route = {...scope, topic:internalTopic, authorizedRecipients:[
    {id:group, reference:'Group/example-group'},
    {id:member, reference:'RelatedPerson/example-member'},
    {id:employee, reference:'PractitionerRole/example-employee'},
  ]};
  const send = (value = internalNotice, trusted = route) =>
    data.projectInstitutionalOrganizationAlertToCommunicationRequest(buildInstitutionalPublication(value), trusted, 'routine');
  const request = send();
  assert.equal(request.publicationVersion, notice.version);
  assert.equal(request.claims[CommunicationRequestClaim.Recipient],
    'PractitionerRole/example-employee,Group/example-group,RelatedPerson/example-member');
  assert.equal(request.claims[CommunicationRequestClaim.Status], 'active');
  assert.equal(request.claims[CommunicationRequestClaim.PayloadReference], authority.payloadDocumentReference);
  assert.equal(request.claims[PublicAlertOperationalClaim.DatasetName], undefined);
  assert.equal(send({...internalNotice, action:'withdraw', version:'revision-two', previousVersion:notice.version,
    changedAt:'2026-10-21T18:00:00.000Z'}).claims[CommunicationRequestClaim.Status], 'revoked');

  assert.throws(() => send(notice), /authority_mismatch/);
  assert.throws(() => send(internalNotice, {...route, organization:'other-organization'}), /authority_mismatch/);
  for (const authorizedRecipients of [
    route.authorizedRecipients.slice(1),
    [...route.authorizedRecipients, {id:'urn:example:unknown', reference:'Group/foreign'}],
    route.authorizedRecipients.map(binding => binding.id === employee
      ? {...binding, reference:'Endpoint/example-topic'} : binding),
    route.authorizedRecipients.map(binding => binding.id === member ? {...binding, id:employee} : binding),
  ]) assert.throws(() => send(internalNotice, {...route, authorizedRecipients}), /recipients_invalid/);
});
