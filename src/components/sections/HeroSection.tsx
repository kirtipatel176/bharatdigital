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
      className="relative w-full min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#1D1D1F]"
    >
      <Image
        src="/images/hero-rashtrapati-bhavan.jpg"
        alt="Architectural editorial view of Rashtrapati Bhavan and Kartavya Path in New Delhi at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Minimal editorial scrim for WCAG AA text contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1D1D1F]/80 via-[#1D1D1F]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 bd-container py-24 lg:py-32 w-full">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FF9933] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF9933]" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <h1 className="text-[40px] sm:text-[52px] lg:text-[64px] font-bold tracking-tight text-white leading-[1.06]">
            {t.hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-[19px] text-white/90 leading-relaxed max-w-xl">
            {t.hero.supporting}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#0066CC] transition-colors"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/government"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
