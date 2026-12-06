"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ExternalLink, Search, X } from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import {
  POPULAR_SEARCHES,
  SEARCH_CATEGORIES,
  searchPortal,
  type SearchCategory,
} from "@/data/search-index";
import { Badge } from "@/components/ui/badge";

export function UniversalSearchBar({ compact = false }: { compact?: boolean }) {
  const { t } = usePortal();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SearchCategory>("All");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchPortal(query, category, 6);
  }, [query, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "All") params.set("category", category);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className={compact ? "w-full" : "w-full max-w-4xl mx-auto"}>
      <form onSubmit={handleSubmit} role="search" aria-label={t.search.title}>
        <div className="relative flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white p-1.5 pl-4 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)] focus-within:border-[#0071E3] focus-within:ring-4 focus-within:ring-[#0071E3]/10 transition-all">
          <Search
            className="h-4 w-4 sm:h-5 sm:w-5 text-[#86868B] shrink-0 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            placeholder={t.search.placeholder}
            aria-label={t.search.placeholder}
            className="w-full min-w-0 h-10 sm:h-11 px-1.5 text-[15px] sm:text-base text-[#1D1D1F] placeholder:text-[#86868B] bg-transparent focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="h-8 w-8 rounded-full flex items-center justify-center text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            aria-label={t.search.button}
            className="h-10 w-10 sm:w-auto sm:h-11 sm:px-6 rounded-full bg-[#0071E3] hover:bg-[#0066CC] active:scale-[0.98] text-white text-sm font-medium transition-all shrink-0 inline-flex items-center justify-center gap-1.5"
          >
            <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">{t.search.button}</span>
          </button>
        </div>

        {/* Instant suggestions dropdown */}
        {focused && query.trim().length > 0 && (
          <div
            role="region"
            aria-label="Search suggestions"
            className="mt-2 rounded-xl border border-[#E5E7EB] bg-white shadow-lg overflow-hidden divide-y divide-[#E5E7EB]"
          >
            {suggestions.length === 0 ? (
              <div className="p-4 text-sm text-[#667085]">{t.search.noResults}</div>
            ) : (
              suggestions.map((doc) => (
                <Link
                  key={doc.id}
                  href={doc.href}
                  className="flex items-start justify-between gap-4 p-3.5 hover:bg-[#F7F8FA] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-[#17202A]">
                        {doc.title}
                      </span>
                      <Badge variant="navy">{doc.category}</Badge>
                    </div>
                    <p className="text-xs text-[#667085] mt-1 line-clamp-1">
                      {doc.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#174A83] shrink-0 mt-1" aria-hidden="true" />
                </Link>
              ))
            )}
            <div className="bg-[#F7F8FA] px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="text-[#667085]">
                Press Enter to view all matching records
              </span>
              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                className="font-medium text-[#174A83] hover:underline inline-flex items-center gap-1"
              >
                Full Search <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </form>

      {/* Category Filter Pills — Edge-to-edge Horizontal Scroll on Mobile, Centered on Desktop */}
      <div
        className="mt-4 flex items-center sm:justify-center gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Search categories"
      >
        {SEARCH_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition-all ${
              category === cat
                ? "bg-[#000080] text-white border-[#000080] shadow-xs"
                : "bg-white text-[#1D1D1F]/75 border-[#E5E7EB] hover:border-[#000080]/40 hover:text-[#1D1D1F]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Popular Searches */}
      {!compact && (
        <div className="mt-3.5 flex items-center sm:justify-center gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:pb-0 text-xs text-[#86868B] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="font-medium shrink-0 text-[#6E6E73]">
            {t.search.popularLabel}
          </span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                router.push(`/search?q=${encodeURIComponent(term)}`);
              }}
              className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[#0066CC] hover:border-[#0071E3] hover:bg-[#F5F9FF] transition-colors font-medium whitespace-nowrap shrink-0"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
