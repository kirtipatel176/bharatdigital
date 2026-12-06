"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";

export function HeroSection() {
  const { t, reducedMotion } = usePortal();

  return (
    <section
      aria-label="Discover India"
      className="relative w-full min-h-[440px] sm:min-h-[600px] lg:min-h-[680px] flex items-end sm:items-center overflow-hidden bg-[#121418]"
    >
      <Image
        src="/images/hero-rashtrapati-bhavan.jpg"
        alt="Architectural editorial view of Rashtrapati Bhavan and Kartavya Path in New Delhi at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_25%] sm:object-center"
      />

      {/* Directional editorial scrims: bottom-weighted on mobile to showcase architecture above, left-weighted on desktop */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/92 via-[#0D0F14]/55 to-[#0D0F14]/15 sm:bg-gradient-to-r sm:from-[#0D0F14]/88 sm:via-[#0D0F14]/48 sm:to-transparent"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0D0F14]/40 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 bd-container pt-28 pb-7 sm:py-24 lg:py-32 w-full">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl sm:max-w-2xl"
        >
          <p className="inline-flex items-center gap-1.5 sm:gap-2 sm:rounded-full sm:border sm:border-white/15 sm:bg-white/10 sm:backdrop-blur-md sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#FF9933] mb-2.5 sm:mb-5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9933]" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </p>

          <h1 className="text-[26px] sm:text-[48px] lg:text-[64px] font-bold tracking-[-0.025em] text-white leading-[1.12] sm:leading-[1.08] text-balance [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]">
            {t.hero.headline}
          </h1>

          <p className="mt-2.5 sm:mt-5 text-[13.5px] sm:text-[18px] lg:text-[19px] text-white/85 leading-[1.5] sm:leading-[1.6] max-w-md sm:max-w-xl font-normal">
            {t.hero.supporting}
          </p>

          <div className="mt-5 sm:mt-9 flex flex-wrap items-center gap-2.5 sm:gap-4">
            <Link
              href="/about"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-medium text-white shadow-[0_8px_24px_-4px_rgba(0,113,227,0.45)] hover:bg-[#0077ED] transition-all"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/government"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-medium text-white hover:bg-white/20 hover:border-white/45 transition-all"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
