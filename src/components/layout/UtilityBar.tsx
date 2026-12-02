"use client";

import React, { useState } from "react";
import { Accessibility, Globe, Eye, Sparkles } from "lucide-react";
import { usePortal, type FontScale } from "@/lib/context/portal-context";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/translations";

export function UtilityBar() {
  const {
    locale,
    setLocale,
    t,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
  } = usePortal();

  const [a11yOpen, setA11yOpen] = useState(false);

  const fontSteps: { label: string; value: FontScale; title: string }[] = [
    { label: "A-", value: 0.9, title: "Decrease text size" },
    { label: "A", value: 1, title: "Default text size" },
    { label: "A+", value: 1.125, title: "Increase text size" },
    { label: "A++", value: 1.25, title: "Largest text size" },
  ];

  return (
    <div className="bg-[#F7F8FA] border-b border-[#E5E7EB] text-xs text-[#17202A]">
      {/* Skip to content link (WCAG / GIGW 3.0) */}
      <a href="#main-content" className="skip-to-content">
        {t.skipToContent}
      </a>

      <div className="bd-container flex flex-wrap items-center justify-between gap-2 py-2">
        {/* Left: Portal Identity + Unofficial Concept Notice */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-flex h-2 w-2 rounded-full bg-[#FF9933] shrink-0"
            aria-hidden="true"
          />
          <span className="font-medium text-[#17202A] truncate">
            {t.unofficialNotice}
          </span>
        </div>

        {/* Right: Font-size controls, Language selector, Accessibility drawer */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Font size quick controls */}
          <div
            className="hidden sm:flex items-center gap-1 border-r border-[#E5E7EB] pr-3"
            role="group"
            aria-label={t.fontSize}
          >
            <span className="text-[#667085] mr-1 sr-only sm:not-sr-only">{t.fontSize}:</span>
            {fontSteps.map((step) => (
              <button
                key={step.label}
                type="button"
                title={step.title}
                onClick={() => setFontScale(step.value)}
                aria-pressed={fontScale === step.value}
                className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  fontScale === step.value
                    ? "bg-[#000080] text-white"
                    : "text-[#17202A] hover:bg-[#E5E7EB]/70"
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 border-r border-[#E5E7EB] pr-3">
            <Globe className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
            <label htmlFor="bd-language-select" className="sr-only">
              Select Language
            </label>
            <select
              id="bd-language-select"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="bg-transparent text-xs font-medium text-[#17202A] cursor-pointer focus:outline-none"
            >
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                <option key={code} value={code}>
                  {LOCALE_LABELS[code].nativeName}
                </option>
              ))}
            </select>
          </div>

          {/* Accessibility Panel Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setA11yOpen((v) => !v)}
              aria-expanded={a11yOpen}
              aria-controls="bd-a11y-panel"
              className="inline-flex items-center gap-1.5 font-medium text-[#174A83] hover:text-[#000080] transition-colors"
            >
              <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.accessibility}</span>
            </button>

            {a11yOpen && (
              <div
                id="bd-a11y-panel"
                role="region"
                aria-label="Accessibility settings"
                className="absolute right-0 mt-2 w-72 rounded-lg border border-[#E5E7EB] bg-white p-4 shadow-lg z-50"
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E5E7EB]">
                  <span className="font-semibold text-xs text-[#17202A]">
                    {t.accessibility} (WCAG 2.1 AA)
                  </span>
                  <button
                    type="button"
                    onClick={() => setA11yOpen(false)}
                    className="text-xs text-[#667085] hover:text-[#17202A]"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#667085] mb-1.5">
                      {t.fontSize}
                    </p>
                    <div className="grid grid-cols-4 gap-1">
                      {fontSteps.map((step) => (
                        <button
                          key={step.label}
                          type="button"
                          onClick={() => setFontScale(step.value)}
                          aria-pressed={fontScale === step.value}
                          className={`py-1 rounded border text-xs font-medium ${
                            fontScale === step.value
                              ? "bg-[#000080] text-white border-[#000080]"
                              : "border-[#E5E7EB] text-[#17202A] hover:bg-[#F7F8FA]"
                          }`}
                        >
                          {step.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHighContrast(!highContrast)}
                    aria-pressed={highContrast}
                    className="w-full flex items-center justify-between px-3 py-2 rounded border border-[#E5E7EB] hover:bg-[#F7F8FA] text-xs"
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Eye className="h-3.5 w-3.5 text-[#174A83]" aria-hidden="true" />
                      {t.highContrast}
                    </span>
                    <span className={highContrast ? "text-[#138808] font-semibold" : "text-[#667085]"}>
                      {highContrast ? "On" : "Off"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReducedMotion(!reducedMotion)}
                    aria-pressed={reducedMotion}
                    className="w-full flex items-center justify-between px-3 py-2 rounded border border-[#E5E7EB] hover:bg-[#F7F8FA] text-xs"
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Sparkles className="h-3.5 w-3.5 text-[#174A83]" aria-hidden="true" />
                      {t.reducedMotion}
                    </span>
                    <span className={reducedMotion ? "text-[#138808] font-semibold" : "text-[#667085]"}>
                      {reducedMotion ? "On" : "Off"}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
