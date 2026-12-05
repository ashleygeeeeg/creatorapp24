import { NextResponse } from "next/server";
import { games } from "@/lib/catalog";

export async function GET() {
  return NextResponse.json({ items: games, mode: "preview", wageringEnabled: false });
}
