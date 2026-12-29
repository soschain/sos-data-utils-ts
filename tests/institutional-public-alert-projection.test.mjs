// Flow contract: map a validated public institutional publication to the qualified FHIR request for its exact publisher and topic, retaining identity and revision on withdrawal and rejecting private or foreign input.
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
