import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GOVERNMENT_SCHEMES } from "@/data/schemes";
import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return GOVERNMENT_SCHEMES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = GOVERNMENT_SCHEMES.find((s) => s.slug === slug);
  if (!scheme) return { title: "Scheme Not Found" };
  return {
    title: scheme.shortName,
    description: scheme.objective,
  };
}

export default async function SchemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scheme = GOVERNMENT_SCHEMES.find((s) => s.slug === slug);
  if (!scheme) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${scheme.level} Government Scheme • ${scheme.category}`}
        title={scheme.name}
        description={scheme.objective}
        breadcrumbs={[
          { label: "Government Schemes", href: "/schemes" },
          { label: scheme.shortName },
        ]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-3">
                Eligibility Criteria
              </h2>
              <ul className="space-y-2.5">
                {scheme.eligibility.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17202A] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#000080] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-3">
                Key Benefits
              </h2>
              <ul className="space-y-2.5">
                {scheme.benefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17202A] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#138808] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17202A] mb-3">
                Application Procedure
              </h2>
              <ol className="space-y-3 list-decimal list-inside text-sm text-[#17202A] leading-relaxed">
                {scheme.applicationProcedure.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="pt-4">
              <Link
                href="/schemes"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174A83] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all schemes
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="navy">{scheme.level}</Badge>
                <Badge variant="neutral">Launched {scheme.launchYear}</Badge>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                  Responsible Department
                </p>
                <p className="text-sm font-medium text-[#17202A] mt-1">
                  {scheme.department}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                  Target Beneficiaries
                </p>
                <p className="text-sm text-[#17202A] mt-1">
                  {scheme.targetBeneficiaries}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E7EB]">
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#000080] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#174A83] transition-colors"
                >
                  <span>Visit Official Scheme Portal</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-[11px] text-[#667085] mt-2">
                  Applications should only be submitted on official .gov.in / .nic.in portals.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
