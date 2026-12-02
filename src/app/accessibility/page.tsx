import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "WCAG 2.1 AA and GIGW 3.0 accessibility commitments for Bharat Digital.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="WCAG 2.1 AA & GIGW 3.0"
        title="Accessibility Statement"
        description="Bharat Digital is designed to be usable by all citizens and visitors, including people using screen readers, keyboard navigation, and assistive technologies."
        breadcrumbs={[{ label: "Accessibility" }]}
      />
      <section className="bd-section bg-white">
        <div className="bd-container max-w-3xl space-y-6 text-sm text-[#17202A] leading-relaxed">
          <h2 className="text-xl font-semibold">Implemented Accessibility Features</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#667085]">
            <li>Skip-to-content navigation link at the top of every page.</li>
            <li>Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`) and ARIA attributes.</li>
            <li>Persistent text-size controls (`A-`, `A`, `A+`, `A++`) in the Government Information Bar.</li>
            <li>High-contrast colour mode and explicit `prefers-reduced-motion` toggle.</li>
            <li>Keyboard-accessible directory alternative alongside the interactive India map.</li>
            <li>Multilingual script support for English (Inter), Hindi (Noto Sans Devanagari), and Gujarati (Noto Sans Gujarati).</li>
          </ul>
        </div>
      </section>
    </>
  );
}
