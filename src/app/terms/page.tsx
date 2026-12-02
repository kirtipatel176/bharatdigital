import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use and unofficial concept disclaimer for Bharat Digital.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Disclaimer & Usage"
        title="Terms & Conditions"
        description="This is an independent, unofficial project concept and is not affiliated with or endorsed by the Government of India."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="bd-section bg-white">
        <div className="bd-container max-w-3xl space-y-4 text-sm text-[#667085] leading-relaxed">
          <p>
            All informational summaries, charts, and directories are provided for educational and architectural demonstration purposes with explicit attribution to primary public sources (MoSPI, MNRE, NPCI, PIB, Sansad Digital, and official ministry portals).
          </p>
          <p>
            Editorial photography assets generated for visual storytelling are conceptual illustrations and are not presented as documentary evidence of real government events or officials. Always verify statutory rules, scheme eligibility, and official notifications directly on the linked `.gov.in` portals.
          </p>
        </div>
      </section>
    </>
  );
}
