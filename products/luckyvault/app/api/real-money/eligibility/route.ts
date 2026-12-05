import { NextRequest, NextResponse } from "next/server";
import { evaluateRealMoneyEligibility } from "@/lib/real-money-policy";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  // Header is deliberately NOT treated as trusted geolocation evidence.
  // A production implementation must call the approved server-side geo provider.
  const jurisdiction = request.headers.get("x-verified-jurisdiction");
  const result = evaluateRealMoneyEligibility(jurisdiction);
  return NextResponse.json(result, { status: 200 });
}
