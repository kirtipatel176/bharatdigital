import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

/**
 * Editorial Image Card — Large photograph, short heading, concise description, text link.
 */
export function EditorialImageCard({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  href,
  linkLabel = "Explore",
}: {
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  description: string;
  href: string;
  linkLabel?: string;
}) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F5F5F7]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="pt-5">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0071E3] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F]">
          {title}
        </h3>
        <p className="mt-2 text-sm text-[#86868B] leading-relaxed">
          {description}
        </p>
        <Link
          href={href}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3] transition-colors"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/**
 * Information Card — Small icon, title, description, optional metadata, white surface.
 */
export function InformationCard({
  icon: Icon,
  title,
  description,
  meta,
}: {
  icon?: LucideIcon;
  title: string;
  description: string;
  meta?: string;
}) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#D1D5DB]">
      {Icon && (
        <div className="h-9 w-9 rounded-lg bg-[#F5F5F7] border border-[#E5E7EB] flex items-center justify-center mb-4">
          <Icon className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
        </div>
      )}
      {meta && (
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B] mb-1">
          {meta}
        </p>
      )}
      <h3 className="text-base font-semibold text-[#1D1D1F]">{title}</h3>
      <p className="mt-2 text-sm text-[#86868B] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

/**
 * Statistic Component — Large number, descriptive label, source and reference date, thin divider.
 */
export function StatisticBlock({
  value,
  label,
  source,
  period,
}: {
  value: string;
  label: string;
  source: string;
  period: string;
}) {
  return (
    <div className="border-t border-[#E5E7EB] pt-5">
      <p className="text-4xl sm:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-none">
        {value}
      </p>
      <p className="mt-2.5 text-sm font-medium text-[#1D1D1F]">{label}</p>
      <p className="mt-1 text-xs text-[#86868B]">
        {source} · {period}
      </p>
    </div>
  );
}

/**
 * Navigation Card — Small icon, title, short description, arrow link.
 */
export function NavigationCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 py-5 border-b border-[#E5E7EB] hover:border-[#0071E3] transition-colors"
    >
      <div className="h-10 w-10 rounded-lg bg-[#F5F5F7] border border-[#E5E7EB] flex items-center justify-center shrink-0 group-hover:bg-[#0071E3] transition-colors">
        <Icon
          className="h-4 w-4 text-[#0071E3] group-hover:text-white transition-colors"
          aria-hidden="true"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
            {title}
          </h3>
          <ArrowRight
            className="h-4 w-4 text-[#86868B] group-hover:translate-x-0.5 group-hover:text-[#0071E3] transition-all shrink-0"
            aria-hidden="true"
          />
        </div>
        <p className="text-sm text-[#86868B] mt-1 leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}

/**
 * News Component — Headline, category, date, source, internal + external links.
 */
export function NewsListItem({
  title,
  summary,
  category,
  publicationDate,
  originalSource,
  sourceUrl,
  slug,
}: {
  title: string;
  summary: string;
  category: string;
  publicationDate: string;
  originalSource: string;
  sourceUrl: string;
  slug: string;
}) {
  return (
    <article className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <Badge variant="navy">{category}</Badge>
          <span className="text-xs text-[#86868B]">{publicationDate}</span>
          <span className="text-xs text-[#86868B]">•</span>
          <span className="text-xs font-medium text-[#1D1D1F]">
            {originalSource}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-[#1D1D1F]">
          <Link
            href={`/news/${slug}`}
            className="hover:text-[#0071E3] transition-colors"
          >
            {title}
          </Link>
        </h3>
        <p className="text-sm text-[#86868B] mt-1.5 leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0066CC] hover:underline"
        >
          Original Source <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <Link
          href={`/news/${slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:text-[#0071E3]"
        >
          Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
