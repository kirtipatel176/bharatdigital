import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { WorldPresenceMap } from "@/components/interactive/WorldPresenceMap";
import {
  CULTURE_BORDERS_ITEMS,
  GLOBAL_DEVELOPMENT_ITEMS,
  GLOBAL_INSTITUTIONS,
  PARTNERSHIP_PILLARS,
} from "@/data/world-diplomacy";

export const metadata: Metadata = {
  title: "India & The Connected World",
  description:
    "Building partnerships. Shaping a shared future. Explore India's global diplomatic relationships, international cooperation, trade partnerships, cultural exchange, and multilateral institutions.",
};

export default function WorldPage() {
  return (
    <div className="bg-white text-[#1D1D1F] overflow-x-hidden">
      <Breadcrumbs items={[{ label: "India & The Connected World" }]} />

      {/* 1. WIDE EDITORIAL HERO SECTION */}
      <section
        aria-labelledby="world-hero-heading"
        className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 lg:py-20"
      >
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                India on the Global Stage
              </p>
              <h1
                id="world-hero-heading"
                className="mt-3 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.08]"
              >
                India &amp; The Connected World.
              </h1>
              <p className="mt-3 text-sm font-medium text-[#1D1D1F] tracking-tight">
                Building partnerships. Shaping a shared future.
              </p>
              <p className="mt-4 text-base sm:text-[17px] text-[#86868B] leading-relaxed max-w-xl">
                From diplomatic partnerships to global innovation, India works
                with nations to build a more connected and prosperous future.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#partnerships"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0071E3] px-5 py-3 text-sm font-medium text-white hover:bg-[#0066CC] transition-colors"
                >
                  <span>Explore Global Partnerships</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#global-presence"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
                >
                  <span>India&apos;s Global Presence</span>
                </a>
              </div>
            </div>

            {/* Right Documentary Photography Column */}
            <div className="lg:col-span-6">
              <figure className="rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-rashtrapati-bhavan.jpg"
                    alt="Rashtrapati Bhavan ceremonial diplomatic precinct in New Delhi, India"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 bg-white border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#86868B]">
                  <span>New Delhi · Ceremonial &amp; Diplomatic Precinct</span>
                  <span>Ministry of External Affairs</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GLOBAL PRESENCE SECTION — INTERACTIVE WORLD MAP */}
      <section
        id="global-presence"
        aria-labelledby="global-presence-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
              Diplomatic Footprint
            </p>
            <h2
              id="global-presence-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
            >
              India Across the World
            </h2>
            <p className="mt-3.5 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
              With over 190 resident diplomatic missions and posts worldwide,
              India engages partners across six continents through bilateral
              embassies, high commissions, and multilateral frameworks.
            </p>
          </div>

          <WorldPresenceMap />
        </div>
      </section>

      {/* 3. INTERNATIONAL PARTNERSHIPS — THREE EDITORIAL FEATURE CARDS */}
      <section
        id="partnerships"
        aria-labelledby="partnerships-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
              Strategic Pillars
            </p>
            <h2
              id="partnerships-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
            >
              Partnerships That Shape Our Future
            </h2>
          </div>

          {/* Horizontally scrollable on mobile, 3-column grid on desktop */}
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
        </div>
      </section>

      {/* 4. INDIA AND GLOBAL INSTITUTIONS */}
      <section
        id="institutions"
        aria-labelledby="institutions-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
                Multilateral Engagement
              </p>
              <h2
                id="institutions-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
              >
                India and Global Institutions
              </h2>
              <p className="mt-3.5 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
                Active participation across multilateral forums advancing
                rules-based cooperation, climate resilience, and inclusive
                global governance.
              </p>
            </div>
            <p className="text-xs text-[#86868B] shrink-0">
              Source: Ministry of External Affairs (MEA)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5E7EB] bg-white rounded-xl overflow-hidden">
            {GLOBAL_INSTITUTIONS.map((inst) => (
              <div
                key={inst.id}
                className="p-6 sm:p-7 border-r border-b border-[#E5E7EB] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#000080]">
                      {inst.acronym}
                    </span>
                    <span className="text-[11px] font-medium text-[#86868B]">
                      Since {inst.since}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
                    {inst.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#0071E3]">
                    {inst.role}
                  </p>
                  <p className="mt-3 text-sm text-[#86868B] leading-relaxed">
                    {inst.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERNATIONAL TRADE & COOPERATION — SPLIT EDITORIAL LAYOUT */}
      <section
        id="trade"
        aria-labelledby="trade-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
                International Trade &amp; Cooperation
              </p>
              <h2
                id="trade-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
              >
                Connecting Markets. Creating Opportunities.
              </h2>
              <p className="mt-4 text-base text-[#86868B] leading-relaxed">
                India strengthens global supply chains through Comprehensive
                Economic Partnership Agreements (CEPAs), Free Trade Agreements
                with partner regions including the UAE, Australia, and EFTA, and
                modernised maritime port and logistics corridors.
              </p>
              <p className="mt-3 text-sm text-[#86868B] leading-relaxed">
                Exports span engineering goods, pharmaceuticals, refined
                products, electronics, textiles, and information technology
                services across global markets.
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E7EB] text-xs text-[#86868B]">
                Source: Ministry of Commerce and Industry (MoCI) &amp;
                Directorate General of Foreign Trade (DGFT)
              </div>

              <div className="mt-6">
                <Link
                  href="/development"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0066CC] hover:text-[#0071E3] transition-colors"
                >
                  <span>Explore International Trade</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F5F5F7]">
                <Image
                  src="/images/development-infrastructure.jpg"
                  alt="Logistics, highway corridors, and modern trade infrastructure in India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CULTURE ACROSS BORDERS */}
      <section
        id="culture-borders"
        aria-labelledby="culture-borders-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
              Cultural Diplomacy
            </p>
            <h2
              id="culture-borders-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
            >
              India&apos;s Culture Beyond Borders
            </h2>
            <p className="mt-3.5 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
              Classical arts, traditional wellness, cuisine, festivals, and
              academic exchanges connect India&apos;s living heritage with
              communities worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Documentary Photography Pair */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-white">
                <Image
                  src="/images/culture-heritage-arts.jpg"
                  alt="Indian classical performing arts and cultural heritage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-white">
                <Image
                  src="/images/taj-mahal-4k.jpg"
                  alt="Taj Mahal, UNESCO World Heritage monument in Agra, India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Editorial Swiss List */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB]">
              {CULTURE_BORDERS_ITEMS.map((item) => (
                <div key={item.id} className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#86868B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL DEVELOPMENT & COOPERATION */}
      <section
        id="global-development"
        aria-labelledby="global-development-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
                Shared Progress
              </p>
              <h2
                id="global-development-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
              >
                Global Development &amp; Cooperation
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#86868B] leading-relaxed">
                India&apos;s development partnerships focus on climate resilience,
                clean energy, public health, humanitarian relief, and capacity
                building.
              </p>
            </div>
          </div>

          <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F5F5F7] mb-10">
            <Image
              src="/images/about-india-diversity.jpg"
              alt="Renewable energy, ecological diversity, and sustainable development in India"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLOBAL_DEVELOPMENT_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#138808]">
                  {item.domain}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#86868B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section
        aria-labelledby="world-cta-heading"
        className="py-16 sm:py-20 bg-[#F5F5F7]"
      >
        <div className="bd-container">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2">
                Ministry of External Affairs · Official Portal
              </p>
              <h2
                id="world-cta-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]"
              >
                Discover India&apos;s Global Journey.
              </h2>
              <p className="mt-3 text-base text-[#86868B] leading-relaxed">
                Explore India&apos;s partnerships, international engagements and
                contributions to a connected world.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="https://www.mea.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#000080] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#0071E3] transition-colors"
              >
                <span>Explore India&apos;s Global Presence →</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
