"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SupportingResource {
  number: string;
  title: string;
  description: string;
  href: string;
}

const SUPPORTING_RESOURCES: SupportingResource[] = [
  {
    number: "02",
    title: "Citizen Services",
    description:
      "Access passport, identity, tax, pension, and digital document guidance.",
    href: "/citizen-services",
  },
  {
    number: "03",
    title: "Government Directory",
    description:
      "Search Union Ministries, departments, constitutional bodies, and state portals.",
    href: "/directory",
  },
  {
    number: "04",
    title: "Public Grievances",
    description:
      "Understand grievance redressal channels and RTI procedures.",
    href: "/citizen-services#grievances",
  },
  {
    number: "05",
    title: "Official Government Portals",
    description:
      "Find verified government websites and digital platforms.",
    href: "/citizen-services#portals",
  },
  {
    number: "06",
    title: "Government Publications",
    description:
      "Explore Economic Surveys, Union Budget documents, Census archives, and national reports.",
    href: "/citizen-services#publications",
  },
];

export function QuickAccessSection() {
  return (
    <section
      aria-labelledby="citizen-gateway-heading"
      className="relative bg-white pt-[88px] lg:pt-[104px] pb-24 lg:pb-28 overflow-hidden"
    >
      <div className="bd-container relative z-10">
        {/* Left-Aligned Section Introduction */}
        <div className="max-w-3xl mb-11 lg:mb-12">
          {/* Small horizontal tricolour accent bar */}
          <div className="flex items-center w-16 h-[3px] rounded-full overflow-hidden mb-3.5" aria-hidden="true">
            <div className="flex-1 h-full bg-[#FF9933]" />
            <div className="flex-1 h-full bg-[#F3F4F6]" />
            <div className="flex-1 h-full bg-[#138808]" />
          </div>

          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-2">
            CITIZEN GATEWAY
          </p>
          <h2
            id="citizen-gateway-heading"
            className="text-3xl sm:text-[42px] lg:text-[48px] font-bold tracking-tight text-[#1D1D1F] leading-[1.08]"
          >
            Government information, made easier.
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-[#6E6E73] leading-relaxed">
            Find trusted information, explore public services and connect with official government resources.
          </p>
        </div>

        {/* Unified Two-Column Composition — Borderless & Flush Aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column — Featured Resource: Government Schemes (Flat & Borderless) */}
          <div className="lg:col-span-5 flex">
            <article className="w-full flex flex-col justify-between">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F5F5F7] shrink-0">
                <Image
                  src="/images/hero-rashtrapati-bhavan.jpg"
                  alt="Monumental Indian civic architecture along Kartavya Path in warm golden-hour light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="pt-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E67E22] mb-2">
                    KEY RESOURCE
                  </p>
                  <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1D1D1F] leading-snug">
                    Government Schemes
                  </h3>
                  <p className="mt-2.5 text-[15px] text-[#6E6E73] leading-relaxed">
                    Explore central and state welfare, health, education, agriculture and enterprise programmes across India.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/schemes"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0066CC] px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
                  >
                    <span>Explore Schemes</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Right Column — Five Numbered Editorial Rows (Internal Dividers Only) */}
          <div className="lg:col-span-7 flex">
            <ol className="w-full flex flex-col justify-between divide-y divide-[#E5E7EB]">
              {SUPPORTING_RESOURCES.map((item) => (
                <li key={item.number} className="flex-1 flex">
                  <Link
                    href={item.href}
                    className="group w-full flex items-center justify-between gap-4 py-5 first:pt-1 last:pb-1 transition-colors"
                  >
                    <div className="flex items-center gap-5 min-w-0">
                      <span className="text-lg font-medium tabular-nums text-[#A1A1AA] w-7 shrink-0">
                        {item.number}
                      </span>
                      <span
                        className="h-8 w-px bg-[#E5E7EB] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[14px] text-[#6E6E73] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className="h-4 w-4 text-[#1D1D1F] group-hover:text-[#0066CC] group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Signature Flowing Indian Tricolour Silk Ribbon (Bottom-Left → Center → Top-Right) */}
      <div
        className="pointer-events-none absolute inset-0 w-full h-full leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <defs>
            <linearGradient id="bd-saffron-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF9933" stopOpacity="0.02" />
              <stop offset="28%" stopColor="#FF9933" stopOpacity="0.13" />
              <stop offset="68%" stopColor="#FF9933" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#FF9933" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="bd-green-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#138808" stopOpacity="0.02" />
              <stop offset="32%" stopColor="#138808" stopOpacity="0.11" />
              <stop offset="72%" stopColor="#138808" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#138808" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Soft Saffron S-Curve Ribbon */}
          <path
            d="M-40,590 C280,580 480,450 760,310 C1020,180 1220,75 1480,10 L1480,95 C1210,165 1010,275 750,395 C470,525 260,625 -40,635 Z"
            fill="url(#bd-saffron-ribbon)"
          />

          {/* Crisp White Negative-Space Ribbon */}
          <path
            d="M-40,635 C260,625 470,525 750,395 C1010,275 1210,165 1480,95 L1480,145 C1215,215 1015,325 755,445 C475,575 265,645 -40,655 Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />

          {/* Subtle Navy Hairline along the White Axis */}
          <path
            d="M-40,645 C262,635 472,550 752,420 C1012,300 1212,190 1480,120"
            fill="none"
            stroke="#000080"
            strokeOpacity="0.06"
            strokeWidth="1.5"
          />

          {/* Soft India-Green S-Curve Ribbon */}
          <path
            d="M-40,655 C265,645 475,575 755,445 C1015,325 1215,215 1480,145 L1480,235 C1225,305 1030,405 770,520 C490,640 280,665 -40,670 Z"
            fill="url(#bd-green-ribbon)"
          />
        </svg>
      </div>
    </section>
  );
}
