"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  FileText,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { NEWS_ITEMS } from "@/data/news";

type NewsFilterKey =
  | "All Updates"
  | "Government"
  | "Economy"
  | "Science & Technology"
  | "Parliament"
  | "Publications";

const FILTER_TABS: {
  key: NewsFilterKey;
  icon?: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "All Updates" },
  { key: "Government", icon: Landmark },
  { key: "Economy", icon: TrendingUp },
  { key: "Science & Technology", icon: ShieldCheck },
  { key: "Parliament", icon: Building2 },
  { key: "Publications", icon: FileText },
];

const NEWS_THUMBNAILS: Record<string, { src: string; alt: string }> = {
  "news-1": {
    src: "/images/hero-rashtrapati-bhavan.jpg",
    alt: "Press Information Bureau & Union Government briefing",
  },
  "news-2": {
    src: "/images/development-infrastructure.jpg",
    alt: "Ministry of Finance Union Budget & Economic Survey",
  },
  "news-3": {
    src: "/images/science-isro-innovation.jpg",
    alt: "ISRO Missions & Space Programme",
  },
  "news-4": {
    src: "/images/gov-constitution.jpg",
    alt: "Reserve Bank of India Monetary Policy & Digital Payments",
  },
  "news-5": {
    src: "/images/government-parliament.jpg",
    alt: "Parliament of India (Lok Sabha & Rajya Sabha)",
  },
};

function matchesFilter(itemCategory: string, itemId: string, filter: NewsFilterKey) {
  if (filter === "All Updates") return true;
  if (filter === "Government") return itemCategory === "Policy Update";
  if (filter === "Economy") return itemCategory === "Economic Release";
  if (filter === "Science & Technology") return itemCategory === "Science & Space";
  if (filter === "Parliament") return itemId === "news-5";
  if (filter === "Publications") return itemCategory === "Official Publication" || itemId === "news-2";
  return true;
}

export function LatestNewsSection() {
  const [activeFilter, setActiveFilter] = useState<NewsFilterKey>("All Updates");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const filteredItems = useMemo(
    () => NEWS_ITEMS.filter((item) => matchesFilter(item.category, item.id, activeFilter)),
    [activeFilter]
  );

  const featured =
    filteredItems[featuredIndex % Math.max(1, filteredItems.length)] ?? NEWS_ITEMS[0];

  const listItems = useMemo(() => {
    const others = filteredItems.filter((i) => i.id !== featured.id);
    return (others.length > 0 ? others : NEWS_ITEMS.filter((i) => i.id !== featured.id)).slice(
      0,
      4
    );
  }, [filteredItems, featured.id]);

  return (
    <section
      aria-labelledby="news-heading"
      className="relative bg-white border-b border-[#E5E7EB] overflow-hidden pb-16 lg:pb-24"
    >
      {/* Top Hero Split Banner with Taj Mahal on Right */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[340px] lg:min-h-[390px]">
        {/* Left Editorial Introduction */}
        <div className="lg:col-span-5 relative z-10 flex items-center py-12 lg:py-16 px-5 sm:px-8 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:pr-6">
          <div className="max-w-lg">
            <div
              className="flex items-center w-16 h-[3px] rounded-full overflow-hidden mb-3.5"
              aria-hidden="true"
            >
              <div className="flex-1 h-full bg-[#FF9933]" />
              <div className="flex-1 h-full bg-[#F3F4F6]" />
              <div className="flex-1 h-full bg-[#138808]" />
            </div>

            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-2">
              VERIFIED OFFICIAL SOURCES
            </p>

            <h2
              id="news-heading"
              className="text-3xl sm:text-[42px] lg:text-[46px] font-bold tracking-tight text-[#1D1D1F] leading-[1.08]"
            >
              Latest News &amp; Official Announcements
            </h2>

            <p className="mt-3.5 text-[15px] sm:text-[16px] text-[#6E6E73] leading-relaxed">
              Explore announcements, policy updates and publications directly from India&apos;s official institutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0066CC] px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
              >
                <span>View News Centre</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] bg-white hover:border-[#0066CC] px-5 py-2.5 text-[14px] font-medium text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
              >
                <span>Browse All Sources</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Taj Mahal Photograph — Smooth Left Fade */}
        <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-full bg-white overflow-hidden">
          <Image
            src="/images/taj-mahal-4k.jpg"
            alt="The Taj Mahal in Agra bathed in warm golden light"
            fill
            quality={95}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-[center_42%]"
          />

          {/* Smooth Multi-Stop Left-Side Transparency Fade into White */}
          <div
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-64 xl:w-80"
            style={{
              background:
                "linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.92) 26%, rgba(255,255,255,0.52) 60%, rgba(255,255,255,0) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Gentle Bottom Edge Blend */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Full-Width Flowing Tricolour Ribbon: Bottom-Left → Top-Right */}
        <svg
          viewBox="0 0 1440 390"
          preserveAspectRatio="none"
          className="hidden lg:block pointer-events-none absolute inset-0 z-20 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bd-news-saffron" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF9933" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#FF9933" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF9933" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="bd-news-green" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#138808" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#138808" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#138808" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Saffron Ribbon */}
          <path
            d="M0,382 C420,365 780,220 1440,18 L1440,30 C800,235 440,378 0,388 Z"
            fill="url(#bd-news-saffron)"
          />
          {/* White Separation Ribbon */}
          <path
            d="M0,388 C440,378 800,235 1440,30 L1440,38 C812,245 452,385 0,390 Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          {/* India-Green Ribbon */}
          <path
            d="M0,390 C452,385 812,245 1440,38 L1440,52 C826,258 468,390 40,390 Z"
            fill="url(#bd-news-green)"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="bd-container relative z-10 mt-6">
        {/* Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-7 lg:flex-wrap lg:overflow-visible lg:pb-0"
          role="group"
          aria-label="Filter official news sources"
        >
          {FILTER_TABS.map(({ key, icon: Icon }) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setActiveFilter(key);
                  setFeaturedIndex(0);
                }}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 border transition-colors ${
                  isActive
                    ? "bg-[#0071E3] text-white border-[#0071E3]"
                    : "bg-white text-[#1D1D1F] border-[#E5E7EB] hover:border-[#0066CC] hover:text-[#0066CC]"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span>{key}</span>
              </button>
            );
          })}
        </div>

        {/* Two-Column Split: Featured Source Card (Left) + 4 Official Source Rows (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Featured Source Card */}
          <div className="lg:col-span-5 flex">
            <article className="relative w-full min-h-[340px] rounded-2xl overflow-hidden bg-[#1D1D1F] text-white flex flex-col justify-between p-7 sm:p-8">
              <Image
                src={NEWS_THUMBNAILS[featured.id]?.src ?? "/images/hero-rashtrapati-bhavan.jpg"}
                alt={NEWS_THUMBNAILS[featured.id]?.alt ?? featured.title}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center opacity-70"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#1D1D1F]/92 via-[#1D1D1F]/65 to-[#1D1D1F]/15"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-sm">
                <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1D1D1F] mb-4">
                  Featured Source
                </span>
                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight leading-snug">
                  {featured.title.split(" — ")[0]}
                </h3>
                <p className="mt-3 text-sm text-white/85 leading-relaxed">
                  {featured.summary}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between gap-4">
                <a
                  href={featured.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F5F5F7] px-5 py-2.5 text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  <span>Visit Official Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {/* Carousel Dots */}
                <div className="flex items-center gap-1.5" role="group" aria-label="Switch featured source">
                  {NEWS_ITEMS.slice(0, 3).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-label={`Show featured source ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        featuredIndex % 3 === idx
                          ? "w-5 bg-white"
                          : "w-2 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Right: 4 Source Rows */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3">
            {listItems.map((item) => {
              const thumb = NEWS_THUMBNAILS[item.id] ?? {
                src: "/images/government-parliament.jpg",
                alt: item.title,
              };
              return (
                <Link
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white hover:border-[#0066CC] p-2.5 pr-4 transition-colors"
                >
                  <div className="relative w-24 sm:w-28 h-16 sm:h-[72px] rounded-xl overflow-hidden bg-[#F5F5F7] shrink-0">
                    <Image
                      src={thumb.src}
                      alt={thumb.alt}
                      fill
                      sizes="112px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors truncate">
                      {item.title.split(" — ")[0]}
                    </h3>
                    <p className="text-xs font-medium text-[#86868B] mt-0.5 truncate">
                      {item.originalSource}
                    </p>
                    <p className="text-xs text-[#6E6E73] mt-0.5 line-clamp-1">
                      {item.summary}
                    </p>
                  </div>

                  <ArrowRight
                    className="h-4 w-4 text-[#86868B] group-hover:text-[#0066CC] group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
