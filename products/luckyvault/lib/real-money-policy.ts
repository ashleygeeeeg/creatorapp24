export type Jurisdiction = "OH" | string;

export type EligibilityResult = {
  allowed: false;
  jurisdiction: string;
  reason: string;
  mode: "preview";
};

const OHIO_POLICY = {
  status: "blocked",
  reason: "Ohio does not currently authorize standalone real-money online casino games.",
} as const;

/**
 * Fail-closed policy placeholder.
 * Production must use a certified server-side geolocation source, operator licensing
 * records, regulator-approved market rules, and a reviewed policy service.
 * Never trust a jurisdiction supplied in a request body or browser storage.
 */
export function evaluateRealMoneyEligibility(
  jurisdiction: Jurisdiction | null,
): EligibilityResult {
  const code = jurisdiction?.toUpperCase() ?? "UNKNOWN";

  if (code === "OH" || code === "UNKNOWN") {
    return {
      allowed: false,
      jurisdiction: code,
      reason: code === "OH" ? OHIO_POLICY.reason : "Verified location is unavailable.",
      mode: "preview",
    };
  }

  return {
    allowed: false,
    jurisdiction: code,
    reason: "No regulator-approved market policy has been configured for this jurisdiction.",
    mode: "preview",
  };
}
