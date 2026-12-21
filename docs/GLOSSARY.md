# SOSChain glossary

Use these definitions across Personal, Professional, the Gateway and the SDKs. The implementation and the environment determine which features are available.

| Term | Meaning |
| --- | --- |
| Account | The identity used to sign in to a portal. One account may be authorized to use multiple cards or profiles. |
| Adapter | The part of the software that connects a common operation to a particular storage or service. For example, memory and a database can implement the same storage contract. |
| Audit evidence | A dated result or record tied to a specific version and environment. A requirement may need several pieces of evidence before it is verified. |
| BFF | A backend for the frontend. It receives requests from a portal and checks the account, permissions and context before calling data or service providers. |
| Card | The portal's entry for an individual. It identifies the individual and provides the starting point for authorized access to related services and information. |
| Clinical terminology | Standard codes and names for clinical concepts such as a test, measurement or diagnosis. |
| Consent | A recorded permission with a scope, such as who may access specific information and for what purpose. |
| Controller | A role authorized to act for a particular individual or organization within defined permissions. The scope depends on the verified relationship and the operation. |
| DID | A decentralized identifier used to identify an individual, organization, service or device. Its associated information can identify public keys used for verification. |
| Endpoint | An operation exposed by a service, usually identified by an address, path and HTTP method. |
| FHIR | Fast Healthcare Interoperability Resources, an HL7 standard for exchanging health information. |
| Firebase Auth | An identity service that authenticates an account. Firestore is a separate database service. |
| Gateway | The service through which an authorized portal or client reaches a provider's index and supported operations. |
| Index provider | The organization operating the service that holds the authoritative index for its hosted individuals. The index supports locating records and services within the caller's permissions. |
| IndexedDB | A database inside a browser profile. An application can use it for specific device-local functions. |
| Key management service (KMS) | A service that protects cryptographic keys and controls authorized use of those keys. |
| Local Demo | A synthetic environment on a developer machine. The portals can use memory storage and local identity fixtures through their backend services. |
| Offline-first | A design in which selected functions work using data held on the device and can later communicate with a service when connectivity returns. Each supported offline operation needs its own storage and synchronization guarantees. |
| On-device model | A model that is loaded and runs on the user's device for a supported operation. A server or cloud model runs off the device. |
| OWASP ASVS | A versioned list of application security requirements used to plan verification and record results. |
| PIN | A code the user enters to unlock a protected profile or wallet operation. Its purpose and lifetime differ from the account sign-in session. |
| SDK | A software development kit that gives applications a supported way to call shared operations and services. |
| SOC 2 | An independent examination and report on a service organization's controls against selected AICPA Trust Services Criteria. |
| Tenant | A distinct administrative and data boundary on a service shared by multiple organizations or environments. |
| Test Network | A governed non-production network used to validate supported journeys with real service boundaries and synthetic identities or records. |
| Wallet | Software that uses protected keys to identify a profile or device, sign authorized operations and manage credentials. Its custody depends on the platform and enrollment flow. |
