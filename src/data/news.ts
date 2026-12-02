export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: "Policy Update" | "Official Publication" | "Science & Space" | "Economic Release" | "National Event";
  publicationDate: string;
  originalSource: string;
  sourceUrl: string;
  summary: string;
  content: string[];
  isReferenceEntry: boolean;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    slug: "pib-official-releases-hub",
    title: "Press Information Bureau (PIB) — Official Union Government Releases",
    category: "Policy Update",
    publicationDate: "Reference Index (Live Source)",
    originalSource: "Press Information Bureau, Government of India",
    sourceUrl: "https://pib.gov.in",
    summary:
      "Access verified daily Cabinet decisions, ministry press notes, and official policy briefings directly from India's nodal government news agency.",
    content: [
      "Bharat Digital does not fabricate or paraphrase unverified government announcements. All official Union Government press releases, Cabinet briefings, and policy notifications are published in real time by the Press Information Bureau (PIB).",
      "Citizens, researchers, and journalists can consult PIB's multilingual archive for authoritative primary texts in English, Hindi, and regional languages.",
    ],
    isReferenceEntry: true,
  },
  {
    id: "news-2",
    slug: "india-budget-and-economic-survey-archive",
    title: "Union Budget & Economic Survey — Ministry of Finance Official Repository",
    category: "Economic Release",
    publicationDate: "Annual Reference",
    originalSource: "Ministry of Finance, Government of India",
    sourceUrl: "https://www.indiabudget.gov.in",
    summary:
      "Review official Union Budget speeches, Finance Bills, expenditure profiles, and the annual Economic Survey published by the Ministry of Finance.",
    content: [
      "The Union Budget portal maintained by the Ministry of Finance provides machine-readable and PDF documentation of annual fiscal allocations, tax proposals, and macroeconomic indicators.",
      "Every fiscal figure referenced in Bharat Digital's Economy & Data Explorer sections links back to primary official repositories such as indiabudget.gov.in and mospi.gov.in.",
    ],
    isReferenceEntry: true,
  },
  {
    id: "news-3",
    slug: "isro-missions-and-space-updates",
    title: "ISRO Official Mission Updates & Launch Archive",
    category: "Science & Space",
    publicationDate: "Mission Archive (Live Source)",
    originalSource: "Indian Space Research Organisation (ISRO)",
    sourceUrl: "https://www.isro.gov.in",
    summary:
      "Follow official updates on Aditya-L1, Chandrayaan-3 scientific findings, Gaganyaan human spaceflight preparations, and PSLV/LVM3 launches.",
    content: [
      "ISRO publishes verified mission timelines, payload specifications, and orbital telemetry summaries directly through its official portal.",
      "India's space programme continues expanding collaboration with academic institutions and private space startups under IN-SPACe.",
    ],
    isReferenceEntry: true,
  },
  {
    id: "news-4",
    slug: "rbi-monetary-policy-and-dpi-bulletins",
    title: "Reserve Bank of India — Monetary Policy & Digital Payments Bulletins",
    category: "Economic Release",
    publicationDate: "Bi-Monthly & Monthly",
    originalSource: "Reserve Bank of India (RBI)",
    sourceUrl: "https://www.rbi.org.in",
    summary:
      "Authoritative central bank releases covering repo rate decisions, inflation projections, foreign exchange reserves, and UPI payment statistics.",
    content: [
      "The Reserve Bank of India publishes Monetary Policy Committee (MPC) resolutions, monthly bulletins, and payment system indicators on its official website.",
    ],
    isReferenceEntry: true,
  },
  {
    id: "news-5",
    slug: "sansad-parliamentary-bulletins",
    title: "Sansad Digital — Parliamentary Bills, Debates & Committee Reports",
    category: "Official Publication",
    publicationDate: "Parliamentary Sessions",
    originalSource: "Parliament of India (Lok Sabha & Rajya Sabha)",
    sourceUrl: "https://sansad.in",
    summary:
      "Explore Bills introduced and passed in Parliament, verbatim session debates, and Standing Committee reports on sansad.in.",
    content: [
      "Sansad Digital integrates legislative records from both the Lok Sabha and Rajya Sabha, enabling citizens to track Bills from introduction to Presidential assent.",
    ],
    isReferenceEntry: true,
  },
];
