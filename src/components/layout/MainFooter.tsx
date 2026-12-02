"use client";

import Image from "next/image";
import Link from "next/link";
import { usePortal } from "@/lib/context/portal-context";

export function MainFooter() {
  const { t } = usePortal();

  return (
    <footer className="bg-[#F5F5F7] border-t border-[#E5E7EB] text-[#1D1D1F]">
      <div className="bd-container py-16">
        {/* Top editorial disclaimer banner */}
        <div className="mb-12 rounded-xl border border-[#E5E7EB] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#FF9933] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">
                Independent Concept Notice &amp; Disclaimer
              </p>
              <p className="text-sm text-[#86868B] mt-0.5">
                {t.footer.disclaimer}
              </p>
            </div>
          </div>
          <Link
            href="/about"
            className="text-sm font-medium text-[#0066CC] hover:underline shrink-0"
          >
            About this portal &rarr;
          </Link>
        </div>

        {/* Directory columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Image
              src="/assets/brand/logo/bharat-digital-logo-primary.png"
              alt={t.brandName}
              width={168}
              height={56}
              className="h-10 w-auto object-contain mb-3"
            />
            <p className="text-sm text-[#86868B] leading-relaxed">
              {t.tagline} A modern, accessible national information architecture exploring India&apos;s democracy, states, development, and heritage.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-3">
              Government &amp; Directory
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/government" className="text-[#17202A] hover:text-[#174A83]">Constitutional Structure</Link></li>
              <li><Link href="/directory" className="text-[#17202A] hover:text-[#174A83]">Ministries &amp; Departments</Link></li>
              <li><Link href="/states" className="text-[#17202A] hover:text-[#174A83]">States &amp; Union Territories</Link></li>
              <li><Link href="/schemes" className="text-[#17202A] hover:text-[#174A83]">Government Schemes</Link></li>
              <li><Link href="/news" className="text-[#17202A] hover:text-[#174A83]">News &amp; Official Sources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-3">
              Explore India
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="text-[#17202A] hover:text-[#174A83]">About India</Link></li>
              <li><Link href="/development" className="text-[#17202A] hover:text-[#174A83]">Development &amp; Economy</Link></li>
              <li><Link href="/culture" className="text-[#17202A] hover:text-[#174A83]">Culture &amp; Heritage</Link></li>
              <li><Link href="/world" className="text-[#17202A] hover:text-[#174A83]">India &amp; The World</Link></li>
              <li><Link href="/citizen-services" className="text-[#17202A] hover:text-[#174A83]">Citizen Information</Link></li>
              <li><Link href="/citizen-services#publications" className="text-[#17202A] hover:text-[#174A83]">Official Publications</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-3">
              Portal Policies &amp; Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/accessibility" className="text-[#17202A] hover:text-[#174A83]">Accessibility (WCAG 2.1 AA)</Link></li>
              <li><Link href="/privacy" className="text-[#17202A] hover:text-[#174A83]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-[#17202A] hover:text-[#174A83]">Terms &amp; Conditions</Link></li>
              <li><Link href="/sitemap-page" className="text-[#17202A] hover:text-[#174A83]">Sitemap</Link></li>
              <li><Link href="/citizen-services#contact" className="text-[#17202A] hover:text-[#174A83]">Contact &amp; Feedback</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#667085]">
          <p>{t.footer.copyright}</p>
          <p>
            Official Government of India gateway:{" "}
            <a
              href="https://www.india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#174A83] hover:underline"
            >
              india.gov.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
