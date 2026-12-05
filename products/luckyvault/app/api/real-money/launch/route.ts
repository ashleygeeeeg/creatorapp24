import { NextResponse } from "next/server";

export async function POST() {
  // Deliberately fail closed. No player-supplied jurisdiction, balance, or client
  // flag can turn on regulated wagering. This endpoint remains disabled until a
  // reviewed operator integration and regulator-approved deployment are present.
  return NextResponse.json(
    {
      error: "REAL_MONEY_DISABLED",
      message: "LuckyVault is a product preview. Real-money casino play is not enabled.",
      depositsEnabled: false,
      wageringEnabled: false,
      withdrawalsEnabled: false,
    },
    { status: 423 },
  );
}
