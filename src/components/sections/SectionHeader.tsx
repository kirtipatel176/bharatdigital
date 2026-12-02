import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3] mb-2.5">
          {eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1D1D1F] leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="mt-3.5 text-base sm:text-[17px] text-[#86868B] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0071E3] transition-colors shrink-0"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
