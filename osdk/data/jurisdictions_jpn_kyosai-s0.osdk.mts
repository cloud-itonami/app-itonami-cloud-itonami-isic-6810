// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-6810 :: jurisdictions/jpn/kyosai-s0.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810",
  "relativePath": "jurisdictions/jpn/kyosai-s0.edn",
  "sourceSha256": "9d920b23101fcd9a8b9d5869d1acff9842d45b7100243d42edd0c98f45ee3751",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-08T02:28:38.849Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JpnKyosaiS0Record"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":advance-premiums",
    "keyKind": "keyword",
    "localName": "advance-premiums",
    "osdkProperty": "advancePremiums",
    "occurrences": 1
  },
  {
    "ednKey": ":annual-total",
    "keyKind": "keyword",
    "localName": "annual-total",
    "osdkProperty": "annualTotal",
    "occurrences": 1
  },
  {
    "ednKey": ":approved-on",
    "keyKind": "keyword",
    "localName": "approved-on",
    "osdkProperty": "approvedOn",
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
    "ednKey": ":automated-payment",
    "keyKind": "keyword",
    "localName": "automated-payment",
    "osdkProperty": "automatedPayment",
    "occurrences": 1
  },
  {
    "ednKey": ":basis",
    "keyKind": "keyword",
    "localName": "basis",
    "osdkProperty": "basis",
    "occurrences": 2
  },
  {
    "ednKey": ":boundary-review",
    "keyKind": "keyword",
    "localName": "boundary-review",
    "osdkProperty": "boundaryReview",
    "occurrences": 1
  },
  {
    "ednKey": ":classification",
    "keyKind": "keyword",
    "localName": "classification",
    "osdkProperty": "classification",
    "occurrences": 1
  },
  {
    "ednKey": ":contributions",
    "keyKind": "keyword",
    "localName": "contributions",
    "osdkProperty": "contributions",
    "occurrences": 1
  },
  {
    "ednKey": ":disclosure",
    "keyKind": "keyword",
    "localName": "disclosure",
    "osdkProperty": "disclosure",
    "occurrences": 1
  },
  {
    "ednKey": ":discretionary-relief",
    "keyKind": "keyword",
    "localName": "discretionary-relief",
    "osdkProperty": "discretionaryRelief",
    "occurrences": 1
  },
  {
    "ednKey": ":field-specific-consent-for-third-party-disclosure",
    "keyKind": "keyword",
    "localName": "field-specific-consent-for-third-party-disclosure",
    "osdkProperty": "fieldSpecificConsentForThirdPartyDisclosure",
    "occurrences": 1
  },
  {
    "ednKey": ":fixed-benefit-promise",
    "keyKind": "keyword",
    "localName": "fixed-benefit-promise",
    "osdkProperty": "fixedBenefitPromise",
    "occurrences": 1
  },
  {
    "ednKey": ":foreign-operator",
    "keyKind": "keyword",
    "localName": "foreign-operator",
    "osdkProperty": "foreignOperator",
    "occurrences": 1
  },
  {
    "ednKey": ":human-approval",
    "keyKind": "keyword",
    "localName": "human-approval",
    "osdkProperty": "humanApproval",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction-policy",
    "keyKind": "keyword",
    "localName": "jurisdiction-policy",
    "osdkProperty": "jurisdictionPolicy",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/benefit-taxation",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "benefit-taxation",
    "osdkProperty": "kyosaiPackBenefitTaxation",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/health-information",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "health-information",
    "osdkProperty": "kyosaiPackHealthInformation",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/insurance-regulation",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "insurance-regulation",
    "osdkProperty": "kyosaiPackInsuranceRegulation",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/jurisdiction",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "jurisdiction",
    "osdkProperty": "kyosaiPackJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/mutual-aid",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "mutual-aid",
    "osdkProperty": "kyosaiPackMutualAid",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/review",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "review",
    "osdkProperty": "kyosaiPackReview",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/sources-accessed-on",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "sources-accessed-on",
    "osdkProperty": "kyosaiPackSourcesAccessedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":kyosai.pack/stage",
    "keyKind": "keyword",
    "namespace": "kyosai.pack",
    "localName": "stage",
    "osdkProperty": "kyosaiPackStage",
    "occurrences": 1
  },
  {
    "ednKey": ":loss-indemnity-promise",
    "keyKind": "keyword",
    "localName": "loss-indemnity-promise",
    "osdkProperty": "lossIndemnityPromise",
    "occurrences": 1
  },
  {
    "ednKey": ":max-annual-contributions-per-person-jpy",
    "keyKind": "keyword",
    "localName": "max-annual-contributions-per-person-jpy",
    "osdkProperty": "maxAnnualContributionsPerPersonJpy",
    "occurrences": 1
  },
  {
    "ednKey": ":max-counterparties",
    "keyKind": "keyword",
    "localName": "max-counterparties",
    "osdkProperty": "maxCounterparties",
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
    "ednKey": ":notice",
    "keyKind": "keyword",
    "localName": "notice",
    "osdkProperty": "notice",
    "occurrences": 1
  },
  {
    "ednKey": ":operating-limits",
    "keyKind": "keyword",
    "localName": "operating-limits",
    "osdkProperty": "operatingLimits",
    "occurrences": 1
  },
  {
    "ednKey": ":operator-custody",
    "keyKind": "keyword",
    "localName": "operator-custody",
    "osdkProperty": "operatorCustody",
    "occurrences": 1
  },
  {
    "ednKey": ":participant-sharing",
    "keyKind": "keyword",
    "localName": "participant-sharing",
    "osdkProperty": "participantSharing",
    "occurrences": 1
  },
  {
    "ednKey": ":pooled-in-advance",
    "keyKind": "keyword",
    "localName": "pooled-in-advance",
    "osdkProperty": "pooledInAdvance",
    "occurrences": 1
  },
  {
    "ednKey": ":prior-subject-consent-for-collection",
    "keyKind": "keyword",
    "localName": "prior-subject-consent-for-collection",
    "osdkProperty": "priorSubjectConsentForCollection",
    "occurrences": 1
  },
  {
    "ednKey": ":provisions",
    "keyKind": "keyword",
    "localName": "provisions",
    "osdkProperty": "provisions",
    "occurrences": 9
  },
  {
    "ednKey": ":qualified-signoff",
    "keyKind": "keyword",
    "localName": "qualified-signoff",
    "osdkProperty": "qualifiedSignoff",
    "occurrences": 1
  },
  {
    "ednKey": ":regulatory-scope",
    "keyKind": "keyword",
    "localName": "regulatory-scope",
    "osdkProperty": "regulatoryScope",
    "occurrences": 1
  },
  {
    "ednKey": ":required-at",
    "keyKind": "keyword",
    "localName": "required-at",
    "osdkProperty": "requiredAt",
    "occurrences": 1
  },
  {
    "ednKey": ":required-for",
    "keyKind": "keyword",
    "localName": "required-for",
    "osdkProperty": "requiredFor",
    "occurrences": 1
  },
  {
    "ednKey": ":restricted-terms",
    "keyKind": "keyword",
    "localName": "restricted-terms",
    "osdkProperty": "restrictedTerms",
    "occurrences": 1
  },
  {
    "ednKey": ":review-scope",
    "keyKind": "keyword",
    "localName": "review-scope",
    "osdkProperty": "reviewScope",
    "occurrences": 1
  },
  {
    "ednKey": ":review-when",
    "keyKind": "keyword",
    "localName": "review-when",
    "osdkProperty": "reviewWhen",
    "occurrences": 1
  },
  {
    "ednKey": ":reviewer",
    "keyKind": "keyword",
    "localName": "reviewer",
    "osdkProperty": "reviewer",
    "occurrences": 1
  },
  {
    "ednKey": ":s0-basis",
    "keyKind": "keyword",
    "localName": "s0-basis",
    "osdkProperty": "s0Basis",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 3
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 1
  },
  {
    "ednKey": ":statutory-context",
    "keyKind": "keyword",
    "localName": "statutory-context",
    "osdkProperty": "statutoryContext",
    "occurrences": 1
  },
  {
    "ednKey": ":third-party-opt-out",
    "keyKind": "keyword",
    "localName": "third-party-opt-out",
    "osdkProperty": "thirdPartyOptOut",
    "occurrences": 1
  },
  {
    "ednKey": ":timing",
    "keyKind": "keyword",
    "localName": "timing",
    "osdkProperty": "timing",
    "occurrences": 1
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 9
  },
  {
    "ednKey": ":voluntary",
    "keyKind": "keyword",
    "localName": "voluntary",
    "osdkProperty": "voluntary",
    "occurrences": 1
  },
  {
    "ednKey": ":within-voluntary-contributions",
    "keyKind": "keyword",
    "localName": "within-voluntary-contributions",
    "osdkProperty": "withinVoluntaryContributions",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "JpnKyosaiS0Record",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::jurisdictions/jpn/kyosai-s0.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::jurisdictions/jpn/kyosai-s0.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-6810::jurisdictions/jpn/kyosai-s0.edn#root",
      "kyosaiPackJurisdiction": "JPN",
      "kyosaiPackStage": "S0",
      "kyosaiPackReview": "{\":basis\":\":owner-approved-internal-legal-review\",\":approved-on\":\"2026-12-03\",\":qualified-signoff\":\":pending\",\":authority\":\"https://linear.app/kotobalabs/issue/AWAI-378#comment-f168f8ea-d0ab-486c-ac48-6491d66041f2\",\":jurisdiction-policy\":\"https://linear.app/kotobalabs/issue/AWAI-342\"}",
      "kyosaiPackMutualAid": "{\":discretionary-relief\":{\":mode\":\":case-by-case-discretionary-relief\",\":fixed-benefit-promise\":false,\":loss-indemnity-promise\":false,\":within-voluntary-contributions\":true},\":contributions\":{\":timing\":\":after-incident\",\":voluntary\":true,\":advance-premiums\":false,\":pooled-in-advance\":false,\":operator-custody\":false},\":operating-limits\":{\":basis\":\":internal-s0-policy\",\":max-counterparties\":1000,\":max-annual-contributions-per-person-jpy\":500000,\":annual-total\":\":cumulative-per-contributor\"},\":human-approval\":{\":required-for\":[\":contribution-appeal\",\":relief-decision\"],\":automated-payment\":false},\":disclosure\":{\":required-at\":[\":before-enrollment\",\":at-benefit\"],\":notice\":\"保険ではありません。給付の約束はありません\",\":restricted-terms\":[\"保険\",\"補償\",\"共済\",\"保障\",\"必ず\"]}}",
      "kyosaiPackInsuranceRegulation": "{\":s0-basis\":\":internal-legal-review\",\":boundary-review\":\"Keep S0 on hold before introducing a benefit promise, advance premiums or pooling, exceeding 1,000 counterparties, or allowing operator custody. Refer changes to Decision and Legal and obtain external counsel review before proceeding. If pursuing small-amount short-term insurance, obtain the applicable registration before operating.\",\":regulatory-scope\":\"Insurance Business Act arts. 2(1) and 3(1), (4)(ii), (5)(ii) govern insurance underwriting, including disease, injury and treatment coverage. Art. 272(1) governs small-amount short-term registration. Operator custody or intermediation requires separate review of the payment flow under Payment Services Act arts. 2(2) and 37.\",\":statutory-context\":\"Insurance Business Act art. 2(1)(iii) and its Enforcement Order art. 1-4 address a conditional exclusion. Art. 1-4(1) specifies 1,000 counterparties. Art. 1-4(2)(i)-(iv) list cases that remain insurance business even with 1,000 or fewer counterparties: linked organizations whose combined count exceeds 1,000, organizations that jointly invest collected premiums or jointly reinsure their insurance contracts and whose combined count exceeds 1,000, reinsurance underwriting, and underwriting that includes annual insurance premiums received from one individual over JPY 500,000 or from one corporation over JPY 10 million. The pack's operating limits confer no statutory exclusion, license or registration.\",\":sources\":[{\":url\":\"https://laws.e-gov.go.jp/law/407AC0000000105\",\":provisions\":\"Arts. 2(1), 3(1), 3(4)(ii), 3(5)(ii), 272(1)\"},{\":url\":\"https://laws.e-gov.go.jp/law/407CO0000000425\",\":provisions\":\"Art. 1-4(1), (2)(i)-(iv)\"},{\":url\":\"https://laws.e-gov.go.jp/law/421AC0000000059\",\":provisions\":\"Arts. 2(2), 37\"}]}",
      "kyosaiPackHealthInformation": "{\":classification\":\":special-care-required-personal-information\",\":prior-subject-consent-for-collection\":true,\":field-specific-consent-for-third-party-disclosure\":true,\":third-party-opt-out\":false,\":participant-sharing\":\":minimum-need-indicator-only\",\":foreign-operator\":\"Hold foreign-operator processing and overseas disclosure pending Legal review of the actual handling and recipient. For the approved S0 consent route, provide the required information on the foreign regime and recipient safeguards before obtaining specific prior consent for foreign third-party disclosure. Article 28 applies based on actual handling and recipient, with statutory exceptions.\",\":sources\":[{\":url\":\"https://laws.e-gov.go.jp/law/415AC0000000057\",\":provisions\":\"Arts. 2(3), 20(2), 27(1)-(2), 28(1)-(3)\"},{\":url\":\"https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/\",\":provisions\":\"Foreign third-party guidance, sections 2-2 and 4\"},{\":url\":\"https://www.ppc.go.jp/personalinfo/faq/APPI_QA/\",\":provisions\":\"Q12-3 through Q12-5 on server location, handling and recipients\"}]}",
      "kyosaiPackBenefitTaxation": "{\":status\":\":unresolved\",\":reviewer\":\":tax-accountant\",\":review-when\":\":payment-flow-decided\",\":review-scope\":\"Confirm both recipient and operator treatment once the payment flow is chosen. Consider possible gift and gift-tax treatment for individual-to-individual transfers and possible temporary income if a corporation is the payer. Review the potential treatment of customary sympathy payments. Make no automatic tax or exemption determination for S0.\",\":sources\":[{\":url\":\"https://laws.e-gov.go.jp/law/340AC0000000033\",\":provisions\":\"Art. 9(1)(xvii)-(xviii)\"},{\":url\":\"https://laws.e-gov.go.jp/law/340CO0000000096\",\":provisions\":\"Art. 30(i)-(iii), including qualifying sympathy payments\"},{\":url\":\"https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1490.htm\",\":provisions\":\"Temporary income, example (4)\"}]}",
      "kyosaiPackSourcesAccessedOn": "2026-12-08"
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
          "ns": "kyosai.pack",
          "name": "jurisdiction"
        },
        "JPN"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kyosai.pack",
          "name": "stage"
        },
        "S0"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kyosai.pack",
          "name": "review"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "basis"
              },
              {
                "$edn": "kw",
                "name": "owner-approved-internal-legal-review"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "approved-on"
              },
              "2026-12-03"
            ],
            [
              {
                "$edn": "kw",
                "name": "qualified-signoff"
              },
              {
                "$edn": "kw",
                "name": "pending"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "authority"
              },
              "https://linear.app/kotobalabs/issue/AWAI-378#comment-f168f8ea-d0ab-486c-ac48-6491d66041f2"
            ],
            [
              {
                "$edn": "kw",
                "name": "jurisdiction-policy"
              },
              "https://linear.app/kotobalabs/issue/AWAI-342"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "kyosai.pack",
          "name": "mutual-aid"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "discretionary-relief"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "mode"
                    },
                    {
                      "$edn": "kw",
                      "name": "case-by-case-discretionary-relief"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixed-benefit-promise"
                    },
                    false
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "loss-indemnity-promise"
                    },
                    false
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "within-voluntary-contributions"
                    },
                    true
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "contributions"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "timing"
                    },
                    {
                      "$edn": "kw",
                      "name": "after-incident"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "voluntary"
                    },
                    true
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "advance-premiums"
                    },
                    false
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "pooled-in-advance"
                    },
                    false
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "operator-custody"
                    },
                    false
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "operating-limits"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "basis"
                    },
                    {
                      "$edn": "kw",
                      "name": "internal-s0-policy"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "max-counterparties"
                    },
                    1000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "max-annual-contributions-per-person-jpy"
                    },
                    500000
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "annual-total"
                    },
                    {
                      "$edn": "kw",
                      "name": "cumulative-per-contributor"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "human-approval"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "required-for"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "contribution-appeal"
                        },
                        {
                          "$edn": "kw",
                          "name": "relief-decision"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "automated-payment"
                    },
                    false
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "disclosure"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "required-at"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "before-enrollment"
                        },
                        {
                          "$edn": "kw",
                          "name": "at-benefit"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "notice"
                    },
                    "保険ではありません。給付の約束はありません"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "restricted-terms"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "保険",
                        "補償",
                        "共済",
                        "保障",
                        "必ず"
                      ]
                    }
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "kyosai.pack",
          "name": "insurance-regulation"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "s0-basis"
              },
              {
                "$edn": "kw",
                "name": "internal-legal-review"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "boundary-review"
              },
              "Keep S0 on hold before introducing a benefit promise, advance premiums or pooling, exceeding 1,000 counterparties, or allowing operator custody. Refer changes to Decision and Legal and obtain external counsel review before proceeding. If pursuing small-amount short-term insurance, obtain the applicable registration before operating."
            ],
            [
              {
                "$edn": "kw",
                "name": "regulatory-scope"
              },
              "Insurance Business Act arts. 2(1) and 3(1), (4)(ii), (5)(ii) govern insurance underwriting, including disease, injury and treatment coverage. Art. 272(1) governs small-amount short-term registration. Operator custody or intermediation requires separate review of the payment flow under Payment Services Act arts. 2(2) and 37."
            ],
            [
              {
                "$edn": "kw",
                "name": "statutory-context"
              },
              "Insurance Business Act art. 2(1)(iii) and its Enforcement Order art. 1-4 address a conditional exclusion. Art. 1-4(1) specifies 1,000 counterparties. Art. 1-4(2)(i)-(iv) list cases that remain insurance business even with 1,000 or fewer counterparties: linked organizations whose combined count exceeds 1,000, organizations that jointly invest collected premiums or jointly reinsure their insurance contracts and whose combined count exceeds 1,000, reinsurance underwriting, and underwriting that includes annual insurance premiums received from one individual over JPY 500,000 or from one corporation over JPY 10 million. The pack's operating limits confer no statutory exclusion, license or registration."
            ],
            [
              {
                "$edn": "kw",
                "name": "sources"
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
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/407AC0000000105"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Arts. 2(1), 3(1), 3(4)(ii), 3(5)(ii), 272(1)"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/407CO0000000425"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Art. 1-4(1), (2)(i)-(iv)"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/421AC0000000059"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Arts. 2(2), 37"
                      ]
                    ]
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
          "ns": "kyosai.pack",
          "name": "health-information"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "classification"
              },
              {
                "$edn": "kw",
                "name": "special-care-required-personal-information"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "prior-subject-consent-for-collection"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "field-specific-consent-for-third-party-disclosure"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "third-party-opt-out"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "name": "participant-sharing"
              },
              {
                "$edn": "kw",
                "name": "minimum-need-indicator-only"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "foreign-operator"
              },
              "Hold foreign-operator processing and overseas disclosure pending Legal review of the actual handling and recipient. For the approved S0 consent route, provide the required information on the foreign regime and recipient safeguards before obtaining specific prior consent for foreign third-party disclosure. Article 28 applies based on actual handling and recipient, with statutory exceptions."
            ],
            [
              {
                "$edn": "kw",
                "name": "sources"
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
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/415AC0000000057"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Arts. 2(3), 20(2), 27(1)-(2), 28(1)-(3)"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Foreign third-party guidance, sections 2-2 and 4"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://www.ppc.go.jp/personalinfo/faq/APPI_QA/"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Q12-3 through Q12-5 on server location, handling and recipients"
                      ]
                    ]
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
          "ns": "kyosai.pack",
          "name": "benefit-taxation"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "unresolved"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "reviewer"
              },
              {
                "$edn": "kw",
                "name": "tax-accountant"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "review-when"
              },
              {
                "$edn": "kw",
                "name": "payment-flow-decided"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "review-scope"
              },
              "Confirm both recipient and operator treatment once the payment flow is chosen. Consider possible gift and gift-tax treatment for individual-to-individual transfers and possible temporary income if a corporation is the payer. Review the potential treatment of customary sympathy payments. Make no automatic tax or exemption determination for S0."
            ],
            [
              {
                "$edn": "kw",
                "name": "sources"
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
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/340AC0000000033"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Art. 9(1)(xvii)-(xviii)"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://laws.e-gov.go.jp/law/340CO0000000096"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Art. 30(i)-(iii), including qualifying sympathy payments"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "url"
                        },
                        "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1490.htm"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "provisions"
                        },
                        "Temporary income, example (4)"
                      ]
                    ]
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
          "ns": "kyosai.pack",
          "name": "sources-accessed-on"
        },
        "2026-12-08"
      ]
    ]
  }
] as const;
