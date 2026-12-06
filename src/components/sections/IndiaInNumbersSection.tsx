"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  INDIA_IN_NUMBERS_CARDS,
  type IndiaInNumbersCard,
  type IndiaInNumbersCategory,
} from "@/data/indicators";

type FilterOption = "All Categories" | IndiaInNumbersCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All Categories",
  "Economy",
  "Population",
  "Infrastructure",
  "Education",
  "Healthcare",
  "Energy",
  "Digital India",
];

const ACCENT_COLOR_MAP: Record<IndiaInNumbersCard["accentColor"], string> = {
  saffron: "bg-[#FF9933]",
  blue: "bg-[#0071E3]",
  green: "bg-[#138808]",
};

function IndiaMapOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15.5 3.5L18.5 5.2L19.8 8.4L22.5 10.1L24.2 12.6L28.8 13.4L31.5 11.8L33.2 14.5L31.4 18.2L28.5 17.5L26.2 19.6L24.8 22.8L22.1 24.4L20.4 28.5L18.2 33.8L16.5 36.8L14.8 34.2L13.1 29.8L10.8 26.1L9.2 22.4L6.4 20.5L5.2 17.6L8.1 15.8L7.2 12.4L10.5 9.8L12.6 6.2L15.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#E5E7EB"
        fillOpacity="0.45"
      />
    </svg>
  );
}

function DomeBuildingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 4V8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path
        d="M13 16C13 11.8 16.1 8.5 20 8.5C23.9 8.5 27 11.8 27 16"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="#E5E7EB"
        fillOpacity="0.45"
      />
      <path d="M10 16H30" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path
        d="M12 16V29M16 16V29M20 16V29M24 16V29M28 16V29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M6 29H34M4.5 32H35.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M8 29V21H12M32 29V21H28"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RisingBarsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 29H33"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <rect
        x="8"
        y="22"
        width="4.5"
        height="7"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#E5E7EB"
        fillOpacity="0.5"
      />
      <rect
        x="16.5"
        y="17"
        width="4.5"
        height="12"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#E5E7EB"
        fillOpacity="0.5"
      />
      <rect
        x="25"
        y="11"
        width="4.5"
        height="18"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#E5E7EB"
        fillOpacity="0.5"
      />
      <path
        d="M7 18L16.5 11.5L22 13L30.5 6M30.5 6H26M30.5 6V10.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DashboardBarsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="17" width="4" height="7" rx="1" fill="currentColor" opacity="0.85" />
      <rect x="11" y="13" width="4" height="11" rx="1" fill="currentColor" opacity="0.9" />
      <rect x="18" y="8" width="4" height="16" rx="1" fill="currentColor" />
      <path
        d="M4 13L11.5 8L15.5 9.5L23 4M23 4H19M23 4V8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IndiaInNumbersSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Categories");

  const filteredCards = useMemo(() => {
    if (activeFilter === "All Categories") {
      return INDIA_IN_NUMBERS_CARDS;
    }
    return INDIA_IN_NUMBERS_CARDS.filter(
      (card) => card.filterCategory === activeFilter
    );
  }, [activeFilter]);

  return (
    <section
      id="india-in-numbers"
      aria-labelledby="india-numbers-heading"
      className="relative bg-[#F5F7FA] border-b border-[#E5E7EB] overflow-hidden"
    >
      {/* Top Hero Split Banner with Red Fort on the Right */}
      <div className="relative">
        {/* Right-aligned Red Fort Backdrop */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] overflow-hidden"
          aria-hidden="true"
        >
          <Image
            src="/images/red-fort-delhi.jpg"
            alt="The Red Fort (Lal Qila) in Delhi with the Indian Tricolour flying against a clear sky"
            fill
            quality={95}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-[center_28%] opacity-30 sm:opacity-45 lg:opacity-100"
          />
          {/* Smooth left-to-right fade into #F5F7FA */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-72 xl:w-96"
            style={{
              background:
                "linear-gradient(to right, #F5F7FA 0%, rgba(245,247,250,0.92) 32%, rgba(245,247,250,0.5) 65%, rgba(245,247,250,0) 100%)",
            }}
          />
          {/* Smooth bottom fade into #F5F7FA */}
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(to top, #F5F7FA 0%, rgba(245,247,250,0.75) 55%, rgba(245,247,250,0) 100%)",
            }}
          />
        </div>

        {/* Left Editorial Header & Key Summary Metrics */}
        <div className="bd-container relative z-10 pt-12 pb-8 lg:pt-14 lg:pb-10">
          <div className="max-w-xl">
            {/* Tricolour accent bar */}
            <div
              className="flex items-center w-16 h-[3.5px] rounded-full overflow-hidden mb-3.5"
              aria-hidden="true"
            >
              <div className="flex-1 h-full bg-[#FF9933]" />
              <div className="flex-1 h-full bg-white" />
              <div className="flex-1 h-full bg-[#138808]" />
            </div>

            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-1.5">
              NATIONAL OVERVIEW
            </p>

            <h2
              id="india-numbers-heading"
              className="text-4xl sm:text-[48px] lg:text-[52px] font-bold tracking-tight text-[#1D1D1F] leading-[1.08]"
            >
              India in Numbers<span className="text-[#0071E3]">.</span>
            </h2>

            <p className="mt-3 text-[15px] sm:text-[17px] text-[#52525B] max-w-md leading-relaxed">
              A factual snapshot of India&apos;s progress, development and achievements.
            </p>

            {/* 3 Summary Metrics */}
            <div className="mt-7 flex flex-wrap items-center gap-x-9 gap-y-4">
              <div className="flex items-center gap-3">
                <IndiaMapOutlineIcon className="h-9 w-8 text-[#86868B] shrink-0" />
                <div>
                  <p className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#1D1D1F] leading-none">
                    28
                  </p>
                  <p className="text-xs font-medium text-[#6E6E73] mt-1">
                    States
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DomeBuildingIcon className="h-9 w-9 text-[#86868B] shrink-0" />
                <div>
                  <p className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#1D1D1F] leading-none">
                    8
                  </p>
                  <p className="text-xs font-medium text-[#6E6E73] mt-1">
                    Union Territories
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RisingBarsIcon className="h-9 w-9 text-[#86868B] shrink-0" />
                <div>
                  <p className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#1D1D1F] leading-none">
                    ₹ 3.94T
                  </p>
                  <p className="text-xs font-medium text-[#6E6E73] mt-1">
                    GDP (FY 2024–25)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="bd-container relative z-10">
        <div className="border-t border-[#E5E7EB] pt-5 pb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-y-2"
            role="tablist"
            aria-label="Filter national indicators by category"
          >
            {FILTER_OPTIONS.map((option, idx) => {
              const isSelected = activeFilter === option;
              return (
                <React.Fragment key={option}>
                  {idx > 0 && (
                    <span
                      className="hidden sm:inline-block h-3.5 w-px bg-[#D1D5DB] mx-3"
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      isSelected
                        ? "bg-[#0066CC] text-white shadow-xs"
                        : "text-[#3A3A3C] hover:text-[#0066CC] hover:bg-white/70"
                    }`}
                  >
                    {option}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <Link
            href="/development#indicators"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0066CC] hover:text-[#0055B3] shrink-0"
          >
            <span>Explore All Data</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 8 Indicator Cards Grid */}
      <div className="bd-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredCards.map((card) => (
            <article
              key={card.id}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-[#D1D5DB] transition-all"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block w-3.5 h-[3px] rounded-full ${ACCENT_COLOR_MAP[card.accentColor]}`}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    {card.badgeLabel}
                  </span>
                </div>

                <h3 className="text-[14px] font-semibold text-[#1D1D1F] mt-2.5 leading-snug">
                  {card.title}
                </h3>

                <p className="text-[28px] sm:text-[30px] font-bold tracking-tight text-[#1D1D1F] mt-2 leading-none">
                  {card.value}
                </p>

                <p className="text-[12px] text-[#6E6E73] mt-1.5">
                  {card.subtitle}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#F1F3F5] flex items-end justify-between gap-2.5">
                <div className="text-[10.5px] leading-snug text-[#6E6E73] min-w-0">
                  <p className="truncate" title={card.source}>
                    <span className="font-semibold text-[#1D1D1F]">Source:</span>{" "}
                    {card.source}
                  </p>
                  <p className="mt-0.5">
                    <span className="font-semibold text-[#1D1D1F]">Updated:</span>{" "}
                    {card.updated}
                  </p>
                </div>

                <a
                  href={card.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View official source for ${card.title}`}
                  className="h-7 w-7 rounded-full bg-[#F1F5FB] hover:bg-[#0066CC] text-[#0066CC] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Data Explorer CTA Banner */}
      <div className="bd-container relative z-10 mt-6 pb-12 sm:pb-14">
        <div className="rounded-2xl border border-[#E5E7EB] bg-gradient-to-r from-[#EFF4FB] via-white to-[#F7F9FC] px-5 py-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#E6EFFC] text-[#0066CC] flex items-center justify-center shrink-0">
              <DashboardBarsIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#1D1D1F]">
                Explore the complete data dashboard
              </h3>
              <p className="text-[12px] sm:text-[13px] text-[#6E6E73] mt-0.5">
                Access detailed statistics, state-wise data and historical trends across all sectors.
              </p>
            </div>
          </div>

          <Link
            href="/development#indicators"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066CC] hover:bg-[#0055B3] px-5 py-2.5 text-[13px] font-medium text-white transition-colors shrink-0 shadow-xs"
          >
            <span>Go to Data Explorer</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bottom-Right Decorative Tricolour Wave Ribbon */}
      <svg
        viewBox="0 0 460 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute bottom-0 right-0 w-[280px] sm:w-[420px] lg:w-[460px] h-[56px] sm:h-[72px] z-20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 72C120 72 230 56 320 26C375 8 420 2 460 0V22C415 24 370 30 315 46C225 70 115 72 0 72Z"
          fill="#FF9933"
        />
        <path
          d="M0 72C125 72 235 60 325 36C380 21 422 17 460 15V38C418 40 375 44 320 56C230 72 120 72 0 72Z"
          fill="#FFFFFF"
        />
        <path
          d="M0 72C130 72 240 64 330 46C385 35 425 32 460 30V46C422 48 380 51 325 60C235 72 125 72 0 72Z"
          fill="#138808"
        />
      </svg>
    </section>
  );
}
