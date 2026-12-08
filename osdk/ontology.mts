// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-cloud-itonami-isic-6810
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: blueprint.edn (namespace: itonami.blueprint)
export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiBlueprintId: string, // :itonami.blueprint/id
    itonamiBlueprintName: string, // :itonami.blueprint/name
    itonamiBlueprintIsicRev5: string, // :itonami.blueprint/isic-rev5
    itonamiBlueprintDomain: string, // :itonami.blueprint/domain
    itonamiBlueprintLicense: string, // :itonami.blueprint/license
    itonamiBlueprintSocialImpact: string, // :itonami.blueprint/social-impact
    itonamiBlueprintGovernor: string, // :itonami.blueprint/governor
    itonamiBlueprintRequiredTechnologies: string, // :itonami.blueprint/required-technologies
    itonamiBlueprintOptionalTechnologies: string, // :itonami.blueprint/optional-technologies
    itonamiBlueprintStatus: string, // :itonami.blueprint/status
    itonamiBlueprintRobotics: boolean, // :itonami.blueprint/robotics
    itonamiBlueprintMaturity: string, // :itonami.blueprint/maturity
  },
});

// Source: kotoba.app.edn (namespace: kotoba.app)
export const objKotobaAppRecord = defineObject({
  apiName: "KotobaAppRecord",
  displayName: "KotobaApp Record",
  pluralDisplayName: "KotobaApp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kotobaAppId: string, // :kotoba.app/id
    kotobaAppKind: string, // :kotoba.app/kind
    kotobaAppBundleCid: string, // :kotoba.app/bundle-cid
    kotobaAppEmbedUrl: string, // :kotoba.app/embed-url
    published: string, // :published
  },
});

// Source: hermes/profiles/itonami-fudosan-donyu/itonami.edn (namespace: agent)
export const objItonamiFudosanDonyuItonamiRecord = defineObject({
  apiName: "ItonamiFudosanDonyuItonamiRecord",
  displayName: "ItonamiFudosanDonyuItonami Record",
  pluralDisplayName: "ItonamiFudosanDonyuItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    agentKind: string, // :agent/kind
    authority: string, // :authority
    awaiBusiness: string, // :awai/business
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    ids: string, // :ids
    inference: string, // :inference
    invocation: string, // :invocation
    itonamiSchema: string, // :itonami/schema
    orgGithub: string, // :org/github
    orgPath: string, // :org/path
    orgUnit: string, // :org/unit
    orgWorld: string, // :org/world
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: hermes/profiles/itonami-fudosan-donyu/itonami.edn (namespace: :capabilities)
export const objItonamiFudosanDonyuItonamiCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanDonyuItonamiCapabilitiesItem",
  displayName: "ItonamiFudosanDonyuItonami :capabilities Item",
  pluralDisplayName: "ItonamiFudosanDonyuItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-donyu/yakuwari.edn (namespace: yakuwari)
export const objItonamiFudosanDonyuYakuwariRecord = defineObject({
  apiName: "ItonamiFudosanDonyuYakuwariRecord",
  displayName: "ItonamiFudosanDonyuYakuwari Record",
  pluralDisplayName: "ItonamiFudosanDonyuYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/itonami-fudosan-donyu/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiFudosanDonyuYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiFudosanDonyuYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-donyu/yakuwari.edn (namespace: :yakuwari/runners)
export const objItonamiFudosanDonyuYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ItonamiFudosanDonyuYakuwariYakuwariRunnersItem",
  displayName: "ItonamiFudosanDonyuYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ItonamiFudosanDonyuYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/itonami-fudosan-eigyo/itonami.edn (namespace: agent)
export const objItonamiFudosanEigyoItonamiRecord = defineObject({
  apiName: "ItonamiFudosanEigyoItonamiRecord",
  displayName: "ItonamiFudosanEigyoItonami Record",
  pluralDisplayName: "ItonamiFudosanEigyoItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    agentKind: string, // :agent/kind
    authority: string, // :authority
    awaiBusiness: string, // :awai/business
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    ids: string, // :ids
    inference: string, // :inference
    invocation: string, // :invocation
    itonamiSchema: string, // :itonami/schema
    orgGithub: string, // :org/github
    orgPath: string, // :org/path
    orgUnit: string, // :org/unit
    orgWorld: string, // :org/world
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: hermes/profiles/itonami-fudosan-eigyo/itonami.edn (namespace: :capabilities)
export const objItonamiFudosanEigyoItonamiCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanEigyoItonamiCapabilitiesItem",
  displayName: "ItonamiFudosanEigyoItonami :capabilities Item",
  pluralDisplayName: "ItonamiFudosanEigyoItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn (namespace: yakuwari)
export const objItonamiFudosanEigyoYakuwariRecord = defineObject({
  apiName: "ItonamiFudosanEigyoYakuwariRecord",
  displayName: "ItonamiFudosanEigyoYakuwari Record",
  pluralDisplayName: "ItonamiFudosanEigyoYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiFudosanEigyoYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiFudosanEigyoYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn (namespace: :yakuwari/runners)
export const objItonamiFudosanEigyoYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ItonamiFudosanEigyoYakuwariYakuwariRunnersItem",
  displayName: "ItonamiFudosanEigyoYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ItonamiFudosanEigyoYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/itonami-fudosan-hoiki/itonami.edn (namespace: agent)
export const objItonamiFudosanHoikiItonamiRecord = defineObject({
  apiName: "ItonamiFudosanHoikiItonamiRecord",
  displayName: "ItonamiFudosanHoikiItonami Record",
  pluralDisplayName: "ItonamiFudosanHoikiItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    agentKind: string, // :agent/kind
    authority: string, // :authority
    awaiBusiness: string, // :awai/business
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    ids: string, // :ids
    inference: string, // :inference
    invocation: string, // :invocation
    itonamiSchema: string, // :itonami/schema
    orgGithub: string, // :org/github
    orgPath: string, // :org/path
    orgUnit: string, // :org/unit
    orgWorld: string, // :org/world
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: hermes/profiles/itonami-fudosan-hoiki/itonami.edn (namespace: :capabilities)
export const objItonamiFudosanHoikiItonamiCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanHoikiItonamiCapabilitiesItem",
  displayName: "ItonamiFudosanHoikiItonami :capabilities Item",
  pluralDisplayName: "ItonamiFudosanHoikiItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-hoiki/yakuwari.edn (namespace: yakuwari)
export const objItonamiFudosanHoikiYakuwariRecord = defineObject({
  apiName: "ItonamiFudosanHoikiYakuwariRecord",
  displayName: "ItonamiFudosanHoikiYakuwari Record",
  pluralDisplayName: "ItonamiFudosanHoikiYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/itonami-fudosan-hoiki/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan-hoiki/yakuwari.edn (namespace: :yakuwari/runners)
export const objItonamiFudosanHoikiYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ItonamiFudosanHoikiYakuwariYakuwariRunnersItem",
  displayName: "ItonamiFudosanHoikiYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ItonamiFudosanHoikiYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/itonami-fudosan/itonami.edn (namespace: agent)
export const objItonamiFudosanItonamiRecord = defineObject({
  apiName: "ItonamiFudosanItonamiRecord",
  displayName: "ItonamiFudosanItonami Record",
  pluralDisplayName: "ItonamiFudosanItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    agentKind: string, // :agent/kind
    authority: string, // :authority
    awaiBusiness: string, // :awai/business
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    ids: string, // :ids
    inference: string, // :inference
    invocation: string, // :invocation
    itonamiSchema: string, // :itonami/schema
    orgGithub: string, // :org/github
    orgPath: string, // :org/path
    orgUnit: string, // :org/unit
    orgWorld: string, // :org/world
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: hermes/profiles/itonami-fudosan/itonami.edn (namespace: :capabilities)
export const objItonamiFudosanItonamiCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanItonamiCapabilitiesItem",
  displayName: "ItonamiFudosanItonami :capabilities Item",
  pluralDisplayName: "ItonamiFudosanItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan/yakuwari.edn (namespace: yakuwari)
export const objItonamiFudosanYakuwariRecord = defineObject({
  apiName: "ItonamiFudosanYakuwariRecord",
  displayName: "ItonamiFudosanYakuwari Record",
  pluralDisplayName: "ItonamiFudosanYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/itonami-fudosan/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objItonamiFudosanYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ItonamiFudosanYakuwariYakuwariCapabilitiesItem",
  displayName: "ItonamiFudosanYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ItonamiFudosanYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/itonami-fudosan/yakuwari.edn (namespace: :yakuwari/runners)
export const objItonamiFudosanYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ItonamiFudosanYakuwariYakuwariRunnersItem",
  displayName: "ItonamiFudosanYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ItonamiFudosanYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/physai-isic-6810/itonami.edn (namespace: itonami)
export const objPhysaiIsic6810ItonamiRecord = defineObject({
  apiName: "PhysaiIsic6810ItonamiRecord",
  displayName: "PhysaiIsic6810Itonami Record",
  pluralDisplayName: "PhysaiIsic6810Itonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    bundle: string, // :bundle
    capabilities: string, // :capabilities
    cron: boolean, // :cron?
    inference: string, // :inference
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    profileDescription: string, // :profile/description
    profileId: string, // :profile/id
    runtime: string, // :runtime
    state: string, // :state
  },
});

// Source: physics.edn (namespace: physics)
export const objPhysicsRecord = defineObject({
  apiName: "PhysicsRecord",
  displayName: "Physics Record",
  pluralDisplayName: "Physics Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    physicsSchema: string, // :physics/schema
    repo: string, // :repo
    cases: string, // :cases
  },
});

// Source: physics.edn (namespace: :cases)
export const objPhysicsCasesItem = defineObject({
  apiName: "PhysicsCasesItem",
  displayName: "Physics :cases Item",
  pluralDisplayName: "Physics :cases Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    kind: string, // :kind
    procedure: string, // :procedure
    params: string, // :params
    sweep: string, // :sweep
    quantity: string, // :quantity
    limit: string, // :limit
    boundary: string, // :boundary
  },
});

// Source: jurisdictions/jpn/kyosai-s0.edn (namespace: kyosai.pack)
export const objJpnKyosaiS0Record = defineObject({
  apiName: "JpnKyosaiS0Record",
  displayName: "JpnKyosaiS0 Record",
  pluralDisplayName: "JpnKyosaiS0 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kyosaiPackJurisdiction: string, // :kyosai.pack/jurisdiction
    kyosaiPackStage: string, // :kyosai.pack/stage
    kyosaiPackReview: string, // :kyosai.pack/review
    kyosaiPackMutualAid: string, // :kyosai.pack/mutual-aid
    kyosaiPackInsuranceRegulation: string, // :kyosai.pack/insurance-regulation
    kyosaiPackHealthInformation: string, // :kyosai.pack/health-information
    kyosaiPackBenefitTaxation: string, // :kyosai.pack/benefit-taxation
    kyosaiPackSourcesAccessedOn: string, // :kyosai.pack/sources-accessed-on
  },
});

// ── Directed Links (26) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-blueprint-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsBlueprintRecord" } },
  toMany: { object: objBlueprintRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-kotoba-app-record-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKotobaAppRecord" } },
  toMany: { object: objKotobaAppRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-itonami-fudosan-donyu-itonami-record-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanDonyuItonamiRecord" } },
  toMany: { object: objItonamiFudosanDonyuItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-itonami-fudosan-donyu-itonami-capabilities-item-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanDonyuItonamiCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanDonyuItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-itonami-fudosan-donyu-yakuwari-record-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanDonyuYakuwariRecord" } },
  toMany: { object: objItonamiFudosanDonyuYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-itonami-fudosan-donyu-yakuwari-yakuwari-capabilities-item-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-itonami-fudosan-donyu-yakuwari-yakuwari-runners-item-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanDonyuYakuwariYakuwariRunnersItem" } },
  toMany: { object: objItonamiFudosanDonyuYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-itonami-fudosan-eigyo-itonami-record-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanEigyoItonamiRecord" } },
  toMany: { object: objItonamiFudosanEigyoItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-itonami-fudosan-eigyo-itonami-capabilities-item-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanEigyoItonamiCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanEigyoItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-itonami-fudosan-eigyo-yakuwari-record-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanEigyoYakuwariRecord" } },
  toMany: { object: objItonamiFudosanEigyoYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-itonami-fudosan-eigyo-yakuwari-yakuwari-capabilities-item-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-itonami-fudosan-eigyo-yakuwari-yakuwari-runners-item-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanEigyoYakuwariYakuwariRunnersItem" } },
  toMany: { object: objItonamiFudosanEigyoYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-itonami-fudosan-hoiki-itonami-record-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanHoikiItonamiRecord" } },
  toMany: { object: objItonamiFudosanHoikiItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-itonami-fudosan-hoiki-itonami-capabilities-item-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanHoikiItonamiCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanHoikiItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-itonami-fudosan-hoiki-yakuwari-record-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanHoikiYakuwariRecord" } },
  toMany: { object: objItonamiFudosanHoikiYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanHoikiYakuwariYakuwariRunnersItem" } },
  toMany: { object: objItonamiFudosanHoikiYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-itonami-fudosan-itonami-record-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanItonamiRecord" } },
  toMany: { object: objItonamiFudosanItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-itonami-fudosan-itonami-capabilities-item-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanItonamiCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-itonami-fudosan-yakuwari-record-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanYakuwariRecord" } },
  toMany: { object: objItonamiFudosanYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-itonami-fudosan-yakuwari-yakuwari-capabilities-item-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objItonamiFudosanYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-itonami-fudosan-yakuwari-yakuwari-runners-item-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsItonamiFudosanYakuwariYakuwariRunnersItem" } },
  toMany: { object: objItonamiFudosanYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-physai-isic6810-itonami-record-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPhysaiIsic6810ItonamiRecord" } },
  toMany: { object: objPhysaiIsic6810ItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-physics-record-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPhysicsRecord" } },
  toMany: { object: objPhysicsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-physics-cases-item-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPhysicsCasesItem" } },
  toMany: { object: objPhysicsCasesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

export const link26 = defineLink({
  apiName: "artifact-to-jpn-kyosai-s0-record-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsJpnKyosaiS0Record" } },
  toMany: { object: objJpnKyosaiS0Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createBlueprintRecord = defineCreateObjectAction({
  objectType: objBlueprintRecord,
  apiName: "create-blueprint-record",
  displayName: "Create Blueprint Record",
  primaryKeyOption: "userInput",
});
export const modifyBlueprintRecord = defineModifyObjectAction({
  objectType: objBlueprintRecord,
  apiName: "modify-blueprint-record",
  displayName: "Modify Blueprint Record",
});
export const createKotobaAppRecord = defineCreateObjectAction({
  objectType: objKotobaAppRecord,
  apiName: "create-kotoba-app-record",
  displayName: "Create KotobaApp Record",
  primaryKeyOption: "userInput",
});
export const modifyKotobaAppRecord = defineModifyObjectAction({
  objectType: objKotobaAppRecord,
  apiName: "modify-kotoba-app-record",
  displayName: "Modify KotobaApp Record",
});
export const createItonamiFudosanDonyuItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanDonyuItonamiRecord,
  apiName: "create-itonami-fudosan-donyu-itonami-record",
  displayName: "Create ItonamiFudosanDonyuItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanDonyuItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanDonyuItonamiRecord,
  apiName: "modify-itonami-fudosan-donyu-itonami-record",
  displayName: "Modify ItonamiFudosanDonyuItonami Record",
});
export const createItonamiFudosanDonyuItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanDonyuItonamiCapabilitiesItem,
  apiName: "create-itonami-fudosan-donyu-itonami-capabilities-item",
  displayName: "Create ItonamiFudosanDonyuItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanDonyuItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanDonyuItonamiCapabilitiesItem,
  apiName: "modify-itonami-fudosan-donyu-itonami-capabilities-item",
  displayName: "Modify ItonamiFudosanDonyuItonami :capabilities Item",
});
export const createItonamiFudosanDonyuYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariRecord,
  apiName: "create-itonami-fudosan-donyu-yakuwari-record",
  displayName: "Create ItonamiFudosanDonyuYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanDonyuYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariRecord,
  apiName: "modify-itonami-fudosan-donyu-yakuwari-record",
  displayName: "Modify ItonamiFudosanDonyuYakuwari Record",
});
export const createItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-fudosan-donyu-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiFudosanDonyuYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-fudosan-donyu-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiFudosanDonyuYakuwari :yakuwari/capabilities Item",
});
export const createItonamiFudosanDonyuYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariYakuwariRunnersItem,
  apiName: "create-itonami-fudosan-donyu-yakuwari-yakuwari-runners-item",
  displayName: "Create ItonamiFudosanDonyuYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanDonyuYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objItonamiFudosanDonyuYakuwariYakuwariRunnersItem,
  apiName: "modify-itonami-fudosan-donyu-yakuwari-yakuwari-runners-item",
  displayName: "Modify ItonamiFudosanDonyuYakuwari :yakuwari/runners Item",
});
export const createItonamiFudosanEigyoItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanEigyoItonamiRecord,
  apiName: "create-itonami-fudosan-eigyo-itonami-record",
  displayName: "Create ItonamiFudosanEigyoItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanEigyoItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanEigyoItonamiRecord,
  apiName: "modify-itonami-fudosan-eigyo-itonami-record",
  displayName: "Modify ItonamiFudosanEigyoItonami Record",
});
export const createItonamiFudosanEigyoItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanEigyoItonamiCapabilitiesItem,
  apiName: "create-itonami-fudosan-eigyo-itonami-capabilities-item",
  displayName: "Create ItonamiFudosanEigyoItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanEigyoItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanEigyoItonamiCapabilitiesItem,
  apiName: "modify-itonami-fudosan-eigyo-itonami-capabilities-item",
  displayName: "Modify ItonamiFudosanEigyoItonami :capabilities Item",
});
export const createItonamiFudosanEigyoYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariRecord,
  apiName: "create-itonami-fudosan-eigyo-yakuwari-record",
  displayName: "Create ItonamiFudosanEigyoYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanEigyoYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariRecord,
  apiName: "modify-itonami-fudosan-eigyo-yakuwari-record",
  displayName: "Modify ItonamiFudosanEigyoYakuwari Record",
});
export const createItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-fudosan-eigyo-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiFudosanEigyoYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-fudosan-eigyo-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiFudosanEigyoYakuwari :yakuwari/capabilities Item",
});
export const createItonamiFudosanEigyoYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariYakuwariRunnersItem,
  apiName: "create-itonami-fudosan-eigyo-yakuwari-yakuwari-runners-item",
  displayName: "Create ItonamiFudosanEigyoYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanEigyoYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objItonamiFudosanEigyoYakuwariYakuwariRunnersItem,
  apiName: "modify-itonami-fudosan-eigyo-yakuwari-yakuwari-runners-item",
  displayName: "Modify ItonamiFudosanEigyoYakuwari :yakuwari/runners Item",
});
export const createItonamiFudosanHoikiItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanHoikiItonamiRecord,
  apiName: "create-itonami-fudosan-hoiki-itonami-record",
  displayName: "Create ItonamiFudosanHoikiItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanHoikiItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanHoikiItonamiRecord,
  apiName: "modify-itonami-fudosan-hoiki-itonami-record",
  displayName: "Modify ItonamiFudosanHoikiItonami Record",
});
export const createItonamiFudosanHoikiItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanHoikiItonamiCapabilitiesItem,
  apiName: "create-itonami-fudosan-hoiki-itonami-capabilities-item",
  displayName: "Create ItonamiFudosanHoikiItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanHoikiItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanHoikiItonamiCapabilitiesItem,
  apiName: "modify-itonami-fudosan-hoiki-itonami-capabilities-item",
  displayName: "Modify ItonamiFudosanHoikiItonami :capabilities Item",
});
export const createItonamiFudosanHoikiYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariRecord,
  apiName: "create-itonami-fudosan-hoiki-yakuwari-record",
  displayName: "Create ItonamiFudosanHoikiYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanHoikiYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariRecord,
  apiName: "modify-itonami-fudosan-hoiki-yakuwari-record",
  displayName: "Modify ItonamiFudosanHoikiYakuwari Record",
});
export const createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Item",
});
export const createItonamiFudosanHoikiYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariYakuwariRunnersItem,
  apiName: "create-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item",
  displayName: "Create ItonamiFudosanHoikiYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objItonamiFudosanHoikiYakuwariYakuwariRunnersItem,
  apiName: "modify-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item",
  displayName: "Modify ItonamiFudosanHoikiYakuwari :yakuwari/runners Item",
});
export const createItonamiFudosanItonamiRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanItonamiRecord,
  apiName: "create-itonami-fudosan-itonami-record",
  displayName: "Create ItonamiFudosanItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanItonamiRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanItonamiRecord,
  apiName: "modify-itonami-fudosan-itonami-record",
  displayName: "Modify ItonamiFudosanItonami Record",
});
export const createItonamiFudosanItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanItonamiCapabilitiesItem,
  apiName: "create-itonami-fudosan-itonami-capabilities-item",
  displayName: "Create ItonamiFudosanItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanItonamiCapabilitiesItem,
  apiName: "modify-itonami-fudosan-itonami-capabilities-item",
  displayName: "Modify ItonamiFudosanItonami :capabilities Item",
});
export const createItonamiFudosanYakuwariRecord = defineCreateObjectAction({
  objectType: objItonamiFudosanYakuwariRecord,
  apiName: "create-itonami-fudosan-yakuwari-record",
  displayName: "Create ItonamiFudosanYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanYakuwariRecord = defineModifyObjectAction({
  objectType: objItonamiFudosanYakuwariRecord,
  apiName: "modify-itonami-fudosan-yakuwari-record",
  displayName: "Modify ItonamiFudosanYakuwari Record",
});
export const createItonamiFudosanYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objItonamiFudosanYakuwariYakuwariCapabilitiesItem,
  apiName: "create-itonami-fudosan-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ItonamiFudosanYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objItonamiFudosanYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-itonami-fudosan-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ItonamiFudosanYakuwari :yakuwari/capabilities Item",
});
export const createItonamiFudosanYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objItonamiFudosanYakuwariYakuwariRunnersItem,
  apiName: "create-itonami-fudosan-yakuwari-yakuwari-runners-item",
  displayName: "Create ItonamiFudosanYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyItonamiFudosanYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objItonamiFudosanYakuwariYakuwariRunnersItem,
  apiName: "modify-itonami-fudosan-yakuwari-yakuwari-runners-item",
  displayName: "Modify ItonamiFudosanYakuwari :yakuwari/runners Item",
});
export const createPhysaiIsic6810ItonamiRecord = defineCreateObjectAction({
  objectType: objPhysaiIsic6810ItonamiRecord,
  apiName: "create-physai-isic6810-itonami-record",
  displayName: "Create PhysaiIsic6810Itonami Record",
  primaryKeyOption: "userInput",
});
export const modifyPhysaiIsic6810ItonamiRecord = defineModifyObjectAction({
  objectType: objPhysaiIsic6810ItonamiRecord,
  apiName: "modify-physai-isic6810-itonami-record",
  displayName: "Modify PhysaiIsic6810Itonami Record",
});
export const createPhysicsRecord = defineCreateObjectAction({
  objectType: objPhysicsRecord,
  apiName: "create-physics-record",
  displayName: "Create Physics Record",
  primaryKeyOption: "userInput",
});
export const modifyPhysicsRecord = defineModifyObjectAction({
  objectType: objPhysicsRecord,
  apiName: "modify-physics-record",
  displayName: "Modify Physics Record",
});
export const createPhysicsCasesItem = defineCreateObjectAction({
  objectType: objPhysicsCasesItem,
  apiName: "create-physics-cases-item",
  displayName: "Create Physics :cases Item",
  primaryKeyOption: "userInput",
});
export const modifyPhysicsCasesItem = defineModifyObjectAction({
  objectType: objPhysicsCasesItem,
  apiName: "modify-physics-cases-item",
  displayName: "Modify Physics :cases Item",
});
export const createJpnKyosaiS0Record = defineCreateObjectAction({
  objectType: objJpnKyosaiS0Record,
  apiName: "create-jpn-kyosai-s0-record",
  displayName: "Create JpnKyosaiS0 Record",
  primaryKeyOption: "userInput",
});
export const modifyJpnKyosaiS0Record = defineModifyObjectAction({
  objectType: objJpnKyosaiS0Record,
  apiName: "modify-jpn-kyosai-s0-record",
  displayName: "Modify JpnKyosaiS0 Record",
});
