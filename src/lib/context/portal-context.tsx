"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICTIONARY, type Dictionary, type Locale } from "@/lib/i18n/translations";

export type FontScale = 0.9 | 1 | 1.125 | 1.25;

interface PortalContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (enabled: boolean) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [fontScale, setFontScaleState] = useState<FontScale>(1);
  const [highContrast, setHighContrastState] = useState(false);
  const [reducedMotion, setReducedMotionState] = useState(false);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("bd_locale") as Locale | null;
      if (savedLocale && (savedLocale === "en" || savedLocale === "hi" || savedLocale === "gu")) {
        setLocaleState(savedLocale);
      }
      const savedScale = Number(localStorage.getItem("bd_font_scale")) as FontScale;
      if ([0.9, 1, 1.125, 1.25].includes(savedScale)) {
        setFontScaleState(savedScale);
      }
      if (localStorage.getItem("bd_high_contrast") === "true") {
        setHighContrastState(true);
      }
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const savedMotion = localStorage.getItem("bd_reduced_motion");
      if (savedMotion === "true" || (savedMotion === null && prefersReduced)) {
        setReducedMotionState(true);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.style.setProperty("--bd-font-scale", String(fontScale));
    root.classList.toggle("high-contrast", highContrast);
    root.classList.toggle("reduce-motion", reducedMotion);
  }, [locale, fontScale, highContrast, reducedMotion]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem("bd_locale", next);
    } catch {}
  };

  const setFontScale = (next: FontScale) => {
    setFontScaleState(next);
    try {
      localStorage.setItem("bd_font_scale", String(next));
    } catch {}
  };

  const setHighContrast = (next: boolean) => {
    setHighContrastState(next);
    try {
      localStorage.setItem("bd_high_contrast", String(next));
    } catch {}
  };

  const setReducedMotion = (next: boolean) => {
    setReducedMotionState(next);
    try {
      localStorage.setItem("bd_reduced_motion", String(next));
    } catch {}
  };

  return (
    <PortalContext.Provider
      value={{
        locale,
        setLocale,
        t: DICTIONARY[locale],
        fontScale,
        setFontScale,
        highContrast,
        setHighContrast,
        reducedMotion,
        setReducedMotion,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within PortalProvider");
  }
  return ctx;
}
