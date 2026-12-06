export type WorldRegionId =
  | "asia"
  | "europe"
  | "africa"
  | "north-america"
  | "south-america"
  | "oceania";

export interface PartnershipMarker {
  id: string;
  city: string;
  country: string;
  regionId: WorldRegionId;
  coordinates: [number, number]; // [longitude, latitude]
  missionType: string;
  focus: string;
}

export interface WorldRegionData {
  id: WorldRegionId;
  name: string;
  center: [number, number]; // [lon, lat]
  summary: string;
  diplomaticScope: string;
  keyFrameworks: string[];
  partnerHubs: string[];
  source: string;
  sourceUrl: string;
}

export const INDIA_MARKER: {
  city: string;
  country: string;
  coordinates: [number, number];
  label: string;
} = {
  city: "New Delhi",
  country: "India",
  coordinates: [77.209, 28.6139],
  label: "New Delhi · Ministry of External Affairs",
};

export const WORLD_REGIONS: WorldRegionData[] = [
  {
    id: "asia",
    name: "Asia",
    center: [95, 28],
    summary:
      "Anchored by Neighbourhood First, Act East, and MAHASAGAR / SAGAR maritime cooperation, India maintains deep bilateral, connectivity, and ASEAN-centred partnerships across South, Southeast, East, and West Asia.",
    diplomaticScope:
      "Resident Embassies, High Commissions, and Consulates across SAARC, BIMSTEC, ASEAN, East Asia, Central Asia, and the Gulf Cooperation Council (GCC).",
    keyFrameworks: ["BIMSTEC", "ASEAN–India", "Quad", "SCO", "IORA"],
    partnerHubs: ["Tokyo", "Singapore", "Riyadh", "Abu Dhabi", "Jakarta", "Seoul"],
    source: "Ministry of External Affairs (MEA) — Territorial Divisions",
    sourceUrl: "https://www.mea.gov.in",
  },
  {
    id: "europe",
    name: "Europe",
    center: [15, 50],
    summary:
      "India's engagement with the European Union, United Kingdom, Nordic nations, and Central & Eastern Europe spans the India–EU Trade and Technology Council (TTC), clean energy, research, and mobility.",
    diplomaticScope:
      "Embassy of India to the EU, Belgium & Luxembourg, resident missions across European capitals, and bilateral strategic partnerships.",
    keyFrameworks: ["India–EU TTC", "India–EFTA TEPA", "ISA", "Horizon Research"],
    partnerHubs: ["Brussels", "London", "Paris", "Berlin", "Geneva", "Rome"],
    source: "Ministry of External Affairs (MEA) — Europe Divisions",
    sourceUrl: "https://www.mea.gov.in",
  },
  {
    id: "africa",
    name: "Africa",
    center: [21, 3],
    summary:
      "Guided by South–South solidarity, India partners with African nations through capacity building (ITEC), concessional Lines of Credit, digital public infrastructure, and support for the African Union's G20 membership.",
    diplomaticScope:
      "Resident Indian Embassies and High Commissions across North, West, East, Central, and Southern Africa.",
    keyFrameworks: ["India–Africa Forum Summit", "ITEC", "Pan-African e-Network", "ISA"],
    partnerHubs: ["Nairobi", "Pretoria", "Cairo", "Addis Ababa", "Abuja"],
    source: "Ministry of External Affairs (MEA) — Africa Divisions",
    sourceUrl: "https://www.mea.gov.in",
  },
  {
    id: "north-america",
    name: "North America",
    center: [-98, 42],
    summary:
      "Comprehensive global strategic partnerships in North America encompass critical and emerging technologies, semiconductor supply chains, space exploration, higher education, and clean-energy innovation.",
    diplomaticScope:
      "Embassies and High Commissions in Washington, D.C., Ottawa, and Mexico City, supported by Consulates General across major cities.",
    keyFrameworks: ["iCET", "Quad", "Artemis Accords", "Trade Policy Forum"],
    partnerHubs: ["Washington, D.C.", "New York (UN)", "Ottawa", "Mexico City", "San Francisco"],
    source: "Ministry of External Affairs (MEA) — Americas Division",
    sourceUrl: "https://www.mea.gov.in",
  },
  {
    id: "south-america",
    name: "South America",
    center: [-60, -16],
    summary:
      "India collaborates with Latin American and Caribbean partners on agriculture, pharmaceuticals, space cooperation, renewable energy, and multilateral reform within IBSA, BRICS, and G20.",
    diplomaticScope:
      "Resident Embassies and High Commissions across South America and the Caribbean, alongside MERCOSUR trade engagement.",
    keyFrameworks: ["IBSA", "BRICS", "India–MERCOSUR PTA", "ISA"],
    partnerHubs: ["Brasília", "Buenos Aires", "Santiago", "Lima", "Bogotá"],
    source: "Ministry of External Affairs (MEA) — LAC Division",
    sourceUrl: "https://www.mea.gov.in",
  },
  {
    id: "oceania",
    name: "Oceania",
    center: [138, -24],
    summary:
      "Across Australia, New Zealand, and Pacific Island nations, India advances Indo-Pacific maritime security, climate resilience via CDRI, economic cooperation (IndAus ECTA), and FIPIC development dialogue.",
    diplomaticScope:
      "High Commissions in Canberra, Wellington, Suva, and Port Moresby, supported by Consulates across the Pacific region.",
    keyFrameworks: ["IndAus ECTA", "FIPIC", "Quad", "CDRI"],
    partnerHubs: ["Canberra", "Wellington", "Suva", "Port Moresby"],
    source: "Ministry of External Affairs (MEA) — Oceania & Indo-Pacific",
    sourceUrl: "https://www.mea.gov.in",
  },
];

export const PARTNERSHIP_MARKERS: PartnershipMarker[] = [
  // Asia
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    regionId: "asia",
    coordinates: [139.6917, 35.6895],
    missionType: "Embassy of India",
    focus: "Special Strategic & Global Partnership, Quad, Infrastructure",
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    regionId: "asia",
    coordinates: [103.8198, 1.3521],
    missionType: "High Commission of India",
    focus: "ASEAN Hub, FinTech & UPI Cross-Border Connectivity",
  },
  {
    id: "riyadh",
    city: "Riyadh",
    country: "Saudi Arabia",
    regionId: "asia",
    coordinates: [46.6753, 24.7136],
    missionType: "Embassy of India",
    focus: "Strategic Partnership Council, Energy & Connectivity",
  },
  // Europe
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    regionId: "europe",
    coordinates: [-0.1276, 51.5072],
    missionType: "High Commission of India",
    focus: "Comprehensive Strategic Partnership, Technology & Education",
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    regionId: "europe",
    coordinates: [2.3522, 48.8566],
    missionType: "Embassy of India",
    focus: "Horizon 2047, International Solar Alliance Co-founder",
  },
  {
    id: "brussels",
    city: "Brussels",
    country: "Belgium & EU",
    regionId: "europe",
    coordinates: [4.3517, 50.8503],
    missionType: "Mission of India to the EU",
    focus: "India–EU Trade & Technology Council (TTC)",
  },
  // Africa
  {
    id: "nairobi",
    city: "Nairobi",
    country: "Kenya",
    regionId: "africa",
    coordinates: [36.8219, -1.2921],
    missionType: "High Commission of India",
    focus: "East Africa Cooperation, UNEP & UN-Habitat",
  },
  {
    id: "pretoria",
    city: "Pretoria",
    country: "South Africa",
    regionId: "africa",
    coordinates: [28.2293, -25.7479],
    missionType: "High Commission of India",
    focus: "BRICS & IBSA Partnership, Trade & Capacity Building",
  },
  {
    id: "cairo",
    city: "Cairo",
    country: "Egypt",
    regionId: "africa",
    coordinates: [31.2357, 30.0444],
    missionType: "Embassy of India",
    focus: "Strategic Partnership, Suez Trade & Cultural Exchange",
  },
  // North America
  {
    id: "washington",
    city: "Washington, D.C.",
    country: "United States",
    regionId: "north-america",
    coordinates: [-77.0369, 38.9072],
    missionType: "Embassy of India",
    focus: "iCET, Quad, Space & Critical Technologies",
  },
  {
    id: "new-york",
    city: "New York",
    country: "United Nations",
    regionId: "north-america",
    coordinates: [-74.006, 40.7128],
    missionType: "Permanent Mission to the UN",
    focus: "Multilateralism, Peacekeeping & Sustainable Development",
  },
  {
    id: "ottawa",
    city: "Ottawa",
    country: "Canada",
    regionId: "north-america",
    coordinates: [-75.6972, 45.4215],
    missionType: "High Commission of India",
    focus: "People-to-People Ties, Education & Trade",
  },
  // South America
  {
    id: "brasilia",
    city: "Brasília",
    country: "Brazil",
    regionId: "south-america",
    coordinates: [-47.8825, -15.7975],
    missionType: "Embassy of India",
    focus: "BRICS, IBSA, Bioenergy & Agricultural Research",
  },
  {
    id: "buenos-aires",
    city: "Buenos Aires",
    country: "Argentina",
    regionId: "south-america",
    coordinates: [-58.3816, -34.6037],
    missionType: "Embassy of India",
    focus: "Critical Minerals, Pharmaceuticals & Space Cooperation",
  },
  // Oceania
  {
    id: "canberra",
    city: "Canberra",
    country: "Australia",
    regionId: "oceania",
    coordinates: [149.13, -35.2809],
    missionType: "High Commission of India",
    focus: "IndAus ECTA, Quad, Education & Clean Energy",
  },
  {
    id: "suva",
    city: "Suva",
    country: "Fiji",
    regionId: "oceania",
    coordinates: [178.4419, -18.1416],
    missionType: "High Commission of India",
    focus: "FIPIC Pacific Islands Cooperation & Climate Resilience",
  },
];

export interface PartnershipPillar {
  number: string;
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  linkLabel: string;
  href: string;
}

export const PARTNERSHIP_PILLARS: PartnershipPillar[] = [
  {
    number: "01",
    id: "diplomatic-relations",
    title: "Diplomatic Relations",
    description:
      "Bilateral relations, strategic partnerships and international cooperation anchored by over 190 Indian diplomatic missions and posts worldwide.",
    imageSrc: "/images/government-parliament.jpg",
    imageAlt: "Parliament and diplomatic architecture in New Delhi, India",
    linkLabel: "Explore Diplomatic Missions",
    href: "https://www.mea.gov.in",
  },
  {
    number: "02",
    id: "economic-partnerships",
    title: "Economic Partnerships",
    description:
      "Trade, investment, exports, international markets and economic collaboration through Comprehensive Economic Partnership Agreements and global supply chains.",
    imageSrc: "/images/development-infrastructure.jpg",
    imageAlt: "Modern transport and trade logistics infrastructure in India",
    linkLabel: "Explore Economic Cooperation",
    href: "/development",
  },
  {
    number: "03",
    id: "science-innovation",
    title: "Science & Innovation",
    description:
      "Space exploration, technology partnerships, research and digital cooperation spanning ISRO international launches and open Digital Public Infrastructure.",
    imageSrc: "/images/science-isro-innovation.jpg",
    imageAlt: "Indian space launch vehicle and scientific innovation programme",
    linkLabel: "Explore Science & Technology",
    href: "/development#science",
  },
];

export interface GlobalInstitution {
  id: string;
  acronym: string;
  name: string;
  role: string;
  since: string;
  summary: string;
}

export const GLOBAL_INSTITUTIONS: GlobalInstitution[] = [
  {
    id: "un",
    acronym: "UN",
    name: "United Nations",
    role: "Founding Member",
    since: "1945",
    summary:
      "Original signatory to the UN Charter, major contributor to UN Peacekeeping operations, and advocate for Security Council reform.",
  },
  {
    id: "g20",
    acronym: "G20",
    name: "Group of Twenty",
    role: "Member & 2023 Presidency",
    since: "1999",
    summary:
      "Hosted the 2023 New Delhi G20 Summit under 'Vasudhaiva Kutumbakam', advancing Digital Public Infrastructure and the African Union's permanent membership.",
  },
  {
    id: "brics",
    acronym: "BRICS",
    name: "BRICS",
    role: "Founding Member",
    since: "2009",
    summary:
      "Partner in the New Development Bank (NDB), multilateral financial cooperation, and emerging-economy dialogue.",
  },
  {
    id: "wto",
    acronym: "WTO",
    name: "World Trade Organization",
    role: "Founding Member",
    since: "1995",
    summary:
      "Active participant in rules-based multilateral trade, services facilitation, and equitable food-security frameworks.",
  },
  {
    id: "isa",
    acronym: "ISA",
    name: "International Solar Alliance",
    role: "Co-Founder & Host",
    since: "2015",
    summary:
      "Co-founded by India and France; headquartered in Gurugram to accelerate solar energy deployment across partner nations.",
  },
  {
    id: "sco",
    acronym: "SCO",
    name: "Shanghai Cooperation Organisation",
    role: "Full Member",
    since: "2017",
    summary:
      "Engaged in Eurasian connectivity, counter-terrorism cooperation, cultural exchange, and regional economic dialogue.",
  },
];

export interface CultureDimension {
  id: string;
  category: string;
  title: string;
  description: string;
}

export const CULTURE_BORDERS_ITEMS: CultureDimension[] = [
  {
    id: "classical-arts",
    category: "Performing & Visual Heritage",
    title: "Indian Classical Arts",
    description:
      "Bharatanatyam, Kathak, Odissi, Hindustani and Carnatic music traditions presented across global cultural centres through the Indian Council for Cultural Relations (ICCR).",
  },
  {
    id: "yoga",
    category: "21 June · United Nations",
    title: "Yoga & Traditional Knowledge",
    description:
      "Recognised globally through the UN International Day of Yoga (Resolution 69/131), alongside Ayurveda and traditional wellness research collaborations.",
  },
  {
    id: "cuisine",
    category: "Culinary Heritage",
    title: "Indian Cuisine",
    description:
      "Regional culinary traditions, spice trade heritage, and millet-based gastronomy connecting communities across continents.",
  },
  {
    id: "festivals",
    category: "Shared Celebrations",
    title: "International Cultural Festivals",
    description:
      "Festivals of India, Diwali, and literary and film exchanges fostering mutual understanding in partner cities worldwide.",
  },
  {
    id: "education",
    category: "People-to-People Exchanges",
    title: "Educational & Academic Exchange",
    description:
      "ICCR scholarships, Study in India programmes, and university research fellowships welcoming international scholars to Indian campuses.",
  },
];

export interface GlobalDevelopmentItem {
  id: string;
  domain: string;
  title: string;
  description: string;
}

export const GLOBAL_DEVELOPMENT_ITEMS: GlobalDevelopmentItem[] = [
  {
    id: "climate-action",
    domain: "Climate Action",
    title: "Coalition for Disaster Resilient Infrastructure (CDRI)",
    description:
      "Headquartered in New Delhi, CDRI partners with national governments and multilateral banks to build climate-resilient infrastructure.",
  },
  {
    id: "renewable-energy",
    domain: "Renewable Energy",
    title: "International Solar Alliance & Green Grids",
    description:
      "Supporting solar micro-grids, clean energy capacity building, and the One Sun One World One Grid (OSOWOG) initiative.",
  },
  {
    id: "humanitarian",
    domain: "Humanitarian Cooperation",
    title: "First Responder & Relief Assistance",
    description:
      "Rapid humanitarian assistance and disaster relief (HADR) deployments supporting partner nations during natural disasters and crises.",
  },
  {
    id: "global-health",
    domain: "Global Health",
    title: "Affordable Medicines & Vaccine Supply",
    description:
      "Supplying essential pharmaceuticals and vaccines globally while advancing digital health interoperability.",
  },
  {
    id: "development-partnerships",
    domain: "Development Partnerships",
    title: "Lines of Credit & Digital Public Goods",
    description:
      "Demand-driven infrastructure, railway, energy, and open-source DPI cooperation across partner developing nations.",
  },
  {
    id: "international-education",
    domain: "International Education",
    title: "ITEC Capacity Building",
    description:
      "Indian Technical and Economic Cooperation (ITEC) training programmes for civil servants, engineers, and professionals from over 160 partner countries.",
  },
];
