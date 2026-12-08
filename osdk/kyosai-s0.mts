import { CANONICAL_EDN_FORMS } from "./data/jurisdictions_jpn_kyosai-s0.osdk.mts";
import { ednToPlainJson } from "./tools/edn-parser.mts";

interface S0Pack {
  readonly ":kyosai.pack/jurisdiction": string;
  readonly ":kyosai.pack/mutual-aid": {
    readonly ":operating-limits": {
      readonly ":max-counterparties": number;
      readonly ":max-annual-contributions-per-person-jpy": number;
    };
    readonly ":disclosure": {
      readonly ":notice": string;
      readonly ":restricted-terms": readonly string[];
    };
  };
}

const pack = ednToPlainJson(CANONICAL_EDN_FORMS[0]) as S0Pack;
const rules = pack[":kyosai.pack/mutual-aid"];

export interface S0Proposal {
  readonly jurisdiction: string;
  readonly discretionaryRelief: boolean;
  readonly fixedBenefitPromise: boolean;
  readonly lossIndemnityPromise: boolean;
  readonly withinVoluntaryContributions: boolean;
  readonly postIncidentVoluntaryContributions: boolean;
  readonly advancePremiums: boolean;
  readonly pooledInAdvance: boolean;
  readonly operatorCustody: boolean;
  // Prospective JPN program count and highest per-person cumulative contribution
  // for the year, including the proposal. The caller must supply both totals.
  readonly counterpartyCount: number;
  readonly maxAnnualContributionsPerPersonJpy: number;
  readonly contributionAppealApprovedByHuman: boolean;
  readonly reliefApprovedByHuman: boolean;
  readonly automatedPayment: boolean;
  readonly beforeEnrollmentCopy: string;
  readonly atBenefitCopy: string;
  readonly otherPublicCopy: string;
}

function withinLimit(value: number, limit: number): boolean {
  return Number.isSafeInteger(value) && value >= 0 && value <= limit;
}

function containsRestrictedTerm(copy: string): boolean {
  const disclosure = rules[":disclosure"];
  const text = copy.normalize("NFKC").split(disclosure[":notice"]).join("");
  return disclosure[":restricted-terms"].some((term) => text.includes(term));
}

/** Checks proposal facts only. The result grants no execution or legal authority. */
export function checkS0Proposal(proposal: Partial<S0Proposal>): string[] {
  if (proposal.jurisdiction !== pack[":kyosai.pack/jurisdiction"]) {
    return ["unsupported-jurisdiction"];
  }

  const failures: string[] = [];
  if (proposal.discretionaryRelief !== true || proposal.fixedBenefitPromise !== false ||
      proposal.lossIndemnityPromise !== false || proposal.withinVoluntaryContributions !== true) {
    failures.push("discretionary-relief-required");
  }
  if (proposal.postIncidentVoluntaryContributions !== true || proposal.advancePremiums !== false ||
      proposal.pooledInAdvance !== false || proposal.operatorCustody !== false) {
    failures.push("post-incident-no-custody-required");
  }

  const limits = rules[":operating-limits"];
  if (!withinLimit(proposal.counterpartyCount ?? NaN, limits[":max-counterparties"]) ||
      !withinLimit(proposal.maxAnnualContributionsPerPersonJpy ?? NaN,
        limits[":max-annual-contributions-per-person-jpy"])) {
    failures.push("s0-operating-limits");
  }
  if (proposal.contributionAppealApprovedByHuman !== true || proposal.reliefApprovedByHuman !== true ||
      proposal.automatedPayment !== false) {
    failures.push("human-approval-required");
  }

  const notice = rules[":disclosure"][":notice"];
  const { beforeEnrollmentCopy, atBenefitCopy, otherPublicCopy } = proposal;
  if (typeof beforeEnrollmentCopy !== "string" || !beforeEnrollmentCopy.includes(notice) ||
      typeof atBenefitCopy !== "string" || !atBenefitCopy.includes(notice) ||
      typeof otherPublicCopy !== "string" ||
      [beforeEnrollmentCopy, atBenefitCopy, otherPublicCopy].some(containsRestrictedTerm)) {
    failures.push("disclosure-required");
  }
  return failures;
}
