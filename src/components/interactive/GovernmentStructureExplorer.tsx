"use client";

import React, { useState } from "react";
import { ArrowUpRight, Landmark, Scale, ShieldCheck, Users } from "lucide-react";
import {
  CONSTITUTIONAL_INSTITUTIONS,
  type ConstitutionalInstitution,
} from "@/data/government";
import { Badge } from "@/components/ui/badge";

const BRANCH_ICONS: Record<ConstitutionalInstitution["branch"], React.ReactNode> = {
  Executive: <Users className="h-4 w-4 text-[#000080]" aria-hidden="true" />,
  Legislature: <Landmark className="h-4 w-4 text-[#000080]" aria-hidden="true" />,
  Judiciary: <Scale className="h-4 w-4 text-[#000080]" aria-hidden="true" />,
  "Federal & Constitutional": <ShieldCheck className="h-4 w-4 text-[#000080]" aria-hidden="true" />,
};

export function GovernmentStructureExplorer() {
  const [selectedId, setSelectedId] = useState<string>(CONSTITUTIONAL_INSTITUTIONS[0].id);

  const selected =
    CONSTITUTIONAL_INSTITUTIONS.find((item) => item.id === selectedId) ??
    CONSTITUTIONAL_INSTITUTIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Co-equal institutional selector list */}
      <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="Constitutional Institutions">
        {CONSTITUTIONAL_INSTITUTIONS.map((inst) => {
          const isSelected = inst.id === selected.id;
          return (
            <button
              key={inst.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(inst.id)}
              className={`w-full text-left rounded-lg border p-4 transition-all ${
                isSelected
                  ? "border-[#000080] bg-white shadow-sm"
                  : "border-[#E5E7EB] bg-[#F7F8FA]/60 hover:bg-white hover:border-[#174A83]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {BRANCH_ICONS[inst.branch]}
                  <span className="font-semibold text-sm text-[#17202A]">
                    {inst.title}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#667085]">
                  {inst.constitutionalArticle}
                </span>
              </div>
              <p className="text-xs text-[#667085] mt-1.5 line-clamp-2">
                {inst.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Right: Detailed constitutional profile */}
      <div
        role="tabpanel"
        aria-label={selected.title}
        className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5E7EB]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="navy">{selected.branch}</Badge>
              <Badge variant="neutral">{selected.constitutionalArticle}</Badge>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#17202A]">
              {selected.title}
            </h3>
          </div>
          <a
            href={selected.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#174A83] hover:underline"
          >
            Official Website <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 text-base text-[#17202A] leading-relaxed">
          {selected.summary}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-3">
            Constitutional Responsibilities
          </h4>
          <ul className="space-y-2.5">
            {selected.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17202A] leading-relaxed">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#174A83] shrink-0"
                  aria-hidden="true"
                />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] p-4">
          <p className="text-xs font-semibold text-[#17202A] mb-1">
            Constitutional Balance &amp; Relationship
          </p>
          <p className="text-xs text-[#667085] leading-relaxed">
            {selected.relationshipNote}
          </p>
        </div>
      </div>
    </div>
  );
}
