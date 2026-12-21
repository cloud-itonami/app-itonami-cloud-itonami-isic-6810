import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPropertyListing = defineObject({
  apiName: "PropertyListing",
  displayName: "Property Listing",
  pluralDisplayName: "Property Listings",
  description: "A real-estate listing record for a property being offered for sale or lease, including intake metadata, disclosure checklist status, and listing lifecycle state.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    propertyAddress: str(),
    listingType: str(),
    askingPrice: dbl(),
    listedAt: ts(),
    disclosureChecklistComplete: bool(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClosingRecord = defineObject({
  apiName: "ClosingRecord",
  displayName: "Closing Record",
  pluralDisplayName: "Closing Records",
  description: "A real-estate closing or title-transfer execution record capturing the final transaction state, settlement details, and regulatory compliance checkpoints.",
  primaryKeyPropertyApiName: "closingId",
  titlePropertyApiName: "closingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    closingId: str(),
    settlementDate: ts(),
    finalSalePrice: dbl(),
    titleTransferStatus: str(),
    complianceCheckpointsPassed: int(),
    closingActorId: str(),
    listingId: str(),
    sourceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaseAgreement = defineObject({
  apiName: "LeaseAgreement",
  displayName: "Lease Agreement",
  pluralDisplayName: "Lease Agreements",
  description: "A residential or commercial lease agreement record including tenant identity, lease terms, and tenancy-protection compliance status.",
  primaryKeyPropertyApiName: "leaseId",
  titlePropertyApiName: "leaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leaseId: str(),
    tenantName: str(),
    monthlyRent: dbl(),
    leaseStart: ts(),
    leaseEnd: ts(),
    tenancyProtectionVerified: bool(),
    listingId: str(),
    policyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRealtorGovernorPolicy = defineObject({
  apiName: "RealtorGovernorPolicy",
  displayName: "RealtorGovernor Policy",
  pluralDisplayName: "RealtorGovernor Policys",
  description: "A governance policy record issued by the RealtorGovernor actor that constrains Realtor-LLM actions, including KYC thresholds, disclosure requirements, and land-registry source auth",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyCategory: str(),
    thresholdValue: dbl(),
    enforcementLevel: str(),
    effectiveFrom: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandRegistrySource = defineObject({
  apiName: "LandRegistrySource",
  displayName: "Land Registry Source",
  pluralDisplayName: "Land Registry Sources",
  description: "A record representing an official land-registry data source used by the Realtor-LLM to validate title-transfer authority and property ownership claims.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    registryName: str(),
    jurisdictionCode: str(),
    officialAuthority: bool(),
    lastSyncedAt: ts(),
    reliabilityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a governed action taken by the Realtor-LLM or RealtorGovernor, ensuring transparency and accountability for every real-estate transaction d",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actorId: str(),
    actionType: str(),
    targetEntityId: str(),
    recordedAt: ts(),
    governorApproved: bool(),
    policyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingToClosing = defineLink({
  apiName: "listingToClosing",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "closings",
      displayName: "closings",
      pluralDisplayName: "closings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosingRecord,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkListingToLease = defineLink({
  apiName: "listingToLease",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "leases",
      displayName: "leases",
      pluralDisplayName: "leases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseAgreement,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkPolicyToAuditEntry = defineLink({
  apiName: "policyToAuditEntry",
  one: {
    object: objRealtorGovernorPolicy,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkRegistrySourceToClosing = defineLink({
  apiName: "registrySourceToClosing",
  one: {
    object: objLandRegistrySource,
    metadata: {
      apiName: "closings",
      displayName: "closings",
      pluralDisplayName: "closings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosingRecord,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkPolicyToLease = defineLink({
  apiName: "policyToLease",
  one: {
    object: objRealtorGovernorPolicy,
    metadata: {
      apiName: "leases",
      displayName: "leases",
      pluralDisplayName: "leases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseAgreement,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "isic6810RealEstateAgencyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "isic6810RealEstateAgencyGovernedRecords",
      displayName: "isic6810RealEstateAgencyGovernedRecords",
      pluralDisplayName: "isic6810RealEstateAgencyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "isic6810RealEstateAgencyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "isic6810RealEstateAgencyDomainItems",
      displayName: "isic6810RealEstateAgencyDomainItems",
      pluralDisplayName: "isic6810RealEstateAgencyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreatePropertyListing = defineCreateObjectAction({
  objectType: objPropertyListing,
  apiName: "create-property-listing",
  displayName: "Create Property Listing",
  description: "Creates a new property listing record from intake data, triggering the Realtor-LLM disclosure checklist generation and flagging any thin KYC files.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    propertyAddress: reqStr(),
    listingType: reqStr(),
    askingPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteTitleTransfer = defineCreateObjectAction({
  objectType: objClosingRecord,
  apiName: "execute-title-transfer",
  displayName: "Execute Title Transfer",
  description: "Initiates a title-transfer execution against the official land-registry source, validating authority and recording compliance checkpoints.",
  status: "active",
  parameterConfiguration: {
    closingId: reqStr(),
    settlementDate: reqTs(),
    finalSalePrice: reqDbl(),
    titleTransferStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorPolicy = defineCreateObjectAction({
  objectType: objRealtorGovernorPolicy,
  apiName: "approve-governor-policy",
  displayName: "Approve Governor Policy",
  description: "Activates or deactivates a RealtorGovernor policy, controlling which Realtor-LLM actions are permitted under current governance rules.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyCategory: reqStr(),
    thresholdValue: reqDbl(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governed action, its actor, target entity, and governor approval status.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncLandRegistrySource = defineCreateObjectAction({
  objectType: objLandRegistrySource,
  apiName: "sync-land-registry-source",
  displayName: "Sync Land Registry Source",
  description: "Triggers a data synchronization against an official land-registry source, updating the lastSyncedAt timestamp and recomputing the reliability score.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    registryName: reqStr(),
    jurisdictionCode: reqStr(),
    officialAuthority: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
