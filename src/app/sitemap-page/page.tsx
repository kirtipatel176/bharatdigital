import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { STATES_AND_UTS } from "@/data/states";
import { GOVERNMENT_SCHEMES } from "@/data/schemes";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete structural sitemap of Bharat Digital.",
};

export default function SitemapPage() {
  return (
    <>
      <PageHero
        eyebrow="Navigation Index"
        title="Portal Sitemap"
        description="Browse all primary sections, scheme pages, and all 36 State & Union Territory profiles."
        breadcrumbs={[{ label: "Sitemap" }]}
      />
      <section className="bd-section bg-white">
        <div className="bd-container space-y-12">
          <div>
            <h2 className="text-xl font-semibold text-[#17202A] mb-4">Primary Pages</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About India", href: "/about" },
                { label: "Government & Democracy", href: "/government" },
                { label: "Government Directory", href: "/directory" },
                { label: "States & Union Territories", href: "/states" },
                { label: "Government Schemes", href: "/schemes" },
                { label: "Citizen Information", href: "/citizen-services" },
                { label: "Development & Economy", href: "/development" },
                { label: "Culture & Heritage", href: "/culture" },
                { label: "India & The World", href: "/world" },
                { label: "News & Official Sources", href: "/news" },
                { label: "Search", href: "/search" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#174A83] hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#17202A] mb-4">Government Schemes</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {GOVERNMENT_SCHEMES.map((s) => (
                <li key={s.id}>
                  <Link href={`/schemes/${s.slug}`} className="text-[#174A83] hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#17202A] mb-4">
              States &amp; Union Territories (36)
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-sm">
              {STATES_AND_UTS.map((st) => (
                <li key={st.id}>
                  <Link href={`/states/${st.slug}`} className="text-[#174A83] hover:underline">
                    {st.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
