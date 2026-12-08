import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CANONICAL_EDN_FORMS } from "./data/jurisdictions_jpn_kyosai-s0.osdk.mts";
import { checkS0Proposal, type S0Proposal } from "./kyosai-s0.mts";
import { canonicalEdnHash, ednToPlainJson, parseEdnAll } from "./tools/edn-parser.mts";

const notice = "保険ではありません。給付の約束はありません";
const synthetic: S0Proposal = {
  jurisdiction: "JPN",
  discretionaryRelief: true,
  fixedBenefitPromise: false,
  lossIndemnityPromise: false,
  withinVoluntaryContributions: true,
  postIncidentVoluntaryContributions: true,
  advancePremiums: false,
  pooledInAdvance: false,
  operatorCustody: false,
  counterpartyCount: 1000,
  maxAnnualContributionsPerPersonJpy: 500000,
  contributionAppealApprovedByHuman: true,
  reliefApprovedByHuman: true,
  automatedPayment: false,
  beforeEnrollmentCopy: `参加のご案内。${notice}`,
  atBenefitCopy: `お見舞いのご案内。${notice}`,
  otherPublicCopy: "任意のお見舞い",
};

test("synthetic JPN proposal passes at both inclusive internal limits", () => {
  assert.deepEqual(checkS0Proposal(synthetic), []);
});

const rejected: [string, Partial<S0Proposal>, string][] = [
  ["a non-JPN jurisdiction", { jurisdiction: "NLD" }, "unsupported-jurisdiction"],
  ["a missing jurisdiction", { jurisdiction: undefined }, "unsupported-jurisdiction"],
  ["a fixed benefit promise", { fixedBenefitPromise: true }, "discretionary-relief-required"],
  ["a loss indemnity promise", { lossIndemnityPromise: true }, "discretionary-relief-required"],
  ["non-discretionary relief", { discretionaryRelief: false }, "discretionary-relief-required"],
  ["relief beyond contributions", { withinVoluntaryContributions: false }, "discretionary-relief-required"],
  ["non-voluntary or pre-incident contributions", { postIncidentVoluntaryContributions: false }, "post-incident-no-custody-required"],
  ["advance premiums", { advancePremiums: true }, "post-incident-no-custody-required"],
  ["advance pooling", { pooledInAdvance: true }, "post-incident-no-custody-required"],
  ["operator custody", { operatorCustody: true }, "post-incident-no-custody-required"],
  ["1,001 counterparties", { counterpartyCount: 1001 }, "s0-operating-limits"],
  ["JPY 500,001 in annual contributions", { maxAnnualContributionsPerPersonJpy: 500001 }, "s0-operating-limits"],
  ["a missing annual total", { maxAnnualContributionsPerPersonJpy: undefined }, "s0-operating-limits"],
  ["a fractional count", { counterpartyCount: 1.5 }, "s0-operating-limits"],
  ["a negative annual total", { maxAnnualContributionsPerPersonJpy: -1 }, "s0-operating-limits"],
  ["a missing appeal approval", { contributionAppealApprovedByHuman: undefined }, "human-approval-required"],
  ["a denied relief approval", { reliefApprovedByHuman: false }, "human-approval-required"],
  ["automated payment", { automatedPayment: true }, "human-approval-required"],
  ["no pre-enrollment notice", { beforeEnrollmentCopy: "参加のご案内" }, "disclosure-required"],
  ["no benefit notice", { atBenefitCopy: "お見舞いのご案内" }, "disclosure-required"],
  ["restricted copy next to the notice", { beforeEnrollmentCopy: `${notice} 共済` }, "disclosure-required"],
  ...["保険", "補償", "共済", "保障", "必ず"].map<[string, Partial<S0Proposal>, string]>((term) =>
    [`restricted public copy (${term})`, { otherPublicCopy: term }, "disclosure-required"]),
];

for (const [description, change, reason] of rejected) {
  test(`holds ${description}`, () => {
    assert.deepEqual(checkS0Proposal({ ...synthetic, ...change }), [reason]);
  });
}

const packUrl = new URL("../jurisdictions/jpn/kyosai-s0.edn", import.meta.url);
const packSource = readFileSync(packUrl, "utf8");

test("pack retains four jurisdiction topics and unresolved tax review", () => {
  const pack = ednToPlainJson(CANONICAL_EDN_FORMS[0]) as Record<string, unknown>;
  for (const topic of ["mutual-aid", "insurance-regulation", "health-information", "benefit-taxation"]) {
    assert.ok(Object.hasOwn(pack, `:kyosai.pack/${topic}`));
  }
  const taxation = pack[":kyosai.pack/benefit-taxation"] as Record<string, unknown>;
  assert.equal(taxation[":status"], ":unresolved");
  assert.equal(taxation[":reviewer"], ":tax-accountant");
  assert.equal(taxation[":review-when"], ":payment-flow-decided");
});

test("EDN and OSDK mirror have identical canonical forms and detect deliberate drift", () => {
  const mirrorHash = canonicalEdnHash(CANONICAL_EDN_FORMS);
  assert.equal(canonicalEdnHash(parseEdnAll(packSource)), mirrorHash);
  const drifted = packSource.replace(":status :unresolved", ":status :exempt");
  assert.notEqual(canonicalEdnHash(parseEdnAll(drifted)), mirrorHash);
});
