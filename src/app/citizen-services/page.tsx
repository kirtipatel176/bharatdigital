import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { GOVERNMENT_PUBLICATIONS, OFFICIAL_PORTALS } from "@/data/government";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Citizen Information & Services",
  description:
    "Access citizen service guidance, public grievance channels (CPGRAMS), official portals, and government publications.",
};

export default function CitizenServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Citizen Information"
        title="Services, Portals, Grievances & Publications"
        description="Direct, verified pathways to official Government of India digital services, grievance redressal, and flagship publications."
        breadcrumbs={[{ label: "Citizen Information" }]}
      />

      {/* Official Portals */}
      <section id="portals" className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <h2 className="text-2xl font-semibold text-[#17202A] mb-6">
            Official Government Portals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OFFICIAL_PORTALS.map((portal) => (
              <a
                key={portal.name}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#E5E7EB] p-6 hover:border-[#000080] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="navy">{portal.category}</Badge>
                    <ExternalLink className="h-4 w-4 text-[#174A83]" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#17202A] mt-3">
                    {portal.name}
                  </h3>
                  <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                    {portal.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Public Grievances */}
      <section id="grievances" className="bd-section bg-[#F7F8FA] border-b border-[#E5E7EB]">
        <div className="bd-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#174A83] mb-2">
              Accountability &amp; Redressal
            </p>
            <h2 className="text-2xl font-semibold text-[#17202A]">
              Public Grievances (CPGRAMS) &amp; Right to Information
            </h2>
            <p className="text-base text-[#667085] mt-3 leading-relaxed">
              Citizens can lodge service-delivery grievances with Union Ministries and State Governments through the official Centralised Public Grievance Redress and Monitoring System (CPGRAMS), or submit information requests under the RTI Act, 2005.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href="https://pgportal.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#000080] px-5 py-3 text-sm font-medium text-white hover:bg-[#174A83]"
            >
              <span>Open CPGRAMS (pgportal.gov.in)</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/schemes"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#17202A] hover:bg-[#F7F8FA]"
            >
              <span>Explore Government Schemes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="bd-section bg-white border-b border-[#E5E7EB]">
        <div className="bd-container">
          <h2 className="text-2xl font-semibold text-[#17202A] mb-6">
            Government Publications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOVERNMENT_PUBLICATIONS.map((pub) => (
              <div
                key={pub.id}
                className="rounded-xl border border-[#E5E7EB] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="neutral">{pub.category}</Badge>
                    <span className="text-xs text-[#667085]">{pub.year}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#17202A]">{pub.title}</h3>
                  <p className="text-xs font-medium text-[#174A83] mt-1">{pub.publisher}</p>
                  <p className="text-sm text-[#667085] mt-2 leading-relaxed">{pub.summary}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                  <a
                    href={pub.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A83] hover:underline"
                  >
                    Access Official Document <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Disclaimer */}
      <section id="contact" className="bd-section bg-[#F7F8FA]">
        <div className="bd-container max-w-3xl">
          <h2 className="text-2xl font-semibold text-[#17202A]">
            Portal Contact &amp; Attribution Notice
          </h2>
          <p className="text-sm text-[#667085] mt-3 leading-relaxed">
            Bharat Digital is an independent, unofficial digital architecture concept. For official citizen inquiries, passport/consular support, or statutory services, please contact the respective ministry or visit{" "}
            <a
              href="https://www.india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#174A83] font-medium hover:underline"
            >
              india.gov.in
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
