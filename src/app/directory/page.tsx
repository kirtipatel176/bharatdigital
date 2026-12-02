"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { MINISTRIES, OFFICIAL_PORTALS } from "@/data/government";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = [
  "All",
  "Governance & Home",
  "Economy & Finance",
  "Infrastructure & Energy",
  "Social & Human Development",
  "Science & Digital",
  "External & Defence",
] as const;

export default function DirectoryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MINISTRIES.filter((m) => {
      if (category !== "All" && m.category !== category) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.mandate.toLowerCase().includes(q) ||
        m.keyDepartments.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <>
      <PageHero
        eyebrow="Union Government Directory"
        title="Ministries, Departments & Official Portals"
        description="Search key Union Ministries, subordinate departments, and verified Government of India digital portals."
        breadcrumbs={[
          { label: "Government", href: "/government" },
          { label: "Directory" },
        ]}
      />

      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          {/* Search & Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#667085]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ministries, departments, or mandates..."
                aria-label="Search ministries and departments"
                className="w-full h-10 pl-10 pr-4 rounded-md border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#174A83]"
              />
            </div>

            <select
              aria-label="Filter ministries by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 px-3 rounded-md border border-[#E5E7EB] bg-white text-sm text-[#17202A]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <Badge variant="navy">{m.category}</Badge>
                  <h2 className="text-lg font-semibold text-[#17202A] mt-3">
                    {m.name}
                  </h2>
                  <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                    {m.mandate}
                  </p>
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                      Key Departments &amp; Agencies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.keyDepartments.map((dept) => (
                        <span
                          key={dept}
                          className="rounded bg-[#F7F8FA] border border-[#E5E7EB] px-2 py-0.5 text-xs text-[#17202A]"
                        >
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
                  <a
                    href={m.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A83] hover:underline"
                  >
                    Official Website <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bd-section bg-[#F7F8FA]">
        <div className="bd-container">
          <h2 className="text-2xl font-semibold text-[#17202A] mb-6">
            Verified National Digital Portals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_PORTALS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#E5E7EB] bg-white p-5 hover:border-[#000080] transition-colors block"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">{p.category}</Badge>
                  <ExternalLink className="h-3.5 w-3.5 text-[#174A83]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[#17202A] mt-3">{p.name}</h3>
                <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                  {p.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
