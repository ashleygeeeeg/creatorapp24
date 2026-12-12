export type Jurisdiction = string;

export type EligibilityResult = {
  allowed: false;
  jurisdiction: string;
  reason: string;
  mode: "preview";
};

const POLICY_REASONS: Record<string, string> = {
  OH: "Ohio is not an approved market for this Michigan-first product.",
  MI: "Michigan is a regulated iGaming market, but LuckyVault has no configured licensed operator, MGCB approvals, certified geolocation, or production authorization.",
  UNKNOWN: "Verified location is unavailable.",
};

/**
 * Fail-closed policy placeholder.
 *
 * This function intentionally never authorizes wagering. Michigan eligibility
 * requires a licensed casino/tribal operator partner, all applicable MGCB
 * licenses and approvals, certified server-side geolocation, and a reviewed
 * market configuration. Those integrations are not implemented.
 *
 * Never trust a client-provided jurisdiction, cookie, or arbitrary HTTP header.
 */
export function evaluateRealMoneyEligibility(
  verifiedJurisdiction: Jurisdiction | null,
): EligibilityResult {
  const code = verifiedJurisdiction?.toUpperCase() ?? "UNKNOWN";
  return {
    allowed: false,
    jurisdiction: code,
    reason: POLICY_REASONS[code] ??
      "No regulator-approved market policy has been configured for this jurisdiction.",
    mode: "preview",
  };
}
