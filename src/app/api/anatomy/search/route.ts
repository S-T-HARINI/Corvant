import { NextRequest, NextResponse } from "next/server";
import { searchAnatomy } from "@/lib/search-engine";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  if (q.length > 160) {
    return NextResponse.json(
      { error: "Search query must be 160 characters or fewer." },
      { status: 400 }
    );
  }

  const limitRaw = Number(request.nextUrl.searchParams.get("limit") ?? 25);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(100, Math.round(limitRaw))) : 25;

  const response = searchAnatomy(q, limit);
  return NextResponse.json(response);
}
