export interface GovernmentScheme {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  level: "Central" | "State";
  stateName?: string;
  department: string;
  category: "Agriculture & Rural" | "Healthcare" | "Education & Skills" | "Housing & Urban" | "Clean Energy" | "Enterprise & Innovation" | "Financial Inclusion";
  targetBeneficiaries: string;
  objective: string;
  eligibility: string[];
  benefits: string[];
  applicationProcedure: string[];
  officialUrl: string;
  launchYear: string;
}

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: "pm-jay",
    slug: "ayushman-bharat-pm-jay",
    name: "Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)",
    shortName: "Ayushman Bharat PM-JAY",
    level: "Central",
    department: "Ministry of Health and Family Welfare / National Health Authority",
    category: "Healthcare",
    targetBeneficiaries: "Economically vulnerable families & senior citizens aged 70+",
    objective: "Provide cashless secondary and tertiary hospitalisation cover to reduce catastrophic out-of-pocket healthcare expenditure.",
    eligibility: [
      "Families identified under SECC 2011 deprivation and occupational criteria.",
      "Senior citizens aged 70 years and above regardless of income (under expanded cover).",
    ],
    benefits: [
      "Health coverage of up to ₹5 lakh per family per year for secondary and tertiary care.",
      "Cashless and paperless access across empanelled public and private hospitals nationwide.",
    ],
    applicationProcedure: [
      "Check eligibility on the official PM-JAY portal or Ayushman App using mobile number or Aadhaar.",
      "Complete e-KYC at a nearest Common Service Centre (CSC) or empanelled hospital to generate the Ayushman Card.",
    ],
    officialUrl: "https://pmjay.gov.in",
    launchYear: "2018",
  },
  {
    id: "pm-kisan",
    slug: "pm-kisan-samman-nidhi",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    shortName: "PM-KISAN",
    level: "Central",
    department: "Ministry of Agriculture and Farmers' Welfare",
    category: "Agriculture & Rural",
    targetBeneficiaries: "Landholding farmer families across India",
    objective: "Supplement financial needs of landholding farmers for agricultural inputs and domestic needs through Direct Benefit Transfer.",
    eligibility: [
      "All landholding farmer families with cultivable landholding in their names, subject to exclusion criteria.",
      "Valid Aadhaar linkage and completed e-KYC.",
    ],
    benefits: [
      "Direct income support of ₹6,000 per year in three equal four-monthly instalments of ₹2,000.",
      "Transferred directly to beneficiaries' Aadhaar-seeded bank accounts.",
    ],
    applicationProcedure: [
      "Register online through the PM-KISAN portal (New Farmer Registration) or via local CSC / State Nodal Officer.",
      "Verify land records and complete Aadhaar e-KYC.",
    ],
    officialUrl: "https://pmkisan.gov.in",
    launchYear: "2019",
  },
  {
    id: "pm-surya-ghar",
    slug: "pm-surya-ghar-muft-bijli-yojana",
    name: "PM Surya Ghar: Muft Bijli Yojana",
    shortName: "PM Surya Ghar",
    level: "Central",
    department: "Ministry of New and Renewable Energy",
    category: "Clean Energy",
    targetBeneficiaries: "Residential households across India",
    objective: "Accelerate residential rooftop solar adoption and provide up to 300 units of free electricity per month to households.",
    eligibility: [
      "Indian resident owning a house with a roof suitable for solar panel installation.",
      "Valid domestic electricity connection; household has not availed prior rooftop solar subsidy.",
    ],
    benefits: [
      "Central Financial Assistance (subsidy) of ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW+ systems.",
      "Reduced monthly electricity bills and net-metering earnings for surplus power.",
    ],
    applicationProcedure: [
      "Register on the National Portal for Rooftop Solar selecting State and DISCOM.",
      "Apply for feasibility approval, install system via registered vendor, and submit bank details for subsidy DBT.",
    ],
    officialUrl: "https://pmsuryaghar.gov.in",
    launchYear: "2024",
  },
  {
    id: "pmay",
    slug: "pradhan-mantri-awas-yojana",
    name: "Pradhan Mantri Awas Yojana (Urban & Gramin)",
    shortName: "PM Awas Yojana",
    level: "Central",
    department: "Ministry of Housing & Urban Affairs / Ministry of Rural Development",
    category: "Housing & Urban",
    targetBeneficiaries: "Economically Weaker Sections (EWS), LIG, MIG, and rural houseless families",
    objective: "Ensure 'Housing for All' with basic civic amenities including water, sanitation, and electricity.",
    eligibility: [
      "Beneficiary family must not own a pucca house anywhere in India.",
      "Income and SECC/housing-deprivation criteria as per PMAY-U or PMAY-G guidelines.",
    ],
    benefits: [
      "Financial assistance and interest subsidy for construction or enhancement of all-weather pucca houses.",
      "Convergence with Swachh Bharat, Ujjwala, and Jal Jeevan Mission amenities.",
    ],
    applicationProcedure: [
      "Apply through the PMAY-U portal, Urban Local Body, or Gram Panchayat (for PMAY-G) with Aadhaar and income proof.",
    ],
    officialUrl: "https://pmaymis.gov.in",
    launchYear: "2015",
  },
  {
    id: "startup-india",
    slug: "startup-india-seed-fund-and-recognition",
    name: "Startup India & Seed Fund Scheme",
    shortName: "Startup India",
    level: "Central",
    department: "Department for Promotion of Industry and Internal Trade (DPIIT)",
    category: "Enterprise & Innovation",
    targetBeneficiaries: "DPIIT-recognised early-stage startups and innovators",
    objective: "Foster innovation, entrepreneurship, and job creation through regulatory facilitation, tax exemptions, and seed capital.",
    eligibility: [
      "Incorporated as a Private Limited Company, Partnership, or LLP in India (under 10 years old, turnover under ₹100 crore).",
      "Working towards innovation, development, or improvement of products/processes with scalable potential.",
    ],
    benefits: [
      "Self-certification under labour and environmental laws, fast-track patent examination, and tax exemptions.",
      "Access to Seed Fund grants/convertible debentures via approved incubators.",
    ],
    applicationProcedure: [
      "Register on the National Single Window System / Startup India portal to obtain DPIIT recognition.",
      "Apply to eligible incubators under the Startup India Seed Fund portal.",
    ],
    officialUrl: "https://www.startupindia.gov.in",
    launchYear: "2016",
  },
  {
    id: "pm-shri",
    slug: "pm-shri-schools",
    name: "PM Schools for Rising India (PM SHRI)",
    shortName: "PM SHRI Schools",
    level: "Central",
    department: "Ministry of Education",
    category: "Education & Skills",
    targetBeneficiaries: "School students across Kendriya, Navodaya, State & UT government schools",
    objective: "Upgrade over 14,500 existing schools as exemplar institutions showcasing NEP 2020 pedagogy, green campuses, and digital labs.",
    eligibility: [
      "Government-managed schools (Central, State, UT, or Local Body) meeting UDISE+ infrastructure and governance benchmarks.",
    ],
    benefits: [
      "Modernised science/ICT labs, smart classrooms, vocational training, and green-school infrastructure.",
      "Experiential, holistic, and competency-based learning aligned with NEP 2020.",
    ],
    applicationProcedure: [
      "Schools participate through a transparent three-stage Challenge Method via the PM SHRI portal endorsed by States/UTs.",
    ],
    officialUrl: "https://pmshri.education.gov.in",
    launchYear: "2022",
  },
  {
    id: "pmjdy",
    slug: "pradhan-mantri-jan-dhan-yojana",
    name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
    shortName: "Jan Dhan Yojana",
    level: "Central",
    department: "Ministry of Finance (Department of Financial Services)",
    category: "Financial Inclusion",
    targetBeneficiaries: "Unbanked citizens and low-income households",
    objective: "Provide universal access to formal banking, zero-balance savings accounts, RuPay debit cards, and micro-insurance.",
    eligibility: [
      "Any Indian resident aged 10 years and above without an existing basic savings bank account.",
    ],
    benefits: [
      "Zero-balance Basic Savings Bank Deposit (BSBD) account with RuPay debit card and ₹2 lakh accident cover.",
      "Overdraft facility up to ₹10,000 for eligible account holders and seamless Direct Benefit Transfers.",
    ],
    applicationProcedure: [
      "Visit any bank branch or Business Correspondent (Bank Mitra) with Aadhaar or officially valid KYC document.",
    ],
    officialUrl: "https://pmjdy.gov.in",
    launchYear: "2014",
  },
  {
    id: "kanyashree-state",
    slug: "mukhyamantri-mahila-utkarsh-gujarat",
    name: "Mukhyamantri Mahila Utkarsh Yojana (MMUY)",
    shortName: "MMUY Gujarat",
    level: "State",
    stateName: "Gujarat",
    department: "Urban Development & Rural Development, Government of Gujarat",
    category: "Financial Inclusion",
    targetBeneficiaries: "Women Self-Help Groups (Sakhi Mandals) in Gujarat",
    objective: "Provide interest-free working capital loans to women's self-help groups for micro-enterprises and livelihoods.",
    eligibility: [
      "Joint Liability Earning and Saving Groups (JLESG) of 10 women members registered in Gujarat.",
    ],
    benefits: [
      "Collateral-free, interest-free loan up to ₹1 lakh per group with state interest subvention.",
    ],
    applicationProcedure: [
      "Apply through registered Sakhi Mandal / Urban Local Body or District Rural Development Agency in Gujarat.",
    ],
    officialUrl: "https://gujaratindia.gov.in",
    launchYear: "2020",
  },
];
