import { readInstitutionalPublication } from 'antifraud-data-utils-ts/institutional-publication';
import { CommunicationRequestClaim } from 'fhir-data-utils-ts/claims';
import {
  assertPublicNotificationDatasetName,
  publicAlertFormDataToCommunicationRequestFlatClaims,
  type PublicAlertCommunicationRequestAuthority,
  type PublicAlertFormData,
} from './public-notifications.js';

type PublicAlertRouteAuthority = Omit<PublicAlertCommunicationRequestAuthority, 'identifier' | 'status' | 'intent' | 'authoredOn'> &
  Readonly<{ publisher: string; organization: string; jurisdiction: string; sector: string; datasetName: string }>;

type PublicAlertContentOptions = Pick<PublicAlertFormData, 'priority' | 'attachments'>;

/** Projects the public request on an already authorized route. The primary document owns revision identity. */
export function projectInstitutionalPublicAlertToCommunicationRequest(
  document: unknown,
  authority: PublicAlertRouteAuthority,
  { priority, attachments }: PublicAlertContentOptions,
) {
  const notice = readInstitutionalPublication(document);
  const datasetName = assertPublicNotificationDatasetName(authority.datasetName);
  const topicPrefix = `${authority.jurisdiction.toLowerCase()}_${authority.sector}${authority.sector === 'public-health' ? '_' : '_public_'}`;
  if (notice.audience.type !== 'public' || notice.publisher !== authority.publisher
    || notice.organization !== authority.organization || notice.jurisdiction !== authority.jurisdiction
    || notice.sector !== authority.sector || notice.topic !== datasetName || !datasetName.startsWith(topicPrefix)) {
    throw new TypeError('institutional_public_alert_authority_mismatch');
  }
  if (!notice.expiresAt || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u.test(notice.id)) {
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
