"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import { UniversalSearchBar } from "@/components/interactive/UniversalSearchBar";

export function HeroSection() {
  const { t, reducedMotion } = usePortal();

  return (
    <section
      aria-label="Discover India"
      className="relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] flex items-center justify-center bg-[#121418]"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/hero-rashtrapati-bhavan.jpg"
          alt="Architectural editorial view of Rashtrapati Bhavan and Kartavya Path in New Delhi at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Balanced centered scrims for crisp readability across all viewports */}
        <div className="absolute inset-0 bg-[#0D0F14]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0F14]/65 via-transparent to-[#0D0F14]/75" />
      </div>

      <div className="relative z-20 bd-container py-9 sm:py-16 lg:py-20 w-full">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center flex flex-col items-center"
        >
          <p className="inline-flex items-center justify-center gap-1.5 sm:gap-2 sm:rounded-full sm:border sm:border-white/15 sm:bg-white/10 sm:backdrop-blur-md sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#FF9933] mb-2.5 sm:mb-4">
            <span className="hidden sm:inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9933]" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </p>

          <h1 className="sr-only">{t.hero.headline}</h1>

          <p className="text-[13.5px] sm:text-[17px] text-white/90 leading-[1.5] sm:leading-[1.55] max-w-md sm:max-w-xl mx-auto font-normal">
            {t.hero.supporting}
          </p>

          <div className="mt-4 sm:mt-6 w-full">
            <UniversalSearchBar variant="hero" />
          </div>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            <Link
              href="/about"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0071E3] px-4 py-2 sm:px-7 sm:py-3 text-xs sm:text-sm font-medium text-white shadow-[0_8px_24px_-4px_rgba(0,113,227,0.45)] hover:bg-[#0077ED] transition-all"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/government"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-4 py-2 sm:px-7 sm:py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/20 hover:border-white/45 transition-all"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
