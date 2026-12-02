"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { EconomyCharts } from "@/components/interactive/EconomyCharts";
import { NATIONAL_INDICATORS } from "@/data/indicators";
import { DEVELOPMENT_PILLARS, SCIENCE_PILLARS } from "@/data/culture-and-global";

const INDICATOR_CATEGORIES = [
  "All",
  "Economy",
  "Demographics",
  "Education",
  "Healthcare",
  "Infrastructure",
  "Energy",
  "Digital",
] as const;

export default function DevelopmentPage() {
  const [cat, setCat] = useState<string>("All");

  const filteredIndicators = useMemo(() => {
    if (cat === "All") return NATIONAL_INDICATORS;
    return NATIONAL_INDICATORS.filter((i) => i.category === cat);
  }, [cat]);

  return (
    <>
      <PageHero
        eyebrow="Growth, Innovation & Data"
        title="National Development, Economy & Science"
        description="Explore India's infrastructure expansion, macroeconomic trajectory, renewable energy transition, ISRO missions, and verified national indicators."
        breadcrumbs={[{ label: "Development & Economy" }]}
      />

      {/* Infrastructure & Sectors */}
      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="/images/development-infrastructure.jpg"
                  alt="Modern Indian electric train crossing a viaduct alongside solar panels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#17202A]">
                Multimodal Infrastructure &amp; Inclusive Growth
              </h2>
              <p className="text-base text-[#667085] leading-relaxed">
                Public capital expenditure across railways, highways, ports, clean energy, healthcare, and education is connecting regional markets and strengthening human capital across every state.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEVELOPMENT_PILLARS.map((p) => (
              <div key={p.id} className="rounded-xl border border-[#E5E7EB] p-6">
                <h3 className="text-base font-semibold text-[#17202A]">{p.title}</h3>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Economy Charts */}
      <section id="economy" className="bd-section bg-[#F7F8FA] border-b border-[#E5E7EB]">
        <div className="bd-container">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#17202A] mb-8">
            Economic &amp; Energy Visualisations
          </h2>
          <EconomyCharts />
        </div>
      </section>

      {/* Science & Technology */}
      <section id="science" className="bd-section bg-[#17202A] text-white">
        <div className="bd-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9933]">
              Science, Technology &amp; Innovation
            </p>
            <h2 className="text-3xl font-semibold">ISRO, Digital Public Infrastructure &amp; AI</h2>
            <div className="space-y-4">
              {SCIENCE_PILLARS.map((s) => (
                <div key={s.id} className="border-b border-white/15 pb-4 last:border-b-0">
                  <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                  <p className="text-xs text-white/75 mt-1 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15">
              <Image
                src="/images/science-isro-innovation.jpg"
                alt="Space launch vehicle on a coastal launchpad at dawn"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* National Data Explorer */}
      <section id="indicators" className="bd-section bg-white">
        <div className="bd-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#17202A]">
                National Data Explorer
              </h2>
              <p className="text-sm text-[#667085] mt-1">
                Every indicator includes unit, official source, reference period, and last updated date.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {INDICATOR_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    cat === c
                      ? "bg-[#000080] text-white border-[#000080]"
                      : "bg-[#F7F8FA] text-[#17202A] border-[#E5E7EB]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredIndicators.map((ind) => (
              <div
                key={ind.id}
                className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA]/50 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#174A83]">
                    {ind.category}
                  </span>
                  <h3 className="text-sm font-semibold text-[#17202A] mt-1">{ind.title}</h3>
                  <p className="text-3xl font-semibold text-[#000080] mt-3">{ind.value}</p>
                  <p className="text-xs text-[#667085]">{ind.unit}</p>
                  <p className="text-xs text-[#667085] mt-2 leading-relaxed">{ind.note}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-[11px] text-[#667085] space-y-1">
                  <p>
                    <span className="font-medium text-[#17202A]">Source:</span>{" "}
                    <a
                      href={ind.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#174A83] hover:underline"
                    >
                      {ind.source}
                    </a>
                  </p>
                  <p>
                    <span className="font-medium text-[#17202A]">Period:</span> {ind.referencePeriod}
                  </p>
                  <p>
                    <span className="font-medium text-[#17202A]">Updated:</span> {ind.lastUpdated}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
