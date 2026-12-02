import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { GLOBAL_ENGAGEMENTS } from "@/data/culture-and-global";

export const metadata: Metadata = {
  title: "India & The World",
  description:
    "India's foreign relations, multilateral partnerships, International Solar Alliance, diplomatic missions, and global diaspora.",
};

export default function WorldPage() {
  return (
    <>
      <PageHero
        eyebrow="International Presence"
        title="India & The World"
        description="India's international engagement advances multilateral cooperation, climate resilience, open digital public goods, and global economic partnerships."
        breadcrumbs={[{ label: "India & The World" }]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GLOBAL_ENGAGEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA]/50 p-6"
              >
                <h2 className="text-lg font-semibold text-[#17202A]">{item.title}</h2>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-[#17202A]">
                Ministry of External Affairs — Official Portal
              </h3>
              <p className="text-sm text-[#667085] mt-1">
                Access bilateral briefs, Indian Embassies &amp; High Commissions directory, and consular advisories.
              </p>
            </div>
            <a
              href="https://www.mea.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#000080] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#174A83] transition-colors shrink-0"
            >
              <span>Visit mea.gov.in</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
