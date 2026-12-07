// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: kotoba.app.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "kotoba.app.edn",
  "sourceSha256": "a6d3d26468753c2e65f44750a5e56a2a967ed462e50ba40d21362c0e33ec89d6",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:30:42.815Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "KotobaAppRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":archive",
    "keyKind": "keyword",
    "localName": "archive",
    "osdkProperty": "archive",
    "occurrences": 1
  },
  {
    "ednKey": ":at",
    "keyKind": "keyword",
    "localName": "at",
    "osdkProperty": "at",
    "occurrences": 1
  },
  {
    "ednKey": ":get-status",
    "keyKind": "keyword",
    "localName": "get-status",
    "osdkProperty": "getStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/bundle-cid",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "bundle-cid",
    "osdkProperty": "kotobaAppBundleCid",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/embed-url",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "embed-url",
    "osdkProperty": "kotobaAppEmbedUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/id",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "id",
    "osdkProperty": "kotobaAppId",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/kind",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "kind",
    "osdkProperty": "kotobaAppKind",
    "occurrences": 1
  },
  {
    "ednKey": ":published",
    "keyKind": "keyword",
    "localName": "published",
    "osdkProperty": "published",
    "occurrences": 1
  },
  {
    "ednKey": ":put-status",
    "keyKind": "keyword",
    "localName": "put-status",
    "osdkProperty": "putStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":size",
    "keyKind": "keyword",
    "localName": "size",
    "osdkProperty": "size",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "KotobaAppRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::kotoba.app.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::kotoba.app.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::kotoba.app.edn#root",
      "kotobaAppId": "cloud.itonami.isic-6810",
      "kotobaAppKind": "appview",
      "kotobaAppBundleCid": "bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y",
      "kotobaAppEmbedUrl": "ipfs://bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y",
      "published": "{\":archive\":\"https://kotobase.net/ipfs/bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y\",\":size\":79741,\":put-status\":201,\":get-status\":200,\":at\":\"2026-08-15T13:42:31.802Z\"}"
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
          "ns": "kotoba.app",
          "name": "id"
        },
        "cloud.itonami.isic-6810"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "kind"
        },
        "appview"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "bundle-cid"
        },
        "bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "embed-url"
        },
        "ipfs://bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y"
      ],
      [
        {
          "$edn": "kw",
          "name": "published"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "archive"
              },
              "https://kotobase.net/ipfs/bafkreiahjmxi4jebexxzgtvealmhvosjgjiayx5cz7gjpial37ffhruv4y"
            ],
            [
              {
                "$edn": "kw",
                "name": "size"
              },
              79741
            ],
            [
              {
                "$edn": "kw",
                "name": "put-status"
              },
              201
            ],
            [
              {
                "$edn": "kw",
                "name": "get-status"
              },
              200
            ],
            [
              {
                "$edn": "kw",
                "name": "at"
              },
              "2026-08-15T13:42:31.802Z"
            ]
          ]
        }
      ]
    ]
  }
] as const;
