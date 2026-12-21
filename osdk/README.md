<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-6810 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-681-v1`
- **Display Name**: Community Real-Estate Agency Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `isic6810RealEstateAgencyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic6810RealEstateAgencyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 19 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PropertyListing` (PK: `listingId`) — A real-estate listing record for a property being offered for sale or lease, including intake metadata, disclosure checklist status, and listing lifecycle state.
- `ClosingRecord` (PK: `closingId`) — A real-estate closing or title-transfer execution record capturing the final transaction state, settlement details, and regulatory compliance checkpoints.
- `LeaseAgreement` (PK: `leaseId`) — A residential or commercial lease agreement record including tenant identity, lease terms, and tenancy-protection compliance status.
- `RealtorGovernorPolicy` (PK: `policyId`) — A governance policy record issued by the RealtorGovernor actor that constrains Realtor-LLM actions, including KYC thresholds, disclosure requirements, and land-registry source auth
- `LandRegistrySource` (PK: `sourceId`) — A record representing an official land-registry data source used by the Realtor-LLM to validate title-transfer authority and property ownership claims.
- `AuditLedgerEntry` (PK: `entryId`) — An immutable audit trail entry recording a governed action taken by the Realtor-LLM or RealtorGovernor, ensuring transparency and accountability for every real-estate transaction d
