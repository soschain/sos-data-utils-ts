import { readInstitutionalPublication, type InstitutionalPublication } from 'antifraud-data-utils-ts/institutional-publication';
import { CommunicationCategoryCodes } from 'fhir-data-utils-ts';
import { CommunicationRequestClaim } from 'fhir-data-utils-ts/claims';
import { communicationRequestFormDataToFlatClaims } from 'fhir-data-utils-ts/data';
import {
  assertPublicNotificationDatasetName,
  publicAlertFormDataToCommunicationRequestFlatClaims,
  type PublicAlertCommunicationRequestAuthority,
  type PublicAlertFormData,
} from './public-notifications.js';

type PublicationScope = Pick<InstitutionalPublication, 'publisher' | 'organization' | 'jurisdiction' | 'sector'>;
type PublicationAuthority = PublicationScope & Omit<PublicAlertCommunicationRequestAuthority,
  'identifier' | 'status' | 'intent' | 'authoredOn' | 'recipientTopicEndpointReference'>;
type PublicAlertRouteAuthority = PublicationAuthority &
  Readonly<{ datasetName: string; recipientTopicEndpointReference: string }>;
type OrganizationAlertRouteAuthority = PublicationAuthority & Readonly<{
  topic: string;
  authorizedRecipients: readonly Readonly<{id: string; reference: string}>[];
}>;

type PublicAlertContentOptions = Pick<PublicAlertFormData, 'priority' | 'attachments'>;

function matchesAuthority(notice: InstitutionalPublication, authority: PublicationScope): boolean {
  return notice.publisher === authority.publisher && notice.organization === authority.organization
    && notice.jurisdiction === authority.jurisdiction && notice.sector === authority.sector;
}

const publicationUuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u;

/** Projects the public request on an already authorized route. The primary document owns revision identity. */
export function projectInstitutionalPublicAlertToCommunicationRequest(
  document: unknown,
  authority: PublicAlertRouteAuthority,
  { priority, attachments }: PublicAlertContentOptions,
) {
  const notice = readInstitutionalPublication(document);
  const datasetName = assertPublicNotificationDatasetName(authority.datasetName);
  const topicPrefix = `${authority.jurisdiction.toLowerCase()}_${authority.sector}${authority.sector === 'public-health' ? '_' : '_public_'}`;
  if (notice.audience.type !== 'public' || !matchesAuthority(notice, authority)
    || notice.topic !== datasetName || !datasetName.startsWith(topicPrefix)) {
    throw new TypeError('institutional_public_alert_authority_mismatch');
  }
  if (!notice.expiresAt || !publicationUuid.test(notice.id)) {
    throw new TypeError('institutional_public_alert_validity_or_identifier_invalid');
  }
  const claims = publicAlertFormDataToCommunicationRequestFlatClaims({
    datasetName, subject: notice.title, bodyMarkdown: notice.text, priority, attachments, validUntil: notice.expiresAt,
  }, {
    ...authority, identifier: `urn:uuid:${notice.id}`, status: 'active', intent: 'order', authoredOn: notice.publishedAt,
  });
  return Object.freeze({
    publicationId: notice.id, publicationVersion: notice.version,
    claims: notice.action === 'withdraw' ? Object.freeze({ ...claims, [CommunicationRequestClaim.Status]: 'revoked' }) : claims,
  });
}

/** Projects an internal request after the service resolves every recipient in the verified organization. */
export function projectInstitutionalOrganizationAlertToCommunicationRequest(
  document: unknown,
  authority: OrganizationAlertRouteAuthority,
  priority: PublicAlertContentOptions['priority'],
) {
  const notice = readInstitutionalPublication(document);
  if (notice.audience.type !== 'organization' || !matchesAuthority(notice, authority) || notice.topic !== authority.topic
    || !/^Group\/[A-Za-z0-9.-]{1,64}$/u.test(authority.subjectGroupReference)
    || !/^PractitionerRole\/[A-Za-z0-9.-]{1,64}$/u.test(authority.requesterPractitionerRoleReference)
    || !/^Organization\/[A-Za-z0-9.-]{1,64}$/u.test(authority.informationProviderReference)
    || !/^DocumentReference\/[A-Za-z0-9.-]{1,64}$/u.test(authority.payloadDocumentReference)) {
    throw new TypeError('institutional_organization_alert_authority_mismatch');
  }
  if (!publicationUuid.test(notice.id)) throw new TypeError('institutional_organization_alert_identifier_invalid');

  const bindings = new Map(authority.authorizedRecipients.map(({id, reference}) => [id, reference]));
  const recipients = notice.audience.recipients.map(id => {
    const reference = bindings.get(id);
    if (!reference || !/^(?:PractitionerRole|RelatedPerson|Group)\/[A-Za-z0-9.-]{1,64}$/u.test(reference)) {
      throw new TypeError('institutional_organization_alert_recipients_invalid');
    }
    return reference;
  });
  if (authority.authorizedRecipients.length !== recipients.length || new Set(recipients).size !== recipients.length) {
    throw new TypeError('institutional_organization_alert_recipients_invalid');
  }

  const claims = communicationRequestFormDataToFlatClaims({
    identifier: `urn:uuid:${notice.id}`,
    status: notice.action === 'withdraw' ? 'revoked' : 'active',
    intent: 'order',
    priority,
    category: CommunicationCategoryCodes.Notification.attributeValue,
    subject: authority.subjectGroupReference,
    requester: authority.requesterPractitionerRoleReference,
    recipients,
    informationProviders: [authority.informationProviderReference],
    authoredOn: notice.publishedAt,
    occurrencePeriodStart: notice.publishedAt,
    occurrencePeriodEnd: notice.expiresAt,
    payloadReference: authority.payloadDocumentReference,
    note: notice.title,
  });
  return Object.freeze({
    publicationId: notice.id, publicationVersion: notice.version, claims: Object.freeze(claims),
  });
}
