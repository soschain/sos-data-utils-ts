<!-- Copyright 2026 Connecting Solution & Applications Ltd under the Apache License, Version 2.0. -->
# sos-data-utils-ts

`license-commercial-contract` builds pure issue, purchase and indexed-search
entries. Issue metadata binds owner, subject, RelatedPerson and invitation
separately from recipient email/telephone claims. Explicit input fields take
precedence over additional claims; operational metadata is never inferred from
those claims. Role-family classification recognizes compatibility namespaces,
not code membership, employment evidence or consent. Callers retain all
recipient, owner and lifecycle authorization checks. See the
[original licence wire helpers](https://github.com/Global-DataCare/gdc-common-utils-ts/blob/main/src/utils/license.ts)
for compatibility evidence.

`sos-data-utils-ts/communication-participant-query` owns the consumed participant
parser, matcher, paginator, index builder and prefix/index-name catalogs. The
parser accepts flat fields or FHIR Parameters and returns mutable criteria so
an authorized caller can narrow the search. Storage, transport and authorization
remain with that caller; a token match grants no access.

The profile preserves DID remainder case, lowercases email identifiers, keeps
an explicitly leading telephone plus, and retains inclusive lexical date
ranges. Own `__proto__` and `constructor` filters are retained safely without
altering ordinary JSON criteria. It exports no Bundle/Parameters serializer.
See the [original participant search implementation](https://github.com/Global-DataCare/gdc-common-utils-ts/blob/main/src/utils/communication-participant-search.ts)
for source attribution.

`individual-access-role-profile` defines the compact, ordered fifteen-choice
individual-member picker and the separate `ONESELF` / `RESPRSN` access-role
type. It reuses descriptors and their vocabulary version from the declared
FHIR dependency. This SOS application profile is a subset of the canonical
HL7 vocabulary, which remains in FHIR utilities. Use
`normalizeIndividualMemberRelationshipCode` to obtain a canonical code from
case-insensitive, whitespace-trimmed string input. The boolean membership
check does not narrow its original input. Codes describe a relationship;
the runtime must still verify subject binding, evidence and permissions.

`gateway-response-contract` includes `IndividualCustomer: 'Customer'` in
`GatewayResponseEntryTypes` for the existing individual-registration response.
This operational envelope tag does not define a Schema.org class or alter the
contained resource's canonical FHIR type.

`gateway-data-collections` defines logical storage/index IDs and the existing
FHIR resource-family and operational permission-summary fan-out maps. Use
canonical FHIR resource names from `fhir-data-utils-ts`; these SOS mappings
select logical collections rather than prescribing a FHIR database schema.
The permission map uses `LOINC|code` tokens and remains distinct from native
URI-qualified summary tokens. Catalogs and nested arrays are immutable.

`gateway-parameter-contract` owns the existing private configuration/search
parameter shape, including explicit scalar value, uniqueness metadata, open
configured type and optional display/choice fields. It is distinct from native
FHIR search types and does not validate, index, encrypt or authorize a value.

`employee-routing` preserves email workforce records and an explicit phone
contact branch, without placing a telephone number in an email field. Shared
role, lifecycle and installation fields remain unchanged. `LicenseListSummary`
retains seven numeric inventory counts. The frozen catalogs for directory states,
mutations and inventory queries preserve the existing workforce wire codes.
Runtime providers authorize the operations.

`device-license-contract` owns persisted seat, installation-binding and device
fingerprint types with immutable user-class, form-factor and lifecycle catalogs.
Pool owner, invited member, contact, accessible subject and installation remain
separate. Timestamps retain numeric epoch seconds; optional legacy single-device
fields remain supported. These contracts do not authorize admission, grant
permissions or execute activation, capacity checks or revocation.

`registered-profile-contract` defines fixed individual-presentation and
organization detached-credential signature commands. Hosts admit the operation
before calling the Node signer; its result contains the signature, verification
method and public JWK. Sealed wallet-session rows can carry a credential
revision; historical rows without one have revision zero.

`server-profile-secret-contract` owns the existing PIN-plus-host encrypted
secret envelope and public scrypt metadata. It contains no cryptographic
execution or profile authority. The persisted format discriminator remains
unchanged so runtimes can open stored ciphertext without replacing keys.

`consent-access-editor-contract` owns classified actor, role, purpose and target
view models; the mutable editor belongs in SOS SDK Core. The operational
`HealthcareCoreSections` and `HealthcarePermissionSummarySections` descriptors
use `LOINC|code` permission tokens. Existing `HealthcareSummarySections` keeps
its native `http://loinc.org|code` projection unchanged. Descriptor selection,
occupation metadata and editor state never authorize a recipient or approve
a proposed permission.
`getHealthcarePermissionSectionByCode` and
`getHealthcarePermissionSectionFamilyByCode` cover this bounded operational
profile: Core selections, the IPS document and the canonical FHIR subject-domain
catalog, including Dentistry. They do not claim parity with the broader
document/service workbook catalogs. Native FHIR definitions remain in FHIR utilities.

`printed-card-identity` formats the existing human and animal 21-digit card
profiles. It preserves leading zeros, species-aware animal checksums and
stored personal identifier values. Callers select the explicit historical
profile; rendering, layout and subject URN selection stay with the channel.

`registered-employee-draft-requester-contract` describes the completed
enrollment record and the public identity used to propose access. Its recorded
role comes from verified enrollment. Current profile custody and enrollment
validation belong in the Node runtime.

`permission-request-contract` defines the identifiers, requester and missing
access in a Communication proposal. Callers supply both resource identifiers
and a thread identifier, allowing retries to retain their correlation. SOS SDK
Core builds the draft Consent; the controller approves access through the
normal Consent workflow.

`individual-registration-contract` exports `NetworkSubjectRegistrationResult`
and `assertNetworkSubjectRegistrationResult` for the projected Network response.
The validator checks its explicit mode, operation, canonical subject identity,
separate public alias, Offer and pending responsibility directly. Callers may
bind it to an expected operation or server-selected provider. This is data
validation; account, signature, employee and recipient authority remain runtime
responsibilities. Demo registration keeps its own provisional URN contract.
The frozen `NETWORK_SUBJECT_REGISTRATION_EXAMPLE` is available only through
`individual-registration-examples` for tests/examples, never provider selection.

## Organization application PDF and participation contracts

`test-network-organization-registration-form` owns the immutable ordered
41-field AcroForm catalog and separate provider, legal organization, legal
representative, technical controller and BFF metadata types. The supplied
sentence-shaped checkbox names remain exact. Document version and controller
key commitment are supplied by the BFF; these types do not verify a signature,
certificate, representative authority or ICA admission.

`organization-participation-roles` owns seven distinct application-role
identifiers for individual index, personal backup and digital-twin participation.
Role selection is not an operational capability grant. Neither module imports
product-specific catalogs or implements PDF rendering or persistence.

The original PDF field contract was reviewed at
[the original source](https://github.com/Global-DataCare/gdc-common-utils-ts/blob/f4031b221216cacd9917d1d20c5ff0b03bed7045/src/models/test-network-organization-registration-form.ts).
This package owns independent pure contracts and has no dependency on that repository.
The participation values were checked against the installed product application
catalog; no original repository URL is asserted without verified provenance.

## Insurance coverage snapshot

`sos-data-utils-ts/insurance-coverage-bundle` projects the stated beneficiary,
insurer, plan and coverage into a FHIR R4 or R5 collection. It checks the
references between those records before export.
`prepareInsuranceCoverageHealthCard` prepares a compact R4 signing input from
the same records. An issuer supplies and authorizes the claims before signing.
Payer balances, PDF files and document download links remain outside this
snapshot. The [CARIN Digital Insurance Card guide](https://hl7.org/fhir/us/insurance-card/)
defines a separate US exchange profile.

## One persistence contract across runtimes

Demo and Test Network execute the same use cases through the canonical
Confidential Storage port. Only the composition root changes adapters:
all-local uses memory, Expo uses SQLite, offline web may use IndexedDB, and
durable deployments explicitly select Firestore or PostgreSQL. Firestore must
not be imported by a Demo route or used to create a parallel Demo model. See
[`CONFIDENTIAL_STORAGE_RUNTIME_PARITY.md`](docs/CONFIDENTIAL_STORAGE_RUNTIME_PARITY.md).

The CH all-local portal profile requires no telephone assistant, web assistant
or Chat service. Those are separate optional channel-integration profiles.
Realtime audio/video uses a dedicated RTC provider; call invitations, terminal
states and unanswered audio attachments are canonical Communications.

Copyright 2026 Connecting Solution & Applications Ltd.
Licensed under the Apache License, Version 2.0; see [`NOTICE`](NOTICE).

Demo portal persistence uses `demo-workspace-scope` to derive a server-owned
namespace from deployment, network, portal family and Demo tenant. The builder
rejects production and mismatched tenants. This namespace prevents storage
overlap; it never authorizes a card, subject relationship or professional role.

## Documentation

The [documentation index](docs/README.md) is the entry point for architecture,
organization and authorization contracts, communication and emergency flows,
interoperability guidance, public notification datasets and release policy.

See [institutional publication projections](docs/PUBLIC_NOTIFICATION_DATASETS_MVP.md#public-catalogue-projection)
for public catalogue and private dissemination mappings.

See [Organization sectors and admission](docs/ORGANIZATION_SECTORS.md) for
sector identifiers and the activities covered by each sector.

## Public source history

The public repository begins from a clean 2026 source snapshot. The retained
[`CHANGELOG.md`](CHANGELOG.md) records package releases without republishing
the former Git push history.

The [Organization subject-Group access](docs/ORGANIZATION_SUBJECT_GROUP_ACCESS.md)
contract defines municipality-managed populations, mobile passenger-transport
groups, read-only verification and emergency ownership.

Exact-recipient patient, authorized-person, explicit-group-member and
emergency-service routing is documented in
[`docs/EXACT_RECIPIENT_EMERGENCY_MESSAGING.md`](docs/EXACT_RECIPIENT_EMERGENCY_MESSAGING.md).

Accepted Encounter handovers can reconcile the future professional audience
without changing historical Communication recipients. See
[`docs/ENCOUNTER_DRIVEN_COMMUNICATION_AUDIENCE.md`](docs/ENCOUNTER_DRIVEN_COMMUNICATION_AUDIENCE.md).

New subject-owned messaging uses separate opaque Groups for emergency updates
and care continuity through
`buildSubjectCommunicationPurposeGroupReference(...)`. The earlier
`buildSubjectCommunicationGroupReference(...)` wire identity remains readable
for compatibility and is not rewritten. Every Group is only an audience
address: active membership, exact recipients, Consent and device delivery are
authorized separately.

FHIR coding review and flat-claim resource graphs are owned and imported
directly from `fhir-data-utils-ts`; this package does not reexport them.

## Blocking local-first release order

First merge and push every validated shared dependency source to `main`. Build
still-unpublished main commits with `npm pack`, install their immutable
tarballs temporarily with `--no-save`, and prove the affected local journey
without skips. Publish only exact validated commits, pin exact registry
versions and lockfiles, repeat the affected local gates, and only then promote
to staging. Never commit `file:`, Git, workspace or vendored dependencies.

Coordinated beta/MVP compatibility points use the immutable manifest and tag
contract in [docs/MVP_SNAPSHOT_RELEASES.md](docs/MVP_SNAPSHOT_RELEASES.md).
Repository-safe fixtures and value-free privacy validation are exported from
`sos-data-utils-ts/repository-privacy`.

Shared synthetic people, role-labelled professional displays, fictional `555`
contacts and readable encounter identifiers are exported from
`sos-data-utils-ts/demo-identities`. The format and concurrency boundary are
documented in
[`docs/DEMO_IDENTITIES_AND_ENCOUNTER_CODES.md`](docs/DEMO_IDENTITIES_AND_ENCOUNTER_CODES.md).

The [multisector jurisdictional identifier contract](docs/JURISDICTIONAL_IDENTIFIER_TYPES.md)
composes governed HL7 person-document base meanings with ISO 3166-1 alpha-2 or
ISO 3166-2 jurisdictions. It keeps each Schema.org identifier type paired with
its value, treats external HL7 NamingSystems as import/export aliases, and
does not rewrite historical identifiers or hashes.

This package owns product-neutral data contracts. It may reuse canonical
vocabulary from lower-level shared utilities, but it has no dependency on a
gateway, application, portal or sector-specific package.

Cross-sector location and subject discovery are available through
`sos-data-utils-ts/location-proximity` and
`sos-data-utils-ts/subject-card-directory`. They expose final neutral names:
Schema.org `Place`, `IndividualProduct` and `Event` remain standard concepts,
while human/animal card-directory discovery remains explicitly separate from
Consent, policy and provider-issued authorization. There are no product
compatibility aliases for these APIs.
See [Location and subject discovery](docs/LOCATION_AND_SUBJECT_DISCOVERY.md)
for the canonical flat-claim, species and authorization boundaries.

The package boundary is maintained in
[docs/SDK_LAYERING.md](docs/SDK_LAYERING.md). This repository defines data
shapes, deterministic builders and validators only. Runtime orchestration,
transport, persistence adapters, application policy and presentation remain
outside this package.

The BFF contract defines capability-based route roots. `/api/profile`,
`/api/subjects`, `/api/cards`, `/api/notifications` and `/api/assistant/*` are
the shared public families; `/api/internal/*` is reserved for authenticated
service-to-service adapters. Product-name prefixes are not public API
surfaces.

Emergency data contracts are defined once in this package. They include the
shared evidence vocabulary, flat Group and ServiceRequest claims, and stable
card-to-Place/vehicle associations. SDKs consume these types and deterministic
builders. Shared runtime-neutral authorization and orchestration belong to
`sos-sdk-core-ts`; gateway calls and product workflows remain outside this data
package.

The current emergency writer stores members only on an enumerated Group and
uses `fhir-data-utils-ts` to create a standard compact-coded ServiceRequest.
The shared `care-emergency-alert-records` subpath validates the idempotent
Appointment-to-Encounter transition, emergency intake/triage correlation,
bounded blood-donation or FHIR SearchParameter public-risk filters, frozen
Group snapshots and fail-closed per-recipient delivery audits. It never stores communication destinations,
WebRTC signaling, TURN credentials or encryption keys.

## Secure text and audio envelopes

`sos-data-utils-ts/secure-message-envelope` owns only the versioned,
runtime-neutral persisted envelope. A text message and an audio message have
the same shape: one AES-256-GCM ciphertext and one independently protected CEK
entry per current ML-KEM recipient. The protected content type distinguishes
`text/plain;charset=utf-8`, `audio/ogg`, or another allowed binary media type;
audio is never converted to text by this layer.

Cryptographic operations belong to `sos-sdk-core-ts`. Runtime packages inject
only a CSPRNG adapter. Adding a new device rewraps the existing CEK for its
ML-KEM public key without decrypting or replacing the stored ciphertext.
Removing a temporary service recipient removes its wrapped CEK entry; business
authorization for changing recipients remains outside this data contract. See
[docs/SECURE_MESSAGE_ENVELOPES.md](docs/SECURE_MESSAGE_ENVELOPES.md).

The shared Task authoring schema uses canonical flat FHIR-like claims from
`gdc-common-utils-ts`. `Task.status` and `Task.intent` are mandatory; display,
correlation and output claims remain optional so the same contract supports
human work items and machine-created asynchronous jobs.

The shared immunization graph keeps international terminology, regional
product text and evidence separate:

```text
Immunization
  ├── Medication (optional product text, lot, expiry, barcode)
  ├── DocumentReference[] (optional PDF/JPEG/PNG evidence)
  └── ImmunizationRecommendation (coverage/due date)
        └── Task[1m, 1w, 1d]
```

`Immunization.date` is administration, while the recommendation uses LOINC
`30980-7` for the due date. Delivery selects the next untried channel only when
it remains enabled by current preferences and Consent; acknowledgement stops
escalation. Channel adapters and secrets belong to services, never this data
package.

## Multichannel forms and permission persistence

Portal, telephone, WhatsApp and chat must render the same JSON Schema Draft
2020-12 form. Channel navigation may change, but required/optional fields may
not. Subject contacts and access grants are deliberately separate:

1. `MULTICHANNEL_RELATED_ENTITY_SCHEMA` collects and persists a selectable
   RelatedEntity/RelatedPerson contact.
2. `MULTICHANNEL_PERMISSION_GRANT_SCHEMA` selects that persisted contact and
   creates Consent.
3. `MULTICHANNEL_PERMISSION_SET_SCHEMA` captures the complete reviewed
   audience, role and data-scope selection before it is expanded into one or
   more contact-bound Consent records.
4. `validateMultichannelPermissionSet(...)` keeps the target data sector,
   recipient organization sector, audience, role and data scope separate. The
   recipient sector is selected before the audience: passenger transport and
   insurance accept only an exact organization or professional, while
   country-wide public-safety access must be enabled by jurisdiction policy.
   Every adapter persists that selection with
   `MultichannelPermissionClaim.RecipientSector` instead of defining a local
   claim key.
   `resolveMultichannelPermissionRoles(...)` also removes administrative roles
   from country audiences before a channel renders them. Together with
   `resolveMultichannelPermissionAudienceKinds(...)`, it supplies the same
   sector- and country-aware audience and role choices to portal, telephone,
   WhatsApp and chat. The
   validator also forbids country-wide administrative access, restricts
   administrative roles to organization billing, and applies human
   IPS/paramedic policy. Clinical
   or emergency-contact access automatically carries the minimum subject
   identity context needed to identify the individual: display/usual name,
   birth date or year, administrative sex when recorded and animal species
   when applicable. That context is read aloud or displayed in the final
   review; it is not hidden as a second permission.
5. `buildRelatedEntityBundle(...)` and `buildPermissionConsentBundle(...)`
   author typed bundles through the shared editors.
6. `buildSubjectPermissionConsentSearchBundle(...)` and
   `readPermissionConsentBundle(...)` perform authoritative readback through
   the shared search shape and importer.

See [docs/MULTICHANNEL_JSON_FORMS.md](docs/MULTICHANNEL_JSON_FORMS.md) for the
beginner-oriented channel boundary and extension rules.

The same guide defines the shared operation registry for individual and legal-
organization onboarding plus Appointment, Immunization, AllergyIntolerance,
MedicationStatement, Observation, Procedure, Condition, DiagnosticReport and
DocumentReference authoring. Portals, telephone, WhatsApp and chat consume the
same required/optional flat-claim schemas and fail-closed validator; channel
YAML never maintains a second field list.

The [clinical typed accessor adoption guide](docs/CLINICAL_TYPED_ACCESSOR_ADOPTION.md)
records which canonical clinical details already survive FHIR conversion and
which optional fields remain to be added to the shared multichannel schema.

The executable IPS roadmap in `ips-resource-coverage` distinguishes the 18
resource types physically present in the official all-sections Bundle from all
28 resource types declared by the IPS Server CapabilityStatement. It
separately marks flat-claim, FHIR-conversion and multichannel-form readiness,
so a planned type cannot be advertised as implemented. FHIR conversion for
Organization, PractitionerRole and Location is available; Practitioner and
the remaining planned resources stay visible in the roadmap. Task has a
shared SOS JSON Schema now; Account is the governed organization-billing
permission target. Schedule and Slot claims/conversion are available in the
neutral FHIR package, while their multichannel editing forms remain deferred. See
[docs/MULTICHANNEL_JSON_FORMS.md](docs/MULTICHANNEL_JSON_FORMS.md).

Subject-card index resolution uses one product-neutral 27-digit preimage:

```text
speciesId7 + first20DigitsOfValidatedCardNumber21
```

The final printed Damm digit is validation only and is excluded. Animal
products provide the animal's NCBI Taxonomy identifier separately from the
printed card. Human-health products use Homo sapiens (`9606`, projected as
`0009606`) implicitly and never display or request species. Only the lowercase
SHA3-256 digest of the 27 ASCII digits may cross the blockchain boundary; it
locates the active index provider and grants no data access.

The neutral reader can classify a resolved animal card and obtain its stable
NCBI Taxonomy coding without importing a sector package. The current card DID
does not embed species: `readAnimalCardFromFlatClaims(...)` requires the
canonical Schema.org taxonomy claim and validates the species-bound checksum.
Terminology enriches labels later and is never required to retain the code identity. See
[Animal-card One Health interoperability](docs/ANIMAL_CARD_ONE_HEALTH_INTEROPERABILITY.md).

The organization-verification contract resolves policy by business sector and
ISO country. The governed CA/US profiles are:

- `animal-care`: immutable form/PDF, existing marketplace organization,
  outbound OTP to its official telephone or the technical controller telephone
  supplied in the application, confirmation by web or telephone, and
  marketplace primary-location evidence;
- `health-care`: immutable form/PDF, existing marketplace organization,
  authenticated representative/controller email, and a numeric code delivered
  to the legal postal address and confirmed only in the authenticated portal.
  The organization remains inactive until that code is confirmed against the
  exact form-PDF hash.

After organization activation, a professional invitation records both employee
email and employee phone. Its initial OTP channel is employee email; this proves
only invitation reachability and remains separate from licence and DCR.

Both use `Organization/_transaction`. `Order/_batch` is used only when a new
host Offer exists; the later licence/DCR activation code is a different secret.
Ungoverned sector/country combinations fail closed. Deployment hostnames and
DID domains are private environment configuration and are never package data.

Organization controllers can publish departments/suborganizations and their
sector-scoped services through `organization-service-catalog`. The JSON:API
entry keeps Schema.org Organization, Place/GeoCoordinates, governed public
images, nested reservable Places and one stable FHIR HealthcareService
projection per offered Service aligned. Multiple independently schedulable
Services and child Places remain inside that department. One
professional Group belongs to one department; the department needs no DID just
to own that Group. Legal document author, professional attester, authenticated
transport actor, department Organization Communication sender and Group
recipient remain distinct.
See [the organization service catalog and emergency communication contract](docs/ORGANIZATION_SERVICE_CATALOG.md).

Operational Encounter and scheduling team membership is descriptive and must
be paired with separate active Consent authority. The shared Test Network
controller bootstrap and the three subject/family journey views are documented
in [organization workflow access](docs/ORGANIZATION_WORKFLOW_ACCESS.md).

All organization-owned resource identities derive from the legal Organization
URN. Department, Service, Place and Schedule append a typed UUID segment; Slot
appends one `<startEpochSeconds>-<endEpochSeconds>` interval segment. The full
URN remains the logical Identifier and its SHA3-256 multibase multihash is the
bounded FHIR `Resource.id`. See
[organization-scoped resource identities](docs/ORGANIZATION_SCOPED_RESOURCE_IDENTITIES.md).

The same catalog surface can publish an installed machine as a Schema.org
`IndividualProduct` and expose only its governed public `Certification`
records. Protected calibration history stays in the separate FHIR
Procedure/DeviceMetric/DocumentReference graph; public certification links to
its independent R5 RegulatedAuthorization.

The shared emergency-professional catalog exposes ISCO-08 claims for police,
firefighters, lifeguards, ambulance/paramedic workers, security guards and
passenger-transport staff. Each descriptor supplies an English fallback and an
i18n key ending at `org.ilo.isco-08.<roleCode>`; Next.js applications keep the
translated nested object in their own locale files. Occupation lookup never
grants access: application policy must still bind the exact actor,
subject, jurisdiction, purpose, section, action and active Consent.

The `prompt-audio` export defines immutable public-prompt descriptors and
localized numeric-code fragment plans shared by telephone, portal, chat,
messaging and Connect ICA. It contains no provider client, credential or
storage adapter. The verification service retains each live code; the audio
plan exposes only a static prefix and independently reusable digit prompts.

## Verify

`GatewaySearchBundleTypes` and `GatewayResourceLifecycleStatuses` in
`gateway-response-contract` describe business wire envelopes and operational
states, not native FHIR bundle types or authorized transitions. The DSP routing
leaf also builds independent version metadata with the existing `2025-1`
compatibility profile, preserving the supplied path without resolving it.

`sos-data-utils-ts/gateway-dataspace-routing` formats relative DSP discovery and
catalog paths from explicit tenant/host context. Incomplete context preserves
the unscoped `/dsp` and metadata-path compatibility defaults. It trims selector
whitespace but preserves supplied slashes and dataset IDs; it is not a URL
validator, endpoint resolver or access check.

`sos-data-utils-ts/gateway-did-profile` composes generic Antifraud DID types
with SOS routing selectors and immutable service fragment/type and DSP metadata
path catalogs. These advertisement values do not resolve endpoints, validate
published DID documents or grant tenant access.

`sos-data-utils-ts/identity-auth-wire-contract` owns the operational identity
action, request-field, DCR metadata, resource and response-type catalogs plus
SMART post-DCR polling literals. The complete frozen profile preserves `token`,
`token-response` and the compatibility `_batch-response`; it does not add
`_token`. Response-entry discriminators remain in `gateway-response-contract`.
These wire constants do not authenticate a caller or grant registration,
licence, clinical or controller authority.

```bash
npm ci
npm run check
```

## Shared Demo care examples

`createPortalDemoCareEntries` from `sos-data-utils-ts/portal-demo-care-fixtures` returns independent flat Appointment, Encounter and Task entries for an authenticated, selected synthetic subject. Supply the subject reference, an idempotent generation-specific ID prefix and the BFF clock. The Task references the Appointment and is due one minute after seeding; the planned Encounter also references that Appointment. These are data fixtures, not persistence, authorization, delivery or gateway clients. Consumers must use the same providers and use cases as their Network workflows.


### Operational content projection

`canonicalizeOperationalClaimsForContentId` from
`sos-data-utils-ts/operational-claim-content` prepares stable JSON for operational
deduplication. Its explicit options default to omitting top-level JSON-LD envelope,
logical identifier and derived version claims. It preserves Status, Entry,
nested identifiers, numeric types, Unicode and significant array order. Own `__proto__` control keys are unsupported and rejected recursively before
projection; ordinary `constructor` and `prototype` data fields remain supported.
It does
not mutate the canonical stored/signed resource or produce a FHIR view or CID.
FHIR owns stable JSON sorting; the CID codec/hash belongs to the independent
Antifraud primitive. Eight read-only original implementation vectors are retained
under `tests/fixtures/operational-claim-content-vectors.json` with their full
source URL and hash provenance; new tests have no original-package dependency.

### Controller-owned identity evidence

`controller-identity-evidence` defines pending private evidence intake for an
already authorized subject controller. Subject, controller and relationship
files share one command and opaque receipt; controller-only and relationship-only
submissions are valid. Server-owned card, account and generation bindings never
come from the command. This is separate from provisional registration and
professional attestation. A pending receipt does not verify identity, sign a
credential or expose file names, content identifiers or external download URLs.

### Explicit gateway profiles

`individual-onboarding` owns subject/controller form mapping and claims-only
PDF references. PDF construction stays in the Node gateway; mapping does not
verify KYC or authorize access. `gateway-transport-values` owns response status
text, URL edge joining and claim namespaces. `gateway-profile-values` contains
the existing entry discriminators, LOINC permission tokens and bounded animal
emergency vocabulary. Runtime identity, consent and scope checks remain required.

For Local Network organization registration, `gateway-transport-contract`
preserves the reviewed application ID and PDF digest in
`verification.applicationProof`. The encrypted, signed transaction carries
that reference to the Gateway for an ICA check and a host admission decision.
The issuer keeps custody of the PDF. Test Network reviewed credentials use
their own transaction fields.

`animal-insurance-consent` is an explicit eligibility profile, separate from
emergency authorization. It retains the existing ODRL IRIs and rejects policy
attachments that disagree with the canonical Consent claims. Native FHIR views
are generated only at the requested adapter boundary.

Typed regression fixtures are available through `clinical-terminology-test-fixtures`,
`hosted-did-test-fixtures`, and the license wire expectations in
`organization-role-license-examples`. Recorded identity values remain independent
of the builders under test. The label fixtures describe response interpretation;
they do not establish Spanish catalogue completeness or grant authority.
