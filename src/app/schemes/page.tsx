"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { GOVERNMENT_SCHEMES } from "@/data/schemes";
import { Badge } from "@/components/ui/badge";

const SCHEME_CATEGORIES = [
  "All",
  "Agriculture & Rural",
  "Healthcare",
  "Education & Skills",
  "Housing & Urban",
  "Clean Energy",
  "Enterprise & Innovation",
  "Financial Inclusion",
] as const;

export default function SchemesPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"All" | "Central" | "State">("All");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GOVERNMENT_SCHEMES.filter((s) => {
      if (level !== "All" && s.level !== level) return false;
      if (category !== "All" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.objective.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.targetBeneficiaries.toLowerCase().includes(q)
      );
    });
  }, [query, level, category]);

  return (
    <>
      <PageHero
        eyebrow="Scheme Explorer"
        title="Government Schemes & Programmes"
        description="Filter Central and State schemes by sector, eligibility, and target beneficiaries. Every listing links directly to its official portal."
        breadcrumbs={[
          { label: "Citizen Information", href: "/citizen-services" },
          { label: "Government Schemes" },
        ]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-10">
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#667085]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by scheme name, beneficiary, or ministry..."
                aria-label="Search government schemes"
                className="w-full h-10 pl-10 pr-4 rounded-md border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#174A83]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by scheme level"
                value={level}
                onChange={(e) => setLevel(e.target.value as "All" | "Central" | "State")}
                className="w-full h-10 px-3 rounded-md border border-[#E5E7EB] bg-white text-sm text-[#17202A]"
              >
                <option value="All">All Levels (Central &amp; State)</option>
                <option value="Central">Central Schemes</option>
                <option value="State">State Schemes</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by scheme category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-[#E5E7EB] bg-white text-sm text-[#17202A]"
              >
                {SCHEME_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-10 text-center">
              <p className="text-sm text-[#667085]">
                No schemes matched your filters. Try clearing your search query or changing the category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((scheme) => (
                <article
                  key={scheme.id}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between hover:border-[#000080]/50 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant={scheme.level === "Central" ? "navy" : "saffron"}>
                        {scheme.level}
                        {scheme.stateName ? ` • ${scheme.stateName}` : ""}
                      </Badge>
                      <Badge variant="neutral">{scheme.category}</Badge>
                    </div>
                    <h2 className="text-lg font-semibold text-[#17202A]">
                      <Link href={`/schemes/${scheme.slug}`} className="hover:text-[#000080]">
                        {scheme.name}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-[#174A83] mt-1">
                      {scheme.department}
                    </p>
                    <p className="text-sm text-[#667085] mt-3 leading-relaxed">
                      {scheme.objective}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#174A83] hover:underline"
                    >
                      Official Portal <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      href={`/schemes/${scheme.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#000080] hover:underline"
                    >
                      Eligibility &amp; Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
