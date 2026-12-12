import { NextResponse } from "next/server";
import { evaluateRealMoneyEligibility } from "@/lib/real-money-policy";

export const dynamic = "force-dynamic";

export async function GET() {
  // No client-supplied header or request value is accepted as location evidence.
  // Until a certified server-side geolocation integration is configured, location
  // is UNKNOWN and the eligibility policy always denies real-money play.
  const result = evaluateRealMoneyEligibility(null);
  return NextResponse.json(result, { status: 200 });
}
