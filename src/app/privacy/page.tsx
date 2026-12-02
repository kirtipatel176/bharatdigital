import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for Bharat Digital.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Data Minimisation"
        title="Privacy Policy"
        description="Bharat Digital does not collect, store, or process sensitive citizen personal data."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bd-section bg-white">
        <div className="bd-container max-w-3xl space-y-4 text-sm text-[#667085] leading-relaxed">
          <p>
            This independent concept portal stores only non-sensitive UI preferences (selected language, text size, contrast mode, reduced-motion preference, and optional local search history) in your browser&apos;s localStorage.
          </p>
          <p>
            No Aadhaar, PAN, passport, financial, or personal identity records are requested or transmitted by this portal. External links to official `.gov.in` and `.nic.in` websites are governed by their respective official privacy policies.
          </p>
        </div>
      </section>
    </>
  );
}
