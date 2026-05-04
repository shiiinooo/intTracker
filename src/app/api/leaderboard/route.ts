import { NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/leaderboard";

export const revalidate = 300;

export async function GET() {
  const data = await getLeaderboard();

  if (data.error && data.players.length === 0) {
    return NextResponse.json(data, { status: 500 });
  }

  return NextResponse.json(data);
}
