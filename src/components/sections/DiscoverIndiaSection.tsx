"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DiscoverPillar {
  number: string;
  numberColor: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
}

const DISCOVER_PILLARS: DiscoverPillar[] = [
  {
    number: "01",
    numberColor: "text-[#E67E22]",
    title: "Our History",
    description: "Civilisation, heritage and historical journeys.",
    href: "/about#timeline",
    imageSrc: "/images/discover-history.jpg",
    imageAlt: "Carved stone chariot wheel at Konark Sun Temple in Odisha",
    imagePosition: "object-center",
  },
  {
    number: "02",
    numberColor: "text-[#0066CC]",
    title: "Our Land",
    description: "Geography, regions and natural diversity.",
    href: "/states",
    imageSrc: "/images/discover-land.jpg",
    imageAlt: "Baspa Valley and snow-capped Himalayan peaks in Himachal Pradesh",
    imagePosition: "object-center",
  },
  {
    number: "03",
    numberColor: "text-[#138808]",
    title: "Our People",
    description: "Languages, communities and shared identities.",
    href: "/culture",
    imageSrc: "/images/discover-people.jpg",
    imageAlt: "Indian school students smiling together in Mizoram",
    imagePosition: "object-[center_25%]",
  },
  {
    number: "04",
    numberColor: "text-[#0066CC]",
    title: "Our Republic",
    description: "Constitution, democracy and national institutions.",
    href: "/government",
    imageSrc: "/images/government-parliament.jpg",
    imageAlt: "Parliament House (Sansad Bhavan) in New Delhi with the Indian National Flag",
    imagePosition: "object-center",
  },
];

export function DiscoverIndiaSection() {
  return (
    <section
      aria-labelledby="about-india-heading"
      className="relative bg-white overflow-hidden border-b border-[#E5E7EB]"
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:min-h-[700px]">
        {/* Left Column — Editorial Storytelling & 4 Image-Backed Pillars */}
        <div className="lg:col-span-6 relative z-10 flex items-center justify-end py-14 lg:py-20 px-5 sm:px-8 lg:pl-16 lg:pr-6 order-2 lg:order-1">
          <div className="w-full max-w-[600px]">
            {/* Small horizontal tricolour accent bar */}
            <div
              className="flex items-center w-16 h-[3px] rounded-full overflow-hidden mb-3.5"
              aria-hidden="true"
            >
              <div className="flex-1 h-full bg-[#FF9933]" />
              <div className="flex-1 h-full bg-[#F3F4F6]" />
              <div className="flex-1 h-full bg-[#138808]" />
            </div>

            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-2">
              DISCOVER INDIA
            </p>

            <h2
              id="about-india-heading"
              className="text-3xl sm:text-[42px] lg:text-[46px] font-bold tracking-tight text-[#1D1D1F] leading-[1.08]"
            >
              From Timeless Roots
              <br />
              to New Horizons.
            </h2>

            <p className="mt-4 text-base sm:text-[17px] text-[#6E6E73] leading-relaxed">
              Explore a land where an ancient civilisation, a diverse people, a vast geography and a vibrant democracy come together in a remarkable journey.
            </p>

            {/* 4 Numbered Image-Backed Strips */}
            <ol className="mt-8 space-y-3">
              {DISCOVER_PILLARS.map((item) => (
                <li key={item.number}>
                  <Link
                    href={item.href}
                    className="group flex items-center rounded-xl bg-[#F5F5F7]/85 hover:bg-[#F5F5F7] border border-transparent hover:border-[#E5E7EB] overflow-hidden transition-all"
                  >
                    {/* Left Contextual Thumbnail */}
                    <div className="relative w-28 sm:w-40 h-16 sm:h-[72px] shrink-0 overflow-hidden bg-[#E5E7EB]">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="160px"
                        className={`object-cover ${item.imagePosition ?? "object-center"} transition-transform duration-300 group-hover:scale-105`}
                      />
                    </div>

                    {/* Number + Title & Description + Arrow */}
                    <div className="flex-1 flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 min-w-0">
                      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                        <span
                          className={`text-sm sm:text-base font-bold tabular-nums shrink-0 ${item.numberColor}`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors truncate">
                            {item.title}
                          </h3>
                          <p className="text-[12px] sm:text-[13px] text-[#6E6E73] truncate">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        className="h-4 w-4 text-[#1D1D1F] group-hover:text-[#0066CC] group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ol>

            {/* Primary CTA */}
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0066CC] px-6 py-3 text-[14px] font-medium text-white transition-colors"
              >
                <span>Explore India&apos;s Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column — Full-Bleed Editorial Photo with Slim Curved White Sweep on Left Edge */}
        <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full bg-[#1D1D1F] order-1 lg:order-2">
          <Image
            src="/images/about-india-diversity.jpg"
            alt="Historic sandstone river ghats in warm golden-hour light representing India's timeless civilisation"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />

          {/* Slim Curved White Sweep Mask on Desktop (Left Edge of Photo) */}
          <svg
            viewBox="0 0 120 700"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-0 left-0 h-full w-20 xl:w-28"
            aria-hidden="true"
          >
            <path
              d="M110,0 C15,175 15,525 120,700 L0,700 L0,0 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
