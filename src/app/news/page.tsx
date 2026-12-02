import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { NEWS_ITEMS } from "@/data/news";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "News & Official Announcements",
  description:
    "Verified official-source index linking to Press Information Bureau (PIB), Ministry of Finance, ISRO, RBI, and Sansad Digital.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Verified Sources"
        title="News & Official Announcements"
        description="Every item below includes its publication schedule, original authoritative institution, and direct source link."
        breadcrumbs={[{ label: "News & Announcements" }]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.id}
              className="py-7 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <Badge variant="navy">{item.category}</Badge>
                  <span className="text-xs text-[#667085]">{item.publicationDate}</span>
                  <span className="text-xs text-[#667085]">•</span>
                  <span className="text-xs font-medium text-[#17202A]">{item.originalSource}</span>
                </div>
                <h2 className="text-xl font-semibold text-[#17202A]">
                  <Link href={`/news/${item.slug}`} className="hover:text-[#000080]">
                    {item.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">{item.summary}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174A83] hover:underline"
                >
                  Original Source <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#000080] hover:underline"
                >
                  Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
