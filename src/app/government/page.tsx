import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { GovernmentStructureExplorer } from "@/components/interactive/GovernmentStructureExplorer";

export const metadata: Metadata = {
  title: "Government & Democracy",
  description:
    "Explore India's constitutional structure: Executive, Parliament, Supreme Court, and independent Constitutional Bodies.",
};

export default function GovernmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Constitutional Republic"
        title="Government & Democracy"
        description="India operates under a written Constitution establishing a parliamentary system with co-equal Executive, Legislative, and Judicial branches alongside independent Constitutional Bodies."
        breadcrumbs={[{ label: "Government" }]}
      />

      <section className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <div className="mb-10 relative aspect-[21/7] w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
            <Image
              src="/images/government-parliament.jpg"
              alt="Architectural view of the Indian Parliament in New Delhi"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <GovernmentStructureExplorer />

          <div className="mt-12 rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#17202A]">
                Looking for specific Union Ministries or Departments?
              </h2>
              <p className="text-sm text-[#667085] mt-1">
                Search the Government Directory for mandates, departments, and official websites.
              </p>
            </div>
            <Link
              href="/directory"
              className="rounded-md bg-[#000080] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#174A83] transition-colors shrink-0"
            >
              Open Government Directory
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
