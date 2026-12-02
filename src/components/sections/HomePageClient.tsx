"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Droplets,
  FileCheck,
  Globe,
  Leaf,
  MessageSquareWarning,
  Sun,
  Trees,
  Users,
} from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { UniversalSearchBar } from "@/components/interactive/UniversalSearchBar";
import { GovernmentStructureExplorer } from "@/components/interactive/GovernmentStructureExplorer";
import { InteractiveIndiaMap } from "@/components/interactive/InteractiveIndiaMap";
import { EconomyCharts } from "@/components/interactive/EconomyCharts";
import {
  InformationCard,
  NavigationCard,
  NewsListItem,
  StatisticBlock,
} from "@/components/ui/editorial-cards";
import { QUICK_ACCESS_ITEMS } from "@/data/government";
import { NATIONAL_INDICATORS } from "@/data/indicators";
import { NEWS_ITEMS } from "@/data/news";
import {
  CULTURE_CATEGORIES,
  DEVELOPMENT_PILLARS,
  GLOBAL_ENGAGEMENTS,
  SCIENCE_PILLARS,
} from "@/data/culture-and-global";

const QUICK_ICONS = {
  FileCheck,
  Users,
  Building2,
  MessageSquareWarning,
  Globe,
  BookOpen,
};

const AT_A_GLANCE = [
  {
    value: "28",
    label: "States in the Union",
    source: "Constitution of India (First Schedule)",
    period: "Current",
  },
  {
    value: "8",
    label: "Union Territories",
    source: "Ministry of Home Affairs",
    period: "Current",
  },
  {
    value: "22",
    label: "Scheduled Languages",
    source: "Eighth Schedule, Constitution of India",
    period: "Current",
  },
  {
    value: "1950",
    label: "Constitutional Republic (26 Jan)",
    source: "Constitution of India",
    period: "In force since 1950",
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
        className="py-16 bg-[#F5F5F7] border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h2
              id="search-heading"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F]"
            >
              {t.search.title}
            </h2>
          </div>
          <UniversalSearchBar />

          <div
            aria-label="India at a Glance"
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {AT_A_GLANCE.map((item) => (
              <StatisticBlock
                key={item.label}
                value={item.value}
                label={item.label}
                source={item.source}
                period={item.period}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Quick Government & Citizen Access */}
      <section
        aria-labelledby="quick-access-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Citizen Gateway"
            title={t.sections.quickAccess}
            description="Direct pathways to verified government schemes, citizen services, ministerial directories, and official publications."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
            {QUICK_ACCESS_ITEMS.map((item) => {
              const Icon = QUICK_ICONS[item.iconName];
              return (
                <NavigationCard
                  key={item.id}
                  icon={Icon}
                  title={item.title}
                  description={item.description}
                  href={item.href}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Discover India ("One Nation. Many Stories.") */}
      <section aria-labelledby="about-india-heading" className="bd-section bg-[#F5F5F7]">
        <div className="bd-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="/images/about-india-diversity.jpg"
                  alt="Historic sandstone river ghats and terraced stone architecture meeting green hills in morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] text-[#86868B] mt-2">
                Editorial illustration of India&apos;s geographical and historical heritage.
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2">
                Discover India
              </p>
              <h2
                id="about-india-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]"
              >
                One Nation. Many Stories.
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
                Spanning 3.287 million square kilometres from the Himalayan peaks to the Indian Ocean, India unites five millennia of continuous civilisation with a modern constitutional republic.
              </p>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E5E7EB] pt-6 text-sm">
                <div>
                  <dt className="font-semibold text-[#1D1D1F]">History &amp; Civilisation</dt>
                  <dd className="text-[#86868B] mt-0.5">
                    Indus–Sarasvati urban roots to the 1947 Independence movement.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1D1D1F]">Geography</dt>
                  <dd className="text-[#86868B] mt-0.5">
                    Himalayas, Indo-Gangetic plains, Deccan plateau, and 7,516 km coastline.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1D1D1F]">People &amp; Languages</dt>
                  <dd className="text-[#86868B] mt-0.5">
                    22 Scheduled Languages and rich pluralistic cultural traditions.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1D1D1F]">Constitution &amp; Symbols</dt>
                  <dd className="text-[#86868B] mt-0.5">
                    Sovereign, Socialist, Secular, Democratic Republic since 26 Jan 1950.
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white hover:bg-[#0066CC] transition-colors"
                >
                  <span>Explore History &amp; Identity</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Constitution and Democracy ("Built on the Values of a Republic.") */}
      <section
        aria-labelledby="government-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Constitutional Framework"
            title="Built on the Values of a Republic."
            description="India's parliamentary democracy operates through co-equal constitutional pillars—the Executive, the Legislature, the Judiciary, and independent Constitutional Bodies."
            actionLabel="Full Government Directory"
            actionHref="/directory"
          />

          <div className="mb-10 relative aspect-[21/7] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
            <Image
              src="/images/government-parliament.jpg"
              alt="Architectural view of the Indian Parliament (Sansad Bhavan) in New Delhi"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <GovernmentStructureExplorer />
        </div>
      </section>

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

          <InteractiveIndiaMap />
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
      <section
        aria-labelledby="global-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Diplomacy & Cooperation"
            title="India in a Connected World."
            description="India's foreign policy advances multilateral dialogue, climate leadership, development partnerships, and global trade."
            actionLabel="Explore India & The World"
            actionHref="/world"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GLOBAL_ENGAGEMENTS.map((item) => (
              <InformationCard
                key={item.id}
                title={item.title}
                description={item.detail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 — Latest National Updates */}
      <section
        aria-labelledby="news-heading"
        className="bd-section bg-white border-b border-[#E5E7EB]"
      >
        <div className="bd-container">
          <SectionHeader
            eyebrow="Verified Official Sources"
            title={t.sections.news}
            description="Every entry links directly to its authoritative Government of India or constitutional institution source. No fabricated announcements."
            actionLabel="View News Centre"
            actionHref="/news"
          />

          <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
            {NEWS_ITEMS.map((item) => (
              <NewsListItem
                key={item.id}
                title={item.title}
                summary={item.summary}
                category={item.category}
                publicationDate={item.publicationDate}
                originalSource={item.originalSource}
                sourceUrl={item.sourceUrl}
                slug={item.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14 — National Data & Achievements */}
      <section aria-labelledby="data-heading" className="bd-section bg-[#F5F5F7]">
        <div className="bd-container">
          <SectionHeader
            eyebrow="Source-Attributed Indicators"
            title={t.sections.data}
            description="Every national statistic displays its verified value, unit, authoritative source, reference period, and last updated date."
            actionLabel="Explore Data Dashboard"
            actionHref="/development#indicators"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NATIONAL_INDICATORS.map((ind) => (
              <div
                key={ind.id}
                className="rounded-xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                    {ind.category}
                  </span>
                  <h3 className="text-sm font-medium text-[#1D1D1F] mt-1">
                    {ind.title}
                  </h3>
                  <p className="text-3xl font-semibold tracking-tight text-[#1D1D1F] mt-3">
                    {ind.value}
                  </p>
                  <p className="text-xs font-medium text-[#86868B] mt-0.5">
                    {ind.unit}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E5E7EB] text-[11px] text-[#86868B] space-y-1">
                  <p className="truncate" title={ind.source}>
                    <span className="font-medium text-[#1D1D1F]">Source:</span>{" "}
                    <a
                      href={ind.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0066CC] hover:underline"
                    >
                      {ind.source}
                    </a>
                  </p>
                  <p>
                    <span className="font-medium text-[#1D1D1F]">Period:</span>{" "}
                    {ind.referencePeriod}
                  </p>
                  <p>
                    <span className="font-medium text-[#1D1D1F]">Updated:</span>{" "}
                    {ind.lastUpdated}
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
