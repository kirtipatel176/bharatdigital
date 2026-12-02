import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { InteractiveIndiaMap } from "@/components/interactive/InteractiveIndiaMap";
import { STATES_AND_UTS } from "@/data/states";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "States & Union Territories",
  description:
    "Explore all 28 States and 8 Union Territories of India with an interactive map, capitals, culture, and official websites.",
};

export default function StatesPage() {
  const states = STATES_AND_UTS.filter((s) => s.type === "State");
  const uts = STATES_AND_UTS.filter((s) => s.type === "Union Territory");

  return (
    <>
      <PageHero
        eyebrow="EXPLORE INDIA"
        title="Discover Every Corner of India."
        description="Explore India's 28 states and 8 Union Territories. Discover their geography, people, culture, heritage, economy, and unique contributions to the nation."
        breadcrumbs={[{ label: "States & Union Territories" }]}
      />

      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <InteractiveIndiaMap />
        </div>
      </section>

      <section className="bd-section bg-white">
        <div className="bd-container space-y-14">
          <div>
            <h2 className="text-2xl font-semibold text-[#17202A] mb-6">
              28 States of India
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {states.map((st) => (
                <Link
                  key={st.id}
                  href={`/states/${st.slug}`}
                  className="rounded-xl border border-[#E5E7EB] p-4 hover:border-[#000080] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#17202A]">{st.name}</span>
                    <Badge variant="navy">{st.region}</Badge>
                  </div>
                  <p className="text-xs text-[#667085] mt-1">Capital: {st.capital}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-[#17202A] mb-6">
              8 Union Territories of India
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {uts.map((ut) => (
                <Link
                  key={ut.id}
                  href={`/states/${ut.slug}`}
                  className="rounded-xl border border-[#E5E7EB] p-4 hover:border-[#000080] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#17202A]">{ut.name}</span>
                    <Badge variant="saffron">UT</Badge>
                  </div>
                  <p className="text-xs text-[#667085] mt-1">Capital: {ut.capital}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
