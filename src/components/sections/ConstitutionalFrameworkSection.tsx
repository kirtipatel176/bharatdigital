"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type BranchKey = "Executive" | "Legislature" | "Judiciary" | "Constitutional Bodies";

interface ConstitutionalOffice {
  id: string;
  branch: BranchKey;
  title: string;
  shortDescription: string;
  fullDescription: string;
  thumbSrc: string;
  thumbAlt: string;
  portraitSrc: string;
  portraitAlt: string;
  details: { label: string; value: string }[];
  ctaLabel: string;
  ctaHref: string;
}

const BRANCH_TABS: BranchKey[] = [
  "Executive",
  "Legislature",
  "Judiciary",
  "Constitutional Bodies",
];

const OFFICES: ConstitutionalOffice[] = [
  // Executive
  {
    id: "president",
    branch: "Executive",
    title: "President of India",
    shortDescription: "Constitutional Head of State and Supreme Commander of the Armed Forces.",
    fullDescription:
      "The President of India is the constitutional head of the state and the Supreme Commander of the Armed Forces, exercising executive authority in accordance with the Constitution.",
    thumbSrc: "/images/hero-rashtrapati-bhavan.jpg",
    thumbAlt: "Rashtrapati Bhavan in New Delhi",
    portraitSrc: "/images/gov-president.jpg",
    portraitAlt: "Official portrait of Smt. Droupadi Murmu, President of India",
    details: [
      { label: "Current President", value: "Droupadi Murmu" },
      { label: "Office Location", value: "Rashtrapati Bhavan, New Delhi" },
      { label: "Term", value: "5 Years" },
    ],
    ctaLabel: "Learn More About the President",
    ctaHref: "/government",
  },
  {
    id: "vice-president",
    branch: "Executive",
    title: "Vice President of India",
    shortDescription: "Second-highest constitutional office and ex-officio Chairman of the Rajya Sabha.",
    fullDescription:
      "The Vice President of India holds the second-highest constitutional office in the country and presides over the Council of States (Rajya Sabha) as its ex-officio Chairman.",
    thumbSrc: "/images/government-parliament.jpg",
    thumbAlt: "Parliament House in New Delhi",
    portraitSrc: "/images/gov-vp.jpg",
    portraitAlt: "Official portrait of Shri C. P. Radhakrishnan, Vice President of India",
    details: [
      { label: "Current Vice President", value: "C. P. Radhakrishnan" },
      { label: "Constitutional Role", value: "Ex-officio Chairman, Rajya Sabha" },
      { label: "Term", value: "5 Years" },
    ],
    ctaLabel: "Learn More About the Vice President",
    ctaHref: "/government",
  },
  {
    id: "prime-minister",
    branch: "Executive",
    title: "Prime Minister & Council of Ministers",
    shortDescription: "Head of Government leading the Union Council of Ministers.",
    fullDescription:
      "Appointed by the President, the Prime Minister leads the Union Council of Ministers, directs national policy, and commands the confidence of the Lok Sabha.",
    thumbSrc: "/images/hero-rashtrapati-bhavan.jpg",
    thumbAlt: "North and South Block Secretariat buildings in New Delhi",
    portraitSrc: "/images/gov-pm.jpg",
    portraitAlt: "Official portrait of Shri Narendra Modi, Prime Minister of India",
    details: [
      { label: "Current Prime Minister", value: "Narendra Modi" },
      { label: "Office Location", value: "South Block, New Delhi" },
      { label: "Constitutional Basis", value: "Articles 74 & 75" },
    ],
    ctaLabel: "Learn More About Union Executive",
    ctaHref: "/government",
  },
  {
    id: "cabinet",
    branch: "Executive",
    title: "Cabinet, Ministries & Departments",
    shortDescription: "Responsible for policy, administration and implementation across the Union Government.",
    fullDescription:
      "Union Ministries and Departments formulate national policy, administer public programmes, and coordinate federal implementation across states and Union Territories.",
    thumbSrc: "/images/government-parliament.jpg",
    thumbAlt: "Union Government administrative complex in New Delhi",
    portraitSrc: "/images/gov-constitution.jpg",
    portraitAlt: "Original calligraphic Preamble of the Constitution of India",
    details: [
      { label: "Structure", value: "Cabinet & Ministries of State" },
      { label: "Directory", value: "Searchable Union Ministries Portal" },
      { label: "Oversight", value: "Parliamentary & CAG scrutiny" },
    ],
    ctaLabel: "Browse Government Directory",
    ctaHref: "/directory",
  },

  // Legislature
  {
    id: "parliament",
    branch: "Legislature",
    title: "Parliament of India (Sansad)",
    shortDescription: "Supreme bicameral legislative body comprising the President and two Houses.",
    fullDescription:
      "India's bicameral Parliament enacts Union legislation, approves the Union Budget, and oversees the executive through debates, questions, and standing committees.",
    thumbSrc: "/images/government-parliament.jpg",
    thumbAlt: "Parliament House (Sansad Bhavan) in New Delhi",
    portraitSrc: "/images/government-parliament.jpg",
    portraitAlt: "Parliament House (Sansad Bhavan) in New Delhi",
    details: [
      { label: "Constitutional Basis", value: "Article 79" },
      { label: "Composition", value: "President, Rajya Sabha & Lok Sabha" },
      { label: "Location", value: "Sansad Marg, New Delhi" },
    ],
    ctaLabel: "Explore Parliament Overview",
    ctaHref: "/government",
  },
  {
    id: "lok-sabha",
    branch: "Legislature",
    title: "Lok Sabha (House of the People)",
    shortDescription: "Directly elected lower house representing citizens across parliamentary constituencies.",
    fullDescription:
      "The Lok Sabha consists of representatives directly elected by universal adult suffrage. Money Bills originate here, and the Council of Ministers is collectively responsible to it.",
    thumbSrc: "/images/government-parliament.jpg",
    thumbAlt: "Parliament of India",
    portraitSrc: "/images/government-parliament.jpg",
    portraitAlt: "Sansad Bhavan in New Delhi",
    details: [
      { label: "Constitutional Basis", value: "Article 81" },
      { label: "Election", value: "Direct universal adult suffrage" },
      { label: "Term", value: "5 Years (unless dissolved earlier)" },
    ],
    ctaLabel: "Learn More About Lok Sabha",
    ctaHref: "/government",
  },
  {
    id: "rajya-sabha",
    branch: "Legislature",
    title: "Rajya Sabha (Council of States)",
    shortDescription: "Permanent upper house representing the federal states and Union Territories.",
    fullDescription:
      "The Rajya Sabha embodies India's federal principle, providing continuity as a permanent chamber where one-third of members retire every two years.",
    thumbSrc: "/images/hero-rashtrapati-bhavan.jpg",
    thumbAlt: "New Delhi civic complex",
    portraitSrc: "/images/hero-rashtrapati-bhavan.jpg",
    portraitAlt: "New Delhi civic complex",
    details: [
      { label: "Constitutional Basis", value: "Article 80" },
      { label: "Presiding Officer", value: "Vice President of India" },
      { label: "Nature", value: "Permanent House (not subject to dissolution)" },
    ],
    ctaLabel: "Learn More About Rajya Sabha",
    ctaHref: "/government",
  },
  {
    id: "committees",
    branch: "Legislature",
    title: "Parliamentary Committees",
    shortDescription: "Department-related standing and financial committees examining bills and budgets.",
    fullDescription:
      "Joint and standing committees conduct detailed scrutiny of legislation, ministry demands for grants, and public expenditure.",
    thumbSrc: "/images/gov-constitution.jpg",
    thumbAlt: "Constitution of India manuscript",
    portraitSrc: "/images/gov-constitution.jpg",
    portraitAlt: "Original Constitution of India manuscript",
    details: [
      { label: "Key Financial Panels", value: "PAC, Estimates & Public Undertakings" },
      { label: "Function", value: "Detailed legislative & fiscal review" },
      { label: "Composition", value: "Members from both Houses" },
    ],
    ctaLabel: "Explore Legislative Process",
    ctaHref: "/government",
  },

  // Judiciary
  {
    id: "supreme-court",
    branch: "Judiciary",
    title: "Supreme Court of India",
    shortDescription: "Apex constitutional court and guardian of Fundamental Rights.",
    fullDescription:
      "Established under Article 124, the Supreme Court of India is the highest court of appeal, adjudicates federal disputes, and safeguards the Constitution.",
    thumbSrc: "/images/gov-supreme-court.jpg",
    thumbAlt: "Supreme Court of India building in New Delhi",
    portraitSrc: "/images/gov-supreme-court.jpg",
    portraitAlt: "Building of the Supreme Court of India in New Delhi",
    details: [
      { label: "Constitutional Basis", value: "Articles 124–147" },
      { label: "Location", value: "Tilak Marg, New Delhi" },
      { label: "Role", value: "Final Appellate & Constitutional Court" },
    ],
    ctaLabel: "Learn More About the Judiciary",
    ctaHref: "/government",
  },
  {
    id: "high-courts",
    branch: "Judiciary",
    title: "High Courts of India",
    shortDescription: "Principal courts of appellate and writ jurisdiction across states and UTs.",
    fullDescription:
      "Each state or group of states has a High Court vested with writ jurisdiction under Article 226 to protect Fundamental Rights and supervise subordinate courts.",
    thumbSrc: "/images/gov-supreme-court.jpg",
    thumbAlt: "Indian judicial architecture",
    portraitSrc: "/images/gov-supreme-court.jpg",
    portraitAlt: "Indian judicial architecture",
    details: [
      { label: "Constitutional Basis", value: "Articles 214–231" },
      { label: "Jurisdiction", value: "States & Union Territories" },
      { label: "Writ Powers", value: "Article 226" },
    ],
    ctaLabel: "Explore Judicial Structure",
    ctaHref: "/government",
  },
  {
    id: "judicial-review",
    branch: "Judiciary",
    title: "Judicial Review & Basic Structure",
    shortDescription: "Constitutional safeguard ensuring laws conform to Fundamental Rights.",
    fullDescription:
      "Through judicial review, constitutional courts ensure legislative enactments and executive actions uphold the Basic Structure and Fundamental Rights.",
    thumbSrc: "/images/gov-constitution.jpg",
    thumbAlt: "Constitution of India Preamble",
    portraitSrc: "/images/gov-constitution.jpg",
    portraitAlt: "Calligraphic Preamble of the Constitution of India",
    details: [
      { label: "Key Articles", value: "Articles 13, 32 & 226" },
      { label: "Doctrine", value: "Basic Structure of the Constitution" },
      { label: "Authority", value: "Independent Judiciary" },
    ],
    ctaLabel: "Read Constitutional Overview",
    ctaHref: "/government",
  },
  {
    id: "district-courts",
    branch: "Judiciary",
    title: "District & Subordinate Judiciary",
    shortDescription: "Primary trial and civil/criminal courts serving citizens across districts.",
    fullDescription:
      "District and Sessions Courts form the foundational tier of justice delivery across India, supported by e-Courts digital access initiatives.",
    thumbSrc: "/images/gov-supreme-court.jpg",
    thumbAlt: "Judiciary of India",
    portraitSrc: "/images/gov-supreme-court.jpg",
    portraitAlt: "Supreme Court of India",
    details: [
      { label: "Constitutional Basis", value: "Articles 233–237" },
      { label: "Supervision", value: "Respective High Courts" },
      { label: "Digital Access", value: "National e-Courts Services" },
    ],
    ctaLabel: "Explore Citizen Legal Gateways",
    ctaHref: "/citizen-services",
  },

  // Constitutional Bodies
  {
    id: "eci",
    branch: "Constitutional Bodies",
    title: "Election Commission of India",
    shortDescription: "Autonomous authority conducting free and fair elections across India.",
    fullDescription:
      "Established under Article 324, the Election Commission of India supervises, directs, and controls parliamentary, state legislative, presidential, and vice-presidential elections.",
    thumbSrc: "/images/gov-constitution.jpg",
    thumbAlt: "Constitution of India",
    portraitSrc: "/images/gov-constitution.jpg",
    portraitAlt: "Constitution of India Preamble",
    details: [
      { label: "Constitutional Basis", value: "Article 324" },
      { label: "Headquarters", value: "Nirvachan Sadan, New Delhi" },
      { label: "Mandate", value: "Free & Fair Elections" },
    ],
    ctaLabel: "Explore Constitutional Bodies",
    ctaHref: "/government",
  },
  {
    id: "cag",
    branch: "Constitutional Bodies",
    title: "Comptroller & Auditor General (CAG)",
    shortDescription: "Supreme audit institution overseeing public finance and accountability.",
    fullDescription:
      "Appointed under Article 148, the CAG audits all receipts and expenditure of the Union and State governments, submitting reports to Parliament and State Legislatures.",
    thumbSrc: "/images/hero-rashtrapati-bhavan.jpg",
    thumbAlt: "New Delhi institutional complex",
    portraitSrc: "/images/hero-rashtrapati-bhavan.jpg",
    portraitAlt: "New Delhi institutional complex",
    details: [
      { label: "Constitutional Basis", value: "Articles 148–151" },
      { label: "Mandate", value: "Public Finance & Performance Audit" },
      { label: "Reporting", value: "Parliament & State Legislatures" },
    ],
    ctaLabel: "Explore Constitutional Bodies",
    ctaHref: "/government",
  },
  {
    id: "upsc",
    branch: "Constitutional Bodies",
    title: "Union Public Service Commission",
    shortDescription: "Central recruiting agency for All India and Central Civil Services.",
    fullDescription:
      "Constituted under Article 315, UPSC conducts merit-based examinations and advises on appointments to India's premier civil services.",
    thumbSrc: "/images/government-parliament.jpg",
    thumbAlt: "New Delhi administrative architecture",
    portraitSrc: "/images/government-parliament.jpg",
    portraitAlt: "New Delhi administrative architecture",
    details: [
      { label: "Constitutional Basis", value: "Articles 315–323" },
      { label: "Location", value: "Dholpur House, New Delhi" },
      { label: "Mandate", value: "Merit-based Civil Service Recruitment" },
    ],
    ctaLabel: "Explore Constitutional Bodies",
    ctaHref: "/government",
  },
  {
    id: "finance-commission",
    branch: "Constitutional Bodies",
    title: "Finance Commission of India",
    shortDescription: "Quasi-judicial body recommending Centre–State fiscal distribution.",
    fullDescription:
      "Constituted every five years under Article 280, the Finance Commission recommends the vertical and horizontal sharing of net tax proceeds between the Union and the States.",
    thumbSrc: "/images/gov-constitution.jpg",
    thumbAlt: "Constitution of India",
    portraitSrc: "/images/gov-constitution.jpg",
    portraitAlt: "Constitution of India",
    details: [
      { label: "Constitutional Basis", value: "Article 280" },
      { label: "Frequency", value: "Every 5 Years" },
      { label: "Mandate", value: "Fiscal Federalism & Grants-in-Aid" },
    ],
    ctaLabel: "Explore Fiscal Federalism",
    ctaHref: "/government",
  },
];

const TIMELINE_MILESTONES = [
  {
    year: "1946",
    label: "Constituent Assembly",
    imageSrc: "/images/government-parliament.jpg",
    imageAlt: "Parliament House where the Constituent Assembly convened",
  },
  {
    year: "1950",
    label: "Adoption of the Constitution",
    imageSrc: "/images/gov-constitution.jpg",
    imageAlt: "Original calligraphic manuscript of the Constitution of India",
  },
  {
    year: "26 January 1950",
    label: "Commencement of the Constitution",
    imageSrc: "/images/gov-supreme-court.jpg",
    imageAlt: "Supreme Court of India upholding the Constitution",
  },
  {
    year: "Present",
    label: "A Growing Republic",
    imageSrc: "/images/hero-rashtrapati-bhavan.jpg",
    imageAlt: "Rashtrapati Bhavan and Kartavya Path in modern India",
  },
];

export function ConstitutionalFrameworkSection() {
  const [activeBranch, setActiveBranch] = useState<BranchKey>("Executive");
  const branchOffices = OFFICES.filter((o) => o.branch === activeBranch);
  const [selectedId, setSelectedId] = useState<string>("president");
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>("president");

  const activeOffice =
    branchOffices.find((o) => o.id === selectedId) ?? branchOffices[0];

  const handleBranchChange = (branch: BranchKey) => {
    setActiveBranch(branch);
    const first = OFFICES.find((o) => o.branch === branch);
    if (first) {
      setSelectedId(first.id);
      setMobileExpandedId(first.id);
    }
  };

  const handleOfficeClick = (officeId: string) => {
    setSelectedId(officeId);
    setMobileExpandedId((prev) => (prev === officeId ? null : officeId));
  };

  return (
    <section
      aria-labelledby="government-heading"
      className="relative bg-white border-b border-[#E5E7EB] overflow-hidden pb-16 lg:pb-20"
    >
      {/* Top Hero Split Banner — Image Left, Editorial Copy Right (alternating with Discover India) */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[340px] lg:min-h-[380px]">
        {/* Left Parliament Photo on Desktop with Soft Right White Blend */}
        <div className="lg:col-span-7 order-2 lg:order-1 relative min-h-[240px] lg:min-h-full bg-[#F5F5F7]">
          <Image
            src="/images/government-parliament.jpg"
            alt="Architectural view of the Indian Parliament (Sansad Bhavan) in New Delhi"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          <div
            className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-white via-white/80 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Right Editorial Introduction on Desktop */}
        <div className="lg:col-span-5 order-1 lg:order-2 relative z-10 flex items-center py-12 lg:py-16 px-5 sm:px-8 lg:pl-6 lg:pr-[max(4rem,calc((100vw-1440px)/2+4rem))]">
          <div className="max-w-lg">
            <div
              className="flex items-center w-16 h-[3px] rounded-full overflow-hidden mb-3.5"
              aria-hidden="true"
            >
              <div className="flex-1 h-full bg-[#FF9933]" />
              <div className="flex-1 h-full bg-[#F3F4F6]" />
              <div className="flex-1 h-full bg-[#138808]" />
            </div>

            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-2">
              CONSTITUTIONAL FRAMEWORK
            </p>

            <h2
              id="government-heading"
              className="text-3xl sm:text-[42px] lg:text-[46px] font-bold tracking-tight text-[#1D1D1F] leading-[1.08]"
            >
              Built on the Values
              <br />
              of a Republic.
            </h2>

            <p className="mt-3.5 text-[15px] sm:text-[16px] text-[#6E6E73] leading-relaxed">
              India&apos;s parliamentary democracy operates through co-equal constitutional pillars — the Executive, the Legislature, the Judiciary, and independent Constitutional Bodies.
            </p>

            <div className="mt-6">
              <Link
                href="/government"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0066CC] px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
              >
                <span>Explore Framework</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="bd-container relative z-10 -mt-5 lg:-mt-7">
        {/* Centered Segmented Pill Tab Bar */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Branches of the Republic"
            className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white p-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-x-auto max-w-full"
          >
            {BRANCH_TABS.map((branch) => {
              const isSelected = branch === activeBranch;
              return (
                <button
                  key={branch}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleBranchChange(branch)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-[#0071E3] text-white"
                      : "text-[#1D1D1F] hover:text-[#0066CC]"
                  }`}
                >
                  {branch}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Two-Column Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 4 Sub-Offices (with inline mobile detail directly below selected item) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {branchOffices.map((office) => {
              const isSelected = office.id === activeOffice.id;
              const isMobileOpen = mobileExpandedId === office.id;
              return (
                <div key={office.id} className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleOfficeClick(office.id)}
                    aria-expanded={isMobileOpen}
                    className={`group w-full text-left flex items-center gap-3.5 rounded-2xl border p-2.5 pr-4 transition-all ${
                      isSelected
                        ? "border-[#0071E3] bg-white ring-1 ring-[#0071E3]/20 shadow-xs"
                        : "border-[#E5E7EB] bg-white hover:border-[#D1D5DB]"
                    }`}
                  >
                    <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-[#F5F5F7] shrink-0">
                      <Image
                        src={office.thumbSrc}
                        alt={office.thumbAlt}
                        fill
                        sizes="96px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] sm:text-[15px] font-semibold text-[#1D1D1F] truncate">
                        {office.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6E6E73] line-clamp-2 leading-snug">
                        {office.shortDescription}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isMobileOpen
                          ? "text-[#0071E3] rotate-90 lg:rotate-0"
                          : isSelected
                          ? "text-[#0071E3]"
                          : "text-[#86868B] group-hover:translate-x-0.5"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mobile Inline Detail Card (toggles open/closed on click) */}
                  {isMobileOpen && (
                    <div className="lg:hidden rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                      <OfficeDetailContent office={office} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Detailed Profile Card */}
          <div className="hidden lg:flex lg:col-span-7">
            <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 flex flex-row gap-6 items-stretch shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <OfficeDetailContent office={activeOffice} />
            </div>
          </div>
        </div>

        {/* Bottom Strip: Constitutional Timeline */}
        <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F5F5F7]/75 p-5 sm:px-7 sm:py-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-3">
              <h3 className="text-[15px] font-bold text-[#1D1D1F]">
                Constitutional Timeline
              </h3>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                A journey of democracy.
              </p>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {TIMELINE_MILESTONES.map((item) => (
                <div key={item.year} className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#E5E7EB] bg-white shrink-0">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="48px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1D1D1F] truncate">
                      {item.year}
                    </p>
                    <p className="text-[11px] text-[#6E6E73] leading-snug line-clamp-2">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Flowing Tricolour Curve */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="w-full h-6 sm:h-8 block"
        >
          <path
            d="M0,34 C460,30 980,26 1440,4 L1440,12 C980,30 460,34 0,35 Z"
            fill="#FF9933"
            fillOpacity="0.75"
          />
          <path
            d="M0,35 C460,34 980,30 1440,12 L1440,17 C980,32 460,35 0,36 Z"
            fill="#FFFFFF"
          />
          <path
            d="M0,36 C460,35 980,32 1440,17 L1440,28 C980,36 460,36 0,36 Z"
            fill="#138808"
            fillOpacity="0.55"
          />
        </svg>
      </div>
    </section>
  );
}

function OfficeDetailContent({ office }: { office: ConstitutionalOffice }) {
  return (
    <div className="flex flex-col sm:flex-row gap-5 lg:gap-6 items-stretch w-full">
      <div className="relative w-full sm:w-48 lg:w-56 aspect-[4/3] sm:aspect-auto rounded-xl overflow-hidden bg-[#F5F5F7] shrink-0">
        <Image
          src={office.portraitSrc}
          alt={office.portraitAlt}
          fill
          sizes="(max-width: 640px) 100vw, 224px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0066CC] mb-1.5">
            {office.branch}
          </p>
          <h3 className="text-xl sm:text-[26px] font-bold tracking-tight text-[#1D1D1F] leading-snug">
            {office.title}
          </h3>
          <p className="mt-2 text-[14px] text-[#6E6E73] leading-relaxed">
            {office.fullDescription}
          </p>

          <dl className="mt-4 rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] text-xs">
            {office.details.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-3.5 py-2.5"
              >
                <dt className="text-[#86868B] shrink-0">{row.label}</dt>
                <dd className="font-medium text-[#1D1D1F] text-right truncate">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-5">
          <Link
            href={office.ctaHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] hover:border-[#0066CC] px-4 py-2 text-xs font-medium text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
          >
            <span>{office.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
