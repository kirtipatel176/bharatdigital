"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ExternalLink, History, Search } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import {
  POPULAR_SEARCHES,
  SEARCH_CATEGORIES,
  searchPortal,
  type SearchCategory,
} from "@/data/search-index";
import { Badge } from "@/components/ui/badge";

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={i} className="bg-[#FF9933]/25 text-[#17202A] px-0.5 rounded">
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const initialCat = (searchParams.get("category") as SearchCategory) ?? "All";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<SearchCategory>(
    SEARCH_CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("bd_search_history") ?? "[]");
      if (Array.isArray(saved)) setHistory(saved.slice(0, 5));
    } catch {}
  }, []);

  const recordSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...history.filter((h) => h !== clean)].slice(0, 5);
    setHistory(next);
    try {
      localStorage.setItem("bd_search_history", JSON.stringify(next));
    } catch {}
  };

  const results = useMemo(() => searchPortal(query, category, 40), [query, category]);

  return (
    <section className="bd-section bg-white">
      <div className="bd-container">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            recordSearch(query);
          }}
          className="flex flex-col sm:flex-row gap-3 mb-6"
          role="search"
          aria-label="Search Bharat Digital"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-[#667085]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search government schemes, ministries, states, constitution..."
              aria-label="Search query"
              className="w-full h-12 pl-11 pr-4 rounded-lg border border-[#E5E7EB] text-base focus:outline-none focus:border-[#174A83]"
            />
          </div>
          <button
            type="submit"
            className="h-12 px-6 rounded-lg bg-[#000080] text-white text-sm font-medium hover:bg-[#174A83] transition-colors"
          >
            Search
          </button>
        </form>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter results by category">
          {SEARCH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                category === cat
                  ? "bg-[#000080] text-white border-[#000080]"
                  : "bg-[#F7F8FA] text-[#17202A] border-[#E5E7EB] hover:border-[#174A83]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Popular & Recent Searches */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085] mb-8 pb-6 border-b border-[#E5E7EB]">
          <span className="font-semibold text-[#17202A]">Popular:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                recordSearch(term);
              }}
              className="rounded bg-[#F7F8FA] px-2.5 py-1 text-[#174A83] hover:bg-[#E5E7EB]"
            >
              {term}
            </button>
          ))}

          {history.length > 0 && (
            <>
              <span className="ml-3 font-semibold text-[#17202A] inline-flex items-center gap-1">
                <History className="h-3.5 w-3.5" aria-hidden="true" /> Recent:
              </span>
              {history.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded bg-white border border-[#E5E7EB] px-2.5 py-1 text-[#17202A] hover:border-[#174A83]"
                >
                  {term}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Results */}
        <p className="text-xs text-[#667085] mb-4">
          Showing {results.length} {results.length === 1 ? "result" : "results"}
          {query.trim() ? ` for "${query.trim()}"` : ""}
        </p>

        {results.length === 0 ? (
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-10 text-center">
            <p className="text-base font-medium text-[#17202A]">No matching records found</p>
            <p className="text-sm text-[#667085] mt-1">
              Try a broader keyword (e.g., &ldquo;Health&rdquo;, &ldquo;Solar&rdquo;, &ldquo;Gujarat&rdquo;, &ldquo;Parliament&rdquo;) or switch category to All.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
            {results.map((doc) => (
              <div
                key={doc.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge variant="navy">{doc.category}</Badge>
                  </div>
                  <h2 className="text-base font-semibold text-[#17202A]">
                    <Link href={doc.href} className="hover:text-[#000080]">
                      {highlightMatch(doc.title, query)}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#667085] mt-1 leading-relaxed">
                    {highlightMatch(doc.description, query)}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {doc.externalUrl && (
                    <a
                      href={doc.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#174A83] hover:underline"
                    >
                      Source <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={doc.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#000080] hover:underline"
                  >
                    Open <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function SearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Intelligent Government Search"
        title="Search Bharat Digital"
        description="Search across Union Ministries, Government Schemes, all 28 States & 8 Union Territories, Constitutional Institutions, Publications, and Official Sources."
        breadcrumbs={[{ label: "Search" }]}
      />
      <Suspense fallback={<div className="bd-container py-16 text-sm text-[#667085]">Loading search index...</div>}>
        <SearchContent />
      </Suspense>
    </>
  );
}
