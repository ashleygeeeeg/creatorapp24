import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    product: "LuckyVault Casino",
    environment: process.env.NODE_ENV ?? "development",
    mode: "preview",
    realMoney: {
      depositsEnabled: false,
      wageringEnabled: false,
      withdrawalsEnabled: false,
      reason: "Regulatory authorization and certified integrations are not configured.",
    },
    games: ["slots", "blackjack", "roulette", "video-poker"],
  });
}
