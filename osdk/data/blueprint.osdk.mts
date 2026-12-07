// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "blueprint.edn",
  "sourceSha256": "93f744822912356622220b8a3b97e6813ee6b06a9a6b9a8eeccb43a3409f1532",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:30:42.815Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "BlueprintRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":itonami.blueprint/domain",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "domain",
    "osdkProperty": "itonamiBlueprintDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/governor",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "governor",
    "osdkProperty": "itonamiBlueprintGovernor",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/id",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "id",
    "osdkProperty": "itonamiBlueprintId",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/isic-rev5",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "isic-rev5",
    "osdkProperty": "itonamiBlueprintIsicRev5",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/license",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "license",
    "osdkProperty": "itonamiBlueprintLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/maturity",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "maturity",
    "osdkProperty": "itonamiBlueprintMaturity",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/name",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "name",
    "osdkProperty": "itonamiBlueprintName",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/optional-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "optional-technologies",
    "osdkProperty": "itonamiBlueprintOptionalTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/required-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "required-technologies",
    "osdkProperty": "itonamiBlueprintRequiredTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/robotics",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "robotics",
    "osdkProperty": "itonamiBlueprintRobotics",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/social-impact",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "social-impact",
    "osdkProperty": "itonamiBlueprintSocialImpact",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/status",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "status",
    "osdkProperty": "itonamiBlueprintStatus",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "BlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::blueprint.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-isic-6810",
      "itonamiBlueprintName": "Community Real-Estate Agency",
      "itonamiBlueprintIsicRev5": "6810",
      "itonamiBlueprintDomain": ":property/real-estate-agency",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":housing-access\",\":tenancy-protection\",\":transparency\"]",
      "itonamiBlueprintGovernor": ":realtor-governor",
      "itonamiBlueprintRequiredTechnologies": "[\":property\",\":identity\",\":forms\",\":dmn\",\":bpmn\",\":audit-ledger\"]",
      "itonamiBlueprintOptionalTechnologies": "[\":optimization\",\":corporate-intelligence\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintRobotics": true,
      "itonamiBlueprintMaturity": ":implemented"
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
          "ns": "itonami.blueprint",
          "name": "id"
        },
        "cloud-itonami-isic-6810"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Community Real-Estate Agency"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic-rev5"
        },
        "6810"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "ns": "property",
          "name": "real-estate-agency"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "license"
        },
        "AGPL-3.0-or-later"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "social-impact"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "housing-access"
            },
            {
              "$edn": "kw",
              "name": "tenancy-protection"
            },
            {
              "$edn": "kw",
              "name": "transparency"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "governor"
        },
        {
          "$edn": "kw",
          "name": "realtor-governor"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "required-technologies"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "property"
            },
            {
              "$edn": "kw",
              "name": "identity"
            },
            {
              "$edn": "kw",
              "name": "forms"
            },
            {
              "$edn": "kw",
              "name": "dmn"
            },
            {
              "$edn": "kw",
              "name": "bpmn"
            },
            {
              "$edn": "kw",
              "name": "audit-ledger"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "optional-technologies"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "optimization"
            },
            {
              "$edn": "kw",
              "name": "corporate-intelligence"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "public-oss"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "robotics"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "maturity"
        },
        {
          "$edn": "kw",
          "name": "implemented"
        }
      ]
    ]
  }
] as const;
