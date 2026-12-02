import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import { STATES_AND_UTS } from "@/data/states";
import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return STATES_AND_UTS.map((st) => ({ slug: st.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const st = STATES_AND_UTS.find((s) => s.slug === slug);
  if (!st) return { title: "Territory Not Found" };
  return {
    title: `${st.name} (${st.type})`,
    description: st.overview,
  };
}

export default async function StateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = STATES_AND_UTS.find((s) => s.slug === slug);
  if (!st) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${st.type} • ${st.region} India`}
        title={st.name}
        description={st.overview}
        breadcrumbs={[
          { label: "States & Union Territories", href: "/states" },
          { label: st.name },
        ]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-2">Geography</h2>
              <p className="text-base text-[#667085] leading-relaxed">{st.geography}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-2">
                Culture &amp; Linguistic Heritage
              </h2>
              <p className="text-base text-[#667085] leading-relaxed">{st.culture}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-2">
                Economic Overview
              </h2>
              <p className="text-base text-[#667085] leading-relaxed">{st.economy}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-3">
                Development Highlights
              </h2>
              <ul className="space-y-2">
                {st.developmentHighlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#17202A]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#138808] shrink-0" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <Link
                href="/states"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174A83] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all States &amp; UTs
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant={st.type === "State" ? "navy" : "saffron"}>{st.type}</Badge>
                <Badge variant="neutral">Est. {st.formationYear}</Badge>
              </div>
              <dl className="space-y-3 text-sm pt-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Capital
                  </dt>
                  <dd className="font-medium text-[#17202A] mt-0.5 inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#174A83]" aria-hidden="true" />
                    {st.capital}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Area
                  </dt>
                  <dd className="text-[#17202A] mt-0.5">
                    {st.areaSqKm.toLocaleString("en-IN")} sq km
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    Official Languages
                  </dt>
                  <dd className="text-[#17202A] mt-0.5">
                    {st.officialLanguages.join(", ")}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                    Verified Sources
                  </p>
                  <ul className="space-y-1 text-xs">
                    {st.sources.map((src) => (
                      <li key={src.organisation}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#174A83] hover:underline"
                        >
                          {src.organisation}
                        </a>
                        <span className="text-[#667085] ml-1">({src.lastVerified})</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={st.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#000080] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#174A83] transition-colors"
                >
                  <span>Official {st.type} Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
