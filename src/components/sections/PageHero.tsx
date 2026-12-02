import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="bg-white border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="bd-container">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#174A83] mb-2">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#17202A] leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#667085] leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
