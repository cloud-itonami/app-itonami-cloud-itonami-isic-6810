// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: hermes/profiles/itonami-fudosan-eigyo/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
  "sourceSha256": "6ceef5268fa79f618ada8a29f7717686a18daa622270a8d25d518371eddd1712",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:30:42.815Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiFudosanEigyoItonamiRecord",
  "ItonamiFudosanEigyoItonamiCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent/kind",
    "keyKind": "keyword",
    "namespace": "agent",
    "localName": "kind",
    "osdkProperty": "agentKind",
    "occurrences": 1
  },
  {
    "ednKey": ":authorities",
    "keyKind": "keyword",
    "localName": "authorities",
    "osdkProperty": "authorities",
    "occurrences": 1
  },
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":awai/business",
    "keyKind": "keyword",
    "namespace": "awai",
    "localName": "business",
    "osdkProperty": "awaiBusiness",
    "occurrences": 1
  },
  {
    "ednKey": ":bundle",
    "keyKind": "keyword",
    "localName": "bundle",
    "osdkProperty": "bundle",
    "occurrences": 1
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 22
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 1
  },
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 22
  },
  {
    "ednKey": ":default-decision",
    "keyKind": "keyword",
    "localName": "default-decision",
    "osdkProperty": "defaultDecision",
    "occurrences": 1
  },
  {
    "ednKey": ":deny-hosts",
    "keyKind": "keyword",
    "localName": "deny-hosts",
    "osdkProperty": "denyHosts",
    "occurrences": 1
  },
  {
    "ednKey": ":dirs",
    "keyKind": "keyword",
    "localName": "dirs",
    "osdkProperty": "dirs",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":ids",
    "keyKind": "keyword",
    "localName": "ids",
    "osdkProperty": "ids",
    "occurrences": 1
  },
  {
    "ednKey": ":inference",
    "keyKind": "keyword",
    "localName": "inference",
    "osdkProperty": "inference",
    "occurrences": 1
  },
  {
    "ednKey": ":inference-rail",
    "keyKind": "keyword",
    "localName": "inference-rail",
    "osdkProperty": "inferenceRail",
    "occurrences": 1
  },
  {
    "ednKey": ":invocation",
    "keyKind": "keyword",
    "localName": "invocation",
    "osdkProperty": "invocation",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 7
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/github",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "github",
    "osdkProperty": "orgGithub",
    "occurrences": 1
  },
  {
    "ednKey": ":org/path",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "path",
    "osdkProperty": "orgPath",
    "occurrences": 1
  },
  {
    "ednKey": ":org/unit",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "unit",
    "osdkProperty": "orgUnit",
    "occurrences": 1
  },
  {
    "ednKey": ":org/world",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "world",
    "osdkProperty": "orgWorld",
    "occurrences": 1
  },
  {
    "ednKey": ":placement",
    "keyKind": "keyword",
    "localName": "placement",
    "osdkProperty": "placement",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/description",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "description",
    "osdkProperty": "profileDescription",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/hermes-compatible",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "hermes-compatible",
    "osdkProperty": "profileHermesCompatible",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":rails",
    "keyKind": "keyword",
    "localName": "rails",
    "osdkProperty": "rails",
    "occurrences": 1
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":results",
    "keyKind": "keyword",
    "localName": "results",
    "osdkProperty": "results",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  },
  {
    "ednKey": ":secrets",
    "keyKind": "keyword",
    "localName": "secrets",
    "osdkProperty": "secrets",
    "occurrences": 1
  },
  {
    "ednKey": ":skills",
    "keyKind": "keyword",
    "localName": "skills",
    "osdkProperty": "skills",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#root",
      "agentKind": ":role-bot",
      "authority": "{\":default-decision\":\":blocked\",\":ref\":\"yakuwari.edn\",\":source\":\":yakuwari\"}",
      "awaiBusiness": ":fudosan",
      "bundle": "{\":cid\":\"bafkreihkl6s77xlbkd6uuolg556czdbi5hn3aqozelsrdjmuhqzj5wgqgy\",\":dirs\":[\"tasks\"],\":files\":7,\":skills\":[]}",
      "capabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"Only operator-supplied snapshots of the listed repositories and public sources; no credentials or network access\"},{\":capability\":\":review_source\",\":decision\":\":autonomous\",\":note\":\"Evidence review only; no approval minting\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"Own host-local workspace only; a draft is not publication, an offer or advice\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"Own job evidence only; no revenue, customer or settlement claim\"},{\":capability\":\":propose_issue\",\":decision\":\":approval-required\",\":note\":\"Linear issue or comment text for the owner to post\"},{\":capability\":\":collect_personal_data\",\":decision\":\":blocked\",\":note\":\"No names of natural persons, private contact details or scraped lists; businesses and their published licence details only\"},{\":capability\":\":licensed_real_estate_act\",\":decision\":\":blocked\",\":note\":\"Brokerage, important-matter explanation, appraisal, registration filing: a licensed person does these\"},{\":capability\":\":closing_submit\",\":decision\":\":blocked\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":change_pricing\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "cron": false,
      "ids": "{\":repo\":\"cloud-itonami/app-itonami-cloud-itonami-isic-6810\",\":yakuwari/id\":\"itonami-fudosan-eigyo\"}",
      "inference": "{\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"],\":rails\":[\":murakumo\"]}",
      "invocation": ":on-demand",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "orgGithub": "cloud-itonami",
      "orgPath": "[\":etzhayyim\",\":awai\",\":cloud-itonami\"]",
      "orgUnit": ":fudosan",
      "orgWorld": ":awai",
      "placement": "{\":inference-rail\":\":murakumo\",\":mode\":\":local\",\":order\":[\":local\"]}",
      "profileDescription": "不動産事業の事業者獲得 bot。免許を持つ既存の事業者の候補条件・候補表・連絡文の下書きを作る",
      "profileHermesCompatible": true,
      "profileId": "itonami-fudosan-eigyo",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "state": "{\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\",\":workspace\":\":host-local\"}"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "Only operator-supplied snapshots of the listed repositories and public sources; no credentials or network access"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[1]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": "Evidence review only; no approval minting"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "Own host-local workspace only; a draft is not publication, an offer or advice"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[3]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "Own job evidence only; no revenue, customer or settlement claim"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[4]",
      "capability": ":propose_issue",
      "decision": ":approval-required",
      "note": "Linear issue or comment text for the owner to post"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[5]",
      "capability": ":collect_personal_data",
      "decision": ":blocked",
      "note": "No names of natural persons, private contact details or scraped lists; businesses and their published licence details only"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[6]",
      "capability": ":licensed_real_estate_act",
      "decision": ":blocked",
      "note": "Brokerage, important-matter explanation, appraisal, registration filing: a licensed person does these"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[7]",
      "capability": ":closing_submit",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[8]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[9]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[10]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[11]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[11]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[12]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[12]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[13]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[13]",
      "capability": ":change_pricing",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[14]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[14]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[15]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[15]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[16]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[16]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[17]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[17]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[18]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[18]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[19]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[19]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[20]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[20]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[21]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/itonami.edn#:capabilities[21]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "agent",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "role-bot"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "default-decision"
              },
              {
                "$edn": "kw",
                "name": "blocked"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "yakuwari.edn"
            ],
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              {
                "$edn": "kw",
                "name": "yakuwari"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "awai",
          "name": "business"
        },
        {
          "$edn": "kw",
          "name": "fudosan"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "bundle"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafkreihkl6s77xlbkd6uuolg556czdbi5hn3aqozelsrdjmuhqzj5wgqgy"
            ],
            [
              {
                "$edn": "kw",
                "name": "dirs"
              },
              {
                "$edn": "vec",
                "items": [
                  "tasks"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "files"
              },
              7
            ],
            [
              {
                "$edn": "kw",
                "name": "skills"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "capabilities"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "read_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Only operator-supplied snapshots of the listed repositories and public sources; no credentials or network access"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "review_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Evidence review only; no approval minting"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "draft_artifact"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Own host-local workspace only; a draft is not publication, an offer or advice"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "record_local_receipt"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Own job evidence only; no revenue, customer or settlement claim"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose_issue"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "approval-required"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Linear issue or comment text for the owner to post"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "collect_personal_data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "No names of natural persons, private contact details or scraped lists; businesses and their published licence details only"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "licensed_real_estate_act"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Brokerage, important-matter explanation, appraisal, registration filing: a licensed person does these"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "closing_submit"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "delegate_task"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "external_messaging"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "publish"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "spend"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "transfer_funds"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "change_pricing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "storage_upload"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "delete_data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "manage_services"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "git_push"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "git_merge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "use_signing_identity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "export_private_keys"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "enable_cron"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "ids"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "cloud-itonami/app-itonami-cloud-itonami-isic-6810"
            ],
            [
              {
                "$edn": "kw",
                "ns": "yakuwari",
                "name": "id"
              },
              "itonami-fudosan-eigyo"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "inference"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "authorities"
              },
              {
                "$edn": "vec",
                "items": [
                  "api.murakumo.cloud"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "deny-hosts"
              },
              {
                "$edn": "vec",
                "items": [
                  "openrouter.ai"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "rails"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "murakumo"
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "on-demand"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "github"
        },
        "cloud-itonami"
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "path"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "etzhayyim"
            },
            {
              "$edn": "kw",
              "name": "awai"
            },
            {
              "$edn": "kw",
              "name": "cloud-itonami"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "unit"
        },
        {
          "$edn": "kw",
          "name": "fudosan"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "awai"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "local"
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "不動産事業の事業者獲得 bot。免許を持つ既存の事業者の候補条件・候補表・連絡文の下書きを作る"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "hermes-compatible"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "itonami-fudosan-eigyo"
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "state"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "results"
              },
              {
                "$edn": "kw",
                "name": "cid-receipts"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "secrets"
              },
              {
                "$edn": "kw",
                "name": "never-leave-host"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
