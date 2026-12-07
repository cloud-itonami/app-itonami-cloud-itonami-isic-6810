// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: physics.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "physics.edn",
  "sourceSha256": "34c7ad5551a0076da55d44c2bbaa8edf33af73ae3328064f168ff941b8dfc365",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:30:42.815Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PhysicsRecord",
  "PhysicsCasesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":a-max-mps2",
    "keyKind": "keyword",
    "localName": "a-max-mps2",
    "osdkProperty": "aMaxMps2",
    "occurrences": 1
  },
  {
    "ednKey": ":basis",
    "keyKind": "keyword",
    "localName": "basis",
    "osdkProperty": "basis",
    "occurrences": 3
  },
  {
    "ednKey": ":boundary",
    "keyKind": "keyword",
    "localName": "boundary",
    "osdkProperty": "boundary",
    "occurrences": 3
  },
  {
    "ednKey": ":brake-decel-mps2",
    "keyKind": "keyword",
    "localName": "brake-decel-mps2",
    "osdkProperty": "brakeDecelMps2",
    "occurrences": 1
  },
  {
    "ednKey": ":cases",
    "keyKind": "keyword",
    "localName": "cases",
    "osdkProperty": "cases",
    "occurrences": 1
  },
  {
    "ednKey": ":cd",
    "keyKind": "keyword",
    "localName": "cd",
    "osdkProperty": "cd",
    "occurrences": 1
  },
  {
    "ednKey": ":cog-height-m",
    "keyKind": "keyword",
    "localName": "cog-height-m",
    "osdkProperty": "cogHeightM",
    "occurrences": 1
  },
  {
    "ednKey": ":conductivity-w-mk",
    "keyKind": "keyword",
    "localName": "conductivity-w-mk",
    "osdkProperty": "conductivityWMk",
    "occurrences": 1
  },
  {
    "ednKey": ":crr",
    "keyKind": "keyword",
    "localName": "crr",
    "osdkProperty": "crr",
    "occurrences": 1
  },
  {
    "ednKey": ":density-kg-m3",
    "keyKind": "keyword",
    "localName": "density-kg-m3",
    "osdkProperty": "densityKgM3",
    "occurrences": 1
  },
  {
    "ednKey": ":distance-m",
    "keyKind": "keyword",
    "localName": "distance-m",
    "osdkProperty": "distanceM",
    "occurrences": 1
  },
  {
    "ednKey": ":drive-force-n",
    "keyKind": "keyword",
    "localName": "drive-force-n",
    "osdkProperty": "driveForceN",
    "occurrences": 1
  },
  {
    "ednKey": ":dt-s",
    "keyKind": "keyword",
    "localName": "dt-s",
    "osdkProperty": "dtS",
    "occurrences": 1
  },
  {
    "ednKey": ":duration-s",
    "keyKind": "keyword",
    "localName": "duration-s",
    "osdkProperty": "durationS",
    "occurrences": 1
  },
  {
    "ednKey": ":h-back-w-m2k",
    "keyKind": "keyword",
    "localName": "h-back-w-m2k",
    "osdkProperty": "hBackWM2k",
    "occurrences": 1
  },
  {
    "ednKey": ":h-front-w-m2k",
    "keyKind": "keyword",
    "localName": "h-front-w-m2k",
    "osdkProperty": "hFrontWM2k",
    "occurrences": 1
  },
  {
    "ednKey": ":h-target-m",
    "keyKind": "keyword",
    "localName": "h-target-m",
    "osdkProperty": "hTargetM",
    "occurrences": 1
  },
  {
    "ednKey": ":h0-m",
    "keyKind": "keyword",
    "localName": "h0-m",
    "osdkProperty": "h0M",
    "occurrences": 1
  },
  {
    "ednKey": ":hi",
    "keyKind": "keyword",
    "localName": "hi",
    "osdkProperty": "hi",
    "occurrences": 3
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 3
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 3
  },
  {
    "ednKey": ":limit",
    "keyKind": "keyword",
    "localName": "limit",
    "osdkProperty": "limit",
    "occurrences": 3
  },
  {
    "ednKey": ":lo",
    "keyKind": "keyword",
    "localName": "lo",
    "osdkProperty": "lo",
    "occurrences": 3
  },
  {
    "ednKey": ":mass-kg",
    "keyKind": "keyword",
    "localName": "mass-kg",
    "osdkProperty": "massKg",
    "occurrences": 1
  },
  {
    "ednKey": ":max",
    "keyKind": "keyword",
    "localName": "max",
    "osdkProperty": "max",
    "occurrences": 3
  },
  {
    "ednKey": ":max-time-s",
    "keyKind": "keyword",
    "localName": "max-time-s",
    "osdkProperty": "maxTimeS",
    "occurrences": 2
  },
  {
    "ednKey": ":nodes",
    "keyKind": "keyword",
    "localName": "nodes",
    "osdkProperty": "nodes",
    "occurrences": 1
  },
  {
    "ednKey": ":param",
    "keyKind": "keyword",
    "localName": "param",
    "osdkProperty": "param",
    "occurrences": 3
  },
  {
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 3
  },
  {
    "ednKey": ":physics/schema",
    "keyKind": "keyword",
    "namespace": "physics",
    "localName": "schema",
    "osdkProperty": "physicsSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure",
    "keyKind": "keyword",
    "localName": "procedure",
    "osdkProperty": "procedure",
    "occurrences": 3
  },
  {
    "ednKey": ":quantity",
    "keyKind": "keyword",
    "localName": "quantity",
    "osdkProperty": "quantity",
    "occurrences": 3
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":slope-deg",
    "keyKind": "keyword",
    "localName": "slope-deg",
    "osdkProperty": "slopeDeg",
    "occurrences": 1
  },
  {
    "ednKey": ":specific-heat-j-kgk",
    "keyKind": "keyword",
    "localName": "specific-heat-j-kgk",
    "osdkProperty": "specificHeatJKgk",
    "occurrences": 1
  },
  {
    "ednKey": ":support-half-length-m",
    "keyKind": "keyword",
    "localName": "support-half-length-m",
    "osdkProperty": "supportHalfLengthM",
    "occurrences": 1
  },
  {
    "ednKey": ":sweep",
    "keyKind": "keyword",
    "localName": "sweep",
    "osdkProperty": "sweep",
    "occurrences": 3
  },
  {
    "ednKey": ":t-back-ambient-c",
    "keyKind": "keyword",
    "localName": "t-back-ambient-c",
    "osdkProperty": "tBackAmbientC",
    "occurrences": 1
  },
  {
    "ednKey": ":t-hot-c",
    "keyKind": "keyword",
    "localName": "t-hot-c",
    "osdkProperty": "tHotC",
    "occurrences": 1
  },
  {
    "ednKey": ":t0-c",
    "keyKind": "keyword",
    "localName": "t0-c",
    "osdkProperty": "t0C",
    "occurrences": 1
  },
  {
    "ednKey": ":tank-area-m2",
    "keyKind": "keyword",
    "localName": "tank-area-m2",
    "osdkProperty": "tankAreaM2",
    "occurrences": 1
  },
  {
    "ednKey": ":threshold-c",
    "keyKind": "keyword",
    "localName": "threshold-c",
    "osdkProperty": "thresholdC",
    "occurrences": 1
  },
  {
    "ednKey": ":v-max-mps",
    "keyKind": "keyword",
    "localName": "v-max-mps",
    "osdkProperty": "vMaxMps",
    "occurrences": 1
  },
  {
    "ednKey": ":values",
    "keyKind": "keyword",
    "localName": "values",
    "osdkProperty": "values",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "PhysicsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#root",
      "physicsSchema": "itonami.physical-ai.spec.v1",
      "repo": "cloud-itonami/cloud-itonami-isic-6810",
      "cases": "[{\":id\":\":scrubber-up-lobby-ramp\",\":kind\":\":transport\",\":procedure\":\"cleaning robot drives from the service room up the lobby ramp to the entrance hall with its clean-water tank filled\",\":params\":{\":mass-kg\":90,\":distance-m\":25,\":v-max-mps\":0.8,\":a-max-mps2\":0.4,\":brake-decel-mps2\":0.8,\":drive-force-n\":180,\":crr\":0.03,\":slope-deg\":4.8,\":cog-height-m\":0.35,\":support-half-length-m\":0.35,\":max-time-s\":1800},\":sweep\":{\":param\":\":payload-kg\",\":values\":[0,10,20,30,45]},\":quantity\":\":cycle-time-s\",\":limit\":{\":max\":45,\":basis\":\"estimate: the lobby ramp leg done between tenant arrivals, no longer than a lift cycle\"},\":boundary\":{\":lo\":0,\":hi\":100}},{\":id\":\":recovery-tank-dump\",\":kind\":\":tank-drain\",\":procedure\":\"cleaning robot empties its 40 L recovery tank through the drain hose into the service sink\",\":params\":{\":tank-area-m2\":0.13,\":h0-m\":0.3,\":h-target-m\":0.01,\":cd\":0.6,\":dt-s\":0.1,\":max-time-s\":3600},\":sweep\":{\":param\":\":orifice-area-m2\",\":values\":[0.0001,0.0002,0.0003,0.0005,0.0008]},\":quantity\":\":time-to-target-s\",\":limit\":{\":max\":120,\":basis\":\"estimate: the dump fits the two-minute service-sink stop in the cleaning route\"},\":boundary\":{\":lo\":0.00005,\":hi\":0.0015}},{\":id\":\":top-floor-ceiling-under-summer-roof\",\":kind\":\":thermal\",\":procedure\":\"ceiling insulation of a top-floor unit under a sun-heated roof space (70 C) for 8 h; the ceiling face the showing visitor stands under\",\":params\":{\":conductivity-w-mk\":0.04,\":density-kg-m3\":20,\":specific-heat-j-kgk\":840,\":t0-c\":26,\":t-hot-c\":70,\":h-front-w-m2k\":10,\":t-back-ambient-c\":26,\":h-back-w-m2k\":8,\":threshold-c\":30,\":duration-s\":28800,\":nodes\":11},\":sweep\":{\":param\":\":thickness-m\",\":values\":[0.025,0.05,0.1,0.15,0.2]},\":quantity\":\":final-back-c\",\":limit\":{\":max\":30,\":basis\":\"estimate: ceiling surface no more than 4 K above the 26 C cooled room so it does not radiate noticeably onto visitors\"},\":boundary\":{\":lo\":0.01,\":hi\":0.3}}]"
    }
  },
  {
    "objectApiName": "PhysicsCasesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[0]",
      "id": ":scrubber-up-lobby-ramp",
      "kind": ":transport",
      "procedure": "cleaning robot drives from the service room up the lobby ramp to the entrance hall with its clean-water tank filled",
      "params": "{\":mass-kg\":90,\":distance-m\":25,\":v-max-mps\":0.8,\":a-max-mps2\":0.4,\":brake-decel-mps2\":0.8,\":drive-force-n\":180,\":crr\":0.03,\":slope-deg\":4.8,\":cog-height-m\":0.35,\":support-half-length-m\":0.35,\":max-time-s\":1800}",
      "sweep": "{\":param\":\":payload-kg\",\":values\":[0,10,20,30,45]}",
      "quantity": ":cycle-time-s",
      "limit": "{\":max\":45,\":basis\":\"estimate: the lobby ramp leg done between tenant arrivals, no longer than a lift cycle\"}",
      "boundary": "{\":lo\":0,\":hi\":100}"
    }
  },
  {
    "objectApiName": "PhysicsCasesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[1]",
      "id": ":recovery-tank-dump",
      "kind": ":tank-drain",
      "procedure": "cleaning robot empties its 40 L recovery tank through the drain hose into the service sink",
      "params": "{\":tank-area-m2\":0.13,\":h0-m\":0.3,\":h-target-m\":0.01,\":cd\":0.6,\":dt-s\":0.1,\":max-time-s\":3600}",
      "sweep": "{\":param\":\":orifice-area-m2\",\":values\":[0.0001,0.0002,0.0003,0.0005,0.0008]}",
      "quantity": ":time-to-target-s",
      "limit": "{\":max\":120,\":basis\":\"estimate: the dump fits the two-minute service-sink stop in the cleaning route\"}",
      "boundary": "{\":lo\":0.00005,\":hi\":0.0015}"
    }
  },
  {
    "objectApiName": "PhysicsCasesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::physics.edn#:cases[2]",
      "id": ":top-floor-ceiling-under-summer-roof",
      "kind": ":thermal",
      "procedure": "ceiling insulation of a top-floor unit under a sun-heated roof space (70 C) for 8 h; the ceiling face the showing visitor stands under",
      "params": "{\":conductivity-w-mk\":0.04,\":density-kg-m3\":20,\":specific-heat-j-kgk\":840,\":t0-c\":26,\":t-hot-c\":70,\":h-front-w-m2k\":10,\":t-back-ambient-c\":26,\":h-back-w-m2k\":8,\":threshold-c\":30,\":duration-s\":28800,\":nodes\":11}",
      "sweep": "{\":param\":\":thickness-m\",\":values\":[0.025,0.05,0.1,0.15,0.2]}",
      "quantity": ":final-back-c",
      "limit": "{\":max\":30,\":basis\":\"estimate: ceiling surface no more than 4 K above the 26 C cooled room so it does not radiate noticeably onto visitors\"}",
      "boundary": "{\":lo\":0.01,\":hi\":0.3}"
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
          "ns": "physics",
          "name": "schema"
        },
        "itonami.physical-ai.spec.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "repo"
        },
        "cloud-itonami/cloud-itonami-isic-6810"
      ],
      [
        {
          "$edn": "kw",
          "name": "cases"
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
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "scrubber-up-lobby-ramp"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "transport"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "procedure"
                  },
                  "cleaning robot drives from the service room up the lobby ramp to the entrance hall with its clean-water tank filled"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "mass-kg"
                        },
                        90
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "distance-m"
                        },
                        25
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "v-max-mps"
                        },
                        0.8
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "a-max-mps2"
                        },
                        0.4
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "brake-decel-mps2"
                        },
                        0.8
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "drive-force-n"
                        },
                        180
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "crr"
                        },
                        0.03
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "slope-deg"
                        },
                        4.8
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cog-height-m"
                        },
                        0.35
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "support-half-length-m"
                        },
                        0.35
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "max-time-s"
                        },
                        1800
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sweep"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "param"
                        },
                        {
                          "$edn": "kw",
                          "name": "payload-kg"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "values"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0,
                            10,
                            20,
                            30,
                            45
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  {
                    "$edn": "kw",
                    "name": "cycle-time-s"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "limit"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "max"
                        },
                        45
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        "estimate: the lobby ramp leg done between tenant arrivals, no longer than a lift cycle"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "boundary"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "lo"
                        },
                        0
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "hi"
                        },
                        100
                      ]
                    ]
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
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "recovery-tank-dump"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "tank-drain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "procedure"
                  },
                  "cleaning robot empties its 40 L recovery tank through the drain hose into the service sink"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "tank-area-m2"
                        },
                        0.13
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "h0-m"
                        },
                        0.3
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "h-target-m"
                        },
                        0.01
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cd"
                        },
                        0.6
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "dt-s"
                        },
                        0.1
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "max-time-s"
                        },
                        3600
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sweep"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "param"
                        },
                        {
                          "$edn": "kw",
                          "name": "orifice-area-m2"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "values"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0.0001,
                            0.0002,
                            0.0003,
                            0.0005,
                            0.0008
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  {
                    "$edn": "kw",
                    "name": "time-to-target-s"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "limit"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "max"
                        },
                        120
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        "estimate: the dump fits the two-minute service-sink stop in the cleaning route"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "boundary"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "lo"
                        },
                        0.00005
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "hi"
                        },
                        0.0015
                      ]
                    ]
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
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "top-floor-ceiling-under-summer-roof"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "thermal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "procedure"
                  },
                  "ceiling insulation of a top-floor unit under a sun-heated roof space (70 C) for 8 h; the ceiling face the showing visitor stands under"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "conductivity-w-mk"
                        },
                        0.04
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "density-kg-m3"
                        },
                        20
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "specific-heat-j-kgk"
                        },
                        840
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "t0-c"
                        },
                        26
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "t-hot-c"
                        },
                        70
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "h-front-w-m2k"
                        },
                        10
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "t-back-ambient-c"
                        },
                        26
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "h-back-w-m2k"
                        },
                        8
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "threshold-c"
                        },
                        30
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "duration-s"
                        },
                        28800
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "nodes"
                        },
                        11
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sweep"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "param"
                        },
                        {
                          "$edn": "kw",
                          "name": "thickness-m"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "values"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0.025,
                            0.05,
                            0.1,
                            0.15,
                            0.2
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  {
                    "$edn": "kw",
                    "name": "final-back-c"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "limit"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "max"
                        },
                        30
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        "estimate: ceiling surface no more than 4 K above the 26 C cooled room so it does not radiate noticeably onto visitors"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "boundary"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "lo"
                        },
                        0.01
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "hi"
                        },
                        0.3
                      ]
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
