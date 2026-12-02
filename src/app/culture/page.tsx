import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CULTURE_CATEGORIES } from "@/data/culture-and-global";

export const metadata: Metadata = {
  title: "Culture, Heritage & Tourism",
  description:
    "Explore India's UNESCO heritage sites, 22 scheduled languages, classical arts, festivals, cuisine, and tourism circuits.",
};

export default function CulturePage() {
  return (
    <>
      <PageHero
        eyebrow="Living Heritage"
        title="Culture, Heritage & Tourism"
        description="India's cultural landscape spans 43 UNESCO World Heritage Sites, classical performing arts, 22 scheduled languages, and living craft traditions."
        breadcrumbs={[{ label: "Culture & Heritage" }]}
      />

      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-[#E5E7EB] mb-12">
            <Image
              src="/images/culture-heritage-arts.jpg"
              alt="Carved Indian sandstone architecture with classical veena and handloom textiles"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CULTURE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA]/60 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#174A83]">
                  {cat.subtitle}
                </p>
                <h2 className="text-xl font-semibold text-[#17202A] mt-1.5">
                  {cat.title}
                </h2>
                <p className="text-sm text-[#667085] mt-3 leading-relaxed">
                  {cat.description}
                </p>
                <ul className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-1.5 text-xs text-[#17202A]">
                  {cat.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF9933]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
