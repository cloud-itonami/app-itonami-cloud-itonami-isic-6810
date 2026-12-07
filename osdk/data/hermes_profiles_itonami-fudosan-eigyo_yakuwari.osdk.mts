// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
  "sourceSha256": "5244d1321ecfa8ba87aea93799ea316223faf214d843a944f131da99c6f39438",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:30:42.815Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItonamiFudosanEigyoYakuwariRecord",
  "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
  "ItonamiFudosanEigyoYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 22
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 22
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 7
  },
  {
    "ednKey": ":runner",
    "keyKind": "keyword",
    "localName": "runner",
    "osdkProperty": "runner",
    "occurrences": 1
  },
  {
    "ednKey": ":weight",
    "keyKind": "keyword",
    "localName": "weight",
    "osdkProperty": "weight",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/capabilities",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "capabilities",
    "osdkProperty": "yakuwariCapabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#root",
      "yakuwariId": ":itonami-fudosan-eigyo",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"Only operator-supplied snapshots of the listed repositories and public sources; no credentials or network access\"},{\":capability\":\":review_source\",\":decision\":\":autonomous\",\":note\":\"Evidence review only; no approval minting\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"Own host-local workspace only; a draft is not publication, an offer or advice\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"Own job evidence only; no revenue, customer or settlement claim\"},{\":capability\":\":propose_issue\",\":decision\":\":approval-required\",\":note\":\"Linear issue or comment text for the owner to post\"},{\":capability\":\":collect_personal_data\",\":decision\":\":blocked\",\":note\":\"No names of natural persons, private contact details or scraped lists; businesses and their published licence details only\"},{\":capability\":\":licensed_real_estate_act\",\":decision\":\":blocked\",\":note\":\"Brokerage, important-matter explanation, appraisal, registration filing: a licensed person does these\"},{\":capability\":\":closing_submit\",\":decision\":\":blocked\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":change_pricing\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":itonami-agent\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "Only operator-supplied snapshots of the listed repositories and public sources; no credentials or network access"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":review_source",
      "decision": ":autonomous",
      "note": "Evidence review only; no approval minting"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "Own host-local workspace only; a draft is not publication, an offer or advice"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "Own job evidence only; no revenue, customer or settlement claim"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":propose_issue",
      "decision": ":approval-required",
      "note": "Linear issue or comment text for the owner to post"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":collect_personal_data",
      "decision": ":blocked",
      "note": "No names of natural persons, private contact details or scraped lists; businesses and their published licence details only"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":licensed_real_estate_act",
      "decision": ":blocked",
      "note": "Brokerage, important-matter explanation, appraisal, registration filing: a licensed person does these"
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":closing_submit",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[10]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[11]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[11]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[12]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[12]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[13]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[13]",
      "capability": ":change_pricing",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[14]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[14]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[15]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[15]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[16]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[16]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[17]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[17]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[18]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[18]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[19]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[19]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[20]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[20]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[21]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/capabilities[21]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ItonamiFudosanEigyoYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::hermes/profiles/itonami-fudosan-eigyo/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":itonami-agent",
      "weight": 1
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
          "ns": "yakuwari",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "itonami-fudosan-eigyo"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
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
          "ns": "yakuwari",
          "name": "runners"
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
                    "name": "runner"
                  },
                  {
                    "$edn": "kw",
                    "name": "itonami-agent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "weight"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
