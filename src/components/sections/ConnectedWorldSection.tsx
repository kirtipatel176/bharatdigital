"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import {
  GLOBAL_INSTITUTIONS,
  PARTNERSHIP_PILLARS,
} from "@/data/world-diplomacy";

export function ConnectedWorldSection() {
  return (
    <section
      id="connected-world"
      aria-labelledby="global-heading"
      className="bd-section bg-white border-b border-[#E5E7EB]"
    >
      <div className="bd-container space-y-12">
        <SectionHeader
          eyebrow="India on the Global Stage"
          title="India & The Connected World."
          description="Building partnerships. Shaping a shared future. From diplomatic partnerships to global innovation, India works with nations to build a more connected and prosperous future."
          actionLabel="Explore India's Global Presence"
          actionHref="/world"
        />

        {/* Three Editorial Partnership Cards — Horizontal scroll on mobile, 3-col on desktop */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PARTNERSHIP_PILLARS.map((pillar) => {
            const isExternal = pillar.href.startsWith("http");
            return (
              <article
                key={pillar.id}
                className="group snap-start min-w-[82%] sm:min-w-[58%] lg:min-w-0 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F5F5F7]">
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono font-semibold text-[#0071E3]">
                      {pillar.number}.
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#1D1D1F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#86868B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    {isExternal ? (
                      <a
                        href={pillar.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3] transition-colors"
                      >
                        <span>{pillar.linkLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3] transition-colors"
                      >
                        <span>{pillar.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Horizontal Institutional Strip + Interactive World Map CTA */}
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#86868B]">
              Multilateral Institutions &amp; Global Presence
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {GLOBAL_INSTITUTIONS.map((inst) => (
                <span
                  key={inst.id}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#000080]"
                >
                  {inst.acronym}
                  <span className="font-normal text-[#86868B]">· {inst.since}</span>
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/world#global-presence"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0071E3] px-5 py-3 text-sm font-medium text-white hover:bg-[#0066CC] transition-colors shrink-0"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Open Interactive World Map</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
