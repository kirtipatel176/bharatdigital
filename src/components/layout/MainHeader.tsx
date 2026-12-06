"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { usePortal } from "@/lib/context/portal-context";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/translations";
import { searchPortal } from "@/data/search-index";
import { cn } from "@/lib/utils";

interface AppleDropdownColumn {
  heading: string;
  size: "large" | "regular";
  links: { label: string; href: string }[];
}

interface NavItem {
  key: string;
  label: string;
  href: string;
  columns?: AppleDropdownColumn[];
}

export function MainHeader() {
  const { locale, setLocale, t } = usePortal();
  const pathname = usePathname();
  const router = useRouter();

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMenuKey, setActiveMenuKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setActiveMenuKey(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setActiveMenuKey(null);
      } else if (e.key === "Escape") {
        setActiveMenuKey(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const navItems: NavItem[] = [
    {
      key: "discover",
      label: "Discover India",
      href: "/about",
      columns: [
        {
          heading: "Explore India",
          size: "large",
          links: [
            { label: "About India", href: "/about" },
            { label: "States & Union Territories", href: "/states" },
            { label: "Historical Timeline", href: "/about#timeline" },
          ],
        },
        {
          heading: "Highlights",
          size: "regular",
          links: [
            { label: "Interactive India Map (36 Regions)", href: "/states" },
            { label: "People & Civilisation", href: "/#people-heading" },
            { label: "Environment & Sustainability", href: "/#environment" },
          ],
        },
      ],
    },
    {
      key: "government",
      label: t.nav.government,
      href: "/government",
      columns: [
        {
          heading: "Democratic Institutions",
          size: "large",
          links: [
            { label: "Constitution & Democracy", href: "/government" },
            { label: "Union Ministries Directory", href: "/directory" },
            { label: "Latest National Updates", href: "/news" },
          ],
        },
        {
          heading: "Authoritative Portals",
          size: "regular",
          links: [
            { label: "President & Parliament", href: "/government" },
            { label: "Supreme Court & Constitutional Bodies", href: "/government" },
            { label: "Press & Official Releases", href: "/news" },
          ],
        },
      ],
    },
    {
      key: "citizen",
      label: t.nav.citizenInfo,
      href: "/citizen-services",
      columns: [
        {
          heading: "Citizen Services",
          size: "large",
          links: [
            { label: "Government Schemes", href: "/schemes" },
            { label: "Citizen Portals & Gateways", href: "/citizen-services" },
            { label: "Official Publications", href: "/citizen-services#publications" },
          ],
        },
        {
          heading: "Support & Accessibility",
          size: "regular",
          links: [
            { label: "Public Grievances (CPGRAMS)", href: "/citizen-services" },
            { label: "Accessibility Statement", href: "/accessibility" },
            { label: "Portal Sitemap", href: "/sitemap-page" },
          ],
        },
      ],
    },
    {
      key: "development",
      label: t.nav.development,
      href: "/development",
      columns: [
        {
          heading: "National Progress",
          size: "large",
          links: [
            { label: "Economy & Infrastructure", href: "/development" },
            { label: "Science & Innovation", href: "/development#science" },
            { label: "Environment & Clean Energy", href: "/#environment" },
          ],
        },
        {
          heading: "Key Sectors",
          size: "regular",
          links: [
            { label: "Digital Public Infrastructure", href: "/development#science" },
            { label: "Space Research & IndiaAI", href: "/development#science" },
            { label: "Verified Economic Indicators", href: "/development" },
          ],
        },
      ],
    },
    { key: "culture", label: t.nav.culture, href: "/culture" },
    { key: "world", label: t.nav.world, href: "/world" },
  ];

  const activeMenu = navItems.find((item) => item.key === activeMenuKey);

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return [];
    return searchPortal(q).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <div
      className="sticky top-0 z-40 w-full"
      onMouseLeave={() => setActiveMenuKey(null)}
    >
      <header className="relative z-40 w-full bg-white border-b border-[#E5E7EB]">
        {/* Three-line national flag color accent */}
        <div className="w-full flex flex-col" aria-hidden="true">
          <div className="h-[2px] w-full bg-[#FF9933]" />
          <div className="h-[2px] w-full bg-white" />
          <div className="h-[2px] w-full bg-[#138808]" />
        </div>

        {/* Compact-Width Inner Container inside Full-Width Flat Header */}
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Bharat Digital Logo */}
          <Link
            href="/"
            onClick={() => setActiveMenuKey(null)}
            className="flex items-center shrink-0 focus-visible:rounded"
            aria-label={`${t.brandName} Home`}
          >
            <Image
              src="/assets/brand/logo/bharat-digital-logo-primary.png"
              alt={`${t.brandName} — ${t.tagline}`}
              width={156}
              height={48}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Centre: Direct Text Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const isMenuOpen = activeMenuKey === item.key;

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => {
                    if (item.columns) {
                      setActiveMenuKey(item.key);
                      setSearchOpen(false);
                    } else {
                      setActiveMenuKey(null);
                    }
                  }}
                  onFocus={() => {
                    if (item.columns) {
                      setActiveMenuKey(item.key);
                    } else {
                      setActiveMenuKey(null);
                    }
                  }}
                  onClick={() => setActiveMenuKey(null)}
                  aria-expanded={item.columns ? isMenuOpen : undefined}
                  className={cn(
                    "relative py-1.5 text-[13px] font-normal whitespace-nowrap transition-colors duration-150",
                    isActive || isMenuOpen
                      ? "text-[#0066CC] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#0066CC]"
                      : "text-[#1D1D1F] hover:text-[#0066CC]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Minimal Search & Language Controls */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setActiveMenuKey(null);
                setMobileOpen(false);
              }}
              aria-expanded={searchOpen}
              aria-label="Toggle search"
              className="inline-flex items-center gap-1.5 text-[13px] font-normal text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
            >
              <Search className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
              <span className="hidden sm:inline">{t.nav.search}</span>
            </button>

            <div className="hidden sm:flex items-center relative">
              <label htmlFor="header-language-select" className="sr-only">
                Select language
              </label>
              <select
                id="header-language-select"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="appearance-none bg-transparent pr-4 py-1 text-[13px] font-normal text-[#1D1D1F] hover:text-[#0066CC] cursor-pointer focus:outline-none transition-colors"
              >
                {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                  <option key={code} value={code}>
                    {LOCALE_LABELS[code].nativeName}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="h-3 w-3 text-[#86868B] pointer-events-none absolute right-0"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileOpen((prev) => !prev);
                setSearchOpen(false);
                setActiveMenuKey(null);
              }}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg hover:bg-[#F5F5F7] transition-colors"
            >
              <span className="relative w-5 h-3.5 flex flex-col justify-between items-center" aria-hidden="true">
                <span
                  className={cn(
                    "block h-[2.5px] w-full rounded-full bg-[#FF9933] transition-all duration-200 origin-center",
                    mobileOpen && "translate-y-[5.75px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "relative flex items-center justify-center h-[2.5px] w-full rounded-full bg-[#E5E7EB] ring-1 ring-[#D1D5DB]/80 transition-all duration-200",
                    mobileOpen && "opacity-0 scale-x-0"
                  )}
                >
                  <span className="h-[5px] w-[5px] rounded-full border-[1.25px] border-[#000080] bg-white" />
                </span>
                <span
                  className={cn(
                    "block h-[2.5px] w-full rounded-full bg-[#138808] transition-all duration-200 origin-center",
                    mobileOpen && "-translate-y-[5.75px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Apple-Style Full-Width Flat White Dropdown Curtain */}
        {activeMenu?.columns && (
          <div className="hidden lg:block w-full bg-white border-t border-[#E5E7EB]">
            <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-9 grid grid-cols-12 gap-8">
              {activeMenu.columns.map((col, idx) => (
                <div
                  key={col.heading}
                  className={idx === 0 ? "col-span-5" : "col-span-4"}
                >
                  <p className="text-[12px] font-normal text-[#86868B] mb-3">
                    {col.heading}
                  </p>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMenuKey(null)}
                          className={cn(
                            "block transition-colors duration-150",
                            col.size === "large"
                              ? "text-[22px] font-semibold tracking-tight text-[#1D1D1F] hover:text-[#0066CC] leading-snug"
                              : "text-[13px] font-normal text-[#1D1D1F] hover:text-[#0066CC] py-0.5"
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Apple-Style Full-Width Flat White Search Curtain */}
        {searchOpen && (
          <div className="w-full bg-white border-t border-[#E5E7EB]">
            <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-7">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-[#E5E7EB] pb-3"
              >
                <Search className="h-4 w-4 text-[#86868B] shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.search.placeholder}
                  aria-label={t.search.placeholder}
                  className="flex-1 bg-transparent text-[18px] font-medium text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-xs font-normal text-[#86868B] hover:text-[#1D1D1F]"
                >
                  Close
                </button>
              </form>

              {searchQuery.trim() === "" ? (
                <div className="pt-5">
                  <p className="text-[12px] text-[#86868B] mb-2.5">Quick Links</p>
                  <ul className="space-y-2">
                    {[
                      { label: "States & UTs Interactive Map", href: "/states" },
                      { label: "Union Ministries Directory", href: "/directory" },
                      { label: "Government Schemes", href: "/schemes" },
                      { label: "Constitution & Democracy", href: "/government" },
                      { label: "Science & Innovation", href: "/development#science" },
                    ].map((q) => (
                      <li key={q.href}>
                        <Link
                          href={q.href}
                          onClick={() => setSearchOpen(false)}
                          className="inline-flex items-center gap-2 text-[13px] text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
                        >
                          <ArrowRight className="h-3 w-3 text-[#86868B]" aria-hidden="true" />
                          <span>{q.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : liveSearchResults.length === 0 ? (
                <p className="pt-5 text-sm text-[#86868B]">{t.search.noResults}</p>
              ) : (
                <div className="pt-4 divide-y divide-[#E5E7EB]">
                  {liveSearchResults.map((res) => (
                    <Link
                      key={res.id}
                      href={res.href}
                      onClick={() => setSearchOpen(false)}
                      className="py-2.5 flex items-center justify-between gap-4 hover:text-[#0066CC] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1D1D1F] truncate">
                          {res.title}
                        </p>
                        <p className="text-xs text-[#86868B] truncate">
                          {res.description}
                        </p>
                      </div>
                      <span className="text-xs text-[#86868B] shrink-0">
                        {res.category}
                      </span>
                    </Link>
                  ))}
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0066CC] hover:underline"
                    >
                      <span>View all results for &ldquo;{searchQuery}&rdquo;</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full-Width Mobile Navigation View */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-70px)] z-50 bg-white border-t border-[#E5E7EB] overflow-y-auto"
          >
            <div className="max-w-[1120px] mx-auto px-5 py-6 flex flex-col justify-between min-h-full">
              <div>
                {/* Mobile Search Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="w-full mb-5 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F5F5F7] text-left text-sm text-[#86868B] hover:bg-[#EBEDF0] transition-colors"
                >
                  <Search className="h-4 w-4 text-[#86868B] shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.search.placeholder}</span>
                </button>

                <ul className="divide-y divide-[#E5E7EB]">
                  {navItems.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    const isExpanded = expandedMobileKey === item.key;

                    return (
                      <li key={item.key} className="py-1">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex-1 py-3.5 text-[18px] font-medium transition-colors",
                              isActive ? "text-[#0066CC]" : "text-[#1D1D1F] hover:text-[#0066CC]"
                            )}
                          >
                            {item.label}
                          </Link>
                          {item.columns && (
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label} submenu`}
                              onClick={() =>
                                setExpandedMobileKey((prev) =>
                                  prev === item.key ? null : item.key
                                )
                              }
                              className="inline-flex items-center justify-center h-10 w-10 rounded-lg text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform duration-200",
                                  isExpanded && "rotate-180 text-[#0066CC]"
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>

                        {item.columns && isExpanded && (
                          <div className="pb-4 pl-3 space-y-4">
                            {item.columns.map((col) => (
                              <div key={col.heading} className="border-l-2 border-[#E5E7EB] pl-3.5">
                                <p className="text-[11px] font-medium uppercase tracking-wider text-[#86868B] mb-2">
                                  {col.heading}
                                </p>
                                <ul className="space-y-2">
                                  {col.links.map((link) => (
                                    <li key={link.label}>
                                      <Link
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-1 text-[14px] text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
                                      >
                                        {link.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                  <li className="py-1">
                    <Link
                      href="/states"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block py-3.5 text-[18px] font-medium transition-colors",
                        pathname.startsWith("/states")
                          ? "text-[#0066CC]"
                          : "text-[#1D1D1F] hover:text-[#0066CC]"
                      )}
                    >
                      States &amp; Union Territories
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between pb-5">
                  <span className="text-sm text-[#86868B]">Language</span>
                  <select
                    aria-label="Select language on mobile"
                    value={locale}
                    onChange={(e) => setLocale(e.target.value as Locale)}
                    className="bg-[#F5F5F7] rounded-lg px-3 py-1.5 text-sm font-medium text-[#1D1D1F] focus:outline-none"
                  >
                    {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                      <option key={code} value={code}>
                        {LOCALE_LABELS[code].nativeName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subtle three-line flag color footer accent */}
                <div className="w-full flex flex-col rounded-full overflow-hidden" aria-hidden="true">
                  <div className="h-[2px] w-full bg-[#FF9933]" />
                  <div className="h-[2px] w-full bg-white" />
                  <div className="h-[2px] w-full bg-[#138808]" />
                </div>
              </div>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
