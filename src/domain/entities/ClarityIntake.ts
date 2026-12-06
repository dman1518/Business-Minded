/**
 * The 13 intake questions from the paid-offer spec, plus a required
 * Florida-eligibility attestation (operatesInFlorida) added 2026-12-06
 * to support the Florida-only founding cohort. Kept as a single
 * structured object (persisted as JSON) rather than one DB column per
 * question, validated server-side against this exact shape via Zod
 * before being written (see application/dto/SubmitClarityIntakeDto.ts).
 */
export interface ClarityIntakeAnswers {
  businessDescription: string;
  primaryCustomer: string;
  approxAnnualRevenue: string;
  teamSize: string;
  mostUrgentProblem: string;
  ninetyDayOutcome: string;
  whatYouveAlreadyTried: string;
  metricsCurrentlyTracked: string;
  implementationBlockers: string;
  approvalNeededFromOthers: boolean;
  isOwnerOrDecisionMaker: boolean;
  readyToActWithinThirtyDays: boolean;
  otherAttendees: string | null;
  // Required attestation for the Florida-only founding cohort. Stored
  // verbatim (not just inferred from a timestamp) so it is provable
  // later which purchases attested to Florida eligibility. See
  // SubmitClarityIntakeSchema for the server-side enforcement that
  // rejects a submission where this is false.
  operatesInFlorida: boolean;
}

export interface ClarityIntake {
  id: string;
  purchaseId: string;
  answers: ClarityIntakeAnswers;
  status: "draft" | "submitted";
  submittedAt: Date | null;
  consentTimestamp: Date | null;
  consentPolicyVersion: string | null;
  createdAt: Date;
  updatedAt: Date;
}
