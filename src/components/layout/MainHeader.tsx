"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import { cn } from "@/lib/utils";

interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

interface NavItem {
  key: string;
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export function MainHeader() {
  const { t } = usePortal();
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: NavItem[] = [
    { key: "home", label: t.nav.home, href: "/" },
    {
      key: "about",
      label: t.nav.about,
      href: "/about",
      dropdown: [
        { label: "Discover India", href: "/about", description: "History, geography, languages, and national identity." },
        { label: "States & Union Territories", href: "/states", description: "Explore all 28 states and 8 Union Territories." },
        { label: "Historical Timeline", href: "/about#timeline", description: "Key milestones from ancient civilisations to modern India." },
      ],
    },
    {
      key: "government",
      label: t.nav.government,
      href: "/government",
      dropdown: [
        { label: "Government & Democracy", href: "/government", description: "Executive, Parliament, Supreme Court & Constitutional Bodies." },
        { label: "Government Directory", href: "/directory", description: "Search Union Ministries, departments & official portals." },
        { label: "Latest News & Releases", href: "/news", description: "Source-attributed official announcements and updates." },
      ],
    },
    {
      key: "citizen",
      label: t.nav.citizenInfo,
      href: "/citizen-services",
      dropdown: [
        { label: "Government Schemes", href: "/schemes", description: "Filter Central and State welfare & enterprise schemes." },
        { label: "Citizen Services & Portals", href: "/citizen-services", description: "Digital services, grievances (CPGRAMS) & publications." },
      ],
    },
    {
      key: "development",
      label: t.nav.development,
      href: "/development",
      dropdown: [
        { label: "National Development & Economy", href: "/development", description: "Infrastructure, energy, trade, startups & data explorer." },
        { label: "Science & Innovation", href: "/development#science", description: "ISRO, Digital Public Infrastructure & IndiaAI." },
      ],
    },
    { key: "culture", label: t.nav.culture, href: "/culture" },
    { key: "world", label: t.nav.world, href: "/world" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      {/* Restrained 2px tricolour top accent */}
      <div className="h-0.5 w-full flex" aria-hidden="true">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="bd-container h-20 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center shrink-0 group">
          <img
            src="/assets/brand/logo/bharat-digital-logo-primary.png"
            alt={`${t.brandName} — ${t.tagline}`}
            width={180}
            height={60}
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (!item.dropdown) {
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-[#000080] bg-[#F7F8FA]"
                      : "text-[#17202A] hover:text-[#000080] hover:bg-[#F7F8FA]"
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === item.key}
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.key ? null : item.key)
                  }
                  className={cn(
                    "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-[#000080] bg-[#F7F8FA]"
                      : "text-[#17202A] hover:text-[#000080] hover:bg-[#F7F8FA]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                </button>

                {openDropdown === item.key && (
                  <div className="absolute left-0 top-full pt-1 w-80 z-50">
                    <div className="rounded-lg border border-[#E5E7EB] bg-white p-2 shadow-xl">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-md p-3 hover:bg-[#F7F8FA] transition-colors"
                        >
                          <div className="text-sm font-medium text-[#17202A]">
                            {sub.label}
                          </div>
                          <div className="text-xs text-[#667085] mt-0.5 leading-relaxed">
                            {sub.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions: Search + Mobile Menu */}
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-medium text-[#17202A] hover:border-[#174A83] transition-colors"
            aria-label={t.nav.search}
          >
            <Search className="h-4 w-4 text-[#174A83]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.search}</span>
          </Link>

          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-[#E5E7EB] text-[#17202A] hover:bg-[#F7F8FA]"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="xl:hidden border-t border-[#E5E7EB] bg-white px-5 py-4 max-h-[80vh] overflow-y-auto"
        >
          <div className="space-y-2">
            {navItems.map((item) => (
              <div key={item.key} className="border-b border-[#E5E7EB]/60 pb-2 last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm font-semibold text-[#17202A] hover:text-[#000080]"
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <div className="pl-3 space-y-1 mt-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-xs text-[#667085] hover:text-[#174A83]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
