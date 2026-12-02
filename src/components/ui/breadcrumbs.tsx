import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-4 border-b border-[#E5E7EB] bg-[#F7F8FA]">
      <ol className="bd-container flex flex-wrap items-center gap-1.5 text-xs text-[#667085]">
        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#17202A] transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#667085]/60" aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className="hover:text-[#17202A] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[#17202A]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
