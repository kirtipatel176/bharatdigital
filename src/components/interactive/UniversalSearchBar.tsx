"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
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
        <div className="relative flex flex-col sm:flex-row gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-sm focus-within:border-[#174A83] focus-within:ring-2 focus-within:ring-[#174A83]/15 transition-all">
          <div className="relative flex-1 flex items-center">
            <Search
              className="absolute left-3.5 h-5 w-5 text-[#667085] pointer-events-none"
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
              className="w-full h-11 pl-11 pr-3 text-sm sm:text-base text-[#17202A] placeholder:text-[#667085] bg-transparent focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-6 rounded-lg bg-[#000080] text-white text-sm font-medium hover:bg-[#174A83] transition-colors shrink-0"
          >
            {t.search.button}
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

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Search categories">
        {SEARCH_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              category === cat
                ? "bg-[#000080] text-white border-[#000080]"
                : "bg-white text-[#667085] border-[#E5E7EB] hover:border-[#174A83] hover:text-[#17202A]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Popular Searches */}
      {!compact && (
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#667085]">
          <span className="font-medium">{t.search.popularLabel}</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                router.push(`/search?q=${encodeURIComponent(term)}`);
              }}
              className="rounded-md bg-[#F7F8FA] px-2.5 py-1 text-[#174A83] hover:bg-[#E5E7EB]/70 transition-colors font-medium"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
