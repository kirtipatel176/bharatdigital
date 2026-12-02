import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { NEWS_ITEMS } from "@/data/news";
import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = NEWS_ITEMS.find((n) => n.slug === slug);
  if (!item) return { title: "Article Not Found" };
  return { title: item.title, description: item.summary };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = NEWS_ITEMS.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${item.category} • ${item.publicationDate}`}
        title={item.title}
        description={item.summary}
        breadcrumbs={[
          { label: "News & Announcements", href: "/news" },
          { label: item.originalSource },
        ]}
      />

      <section className="bd-section bg-white">
        <div className="bd-container max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2">
              <Badge variant="navy">{item.category}</Badge>
              <span className="text-xs text-[#667085]">Source: {item.originalSource}</span>
            </div>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A83] hover:underline"
            >
              Read at Official Source <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-4 text-base text-[#17202A] leading-relaxed">
            {item.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5E7EB]">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174A83] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to News Centre
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
