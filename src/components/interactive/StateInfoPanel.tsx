"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe, MapPin } from "lucide-react";
import type { StateUT } from "@/data/states";
import { Badge } from "@/components/ui/badge";

interface StateInfoPanelProps {
  selectedState: StateUT;
}

const DISCOVER_TOPICS = [
  "Geography and nature",
  "History and heritage",
  "Culture and traditions",
  "Economy and industries",
  "Education and institutions",
  "Tourism and destinations",
];

export function StateInfoPanel({ selectedState }: StateInfoPanelProps) {
  return (
    <aside
      aria-label={`Selected territory details: ${selectedState.name}`}
      className="rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden flex flex-col justify-between h-full"
    >
      <div>
        {/* Representative Editorial Image */}
        <div className="relative h-44 w-full bg-[#F7F8FA] border-b border-[#E5E7EB]">
          <Image
            src={selectedState.image}
            alt={`Editorial view representing ${selectedState.name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 35vw"
            loading="lazy"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Badge variant={selectedState.type === "State" ? "navy" : "saffron"}>
                {selectedState.type}
              </Badge>
              <Badge variant="neutral">{selectedState.region} India</Badge>
            </div>
            <span className="text-[11px] font-medium text-white/95 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded">
              Est. {selectedState.formationYear}
            </span>
          </div>
        </div>

        {/* Core Editorial Details */}
        <div className="p-6">
          <h3 className="text-2xl font-semibold tracking-tight text-[#17202A]">
            {selectedState.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#667085]">
            <span className="inline-flex items-center gap-1 font-medium text-[#17202A]">
              <MapPin className="h-3.5 w-3.5 text-[#174A83]" aria-hidden="true" />
              Capital: {selectedState.capital}
            </span>
            <span>Area: {selectedState.areaSqKm.toLocaleString("en-IN")} km²</span>
          </div>

          <p className="mt-4 text-sm text-[#17202A] leading-relaxed">
            {selectedState.overview}
          </p>

          <dl className="mt-5 space-y-3.5 text-xs border-t border-[#E5E7EB] pt-4">
            <div>
              <dt className="font-semibold text-[#667085] uppercase tracking-wider">
                Geography
              </dt>
              <dd className="text-[#17202A] mt-0.5 leading-relaxed">
                {selectedState.geography}
              </dd>
            </div>

            <div>
              <dt className="font-semibold text-[#667085] uppercase tracking-wider">
                Culture &amp; Heritage
              </dt>
              <dd className="text-[#17202A] mt-0.5 leading-relaxed">
                {selectedState.culture} ({selectedState.officialLanguages.join(", ")})
              </dd>
            </div>

            <div>
              <dt className="font-semibold text-[#667085] uppercase tracking-wider">
                Economy &amp; Development
              </dt>
              <dd className="text-[#17202A] mt-0.5 leading-relaxed">
                {selectedState.economy}
              </dd>
              <dd className="text-[#17202A] mt-1.5 flex flex-wrap gap-1.5">
                {selectedState.developmentHighlights.map((hl) => (
                  <span
                    key={hl}
                    className="rounded-md bg-[#F7F8FA] border border-[#E5E7EB] px-2 py-0.5 text-[11px]"
                  >
                    {hl}
                  </span>
                ))}
              </dd>
            </div>

            <div>
              <dt className="font-semibold text-[#667085] uppercase tracking-wider">
                Discover {selectedState.name}
              </dt>
              <dd className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-[#667085]">
                {DISCOVER_TOPICS.map((topic) => (
                  <span key={topic} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1 w-1 rounded-full bg-[#174A83] shrink-0"
                      aria-hidden="true"
                    />
                    {topic}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* Verified Sources */}
          <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-[11px] text-[#667085]">
            <span className="font-semibold text-[#17202A]">Verified Sources: </span>
            {selectedState.sources.map((src, idx) => (
              <React.Fragment key={src.organisation}>
                {idx > 0 && " • "}
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174A83] hover:underline"
                >
                  {src.organisation}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 py-4 bg-[#F7F8FA] border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
        <a
          href={selectedState.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#174A83] hover:underline"
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          Official Website
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
        <Link
          href={`/states/${selectedState.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#000080] px-4 py-2 text-xs font-medium text-white hover:bg-[#174A83] transition-colors"
        >
          Explore Full Profile
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
