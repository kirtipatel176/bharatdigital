export interface ConstitutionalInstitution {
  id: string;
  title: string;
  branch: "Executive" | "Legislature" | "Judiciary" | "Federal & Constitutional";
  constitutionalArticle: string;
  summary: string;
  responsibilities: string[];
  relationshipNote: string;
  officialUrl: string;
}

export interface MinistryItem {
  id: string;
  name: string;
  slug: string;
  category: "Governance & Home" | "Economy & Finance" | "Infrastructure & Energy" | "Social & Human Development" | "Science & Digital" | "External & Defence";
  mandate: string;
  keyDepartments: string[];
  officialWebsite: string;
}

export interface QuickAccessItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName: "FileCheck" | "Users" | "Building2" | "MessageSquareWarning" | "Globe" | "BookOpen";
  category: string;
}

export interface OfficialPortal {
  name: string;
  description: string;
  url: string;
  category: "Citizen Portal" | "Governance" | "Open Data" | "Digital Infrastructure";
}

export interface PublicationItem {
  id: string;
  title: string;
  publisher: string;
  year: string;
  category: "Economic" | "Constitutional" | "Statistical" | "Policy";
  summary: string;
  officialUrl: string;
}

export const CONSTITUTIONAL_INSTITUTIONS: ConstitutionalInstitution[] = [
  {
    id: "president",
    title: "President of India",
    branch: "Executive",
    constitutionalArticle: "Article 52–62",
    summary: "Constitutional Head of State, Supreme Commander of the Armed Forces, and integral part of the Union Parliament.",
    responsibilities: [
      "Exercises executive power of the Union in accordance with the Constitution and on the aid and advice of the Council of Ministers.",
      "Summons and prorogues Parliament, addresses joint sessions, and gives assent to Bills.",
      "Appoints the Prime Minister, Union Ministers, Governors, and Judges of the Supreme Court and High Courts.",
    ],
    relationshipNote: "Acts as the constitutional head of the Republic; exercises powers on the aid and advice of the Council of Ministers under Article 74.",
    officialUrl: "https://rashtrapatibhavan.gov.in",
  },
  {
    id: "vice-president",
    title: "Vice President of India",
    branch: "Executive",
    constitutionalArticle: "Article 63–71",
    summary: "Second-highest constitutional office in India and ex-officio Chairman of the Rajya Sabha (Council of States).",
    responsibilities: [
      "Presides over the proceedings and legislative business of the Rajya Sabha.",
      "Acts as President in the event of a vacancy, resignation, or temporary absence.",
    ],
    relationshipNote: "Bridges the constitutional executive and the Upper House of Parliament.",
    officialUrl: "https://vicepresidentofindia.nic.in",
  },
  {
    id: "prime-minister",
    title: "Prime Minister & Union Council of Ministers",
    branch: "Executive",
    constitutionalArticle: "Article 74–75",
    summary: "Head of Government leading the Union Council of Ministers, collectively responsible to the Lok Sabha.",
    responsibilities: [
      "Formulates national policy, leads the Union Cabinet, and coordinates Union Ministries.",
      "Advises the President on key constitutional appointments and legislative priorities.",
      "Represents India at heads-of-government summits and international forums.",
    ],
    relationshipNote: "Collectively responsible to the Lok Sabha (House of the People) under Article 75(3).",
    officialUrl: "https://www.pmindia.gov.in",
  },
  {
    id: "parliament",
    title: "Parliament of India (Sansad)",
    branch: "Legislature",
    constitutionalArticle: "Article 79–122",
    summary: "Supreme legislative body of the Republic, comprising the President, the Rajya Sabha (Council of States), and the Lok Sabha (House of the People).",
    responsibilities: [
      "Enacts Union laws on matters in the Union and Concurrent Lists.",
      "Approves the Union Budget and exercises financial oversight over public expenditure.",
      "Holds the Union Executive accountable through questions, debates, and Parliamentary Committees.",
    ],
    relationshipNote: "Bicameral legislature representing both citizens directly (Lok Sabha) and the States/UTs (Rajya Sabha).",
    officialUrl: "https://sansad.in",
  },
  {
    id: "supreme-court",
    title: "Supreme Court of India",
    branch: "Judiciary",
    constitutionalArticle: "Article 124–147",
    summary: "Apex court of the Republic and guardian of the Constitution and Fundamental Rights.",
    responsibilities: [
      "Exercises original, appellate, and advisory jurisdiction across constitutional, civil, and criminal law.",
      "Enforces Fundamental Rights under Article 32 and conducts judicial review of legislation and executive action.",
      "Resolves federal disputes between the Union and States or between States.",
    ],
    relationshipNote: "An independent constitutional pillar; neither subordinate to the Executive nor the Legislature.",
    officialUrl: "https://www.sci.gov.in",
  },
  {
    id: "constitutional-bodies",
    title: "Independent Constitutional Bodies",
    branch: "Federal & Constitutional",
    constitutionalArticle: "Articles 148, 280, 315, 324",
    summary: "Autonomous institutions safeguarding elections, public finance audits, civil services, and federal fiscal transfers.",
    responsibilities: [
      "Election Commission of India (Art. 324): Conducts free and fair Parliamentary and State elections.",
      "Comptroller and Auditor General (Art. 148): Audits Union and State public accounts.",
      "Union Public Service Commission (Art. 315) & Finance Commission (Art. 280).",
    ],
    relationshipNote: "Protected by constitutional tenure and independence to ensure impartial governance.",
    officialUrl: "https://eci.gov.in",
  },
];

export const MINISTRIES: MinistryItem[] = [
  {
    id: "mha",
    name: "Ministry of Home Affairs",
    slug: "home-affairs",
    category: "Governance & Home",
    mandate: "Internal security, border management, Centre-State relations, official languages, and disaster management.",
    keyDepartments: ["Department of Internal Security", "Department of States", "Department of Official Language", "Census of India"],
    officialWebsite: "https://www.mha.gov.in",
  },
  {
    id: "finmin",
    name: "Ministry of Finance",
    slug: "finance",
    category: "Economy & Finance",
    mandate: "Union Budget, fiscal policy, taxation, financial markets, banking, and public expenditure management.",
    keyDepartments: ["Department of Economic Affairs", "Department of Revenue", "Department of Expenditure", "Department of Financial Services"],
    officialWebsite: "https://finmin.nic.in",
  },
  {
    id: "mea",
    name: "Ministry of External Affairs",
    slug: "external-affairs",
    category: "External & Defence",
    mandate: "Foreign policy, bilateral and multilateral diplomacy, Indian diplomatic missions, passport services, and diaspora engagement.",
    keyDepartments: ["Consular, Passport & Visa Division", "Development Partnership Administration", "Overseas Indian Affairs"],
    officialWebsite: "https://www.mea.gov.in",
  },
  {
    id: "mod",
    name: "Ministry of Defence",
    slug: "defence",
    category: "External & Defence",
    mandate: "National defence, Armed Forces readiness, defence production, and strategic research (DRDO).",
    keyDepartments: ["Department of Defence", "Department of Defence Production", "Department of Military Affairs", "DRDO"],
    officialWebsite: "https://www.mod.gov.in",
  },
  {
    id: "meity",
    name: "Ministry of Electronics and Information Technology",
    slug: "electronics-it",
    category: "Science & Digital",
    mandate: "Digital India, Digital Public Infrastructure, AI mission, cybersecurity, and electronics & semiconductor manufacturing.",
    keyDepartments: ["National Informatics Centre (NIC)", "UIDAI", "STPI", "CERT-In"],
    officialWebsite: "https://www.meity.gov.in",
  },
  {
    id: "education",
    name: "Ministry of Education",
    slug: "education",
    category: "Social & Human Development",
    mandate: "National Education Policy (NEP 2020), school literacy, higher education institutions, and research.",
    keyDepartments: ["Department of School Education & Literacy", "Department of Higher Education", "UGC", "NCERT"],
    officialWebsite: "https://www.education.gov.in",
  },
  {
    id: "mohfw",
    name: "Ministry of Health and Family Welfare",
    slug: "health-family-welfare",
    category: "Social & Human Development",
    mandate: "Public health policy, Ayushman Bharat, medical education, immunisation, and health research (ICMR).",
    keyDepartments: ["Department of Health & Family Welfare", "Department of Health Research (ICMR)", "National Health Authority"],
    officialWebsite: "https://www.mohfw.gov.in",
  },
  {
    id: "morth",
    name: "Ministry of Road Transport and Highways",
    slug: "road-transport-highways",
    category: "Infrastructure & Energy",
    mandate: "National highways, expressway corridors, vehicular safety standards, and logistics connectivity.",
    keyDepartments: ["NHAI", "NHIDCL", "Indian Academy of Highway Engineers"],
    officialWebsite: "https://morth.nic.in",
  },
  {
    id: "railways",
    name: "Ministry of Railways",
    slug: "railways",
    category: "Infrastructure & Energy",
    mandate: "National rail network operations, freight corridors, Vande Bharat modernisation, and station redevelopment.",
    keyDepartments: ["Railway Board", "Dedicated Freight Corridor Corporation (DFCCIL)", "RDSO"],
    officialWebsite: "https://indianrailways.gov.in",
  },
  {
    id: "mnre",
    name: "Ministry of New and Renewable Energy",
    slug: "new-renewable-energy",
    category: "Infrastructure & Energy",
    mandate: "Solar, wind, green hydrogen, and clean energy transition towards India's 2030 non-fossil fuel targets.",
    keyDepartments: ["Solar Energy Corporation of India (SECI)", "NIWE", "National Green Hydrogen Mission"],
    officialWebsite: "https://mnre.gov.in",
  },
  {
    id: "agri",
    name: "Ministry of Agriculture and Farmers' Welfare",
    slug: "agriculture",
    category: "Social & Human Development",
    mandate: "Agricultural productivity, farmer income support, crop insurance, and agricultural research (ICAR).",
    keyDepartments: ["Department of Agriculture & Farmers' Welfare", "ICAR"],
    officialWebsite: "https://agriwelfare.gov.in",
  },
  {
    id: "commerce",
    name: "Ministry of Commerce and Industry",
    slug: "commerce-industry",
    category: "Economy & Finance",
    mandate: "International trade policy, export promotion, Make in India, DPIIT, and startup ecosystem facilitation.",
    keyDepartments: ["Department of Commerce", "DPIIT", "Invest India", "Startup India"],
    officialWebsite: "https://commerce.gov.in",
  },
];

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: "qa-schemes",
    title: "Government Schemes",
    description: "Explore central and state welfare, health, education, and enterprise programmes.",
    href: "/schemes",
    iconName: "FileCheck",
    category: "Programmes",
  },
  {
    id: "qa-services",
    title: "Citizen Services",
    description: "Access passport, identity, tax, pension, and digital document guidance.",
    href: "/citizen-services",
    iconName: "Users",
    category: "Services",
  },
  {
    id: "qa-directory",
    title: "Government Directory",
    description: "Search Union Ministries, departments, constitutional bodies, and state portals.",
    href: "/directory",
    iconName: "Building2",
    category: "Directory",
  },
  {
    id: "qa-grievances",
    title: "Public Grievances",
    description: "Understand CPGRAMS grievance redressal channels and RTI procedures.",
    href: "/citizen-services#grievances",
    iconName: "MessageSquareWarning",
    category: "Accountability",
  },
  {
    id: "qa-portals",
    title: "Official Government Portals",
    description: "Verified directory of official india.gov.in, MyGov, DigiLocker, and data portals.",
    href: "/citizen-services#portals",
    iconName: "Globe",
    category: "Portals",
  },
  {
    id: "qa-publications",
    title: "Government Publications",
    description: "Economic Survey, Union Budget documents, Census archives, and national reports.",
    href: "/citizen-services#publications",
    iconName: "BookOpen",
    category: "Publications",
  },
];

export const OFFICIAL_PORTALS: OfficialPortal[] = [
  {
    name: "National Portal of India (india.gov.in)",
    description: "Official single-window access to information and services provided by the Indian Government.",
    url: "https://www.india.gov.in",
    category: "Citizen Portal",
  },
  {
    name: "MyGov India",
    description: "Citizen engagement platform for participatory governance, consultations, and national initiatives.",
    url: "https://www.mygov.in",
    category: "Governance",
  },
  {
    name: "DigiLocker",
    description: "Digital Public Infrastructure for issuing and verifying authentic electronic documents.",
    url: "https://www.digilocker.gov.in",
    category: "Digital Infrastructure",
  },
  {
    name: "Open Government Data (data.gov.in)",
    description: "Official open data platform publishing machine-readable datasets across Union and State ministries.",
    url: "https://www.data.gov.in",
    category: "Open Data",
  },
  {
    name: "CPGRAMS (Public Grievances)",
    description: "Centralised Public Grievance Redress and Monitoring System for citizens.",
    url: "https://pgportal.gov.in",
    category: "Governance",
  },
  {
    name: "Press Information Bureau (PIB)",
    description: "Official nodal agency disseminating government policies, press releases, and announcements.",
    url: "https://pib.gov.in",
    category: "Governance",
  },
];

export const GOVERNMENT_PUBLICATIONS: PublicationItem[] = [
  {
    id: "pub-economic-survey",
    title: "Economic Survey of India",
    publisher: "Ministry of Finance (Department of Economic Affairs)",
    year: "Annual",
    category: "Economic",
    summary: "Flagship annual review of India's macroeconomic performance, sectoral trends, and structural reforms.",
    officialUrl: "https://www.indiabudget.gov.in/economicsurvey/",
  },
  {
    id: "pub-constitution",
    title: "The Constitution of India",
    publisher: "Ministry of Law and Justice (Legislative Department)",
    year: "Updated Edition",
    category: "Constitutional",
    summary: "Complete official text of the Constitution of India including Schedules and Constitutional Amendments.",
    officialUrl: "https://legislative.gov.in/constitution-of-india/",
  },
  {
    id: "pub-india-yearbook",
    title: "India Reference Annual",
    publisher: "Publications Division, Ministry of Information & Broadcasting",
    year: "Annual",
    category: "Statistical",
    summary: "Comprehensive reference digest covering India's polity, economy, states, culture, and national programmes.",
    officialUrl: "https://www.publicationsdivision.nic.in",
  },
  {
    id: "pub-nep-2020",
    title: "National Education Policy 2020",
    publisher: "Ministry of Education",
    year: "2020",
    category: "Policy",
    summary: "Foundational policy framework transforming school and higher education across India.",
    officialUrl: "https://www.education.gov.in/nep/about-nep",
  },
];
