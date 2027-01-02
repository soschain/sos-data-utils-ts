<!-- Copyright 2026 Connecting Solution & Applications Ltd under the Apache License, Version 2.0. -->
# Changelog

## Unreleased

## 0.8.20 - 2027-01-01

- Define the claims-first Communication registration attachment for one or more confirmed personal DICOM imports.

## 0.8.19 - 2026-12-31

- Define the personal ImagingStudy import routes, exact subject-pinned permission and claims-first DICOM manifest example shared by Gateway and personal clients.
- Preserve percent-encoded subject DID authority ports in personal ImagingStudy grants, while rejecting malformed escapes.

## 0.8.18 - 2026-12-30

- Define a bounded signed incident wearable command for recording one claims-first Observation without supplying grant authority.

- Define signed start and stop commands for incident wearable sharing. The start command keeps its replay identifier separate from the communication receipt, and the stop command carries only the device identifier.

- Define the claims-only Communication batch for linking a wearable to the selected card in a registered incident-device workflow.

- Pin published Antifraud Data Utils 0.9.0 for the institutional publication projections.

- Project internal institutional notices to FHIR CommunicationRequest flat claims using the verified organization's exact employee, member and group references.

- Project authorized public Antifraud publications to FHIR CommunicationRequest flat claims. Preserve the source version separately and project withdrawal as a revoked request.

## 0.8.17 - 2026-12-29

- Preserve the reviewed application identifier and PDF digest in the signed Local Network organization verification contract. Reject mixed Test Network credentials and malformed references.

## 0.8.16 - 2026-12-26

- Define a separate organization workflow capability for reading shared emergency panels during an assigned incident.

- Use FHIR Data Utils 0.8.7 to convert the seven emergency support panel definitions and versioned responses to flat claims. Preserve coded support answers and the references selected for Active Diagnoses.

- Define the tenant-scoped account card directory request with an empty body, so only authenticated identity can select records before device enrollment.

## 0.8.15 - 2026-12-17

- Preserve the canonical HL7 Medicare number (`MC`) in authority-scoped Subject links used for consented chart discovery.

- Bind exact regional whole-blood and plasma notice topics to their corresponding collection service types so publishing and discovery can enforce the same rule.

## 0.8.14 - 2026-12-15

- Preserve the exact FHIR assigning namespace and value in authority-scoped Subject links. These links keep distinct lookup keys from legacy identifiers and from the same identifier issued by another authority.

## 0.8.13 - 2026-12-15

- Preserve HL7 `NI` as a distinct person identifier for jurisdiction-scoped, consented chart discovery.

- Project a donor’s matching AppointmentResponse alongside the appointment’s lifecycle status.

- Remove all calendar slots that overlap a service closure, even when the closure begins or ends between slot boundaries.

- Share exact regional ABO/Rh and plasma topic names between publishers and subscribers.

- Share service appointment acceptance, cancellation, arrival and completion rules using canonical Appointment statuses.

- Add an appointment-viewing workforce grant with organization-scoped read and search authority. Scheduling and booking changes retain their existing management grants. Define onboarding reader defaults for human medical facilities, dental clinics and veterinary clinics.

## 0.8.12 - 2026-12-15

- Encode an explicit private identifier discovery choice for routine or emergency treatment without changing the lookup key.

## 0.8.11 - 2026-12-11

- Build an R4/R5 insurance coverage Bundle from bound beneficiary, insurer,
  plan and coverage records. Prepare the R4 SMART Health Card signing input
  while keeping the exchange projection free of PDF bytes.

## 0.8.10 - 2026-12-06

- Share the read-only Break Glass eligibility rules for human and veterinary responders across gateway and portal adapters.
- Recognize paramedics for human device assignment and expose subject-specific occupation eligibility for human and veterinary care.
- Add the health care assistant to the health care catalogue and Demo workforce. Keep device eligibility separate from clinical authorship.

## 0.8.9 - 2026-12-03

- Apply country-scoped SMART consent in its subdivisions. Keep subdivision
  consent scoped to that exact subdivision.
- Define the incident-device Observation capture and read contract for SOS
  gateways and portals. Capture uses the shared heart-rate claim builder and
  leaves the acting profile and grant to the trusted transport.
  Use one synthetic linked device in the enrollment, capture and withdrawal examples.

- Add shared mobility device profiles with separate interfaces and timed
  links to a person, animal or place.

## 0.8.8 - 2026-11-20

- Share the organization offering picker and veterinary directory categories
  across Professional and Personal.
- Parse printed human card numbers and historical human locators through the
  shared checksum contract.
- Build scoped public offering catalogue URLs alongside existing DSP paths.

- Allow public product and service directory claims for galleries, brand
  identity and subscription plan metadata.

- Add pure licence issue entries with typed owner, subject, contact and invitation
  metadata and email/telephone recipient claims. Preserve purchase/search wire.
- Classify member versus professional seat namespaces independently of catalog
  membership; this classification grants no consent or employment authority.
- Define the `onehealth-care` sector identifier and document the shared
  organization sector catalogue.

## 0.8.6 - Typed shared regression fixtures

- Add shared label-evidence fixtures for English fallback, asserted Spanish text,
  missing language and non-English display. Reuse existing clinical code data.
- Retain independent hosted organization, professional and individual-member DID
  vectors and license lifecycle wire expectations for consumer migrations.
- Include typed fixture tests and their strict no-emit typecheck in the existing
  cumulative test command. No runtime behavior or dependency change.

## 0.8.5

- Align the exact registry owners with FHIR Data 0.8.1 and Antifraud Data 0.4.1, retaining clinical preview dependency coherence and the shared occupation catalog.

- Project pharmacist (2262), pharmacy technician/assistant (3213) and
  administrative assistant (4110) roles from the Antifraud occupation catalog.
  Add three synthetic employee profiles, bringing the catalog to fifteen
  employee profiles with Controller kept separate. Pharmacy discovery is
  restricted to health care; office assistance is available across the existing
  Demo sectors. These additions grant no clinical authorship, emergency health
  access, communication launch or organization administration authority.
- Keep Medical secretary (3344) distinct from Administrative assistant (4110)
  in the public-health profile labels.

## 0.8.4

- Validate the committed registry dependency pin independently of temporary,
  integrity-verified local candidate installations used during release tests.

- Pin Antifraud Data 0.4.0 and FHIR Data 0.8.0 to their verified registry artifacts,
  retaining exact dependency-lock integrity and the existing public contracts.

- Preserve the complete hosted organization DID when parsing professional actors, keeping tenants on one hostname distinct while retaining legacy root identities.

- Own commercial seat purchase/search request metadata, employee batch wire identifiers
  and confidential provenance index names as pure neutral contracts. Preserve
  existing wire values; request construction never grants runtime authority.

- Preserve claims-first subject/controller onboarding and PDF reference contracts
  with neutral Schema.org and FHIR dependencies. Own transport formatting and
  the existing discovery and emergency profile vocabulary.
- Keep the animal-insurance eligibility ODRL contract in an explicit profile
  subpath, preserving its policy IRIs and consent parity checks independently
  of emergency access authority.

- Preserve historical organization authorization URNs alongside the existing
  jurisdiction-qualified CDS contract.
- Preserve organization role-licence and legal-sector ledger identities with
  exact SHA3 profiles, canonical public-alias lookup and strict sector/device
  limits. Keep current active authorization distinct from public identifiers.

- Own hosted identity and Subject lookup contracts with exact historical hash
  bytes, neutral actor parsing, tenant-scoped organization alias binding and
  postal-code binding types. Reuse FHIR identifier codes, neutral encoding and
  existing member routing without moving Node cryptography into Data.

- Add independent scheduling, provenance, claims-only directory, HealthDCAT,
  ISO jurisdiction, payment-provider and signed health-card preparation
  contracts used by the gateway. Reuse the neutral FHIR, cryptography and
  organization-identity owners, retain reviewed wire vectors and explicit
  controller policy, and require an explicit scheduling notification profile.
  Keep veterinary service presentation, marketplace routing, animal insurance
  policy and emergency authority out of these neutral contracts.

- Own the employee, individual controller/member, subject-alias and inter-tenant
  access-contract presentation helpers over neutral Antifraud identity and
  credential contracts and FHIR consent claims, without predecessor imports.
- Preserve credential projections, contact hashes and compact signing bytes;
  keep decoding separate from signatures, current authority and consent policy.
- Add direct/legacy presentation parsing, read-only SMART emergency details,
  activation credential policy and governed deterministic identity examples.

## 0.8.3

- Own the consumed Communication participant query/index helpers and token
  prefixes. Preserve existing normalization, wildcard/date/pagination semantics
  and index order while retaining own `__proto__` filters and preventing
  inherited constructor values from matching or crashing. These pure helpers
  do not authenticate participants or grant access.

- Own the six printed-card identity builders and validators used by Personal:
  species-aware animal checksums, human card numbers and DIDs, and provider
  check digits. Retain existing identifier bytes, leading zeros, whitespace
  rules and the established human/animal port representations.

- Describe completed employee enrollment and its public draft-requester
  identity using the existing stored consumption record. Preserve the stored
  grant format and distinguish invitation expiry from a current PIN session.

- Define correlated permission-request Communication inputs and draft outputs,
  retaining the existing Consent create-request entry type and requiring
  explicit resource and thread identifiers for retries.

- Define the two stored-profile signature commands and their public-only
  result, and retain revision-zero compatibility for sealed wallet sessions.

- Own the compact fifteen-code individual-member application profile and
  two-code personal-access type, composing canonical FHIR descriptors without
  broadening the selection list. Normalize accepted strings explicitly and
  keep membership checks separate from identity, evidence and authorization.

- Own the existing individual-registration `Customer` response discriminator
  as `GatewayResponseEntryTypes.IndividualCustomer`, preserving all prior
  response entries and keeping operational tags separate from ontology types.

## 0.8.2

- Pin verified Antifraud 0.3.3 while retaining all other direct dependency
  versions and the existing FHIR payload.

- Own the complete logical collection IDs and resource/permission-summary
  fan-out mappings with canonical FHIR resource names and unchanged operational
  wire values, including immutable nested arrays and public literal types.

- Own the exact controller workforce mutation and inventory-query codes alongside
  the directory states, retaining their complete public type unions and wire values.

- Own the existing private gateway parameter shape without narrowing configured
  type extensions or changing required value, uniqueness and display fields.
- Publish the three operational gateway response-envelope discriminators as
  immutable data; serialization does not establish successful authorization.
- Expose the complete owned employee directory states without changing the
  existing phone/email DTO wire values or authority.
- Scope jurisdiction-specific integration acceptance to affected flows, while
  retaining mandatory affected regressions and truthful failure reporting.

## 0.8.1

- Pin the verified Antifraud 0.3.2 registry contract alongside the existing
  FHIR 0.7.0 owner without changing other dependency versions.

- Distinguish Group POST/PATCH from governed organization Consent POST/PATCH/PUT.
  Retain the routed inactive-only PATCH and original assignment claims; typing
  does not introduce a document attachment or alter Gateway authorization policy.

- Add a strict controller-owned identity-evidence command, pending opaque receipt
  and frozen upload policy. Allow any distinct subject/controller/relationship
  slots without requiring a subject file; reject browser authority, verification
  flags, private receipt metadata and accessor-backed input. This contract does
  not create a provisional subject or professional creator.

- Preserve existing email recovery record and notification fields alongside a
  separate phone contact/version branch. These storage contracts contain no
  seed, decrypted share or recovery authorization.

- Preserve explicit controller and legal-representative telephone bindings in
  Organization verification transactions alongside the existing email wire.

- Own existing host-registry lifecycle claim keys and distinct status/purge
  readback contracts; retain an optional actual correlated Occupation resource
  ID in workforce inventory without inferring FHIR identity or authority.

- Preserve existing email workforce DTOs while adding an explicit, mutually
  exclusive phone contact branch and the seven-field numeric licence inventory
  summary. Strict consumer fixtures reject mixed/missing contacts and invalid
  count types; these data contracts do not grant employment or capacity.

- Own business search and operational lifecycle wire catalogs plus the existing
  DSP version-metadata shape/builder. Preserve full catalog values, readonly
  metadata types and independent response objects without adding access policy.

- Own deterministic DSP relative-path formatters with the existing tenant/host
  selector precedence and unscoped fallbacks. Preserve wire whitespace/slash
  behavior and explicit dataset IDs without adding URL resolution or authority.

- Own the complete existing DID-service fragment/type and DSP metadata-path
  advertisement profile in gateway-did-profile, preserving seventeen literal
  members and generic Antifraud DID types without adding URL or access policy.

- Own the six identity/auth operation, request, metadata and SMART polling wire
  catalogs with all thirty existing literal members and readonly public types.
  Keep response-entry discriminators separate; constants confer no admission.

- Add an explicit operational flat-claim content projection for deduplication,
  preserving exact canonical UTF-8 against original compatibility vectors while
  keeping canonical FHIR sorting generic. Envelope/identifier/version omissions
  are caller-controlled, top-level only; Status, Entry and nested data remain.
  Reject own prototype-control keys recursively instead of repeating the
  original serializer's silent loss; ordinary data-field names remain supported.


- Own persisted DeviceLicense, DeviceInfo, DeviceBinding and DeviceRestrictions
  contracts with immutable existing user-class, app-type, binding and seat-status
  wire values. Preserve legacy optional fields, owner/contact separation and
  epoch-second timestamps without importing a legacy or OIDC registration model.

## 0.8.0 - 2026-11-15

- Expose the existing pure Organization identity reader for provider-confirmed
  directory rows, preserving canonical UUID/provider/subject and alias validation.

- Own exact ordered Test Network application PDF fields and separate BFF metadata,
  representative and technical-controller contracts. Own seven immutable
  participation-role identifiers without importing product-specific catalogs.
  Exact runtime and strict typed consumer regressions preserve wire values;
  catalog membership does not verify signed evidence or grant authority.

- Reject inherited object-property names in bounded permission-section lookup.

- Own classified Consent editor contracts and operational healthcare permission
  descriptors. Keep the published native Summary URI projection unchanged;
  expose the explicit permission Summary using the existing `LOINC|code` wire profile.
- Project the published FHIR subject-domain catalog, including Dentistry, through
  explicitly bounded permission metadata lookups without claiming workbook parity.
- Own persisted registered-profile/session field contracts and protected-envelope
  types. Stored metadata does not verify credentials or confer runtime authority.

## 0.7.0

- Pin the published Antifraud Data Utilities 0.3.0 and FHIR Data Utilities
  0.7.0 foundations with registry integrity-backed dependency resolution.

- Own the persisted PIN-plus-host profile-secret envelope and scrypt metadata
  contract. Preserve its existing discriminator without a legacy runtime
  dependency; leave cryptographic execution, custody and authority downstream.

- Validate an explicitly Network subject-registration projection directly,
  preserving canonical identity, public alias and Offer while responsibility
  remains pending. Keep Demo URN receipts separate and publish a governed
  synthetic fixture solely for tests/examples.

- Reject human taxonomy and identifiers outside the existing seven-digit animal
  card profile before provisional registration. Preserve supported animal
  taxonomy and the human command without an animal taxonomy field.

- Include dentists in the health-care permission-role policy while retaining
  recipient, subject and country restrictions.
- Define a request-bound individual registration receipt that separates the
  canonical hosted subject DID from its public card alias and checks the actual
  Organization UUID, provider and Offer. Receipt projection grants no authority.

- Define pending subject-document evidence separately from accepted controller
  relationships, trusted verification and signatures. Preserve explicit review
  methods, scanned identifier scopes and the existing three-file, 10 MiB policy.
- Allow absent issued identifiers when recording pending evidence for a child
  or another subject without one; reject incomplete identifiers when supplied.

- Add strict provisional subject registration commands and pending-controller
  receipts, keeping human demographics, animal taxonomy and proposed responsible
  parties separate from accepted ownership, permission or evidence verification.
- Match provisional alternate names to the existing card provider's 80-character
  limit, rejecting longer input before registration rather than truncating at claim.

- Re-export neutral record identity from Antifraud at the existing SOS
  confidential-storage path, preserving its required identifier and public types.
- Own the existing gateway route-sector enum independently of the broader
  service catalogue; preserve namespace typing and serialized values without
  treating a route context as access authority.
- Define the internal SOS communication entry/body projection over Antifraud's
  neutral DIDComm envelope, keeping protocol, entry and FHIR resource layers distinct.
  Preserve the SOS submission Accept preference while importing the neutral
  plaintext media-type identity from Antifraud.
- Define clinical creator bindings, caller-verified alias evidence, separate
  source authors and attesting assignments, and the narrow successor-update
  outcome as SOS profile contracts. Runtime policy stays in the SDK and gateway.
- Own gateway routing and response-entry discriminators and the required
  JSON:API included-resource shape, preserving existing serialized values.
- Import neutral Schema.org identities from Antifraud while preserving the exact
  SOS public field selections, wire values and enumeration order.
- Own deterministic service-capability CSV parsing and serialization, retaining
  historical tokens and extensions without treating advertisements as authority.
- Define the SOS routing DID profile over Antifraud's neutral DID contracts,
  with explicit selector and operation-list metadata instead of untyped extensions.
- Link reviewed compatibility sources to the original GitHub repository and
  source files; state import direction explicitly in the layering guide.
- Own index-friendly undefined-value projection for JSON-shaped records and the
  confidential JWE blob media type. Preserve explicit null/false/zero values and
  own prototype-shaped keys without mutating input records.
- Own explicit job routing, processing states and decoded message/crypto-metadata
  contracts. Preserve issuer, audience and thread fields without treating decoded
  metadata as verification evidence or selecting an execution adapter.
- Own operational HTTP status, method, header and media-type descriptors in the
  existing BFF wire contract, preserving its FHIR JSON media type.
- Own typed batch request, terminal response and correlated error entry views,
  reusing FHIR OperationOutcome diagnostics and the existing SOS batch shape.
- Own portable confidential record, index, provenance and blob-reference data
  contracts. Keep decrypted content explicitly typed and in memory; backend
  selection, encryption and persistence remain SDK runtime responsibilities.
- Expose shared direct and split Person occupation claim keys for interoperable
  directory filters.
- Recognize the HL7-endorsed ISCO OID URI in healthcare role lookup and Consent
  comparison through Antifraud's shared alias guard. Preserve exact occupation
  codes and existing stored values; unknown systems acquire no equivalence.
- Keep default Composition scope sections in the existing compact `LOINC|code`
  wire format while accepting equivalent standard-URI section selectors.
- Own the gateway Composition scope builder and read-only Consent projection in
  SOS Data. Grants contain only requested, actively consented sections for one
  subject; write scopes, unknown filters and repeated query parameters fail closed.
- Accept the ILO page URI used by WHO SMART Base as a comparison alias alongside
  existing reverse-DNS and compact ISCO spellings, without rewriting stored claims.

- Preserve reverse-DNS ISCO coding-system values in SOS role descriptors;
  external interoperability identifiers belong to their specific profiles.

- Own healthcare role-code and family lookup, deriving occupations from
  Antifraud and relationship descriptors from FHIR. Recognize Dentistry, keep
  Controller and personal relationships outside the occupation family, preserve
  selection order and legacy claim tokens, and reject prototype-shaped keys.

- Own neutral gateway routing, polling and organization-verification request
  contracts. Keep public identity bindings, business claims and document evidence
  distinct without selecting transport, admitting an organization or activating it.

- Require trusted resource-instance classification for coded Consent permits.
  Missing or empty classification cannot discard a coded denial or broaden
  emergency-only access to unrelated encounter history.

- Own employee routing-grant/lifecycle contracts and jurisdiction-bound
  authorization URNs. Project sector-eligible professional roles from the
  shared occupation catalog without treating discovery as authority.

- Expose read-only batch type metadata to runtime-neutral Communication readers.

- Replace imports from <https://github.com/Global-DataCare/gdc-common-utils-ts>
  with owned batch, Consent, routing and service
  contracts. Consume clinical vocabulary/canonicalization from FHIR utilities
  and cross-sector occupation/encoding definitions from Antifraud utilities.
- Implement independent card checksums, claims-first batch authoring/readback
  and editable permission templates. Preserve historical wire identifiers
  without requiring their former implementation package.
- Pass all 274 package tests, including direct, emitted-module and transitive
  dependency guards, against validated unpublished foundation archives. Registry
  version promotion and downstream journey validation remain separate gates.


## 0.6.35 - 2026-11-13

- Add the health-care Dentist Demo profile with its canonical occupation and clinical workflow projection. Instantiate organization and service identities per account; display a short Base58 UUID tag while retaining full UUID routing.

- Publish the governed synthetic Dentist Demo Clinic service in ES-MD with human subject kind, explicit Demo labelling, emergency routing and appointment capability. Preserve the veterinary fixture and shared healthcare organization identity.

- Preserve optional canonical RelatedPerson functional roles on member invitations
  and lifecycle transitions. Emergency-contact status can coexist with family or
  caregiver membership without granting controller authority or health-data Consent;
  reject unknown roles and retain an immutable copy of the supplied markers.
- Support telephone member recipients using an E.164 hash and redacted hint,
  with exact authenticated telephone-hash acceptance and existing owner lifecycle
  controls. Preserve legacy email invitations without synthesizing email identities.

## 0.6.34 - 2026-11-12

- Expose an optional trusted service label in the safe Encounter view; persisted flat claims remain unchanged.

- Professional treatment Consent includes emergency treatment within the same actor, role, subject, period and target scope, preserving canonical deny/recipient precedence and exact related-person purposes. Use sector-first synthetic organization labels consistently in contacts and the service directory.

## 0.6.33 - 2026-11-11

- Resolve Demo care timeline labels from shared organization/service metadata without storing display text in canonical Encounter service references or labelling human care as veterinary.

- Export the canonical general Encounter permission section and family/caregiver
  role tokens. These tokens never turn membership or an emergency contact into
  implicit health-data permission.

- Add distinct governed synthetic organization domains and jurisdictions to the
  Demo catalog for country, organization and role Consent matching. Catalog
  selections still grant no real employment, identity or access authority.

- Project the same minimal subject-bound Encounter journey for professional
  and delegated readers, excluding personnel/Group details, diagnoses and
  foreign subjects. Bound writer status choices by both provider policy and
  the current lifecycle; reject nested native state at this flat boundary.

- Share organization-scoped synthetic Encounter service configuration across
  both BFFs, preserving the existing veterinary service and assigning distinct
  emergency, assessment and continuing-care references to each organization.
  The catalog grants no access and does not select a deployment or provider.

- Accept validated generated-card identifiers in the existing member invitation
  contract while retaining explicit delegated-read, family-only and emergency-
  contact access distinctions. Add the shared Encounter mutation readback
  contract and provider-resolved allowed statuses. Cancellation before care
  begins does not manufacture an actual clinical-care period.

- Add the shared Encounter journey/request contracts and deterministic R5
  transition/transfer planner. Preserve exact subject/provider ownership,
  parent-child continuity and an immutable EncounterHistory per changed stage.
  Reject terminal reactivation, malformed times and cross-provider movements;
  persistence and authorization remain responsibilities of the owning adapter.

## 0.6.32 - 2026-11-10

- Add one repository-safe Demo veterinary service directory and a required-country,
  optional-region and service-type search projection. Both portals consume the
  same organization, Place, HealthcareService and professional Group identities.
  Preserve the Encounter service title in the shared care projection so channel
  notices identify the journey instead of displaying a generic resource label.

- Add shared care-resource presentation projections for Appointment, Encounter
  and Task flat claims. Keep persisted claims separate from UI views, preserve
  fields outside the editor, and reject cross-subject updates. This candidate
  is not yet published or wired into the CH portal care providers.

- Add shared subject-bound, generation-ready care fixtures for Appointment, Encounter and Task using canonical flat resource entries and claim constants. Timing is relative to the supplied clock; the reminder declares push and never initiates a telephone call.

## 0.6.30 - 2026-11-09

- Define bounded browser push subscriptions and content-free call update
  notices. Device delivery does not identify a card or grant recipient access.

- Preserve bounded, server-resolved Encounter, subject, recipient-card and
  organization/service/role display context in call Communications. Reject
  incomplete context while retaining compatibility with existing call events.
- Allow the existing contact projection to reference persisted subject IDs
  and an independent BFF-resolved recipient actor instead of fixture IDs only.

## 0.6.29 - 2026-11-07

- Add the canonical RTC terminal-state resolver. Each BFF must distinguish a
  ringing call that timed out (`missed`), was rejected by its recipient
  (`declined`) or was withdrawn by its caller (`cancelled`); an accepted
  `received` call ends as `completed`. This preserves one Communication
  contract across Demo, Test Network, web and future Expo adapters.
- Preserve `cancelled` as a distinct shared conversation call state instead of
  collapsing caller cancellation into the generic `ended` presentation.

- Reserve `0.7.0` for the explicit removal or incompatible replacement of
  deprecated contracts. Releases `0.6.27` and `0.6.28` are additive: they add
  the runtime storage-composition and portal RTC Communication modules without
  changing or deleting existing exports. A future `0.7.0` must include a
  migration guide and executable consumer checks rather than merely
  republishing the same API under a new number.

## 0.6.28 - 2026-11-07

- Define the product-neutral portal call-event contract used identically by
  Personal and Professional: ringing, received, missed and completed states,
  plus optional unanswered audio, are Communication content rather than Chat
  records or RTC-provider state.
- Separate the CH all-local portal, telephone assistant, optional web
  assistant and RTC execution profiles. Calls use a dedicated RTC provider;
  invitations, terminal events and unanswered audio remain Communications.

## 0.6.27 - 2026-11-07

- Define the single Confidential Storage runtime composition shared by Demo,
  Test Network, production web, offline browser and Expo. All-local selects
  memory and Expo selects SQLite; Demo cannot introduce a Firestore-specific
  route, store or use-case model.
- Correct the earlier portal divergence: persistence is selected by runtime
  composition, never by React UI or by a Personal/Professional-only flow. The
  same managers and use-case contracts must run over memory, durable web and
  future Expo SQLite adapters.

## 0.6.26 - 2026-11-06

- Add a fail-closed, non-production Demo workspace scope so portal BFFs and
  channel persistence cannot mix Demo, Test Network, portal-family or tenant
  records. The scope is isolation metadata and grants no actor authority.
- Require trusted login for Demo profiles and add the synthetic animal-tech
  organization used to exercise veterinary and public-safety roles without
  claiming employment, licence or gateway authority.

## 0.6.25 - 2026-11-06

- Project the real FHIR document Communication that performs a subject-index
  mutation into the shared Antifraud service-update conversation entry. No
  synthetic text event or parallel channel record is introduced.

## 0.6.24 - 2026-11-06

- Add the platform-neutral subject-conversation contract and deterministic
  `IMessage`-compatible projection shared by ConnectHealth web and the planned
  SOSChain Expo application. Text, audio, FHIR document, calendar, file and
  call-audit entries retain typed metadata without creating a second message
  store or granting UI-side authority.
- Reuse the Antifraud organization/service index-update event so an EHR, CMS
  or other service appears in its subject conversation with governed portal
  references instead of as an unexplained local index mutation.

## 0.6.23 - 2026-11-05

- Add the reusable SOS clinical-document Smart Health Card contract consumed
  by personal and professional portals. Demo credentials remain explicitly
  unsigned, accept runtime issuer metadata, preserve FHIR document subject and
  author context, and round-trip standard numeric `shc:/` QR chunks without a
  Vet-specific consumer import.

## 0.6.22 - 2026-11-04

- Add normalized ISO 3166-1 `areaServed` coverage to subject-card index
  descriptors. An index cannot advertise card creation until at least one
  country is selected; directory-only legacy advertisements remain readable
  with an empty coverage list.

## 0.6.21 - 2026-11-03

- Define a product-neutral subject-card provider advertisement with a stable
  sector index DID
  identity, supported subject kinds, directory/create/import operations and a
  canonical public tenant route. Creation advertisements require the public
  nine-digit provider namespace while credentials remain outside the contract.
  Creation metadata keeps the ICA-assigned `country3 + region2 + provider4`
  code separate from the sector index DID and its public card DID host.
- Centralize the governed non-operational human and animal sector-index DIDs,
  provider namespace and card DID host so package, portal and browser tests do
  not repeat identity literals.

## 0.6.20 - 2026-10-27

- Export the typed Personal household and Professional emergency Demo fixtures
  once for reuse by portals, SDKs and gateways. Compose clinical encounter
  state from the neutral FHIR fixture instead of repeating portal literals.
- Add Researcher as the eleventh Professional Demo profile, confined to
  governed research workflows without card, clinical or emergency authority.
- Export the typed Personal Demo member invitation lifecycle, including fixed
  role-to-access projections, verified invitee acceptance, owner-only
  suspension/reactivation/revocation and terminal revocation. Reuse governed
  safe example emails instead of portal-local literals.

## 0.6.19 - 2026-10-27

- Define one shared portal shell across production, Test Network and Demo,
  with explicit production, test-network and mock ledger adapters.
- Publish four stable synthetic sector organizations and the ten-profile
  Professional Demo capability matrix, including negative authorization for
  administrative, assistant and public-safety profiles.
- Add the shared policy for identifier-free public clinical statistics across
  human and animal sectors. Keep automatic qualified-professional publication
  at certification separate from both later individual reporting of verified
  professional-origin records and code-only individual self-reports for
  epidemic and pandemic surveillance.

## 0.6.17 - 2026-10-22

- Read historical NCBI OBO taxonomy claims from either the HTTP or HTTPS URI
  form and from a single-value projection while retaining the HTTP form for
  canonical writes. No species is inferred from a card identifier.

## 0.6.16 - 2026-10-22

- Add executable public notification dataset, Markdown composition, bounded
  image/PDF attachment and subscriber-side delivery-decision contracts for the
  public alert MVP, including simple dog/cat blood-donation datasets, while
  keeping addressed care-transition authority separate.
- Add an explicit read-only migration for checksum-valid historical animal
  card DIDs. It requires the stored NCBI taxonomy claim, derives the current
  species-bound identifier and remains unavailable to new-write validation.

## 0.6.14 - 2026-10-20

- Allow a governed animal-card directory entry to identify either UNID or
  VetChain as its index provider while preserving taxonomy, checksum and
  relationship validation.
- Define product-neutral public BFF route roots for profile, subjects, cards,
  notifications and assistants so separate portal, telephone and chat hosts can
  share one versioned operation contract.
- Document the review-stage public notification dataset MVP for blood and
  plasma donation, veterinary and public-health topics, including publisher
  authority, subscriber-side exclusions and multichannel parity.

## 0.6.13 - 2026-10-16

- Add the shared SOS GW application identity normalizer so every portal BFF
  derives the same reverse-DNS `AppId` and version headers from its stable URL.
- Parse only the species-bound VetChain animal DID and reject split 5+16 paths
  instead of normalizing them.

- Limit the shared SOSChain professional Demo catalog to health care, animal
  care, animal shelter and public safety. Reuse the governed veterinarian,
  veterinary-assistant and receptionist occupations for animal shelters while
  keeping research absent and every selector explicitly non-authorizing.
- Add the 2026 development-owner notice and re-establish the public repository
  from a clean source snapshot while
  retaining this changelog as the package release record.

- Consume the product-neutral HL7 v2-0203 identifier catalog from
  `fhir-data-utils-ts` instead of duplicating its codes locally. Extend the
  jurisdictional SOS profile to citizenship cards, health cards, member and
  subscriber numbers, donor records and patient identifiers.
- Remove downstream product and repository references from maintained shared
  package narratives, replace the consumer matrix with a neutral ownership
  boundary, and enforce that boundary with an executable documentation test.

## 0.6.12 - 2026-10-12

- Scope subject registration to one exact Organization or Department and keep
  exact subject-Group membership management in a separate filtered Consent.
- Remove the unfiltered `Patient.c` and `Group.u` workflow capabilities so
  employee assignment cannot implicitly grant clinical read or broad Group
  mutation.

## 0.6.11 - 2026-10-11

- Add the runtime-neutral confidential profile-index contact normalization,
  canonical HMAC lookup message, and versioned `HMAC-SHA-256` locator contract
  shared by portal, telephone and native channels.

## 0.6.10 - 2026-10-10

- Replace the invented `org.unid.role|researcher` permission claim with the
  standardized animal/life-science occupation `ISCO-08|2131` so every channel
  persists and presents the same governed research-professional code.

- Add a claims-first organization subject-Group contract for separately
  governed membership management and read-only passenger-transport
  immunization verification. Group membership remains descriptive and every
  Consent is authored and read through the shared Bundle APIs.
- Add separate stable subject communication Group references for emergency
  updates and care continuity. Preserve the historical subject-access Group
  reference unchanged for compatibility; no Group reference grants membership,
  Consent or delivery authority.

## 0.6.9 - 2026-10-05

- Add the Test Network `clinical-contribution` workflow Group with the exact
  multisector `Subject/Composition.cuds` capability, keeping clinical read,
  attestation, index projection and delivery outside that membership.

## 0.6.8 - 2026-10-05

- Bind every organization workflow Consent to its exact governed FHIR Group
  through `Consent.sourceReference`, while keeping Group membership descriptive
  and the active Consent as the separately revocable authority.

## 0.6.7 - 2026-10-05

- Add the Test Network organization-controller assignment plan for a verified
  employee owned by another account. The controller still assigns only the
  exact server-resolved `PractitionerRole`; Group membership remains
  descriptive and the separate active Consent carries workflow authority.

## 0.6.6 - 2026-10-04

- Add the Test Network organization-controller self-assignment plan for
  Encounter and scheduling operation Groups. Group membership remains
  descriptive; a separate active Consent carries the exact Encounter,
  EncounterHistory, Appointment, Schedule or Slot capability.
  Preserve the selected member profile's governed role instead of rewriting
  every controller-authorized assignment to `RESPRSN`.
- Add exact subject-controller Consent plans for a RelatedPerson to read only
  the current Encounter, all open Encounters, or the complete Encounter and
  EncounterHistory journey. Subject Group membership remains non-authorizing.

## 0.6.5 - 2026-10-04

- Add an Encounter-driven emergency-channel audience reconciler for permanent
  handover, temporary service visits and return movements. It validates exact
  HealthcareService Group assignments, preserves historical Communication
  recipients and emits a family-safe journey event without membership or
  transport state.

- Add the exact-recipient Communication delivery contract for patient-only,
  authorized-person, explicit-group-member and emergency-service messages.
  Bind every delivery to one profile-device or service endpoint, forbid
  implicit fan-out, expand explicit current/selected/all-authorized device
  snapshots into independent routes, calculate the shortest applicable content
  lifetime and retain content-free audit metadata after cooperating-client
  deletion.

## 0.6.4 - 2026-10-04

- Add the stable opaque FHIR `Group` reference builder shared by personal and
  professional communications, so controller/caregiver recipients are never
  replaced by per-device identities in the canonical message.

## 0.6.3 - 2026-10-04

- Add the governed ISCO-08 insurance-clerk occupation to animal and health
  insurance demo permission selectors.
- Add the non-authorizing researcher role to animal/health care, laboratory
  and public-health recipient selectors.
- Add the governed `public-health` recipient sector for municipal police,
  firefighters, lifeguards and paramedics, while retaining `public-safety` as
  a compatibility sector.
- Distinguish ISCO-08 flight attendants (`5111`) from airline ground clerks
  (`4221`) in the shared passenger-transport role catalogue.
- Make the multichannel JSON Schema the single clinical form contract used by
  portal, voice, chat and WhatsApp adapters. Add reusable helpers that validate
  schema values, create canonical flat claims through `BundleEditor`, and
  restore the same values from authoritative `BundleReader` readback.
- Cover every claim exposed by the minimum IPS editors, keep profile-specific
  Observation categories separate, preserve update `ifMatch`, filter unknown
  claims from forms and accept both FHIR date and dateTime precision for an
  immunization administration time.

## 0.6.2 - 2026-10-02

- Enable the non-authorizing SOSChain demo catalog for doctor, nurse,
  paramedic, firefighter, lifeguard and police profiles. Add the public-safety
  Emergency response context while keeping every selected role, sector and
  department as presentation only.

- Pin `fhir-data-utils-ts@0.6.3` so the reusable encounter demo identities use
  the published FHIR instant and exported `*.data.ts` fixture contracts.
- Add the shared SOSChain Personal, Partner, Test Network and Demo access-mode
  catalog plus non-authorizing human-care and animal-care demo profiles.

- Add one reusable cross-channel demo identity catalog with `Doe` individuals,
  role-labelled professionals, fictional `555` contacts and readable encounter
  business identifiers. Preserve the original FHIR instant and require atomic
  provider allocation plus assigner-and-subject readback for same-second
  collisions.
- Remove the `VISA` input alias; jurisdictional identifier readers and writers
  now accept only the canonical HL7 `VS` base code.
- Publish the final location, subject-directory and animal-card ownership
  guide with the package; no product compatibility aliases are retained.
- Rename the shared emergency Group and ServiceRequest API to neutral final
  names; no SOSChain-prefixed exports remain.

- Move the cross-sector Schema.org Place, IndividualProduct, proximity Event
  and emergency-recipient contracts out of UHC into this shared data layer.
  The public API uses neutral final names and exposes no temporary Device or
  SOSChain-prefixed compatibility aliases.
- Add the shared human/animal subject-card directory contract. It validates
  the species-bound animal card with its explicit NCBI Taxonomy identifier,
  keeps directory discovery separate from authorization, and rejects removed
  `family-member` and `employee` relationship aliases.
- Remove the temporary FHIR reexport subpaths and SOSChain-prefixed emergency
  evidence aliases. Consumers must import each contract from its single owner.
- Add the shared species-bound parser for visible animal-card numbers so SOS
  and human-health surfaces can recognize an animal without importing Vet.

## 0.5.1 - 2026-09-29

- Pin `fhir-data-utils-ts@0.6.0` so SOS, Vet and UHC share the canonical
  Communication Bundle validators and Appointment/DocumentReference
  projection tools without moving high-level editor sessions into the data
  package.

## 0.5.0 - 2026-09-29

- Add the shared legal-Organization-rooted URN hierarchy for department,
  service, place, schedule and slot identities. Slot identity uses one
  second-precision `<startEpochSeconds>-<endEpochSeconds>` segment; the exact
  URN remains the logical Identifier and a SHA3-256 base58btc multihash becomes
  the bounded FHIR `Resource.id`.

- Add a governed Schema.org `IndividualProduct` equipment catalog entry with
  installation relationships and public `Certification` metadata linked to
  independent R5 RegulatedAuthorization records. Keep protected calibration
  evidence outside the marketplace entry.

- Preserve one independently schedulable FHIR HealthcareService reference per
  offered Schema.org Service instead of collapsing a department's services
  into one aggregate relationship. Permit distinct Locations to clone public
  coordinates and images while retaining separate operational identities.
- Mark Schedule and Slot flat claims and R5 conversion as available while
  keeping their multichannel editing schemas explicitly deferred.
- Add nested Schema.org Place capacity through `containedInPlace`, allowing
  cloned coordinates/media with distinct reservable identities while keeping
  equipment outside Place and Service models.
- Add One Health animal-card reading from canonical Schema.org flat claims.
  SOS channels now obtain the stable NCBI Taxonomy coding and validate the
  species-bound card checksum without importing Vet packages, inferring species
  from identifier digits or depending on online terminology labels.
- Add the shared multisector jurisdictional identifier contract for `NN`,
  `DL`, `JHN`, `PPN`, `PRC`, `WP`, `SP`, `VS`, `VP`, `TPR` and the
  data-space `BN` extension, using ISO 3166-1 alpha-2 or ISO 3166-2 suffixes
  while preserving exact HL7 provenance. Keep `UUID` and `OID` as separate
  technical types, preserve `EN` and `TAX` as distinct HL7 organization
  types, leave country-specific PPN/DLN NamingSystem conversion to FHIR
  adapters, and prohibit silent rewrites of historical identity hashes.
- Make recipient-role resolution audience-aware so country-wide permission
  forms never offer administrative roles that validation must reject.
- Added the shared `Consent.recipient-sector` claim key so portal, telephone,
  chat and messaging adapters persist the same recipient-sector dimension.

## 0.4.6 - 2026-09-29

- Separate the protected data sector from the recipient organization sector
  in the shared multichannel permission form, with sector- and
  jurisdiction-aware role resolution and fail-closed audience choices for
  public safety, passenger transport and insurance.
- Export the recipient-sector audience-choice resolver so graphical and
  conversational channels render the same country, organization and exact
  professional choices.

- Add the shared fail-closed mapping from `public-safety` and
  `passenger-transport` Organizations to the animal-care and health-care data
  channels they may request. The mapping never replaces employee-role policy,
  exact-subject SMART authorization or active Consent.

- Document the coordinated SOS/Vet/UHC adoption boundary for typed clinical
  Bundle accessors and defer optional portal/assistant fields until their
  shared multichannel form release instead of forcing unrelated dependency
  updates.

## 0.4.5 - 2026-09-28

- Model each department/suborganization as the canonical Schema.org/FHIR
  Organization with one department-level HealthcareService projection and any
  number of offered Services, rather than assigning a HealthcareService
  identity to every individual offer.
- Require professional outbound Communication to use the department
  Organization as its FHIR sender while preserving the authenticated
  professional/device as an independent transport actor and the professional
  Group solely as the inbound queue.

## 0.4.4 - 2026-09-27

- Add the shared minimum subject-demographics scope automatically to clinical
  and emergency-contact permissions, while keeping it visible in the final
  multichannel review and separate from unrelated scheduling or billing data.

- Add the cross-sector JSON:API/Schema.org department service catalog with
  versioned jurisdiction/sector types, LOINC `additionalType`,
  HealthcareService relationships, Place coordinates and governed public
  PNG/JPEG media while excluding private official-address evidence.
- Bind each professional Group to exactly one department and document that the
  department needs no DID merely to own the Group or service.
- Separate legal Organization document author, PractitionerRole attester,
  authenticated transport actor, actual Communication sender and Group reply
  recipient; require emergency triage ownership to be a Group.

## 0.4.3 - 2026-09-27

- Canonicalize frozen emergency and alert cohort identifiers as searchable
  FHIR `system|value` tokens under the shared SOSChain naming system.

- Govern FHIR `Account` as the shared billing resource target for
  organization-scoped multichannel administrative permissions.

- Add the channel-neutral permission-set JSON Schema and fail-closed policy
  validator used by portal, telephone, chat and messaging adapters. Keep
  audience, role and data scope independent; forbid country-wide
  administrative grants, restrict administrative roles to organization
  billing, and require jurisdiction-enabled paramedics plus explicit IPS
  section selection for human clinical access.

- Complete the shared standard FHIR Task status catalog needed by responder
  triage, including received, accepted, rejected, ready, on-hold and
  entered-in-error without introducing product-specific workflow claims.

## 0.4.2 - 2026-09-27

- Require one version change only after grouped changes are merged and tested,
  and preserve every exact published version on an immutable stable branch.

- Add the provider-neutral immutable prompt-audio descriptor and localized
  numeric-code fragment planner shared by Vet, UHC, SOSChain and Connect ICA.
  Live OTPs remain verification-service state and are never emitted as one
  cacheable phrase.

- Make the release order executable: full local Vet portal, phone service,
  chatbot or other supported channel -> BFF/service -> SDK -> GW VET proof
  without skips, merge/push source to main, publish exact npm commits, pin
  registry versions, and only then promote to staging.

## 0.4.1 - 2026-09-26

- Allow resilient emergency intake to target either a HealthcareService or its
  owning Organization.
- Generalize governed alerts beyond blood donation with explicit public-risk
  campaigns and server-authorized FHIR SearchParameter eligibility criteria,
  while retaining required donor-specific blood-group and interval filters.

## 0.4.0 - 2026-09-26

- Index the shared ownership and lifecycle boundaries for Encounter care
  continuity, resilient emergency ServiceRequest intake and governed
  donation/public-risk alerts before the VetChain proving implementation.
- Replace the historical emergency ServiceRequest split-code and copied-member
  claims with the canonical `fhir-data-utils-ts` compact-code entry and an
  enumerated Group that exclusively owns its members.
- Add validated shared records for Appointment-to-Encounter transitions,
  emergency request/triage correlation, donor campaign filters, frozen cohort
  snapshots and fail-closed per-recipient delivery audits.
- Pin `fhir-data-utils-ts@0.3.7` and consume its canonical DocumentReference
  claim catalog.

## 0.3.9 - 2026-09-25

- Add the versioned multi-recipient ML-KEM secure-message envelope shared by
  written and binary-audio messages: one authenticated ciphertext, protected
  content type and one independently wrapped CEK entry per current recipient.
- Add fail-closed validation for malformed envelopes, unsupported algorithms,
  empty recipient lists and duplicate recipient key identifiers without
  adding cryptographic runtime behavior to the data package.

## 0.3.8 - 2026-09-24

- Add the shared ISCO-08 catalog for emergency, public-safety and passenger-
  transport occupations. Export stable claims, English fallback labels and
  nested-object i18n keys ending at `org.ilo.isco-08.<roleCode>`; product
  authorization remains subject/Consent/purpose/section/action specific.

- Clarify that `sos-sdk-core-ts` and `sos-sdk-node-ts` are shared,
  product-neutral layers at the same architectural level for SOSChain, Vet and
  UHC, while each product keeps its own core/Node specialization and
  SOSChain-only behavior remains an explicit optional boundary.
- Add one fail-closed JSON Schema registry for individual and legal-
  organization onboarding plus the clinical operations exposed by portal,
  telephone, WhatsApp and chat. Preserve Composition subject/author/attester
  boundaries, validate create/update and draft/confirmed state, and map only
  validated values to canonical flat claims.
- Migrate the product-neutral Schema.org organization, person and action claim
  names needed by new onboarding code into `sos-data-utils-ts`, leaving frozen
  `gdc-*` packages unchanged.
- Consume the published `fhir-data-utils-ts@0.3.1` canonical claim exports so
  schemas do not duplicate FHIR claim literals.
- Add Task to the shared JSON Schema registry and an executable coverage
  inventory for all 28 IPS CapabilityStatement resource types plus Location,
  Appointment, Task and Communication. Track claims, FHIR conversion and form
  readiness independently; keep Schedule and Slot explicitly deferred.

- Add channel-neutral JSON Schema 2020-12 forms for RelatedEntity contacts and
  permission grants, plus typed BundleEditor authoring, shared FHIR
  Communication search construction, BundleReader/importer readback and
  fail-closed required-field validation for portal, telephone, WhatsApp and
  chat consumers.

## 0.3.7 - 2026-09-22

- Add the shared index, personal-backup and digital-twin service-offering
  roles, with `DocumentReference` as the primary personal-backup capability
  and optional `ImagingStudy` and `Binary` content capabilities.

- Consume `fhir-data-utils-ts@0.2.4` so SOS, VET and UHC share the restored
  parent-owned `Observation.has-member` graph, independently indexable reduced
  components and native FHIR `Observation.component[]` reconstruction.
- Pin the validated neutral FHIR flat-claim and Observation base at
  `fhir-data-utils-ts@0.2.3` so clean consumer installs do not require the
  unpublished historical package.
- Add governed synthetic legal-organization name and nine-digit business
  number fixtures so consumers never repeat operational organization data in
  tests, examples or local browser configurations.
- Reexport the exact neutral flat-claim coding-review implementation and
  package-owned examples from `fhir-data-utils-ts`, without creating a
  SOSChain-specific contract or duplicated literals.

- Add the shared claims-first Immunization graph for human and animal channels,
  including a WHO ATC influenza fixture for UHC without a commercial product
  lookup.

- Create recommendation-linked immunization reminder Tasks at one month, one
  week and one day before coverage ends, with ordered multichannel candidates
  that dispatch must filter by current preference, Consent and acknowledgement.
  Export the deterministic next-channel selector so an acknowledged reminder
  stops and an unopened or unanswered reminder advances only to an allowed,
  preferred and not-yet-attempted channel.

- Add the shared professional role-and-jurisdiction evaluator. Country grants
  cover their ISO 3166-2 subdivisions; subdivision grants remain exact, and
  inactive, expired, wrong-role or wrong-jurisdiction access fails closed.

- Add product-neutral clinical terminology systems, source scopes, candidate
  contracts and deterministic human/animal fixtures for SOS, Vet, UHC and the
  terminology service.

- Reexport flat-claim resource graphs from the new dependency-neutral
  `fhir-data-utils-ts`; existing SOS import paths remain compatible.

## 0.3.4

- Add governed synthetic repository examples and a privacy validator that
  rejects personal workstation paths, ungoverned telephone examples,
  operational domains and values supplied by an ignored local denylist.
- Keep violation output value-free so a CI or pre-push report does not repeat
  the private datum it detected.

## 0.3.3

- Make the main-before-publish local-first release order canonical in the package README, synchronization guide, layering guide and repository skills.

## 0.3.2

- Add neutral emergency-evidence names and retain the older `Soschain*` names
  as deprecated references to the same immutable contracts.
- Define the canonical two-layer shared architecture:
  `sos-data-utils-ts` for deterministic contracts and `sos-sdk-core-ts` for
  runtime-neutral orchestration consumed by Vet, UHC and SOSChain runtimes.

## 0.3.1

- Add the product-neutral flat-claims resource graph with parent-owned
  `<ResourceType>.contained-reference-list` links and graph identity kept
  separate from clinical `identifier`.
- Add reusable PDF/JPG/PNG `DocumentReference` entries, XHTML/language
  narrative claims and legacy containment-flag normalization without emitting
  `is-contained` or `contained-parent-reference` on new writes.

## 0.3.0

- Own the reusable emergency evidence vocabulary, flat emergency Group and
  ServiceRequest claims, and card-to-Place/vehicle association contracts.
- Allow SOS, Vet and UHC SDKs to consume one deterministic data layer while
  keeping authorization and orchestration in their respective SDKs.

## 0.2.3

- Add the verified technical-controller telephone as a governed veterinary
  alternative to the official marketplace telephone.
- Make the human-health production activation gate explicit: the organization
  remains inactive until its postal code is confirmed against the immutable
  form-PDF hash.
- Define the shared professional-invitation OTP contract: both employee email
  and phone are required, initial delivery uses email, organization activation
  is required first, and DCR stays separate.

## 0.2.2

- Add the product-neutral `speciesId7 + cardNumber20` preimage and lowercase
  SHA3-256 asset-id builder shared by human and animal subject cards.
- Bind human cards implicitly to NCBI Taxonomy `9606` as `0009606`, without
  displaying species or asking a person for it.
- Keep species outside every printed 21-digit card and exclude its final Damm
  check digit from blockchain identity material.

## 0.2.1

- Add the shared product-neutral Task artifact schema backed by canonical flat
  FHIR-like claims from `gdc-common-utils-ts`.
- Require standard `Task.status` and `Task.intent` instead of making a UI
  display label mandatory for machine-created jobs.

## 0.2.0

- Add the shared sector-and-country organization-verification policy for
  Canadian and US veterinary and human-health organizations.
- Keep veterinary official-marketplace-phone OTP confirmation distinct from
  human-health authenticated-email plus postal-code verification.
- Keep production hostnames outside the public package contract; deployments
  supply them through private environment configuration.
- Require legal organizations to use `Organization/_transaction` and keep any
  later DCR activation code separate from verification challenges.

## 0.1.0

- Add the dependency-free shared BFF API-layer contract.
- Require capability-based public assistant routes and keep internal routes
  explicitly separate.
- Reject product-name public API prefixes by construction.
