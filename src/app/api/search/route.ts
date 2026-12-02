import { NextRequest, NextResponse } from "next/server";
import { searchPortal, SEARCH_CATEGORIES, type SearchCategory } from "@/data/search-index";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").slice(0, 120);
  const rawCategory = searchParams.get("category") ?? "All";
  const category: SearchCategory = SEARCH_CATEGORIES.includes(rawCategory as SearchCategory)
    ? (rawCategory as SearchCategory)
    : "All";
  const limitParam = Number(searchParams.get("limit") ?? "25");
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 50) : 25;

  const results = searchPortal(q, category, limit);

  return NextResponse.json({
    query: q,
    category,
    count: results.length,
    results,
  });
}
