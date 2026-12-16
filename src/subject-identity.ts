// Selective hosted identity contract reviewed from source revision 74479fa3fc8d8cbf92a9ff13dd626ccf8d6f2b1e.
// Copyright 2025-2026 Antifraud Services Inc. under Apache-2.0. Parsing and hashing never grant authority.
import { HealthcareConsentPurposes } from 'fhir-data-utils-ts';
import type { BundleEntry } from './bundle-contract.js';

export const SUBJECT_IDENTITY_DISCOVERY_PURPOSE_CLAIM = 'soschain.Subject.discoveryPurpose';
export const SUBJECT_IDENTITY_IDENTIFIER_SYSTEM_CLAIM = 'soschain.Subject.identifierSystem';
export type SubjectIdentityDiscoveryPurpose =
  | typeof HealthcareConsentPurposes.Treatment
  | typeof HealthcareConsentPurposes.EmergencyTreatment;

/** Subject categories supported by the neutral identity collection. */
export type SubjectKind = 'person' | 'animal' | 'property';

/** Semantic resource types stored inside the neutral Subject collection. */
export type SubjectIdentityResourceType = 'Person' | 'Animal' | 'Place';

/** Exact private identifier input linked to one public unified card. */
export type SubjectIdentityInput = Readonly<{
  subjectKind: SubjectKind;
  cardId: string;
  /** Canonical identifier type/coding system. */
  codingSystem: string;
  /** ISO jurisdiction for scoped identifiers; empty for a global identifier. */
  jurisdiction: string;
  /** Exact FHIR Identifier.system for an identifier issued in a separate namespace. */
  identifierSystem?: string;
  codeValue: string;
  /** Explicit controller choice. Omission leaves the choice unspecified and an empty list withdraws it. */
  discoveryPurposes?: readonly SubjectIdentityDiscoveryPurpose[];
  /** Additional encrypted claims; canonical identifier and sameAs keys cannot be overridden. */
  additionalClaims?: Readonly<Record<string, unknown>>;
}>;

type SubjectIdentifierKey = Pick<SubjectIdentityInput, 'codingSystem' | 'jurisdiction' | 'identifierSystem' | 'codeValue'>;

/** Normalized association recovered from one Subject collection entry. */
export type SubjectIdentityAssociation = SubjectIdentityInput & Readonly<{
  resourceType: SubjectIdentityResourceType;
  assetId: string;
}>;

/** Bundle entry used to write one semantic identity into the Subject collection. */
export type SubjectIdentityBundleEntry = BundleEntry & Readonly<{
  type: 'Subject-identity-link-v1.0';
  resource: NonNullable<BundleEntry['resource']> & Readonly<{
    resourceType: SubjectIdentityResourceType;
    meta: { claims: Record<string, unknown> };
  }>;
  request: { method: 'POST'; url: 'Subject' };
}>;

import {encodeMultibaseSha3} from 'antifraud-data-utils-ts/encoding'
import {normalizeIndividualIdentifierType} from './identity-identifiers.js'
import {normalizeDidWeb} from './hosted-did.js'
export type SubjectIdentifierLedgerPayload=Readonly<{indexProviderDid:string}>
const SUBJECT_RESOURCE_BY_KIND: Readonly<Record<SubjectKind, SubjectIdentityResourceType>> = {
  person: 'Person',
  animal: 'Animal',
  property: 'Place',
};

const SUBJECT_KIND_BY_RESOURCE: Readonly<Record<SubjectIdentityResourceType, SubjectKind>> = {
  Person: 'person',
  Animal: 'animal',
  Place: 'property',
};

const STABLE_CARD_ID_PATTERN = /^(?:did|urn|https):\S+$/i;
const ISO_3166_JURISDICTION_PATTERN = /^[A-Z]{2}(?:-[A-Z0-9]{1,3})?$/;
const DID_WEB_PATTERN = /^did:web:[^\s#?]+$/;

/**
 * Builds the exact UTF-8 token used by the distributed Subject lookup.
 *
 * Contract:
 * - canonical input is `codingSystem|jurisdiction-or-empty|codeValue`;
 * - an empty jurisdiction is explicit, producing `||` for global identifiers;
 * - unqualified values use the existing individual-identifier uppercase normalization;
 * - an explicit identifier system adds a component before the exact, case-sensitive value;
 * - `|` is forbidden in every component to keep the encoding unambiguous.
 */
export function buildSubjectIdentifierToken(input: SubjectIdentifierKey): string {
  const codingSystem = normalizeTokenPart(input.codingSystem, 'codingSystem');
  const jurisdiction = normalizeJurisdiction(input.jurisdiction);
  const codeValue = normalizeIdentifierValue(input.codeValue, input.identifierSystem);
  if (input.identifierSystem === undefined) return `${codingSystem}|${jurisdiction}|${codeValue}`;
  const identifierSystem = validateIdentifierSystem(input.identifierSystem);
  return `${codingSystem}|${jurisdiction}|${identifierSystem}|${codeValue}`;
}

/**
 * Returns `urn:multibase:<base58btc multihash>` using SHA3-384.
 *
 * The value is a deterministic public lookup key, not an authorization proof.
 * The raw identifier remains in the encrypted Subject collection and is never
 * included in the Fabric payload.
 */
export function buildSubjectIdentifierAssetId(input: SubjectIdentifierKey): string {
  return `urn:multibase:${encodeMultibaseSha3(buildSubjectIdentifierToken(input), 384)}`;
}

/**
 * Builds the complete public value stored under an opaque subject identifier.
 *
 * The provider DID is deliberately the only payload field. DID resolution
 * discovers its service endpoint; the protected provider lookup then uses the
 * same opaque asset id to resolve the subject/card and authorized index.
 */
export function buildSubjectIdentifierLedgerPayload(
  indexProviderDid: string,
): SubjectIdentifierLedgerPayload {
  const normalized = normalizeDidWeb(String(indexProviderDid || '').trim());
  if (!DID_WEB_PATTERN.test(normalized)) {
    throw new TypeError('indexProviderDid must be a did:web identifier');
  }
  return { indexProviderDid: normalized };
}

/** Reads the strict provider-only subject-identifier ledger payload. */
export function readSubjectIdentifierLedgerPayload(payload: unknown): string {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new TypeError('subject_identifier_payload_must_contain_only_index_provider_did');
  }
  const record = payload as Record<string, unknown>;
  if (Object.keys(record).length !== 1 || !Object.hasOwn(record, 'indexProviderDid')) {
    throw new TypeError('subject_identifier_payload_must_contain_only_index_provider_did');
  }
  return buildSubjectIdentifierLedgerPayload(String(record.indexProviderDid || '')).indexProviderDid;
}

/**
 * Builds one semantic identity resource for the neutral Subject collection.
 *
 * `sameAs` always identifies the stable public unified card. The private
 * coding system and code value remain claims of Person, Animal or Place; the
 * collection name never replaces that semantic resource type.
 */
export function buildSubjectIdentityBundleEntry(
  input: SubjectIdentityInput,
): SubjectIdentityBundleEntry {
  const resourceType = SUBJECT_RESOURCE_BY_KIND[input.subjectKind];
  if (!resourceType) throw new TypeError(`Unsupported subject kind: ${input.subjectKind}`);
  const cardId = input.cardId.trim();
  if (!STABLE_CARD_ID_PATTERN.test(cardId)) {
    throw new TypeError('Subject identity cardId must be a stable URI (did:, urn: or https:).');
  }
  const codingSystem = input.subjectKind === 'person'
    ? normalizeIndividualIdentifierType(input.codingSystem)
    : normalizeTokenPart(input.codingSystem, 'codingSystem');
  const jurisdiction = normalizeJurisdiction(input.jurisdiction);
  if (input.subjectKind === 'person' && !jurisdiction) {
    throw new TypeError('Person identity jurisdiction is required.');
  }
  const identifierSystem = input.identifierSystem;
  const codeValue = normalizeIdentifierValue(input.codeValue, identifierSystem);
  const assetId = buildSubjectIdentifierAssetId({ codingSystem, jurisdiction, identifierSystem, codeValue });
  const claimPrefix = `org.schema.${resourceType}`;
  if (input.additionalClaims && Object.hasOwn(input.additionalClaims, SUBJECT_IDENTITY_DISCOVERY_PURPOSE_CLAIM)) {
    throw new TypeError('Subject identity discovery must use discoveryPurposes.');
  }
  if (input.additionalClaims && Object.hasOwn(input.additionalClaims, SUBJECT_IDENTITY_IDENTIFIER_SYSTEM_CLAIM)) {
    throw new TypeError('Subject identity assigning authority must use identifierSystem.');
  }
  const discoveryPurposes = input.discoveryPurposes === undefined ? undefined
    : normalizeDiscoveryPurposes(input.discoveryPurposes).join(',');

  return {
    id: assetId,
    fullUrl: assetId,
    type: 'Subject-identity-link-v1.0',
    resource: {
      resourceType,
      id: assetId,
      meta: {
        claims: {
          ...(input.additionalClaims || {}),
          ...(discoveryPurposes === undefined ? {} : { [SUBJECT_IDENTITY_DISCOVERY_PURPOSE_CLAIM]: discoveryPurposes }),
          ...(identifierSystem === undefined ? {} : { [SUBJECT_IDENTITY_IDENTIFIER_SYSTEM_CLAIM]: identifierSystem }),
          [`${claimPrefix}.identifier`]: assetId,
          [`${claimPrefix}.identifier.additionalType`]: codingSystem,
          [`${claimPrefix}.identifier.jurisdiction`]: jurisdiction,
          [`${claimPrefix}.identifier.value`]: codeValue,
          [`${claimPrefix}.sameAs`]: cardId,
        },
      },
    },
    request: { method: 'POST', url: 'Subject' },
  };
}

/** Reads and validates one Person/Animal/Place entry from the Subject collection. */
export function readSubjectIdentityBundleEntry(entry: BundleEntry): SubjectIdentityAssociation {
  const resourceType = String(entry.resource?.resourceType || '') as SubjectIdentityResourceType;
  const subjectKind = SUBJECT_KIND_BY_RESOURCE[resourceType];
  if (!subjectKind) {
    throw new TypeError(
      `Unsupported Subject identity resourceType: ${resourceType || '(missing)'}; expected Person, Animal or Place.`,
    );
  }
  const claims = entry.resource?.meta?.claims || {};
  const prefix = `org.schema.${resourceType}`;
  const cardId = String(claims[`${prefix}.sameAs`] || '').trim();
  const codingSystem = String(claims[`${prefix}.identifier.additionalType`] || '').trim();
  const jurisdiction = normalizeJurisdiction(String(claims[`${prefix}.identifier.jurisdiction`] || ''));
  const identifierSystem = claims[SUBJECT_IDENTITY_IDENTIFIER_SYSTEM_CLAIM];
  if (identifierSystem !== undefined && typeof identifierSystem !== 'string') {
    throw new TypeError('Subject identity identifierSystem claim must be a string.');
  }
  const value = claims[`${prefix}.identifier.value`];
  const codeValue = identifierSystem === undefined ? String(value || '').trim() : normalizeIdentifierValue(value, identifierSystem);
  if (!STABLE_CARD_ID_PATTERN.test(cardId)) throw new TypeError('Subject identity sameAs must contain one stable card URI.');
  if (subjectKind === 'person' && !jurisdiction) throw new TypeError('Person identity jurisdiction is required.');
  const assetId = buildSubjectIdentifierAssetId({ codingSystem, jurisdiction, identifierSystem, codeValue });
  const claimedAssetId = String(claims[`${prefix}.identifier`] || entry.resource?.id || entry.id || '').trim();
  if (claimedAssetId && claimedAssetId !== assetId) {
    throw new TypeError('Subject identity identifier does not match its lookup fields.');
  }
  const discovery = claims[SUBJECT_IDENTITY_DISCOVERY_PURPOSE_CLAIM];
  if (discovery !== undefined && typeof discovery !== 'string') {
    throw new TypeError('Subject identity discovery claim must be a string.');
  }
  const discoveryPurposes = discovery === undefined ? undefined
    : normalizeDiscoveryPurposes(discovery ? discovery.split(',') : []);
  return {
    subjectKind, resourceType, cardId, codingSystem, jurisdiction, codeValue, assetId,
    ...(identifierSystem === undefined ? {} : { identifierSystem }),
    ...(discoveryPurposes === undefined ? {} : { discoveryPurposes }),
  };
}

function validateIdentifierSystem(value: string): string {
  if (typeof value !== 'string' || value.length > 256 || !/^(?:https?:\/\/|urn:)[^|\s]+$/u.test(value)
    || /[\u0000-\u001f\u007f]/u.test(value) || !URL.canParse(value)) {
    throw new TypeError('Subject identity identifierSystem must be an exact HTTP URI or URN.');
  }
  return value;
}

function normalizeIdentifierValue(value: unknown, identifierSystem?: string): string {
  if (identifierSystem === undefined) return normalizeTokenPart(String(value || ''), 'codeValue').toUpperCase();
  if (typeof value !== 'string' || !value || value.length > 256 || value !== value.trim() || /[|\u0000-\u001f\u007f]/u.test(value)) {
    throw new TypeError('Subject identity codeValue must be an exact FHIR identifier value.');
  }
  return value;
}

function normalizeDiscoveryPurposes(input: unknown): SubjectIdentityDiscoveryPurpose[] {
  if (!Array.isArray(input) || !input.every(value =>
    value === HealthcareConsentPurposes.Treatment || value === HealthcareConsentPurposes.EmergencyTreatment)) {
    throw new TypeError('Subject identity discovery requires supported clinical purposes.');
  }
  return Array.from(new Set(input)).sort();
}

function normalizeTokenPart(value: string, field: string): string {
  const normalized = String(value || '').trim().normalize('NFKC');
  if (!normalized) throw new TypeError(`${field} is required`);
  if (normalized.includes('|')) throw new TypeError(`${field} must not contain the '|' delimiter`);
  return normalized;
}

function normalizeJurisdiction(value: string): string {
  const normalized = String(value || '').trim().normalize('NFKC').toUpperCase();
  if (normalized.includes('|')) throw new TypeError("jurisdiction must not contain the '|' delimiter");
  if (normalized && !ISO_3166_JURISDICTION_PATTERN.test(normalized)) {
    throw new TypeError(`Invalid ISO 3166 jurisdiction: ${value}`);
  }
  return normalized;
}
