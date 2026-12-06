"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Droplets,
  Globe,
  Leaf,
  Sun,
  Trees,
  Users,
} from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuickAccessSection } from "@/components/sections/QuickAccessSection";
import { DiscoverIndiaSection } from "@/components/sections/DiscoverIndiaSection";
import { ConstitutionalFrameworkSection } from "@/components/sections/ConstitutionalFrameworkSection";
import { ConnectedWorldSection } from "@/components/sections/ConnectedWorldSection";
import { LatestNewsSection } from "@/components/sections/LatestNewsSection";
import { IndiaInNumbersSection } from "@/components/sections/IndiaInNumbersSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { UniversalSearchBar } from "@/components/interactive/UniversalSearchBar";
import { InteractiveIndiaMap } from "@/components/interactive/InteractiveIndiaMap";
import { EconomyCharts } from "@/components/interactive/EconomyCharts";
import {
  InformationCard,
  StatisticBlock,
} from "@/components/ui/editorial-cards";
import {
  CULTURE_CATEGORIES,
  DEVELOPMENT_PILLARS,
  SCIENCE_PILLARS,
} from "@/data/culture-and-global";

const AT_A_GLANCE = [
  {
    value: "28",
    label: "States in the Union",
    source: "Constitution of India (First Schedule)",
    period: "Current",
    accent: "#FF9933",
  },
  {
    value: "8",
    label: "Union Territories",
    source: "Ministry of Home Affairs",
    period: "Current",
    accent: "#000080",
  },
  {
    value: "22",
    label: "Scheduled Languages",
    source: "Eighth Schedule, Constitution of India",
    period: "Current",
    accent: "#138808",
  },
  {
    value: "1950",
    label: "Constitutional Republic (26 Jan)",
    source: "Constitution of India",
    period: "In force since 1950",
    accent: "#0071E3",
  },
];

const PEOPLE_STORIES = [
  {
    title: "Students & Researchers",
    description:
      "Expanding higher education, IITs, AIIMS, and digital learning networks empowering India's youth.",
    meta: "Education & Research",
  },
  {
    title: "Farmers & Rural Communities",
    description:
      "Agricultural resilience, cooperative networks, and digital land and market access across villages.",
    meta: "Agriculture & Livelihoods",
  },
  {
    title: "Scientists & Engineers",
    description:
      "Building sovereign space missions, digital public infrastructure, and clean-energy grids.",
    meta: "Science & Engineering",
  },
  {
    title: "Artisans, Healthcare & Workers",
    description:
      "Preserving living craft traditions while strengthening community healthcare and modern industry.",
    meta: "Culture & Public Service",
  },
];

const CIVILISATION_MILESTONES = [
  {
    era: "c. 3300–1300 BCE",
    title: "Indus–Sarasvati Urban Civilisation",
    detail: "Planned cities, water management, and trade networks across northwestern India.",
  },
  {
    era: "c. 500 BCE – 1200 CE",
    title: "Classical Learning & Architecture",
    detail: "Universities of Takshashila and Nalanda, mathematical treatises, and temple architecture.",
  },
  {
    era: "1947 & 1950",
    title: "Independence & Democratic Republic",
    detail: "Sovereign independence in 1947 followed by the adoption of the Constitution in 1950.",
  },
];

export function HomePageClient() {
  const { t } = usePortal();
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);

  return (
    <>
      {/* SECTION 1 — Hero */}
      <HeroSection />

      {/* SECTION 2 — Universal Search & India at a Glance */}
      <section
        aria-labelledby="search-heading"
        className="relative py-12 sm:py-16 bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        {/* Subtle India Tricolor Precision Hairline */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 grid grid-cols-3 h-[2px]">
          <div className="bg-[#FF9933]" />
          <div className="bg-[#E5E7EB]" />
          <div className="bg-[#138808]" />
        </div>

        <div className="bd-container">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-7">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#000080] mb-2">
              Bharat Digital · National Gateway
            </p>
            <h2
              id="search-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-[#1D1D1F] leading-tight"
            >
              {t.search.title}
            </h2>
          </div>

          <UniversalSearchBar />

          <div
            aria-label="India at a Glance"
            className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
          >
            {AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="relative rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 overflow-hidden transition-colors hover:border-[#D2D2D7]"
              >
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-8 rounded-full mb-3 sm:mb-4"
                  style={{ backgroundColor: item.accent }}
                />
                <p className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1D1D1F] tabular-nums leading-none">
                  {item.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#1D1D1F] leading-snug">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] text-[#86868B] leading-snug">
                  {item.source} · {item.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Citizen Gateway */}
      <QuickAccessSection />

      {/* SECTION 4 — Discover India ("From Timeless Roots to New Horizons.") */}
      <DiscoverIndiaSection />

      {/* SECTION 5 — Constitution and Democracy ("Built on the Values of a Republic.") */}
      <ConstitutionalFrameworkSection />

      {/* SECTION 6 — Explore States & Union Territories */}
      <section
        aria-labelledby="states-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="EXPLORE INDIA"
            title="Discover Every Corner of India."
            description="Explore India's 28 states and 8 Union Territories. Discover their geography, people, culture, heritage, economy, and unique contributions to the nation."
            actionLabel="Browse All 36 Profiles"
            actionHref="/states"
          />

          <InteractiveIndiaMap showDirectory={false} />
        </div>
      </section>

      {/* SECTION 7 — India's People & Civilisation */}
      <section
        aria-labelledby="people-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Society & Civilisation"
            title="The Strength of India Is Its People."
            description="From students, farmers, and researchers to artisans and healthcare professionals, India's human diversity drives its democratic and economic vitality."
            actionLabel="History & Timeline"
            actionHref="/about#timeline"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PEOPLE_STORIES.map((story) => (
              <InformationCard
                key={story.title}
                icon={Users}
                meta={story.meta}
                title={story.title}
                description={story.description}
              />
            ))}
          </div>

          {/* Interactive Civilisation Timeline Strip */}
          <div className="mt-14 pt-10 border-t border-[#E5E7EB]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9933] mb-1.5">
                  A Civilisation That Continues to Inspire
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Milestones Across Five Millennia
                </h3>
              </div>
              <Link
                href="/about#timeline"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3]"
              >
                <span>View Complete Timeline</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5" role="tablist" aria-label="Historical eras">
              {CIVILISATION_MILESTONES.map((m, idx) => {
                const isSelected = idx === activeMilestoneIdx;
                return (
                  <button
                    key={m.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMilestoneIdx(idx)}
                    className={`text-left rounded-xl border p-5 transition-all ${
                      isSelected
                        ? "border-[#0071E3] bg-[#0071E3]/5 shadow-xs"
                        : "border-[#E5E7EB] bg-[#F5F5F7] hover:border-[#86868B]"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                      {m.era}
                    </p>
                    <h4 className="mt-1.5 text-base font-semibold text-[#1D1D1F]">
                      {m.title}
                    </h4>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                  {CIVILISATION_MILESTONES[activeMilestoneIdx].era}
                </span>
                <h4 className="text-lg font-semibold text-[#1D1D1F] mt-1">
                  {CIVILISATION_MILESTONES[activeMilestoneIdx].title}
                </h4>
                <p className="mt-1.5 text-sm text-[#86868B] leading-relaxed max-w-3xl">
                  {CIVILISATION_MILESTONES[activeMilestoneIdx].detail}
                </p>
              </div>
              <span className="text-[11px] text-[#86868B] shrink-0">
                Historical Synthesis • Archaeological &amp; Constitutional Archives
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — National Development & Infrastructure (Text Left, Image Right) */}
      <section
        aria-labelledby="development-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#138808] mb-2">
                Infrastructure, Sustainability &amp; Human Capital
              </p>
              <h2
                id="development-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
              >
                Building a Stronger Tomorrow.
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
                Coordinated national missions are expanding highways, electrified rail corridors, clean energy grids, healthcare access, and educational institutions across urban and rural India.
              </p>
              <div className="mt-6">
                <Link
                  href="/development"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3]"
                >
                  <span>Explore Development &amp; Economy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="/images/development-infrastructure.jpg"
                  alt="Modern Indian electric train crossing an elevated viaduct alongside solar panels at sunrise"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 pt-8 border-t border-[#E5E7EB]">
            {DEVELOPMENT_PILLARS.map((pillar) => (
              <div key={pillar.id}>
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#86868B] mt-1.5 leading-relaxed">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — Economy & Opportunities */}
      <section
        aria-labelledby="economy-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Growth, Trade & Sustainability"
            title={t.sections.economy}
            description="Verified macroeconomic indicators, clean-energy capacity growth, international trade corridors, and India's expanding startup and manufacturing ecosystem."
            actionLabel="Open Data Explorer"
            actionHref="/development#economy"
          />

          <EconomyCharts />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#E5E7EB]">
            <InformationCard
              icon={Compass}
              meta="Startup Ecosystem"
              title="1,40,000+ DPIIT Startups"
              description="Spanning fintech, deep-tech, climate resilience, and agritech across Tier-1 to Tier-3 cities."
            />
            <InformationCard
              icon={Building2}
              meta="Industrial Corridors"
              title="11+ National Corridors"
              description="Production-linked incentives strengthening domestic electronics, semiconductors, and EV manufacturing."
            />
            <InformationCard
              icon={Globe}
              meta="International Trade"
              title="Merchandise & Services"
              description="Expanding global exports across pharmaceuticals, engineering goods, IT, and digital services."
            />
            <InformationCard
              icon={Leaf}
              meta="Environment & Clean Energy"
              title="Renewable Transition"
              description="Rapid solar, wind, and green hydrogen expansion alongside forest and biodiversity conservation."
            />
          </div>
        </div>
      </section>

      {/* SECTION 10 — Science, Technology & Innovation */}
      <section aria-labelledby="science-heading" className="bd-section bg-[#1D1D1F] text-white">
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9933] mb-2">
                Space, AI &amp; Digital Public Infrastructure
              </p>
              <h2
                id="science-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-white leading-[1.12]"
              >
                India&apos;s Ideas. India&apos;s Innovations.
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-white/80 leading-relaxed">
                From frugal planetary exploration with ISRO to population-scale Digital Public Infrastructure and sovereign AI compute, Indian science is built for societal scale.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                {SCIENCE_PILLARS.map((item) => (
                  <div key={item.id}>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-white/75 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15">
                <Image
                  src="/images/science-isro-innovation.jpg"
                  alt="Space launch vehicle on a coastal launchpad at dawn representing India's space research"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — Culture, Heritage & Tourism */}
      <section
        aria-labelledby="culture-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Living Heritage"
            title="Many Traditions. One Living Heritage."
            description="Architectural monuments, classical performing arts, 22 scheduled languages, regional cuisine, and diverse tourism circuits across India."
            actionLabel="Explore Culture & Tourism"
            actionHref="/culture"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="/images/culture-heritage-arts.jpg"
                  alt="Carved Indian sandstone architecture paired with classical veena and handloom textiles in natural light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {CULTURE_CATEGORIES.map((cat) => (
                <div key={cat.id} className="border-b border-[#E5E7EB] pb-5 last:border-b-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                    {cat.subtitle}
                  </p>
                  <h3 className="text-lg font-semibold text-[#1D1D1F] mt-1">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#86868B] mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — Environment & Sustainability */}
      <section
        id="environment"
        aria-labelledby="environment-heading"
        className="bd-section bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Environment & Sustainability"
            title="Stewarding Biodiversity & Clean Energy."
            description="From the Western Ghats and Himalayan ecosystems to solar parks, watershed restoration, and climate-resilient agriculture, India balances growth with ecological stewardship."
            actionLabel="Explore Sustainability Data"
            actionHref="/development"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white">
              <Image
                src="/images/about-india-diversity.jpg"
                alt="Natural landscapes, forests, and biodiversity across India's ecological zones"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InformationCard
                icon={Trees}
                meta="Biodiversity & Forests"
                title="Forests & Wildlife Corridors"
                description="Protected national parks, tiger reserves, and community-led afforestation safeguard 4 of the world's 36 biodiversity hotspots."
              />
              <InformationCard
                icon={Sun}
                meta="Clean Transition"
                title="Renewable Energy Expansion"
                description="Grid-scale solar, wind, and green hydrogen missions are accelerating India's non-fossil electricity capacity."
              />
              <InformationCard
                icon={Droplets}
                meta="Water Security"
                title="Watershed & River Conservation"
                description="Basin rejuvenation, rainwater harvesting, and micro-irrigation strengthen resilience across arid and deltaic regions."
              />
              <InformationCard
                icon={Leaf}
                meta="Climate Resilience"
                title="Sustainable Agriculture"
                description="Soil health cards, organic farming clusters in the Northeast, and coastal mangrove restoration support rural livelihoods."
              />
            </div>
          </div>

          <p className="mt-6 text-xs text-[#86868B]">
            Reference frameworks: Ministry of Environment, Forest and Climate Change (MoEFCC) &amp; Ministry of New and Renewable Energy (MNRE).
          </p>
        </div>
      </section>

      {/* SECTION 13 — India and the World */}
      <ConnectedWorldSection />

      {/* SECTION 13 — Latest News & Official Announcements */}
      <LatestNewsSection />

      {/* SECTION 14 — India in Numbers (National Data & Achievements) */}
      <IndiaInNumbersSection />
    </>
  );
}
