import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { HISTORICAL_TIMELINE } from "@/data/timeline";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "About India",
  description:
    "Explore India's history, geography, 22 scheduled languages, constitutional identity, and historical timeline.",
};

export default function AboutIndiaPage() {
  return (
    <>
      <PageHero
        eyebrow="The Nation & Its People"
        title="Discover India"
        description="A sovereign, socialist, secular, democratic republic uniting five millennia of civilisation, 28 States, 8 Union Territories, and 1.4 billion citizens."
        breadcrumbs={[{ label: "About India" }]}
      />

      {/* Editorial overview + Image */}
      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
              <Image
                src="/images/about-india-diversity.jpg"
                alt="Historic river ghats and terraced sandstone architecture in India"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#17202A]">
              Geography, People &amp; Constitutional Identity
            </h2>
            <p className="text-base text-[#667085] leading-relaxed">
              India is the seventh-largest country by area (3,287,263 sq km) and the world&apos;s most populous democracy. Bounded by the Great Himalayas to the north and surrounded by the Arabian Sea, Bay of Bengal, and Indian Ocean, its landscapes encompass alpine glaciers, fertile river basins, arid deserts, tropical rainforests, and coral archipelagos.
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB] text-sm">
              <div>
                <dt className="font-semibold text-[#17202A]">Capital</dt>
                <dd className="text-[#667085]">New Delhi</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#17202A]">Constitutional Republic</dt>
                <dd className="text-[#667085]">26 January 1950</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#17202A]">Scheduled Languages</dt>
                <dd className="text-[#667085]">22 languages (Eighth Schedule)</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#17202A]">Federal Structure</dt>
                <dd className="text-[#667085]">28 States &amp; 8 Union Territories</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section id="timeline" className="bd-section bg-[#F7F8FA]">
        <div className="bd-container">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#174A83] mb-2">
              Chronology
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#17202A]">
              Historical Timeline of India
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              Key historical, constitutional, and scientific milestones shaping modern India.
            </p>
          </div>

          <div className="space-y-6 border-l-2 border-[#000080]/25 pl-6 sm:pl-8">
            {HISTORICAL_TIMELINE.map((item) => (
              <div
                key={item.id}
                className="relative rounded-xl border border-[#E5E7EB] bg-white p-6"
              >
                <span
                  className="absolute -left-[33px] sm:-left-[41px] top-7 h-3.5 w-3.5 rounded-full bg-[#000080] border-2 border-white"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="navy">{item.era}</Badge>
                  <span className="text-xs font-semibold text-[#174A83]">{item.year}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#17202A]">{item.title}</h3>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">{item.summary}</p>
                <p className="text-xs text-[#17202A] mt-3 pt-3 border-t border-[#E5E7EB]">
                  <span className="font-semibold">Significance:</span> {item.significance}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/states"
              className="rounded-md bg-[#000080] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#174A83] transition-colors"
            >
              Explore All 28 States &amp; 8 UTs
            </Link>
            <Link
              href="/government"
              className="rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#17202A] hover:bg-[#F7F8FA] transition-colors"
            >
              Explore Government &amp; Constitution
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
