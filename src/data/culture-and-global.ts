export interface CultureCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const CULTURE_CATEGORIES: CultureCategory[] = [
  {
    id: "monuments",
    title: "Historical Monuments & UNESCO Sites",
    subtitle: "43 World Heritage Sites",
    description:
      "From the Ajanta and Ellora rock-cut caves and Chola temples to Hampi, Dholavira, and the Taj Mahal, India preserves millennia of living architectural heritage.",
    highlights: ["Ajanta & Ellora Caves", "Chola Temples", "Dholavira Harappan City", "Hampi & Konark"],
  },
  {
    id: "arts-languages",
    title: "Classical Arts & 22 Scheduled Languages",
    subtitle: "Eighth Schedule Linguistic Richness",
    description:
      "India's cultural fabric unites 22 scheduled languages, classical traditions including Bharatanatyam, Kathak, Odissi, Carnatic and Hindustani music, and centuries-old handloom crafts.",
    highlights: ["Bharatanatyam & Kathak", "Carnatic & Hindustani Music", "Pashmina, Patola & Kanjeevaram", "Madhubani & Warli Art"],
  },
  {
    id: "festivals-cuisine",
    title: "Festivals, Cuisine & Tourism",
    subtitle: "Seasonal & Regional Diversity",
    description:
      "Festivals such as Diwali, Pongal, Onam, Bihu, Eid, Christmas, Gurpurab, and Hornbill reflect regional harvests and shared community traditions alongside diverse culinary heritages.",
    highlights: ["Himalayan & Eco-Tourism", "Coastal & Backwater Circuits", "Heritage Cities", "Regional Culinary Traditions"],
  },
];

export const DEVELOPMENT_PILLARS = [
  {
    id: "infrastructure",
    title: "Infrastructure & Transport",
    summary: "PM Gati Shakti multimodal logistics, Dedicated Freight Corridors, Vande Bharat rail modernisation, and 1,46,000+ km of National Highways.",
  },
  {
    id: "energy",
    title: "Clean Energy Transition",
    summary: "Over 200 GW of non-fossil fuel capacity, mega solar parks in Rajasthan and Gujarat, and the National Green Hydrogen Mission.",
  },
  {
    id: "healthcare",
    title: "Healthcare & Public Health",
    summary: "Ayushman Bharat Health and Wellness Centres, PM-JAY hospitalisation cover, AIIMS expansion, and digital health records (ABDM).",
  },
  {
    id: "education",
    title: "Education & Skilling",
    summary: "National Education Policy (NEP 2020), PM SHRI exemplar schools, IIT/IIM/NIT expansion, and Skill India vocational pathways.",
  },
  {
    id: "agriculture",
    title: "Agriculture & Rural Development",
    summary: "PM-KISAN direct transfers, e-NAM digital mandis, micro-irrigation, Jal Jeevan rural tap water, and rural road connectivity.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Urbanisation",
    summary: "Production-Linked Incentive (PLI) sectors, semiconductor fabrication hubs, metro rail networks across 20+ cities, and Smart Cities.",
  },
];

export const SCIENCE_PILLARS = [
  {
    id: "isro",
    title: "ISRO & Space Exploration",
    detail: "Chandrayaan-3 lunar south pole landing, Aditya-L1 solar observatory, Gaganyaan human spaceflight, and IN-SPACe private space ecosystem.",
  },
  {
    id: "dpi",
    title: "Digital Public Infrastructure (DPI)",
    detail: "Open, interoperable population-scale protocols—Aadhaar, UPI, DigiLocker, and ONDC—driving financial and civic inclusion.",
  },
  {
    id: "ai-semiconductors",
    title: "IndiaAI & Semiconductor Mission",
    detail: "National compute infrastructure under IndiaAI Mission, multilingual Indian-language models, and domestic chip fabrication.",
  },
  {
    id: "biotech",
    title: "Biotechnology & Scientific Research",
    detail: "Global vaccine manufacturing leadership, GenomeIndia sequencing, CSIR laboratories, and National Research Foundation (ANRF).",
  },
];

export interface GlobalEngagement {
  id: string;
  title: string;
  eyebrow: string;
  stat: string;
  statLabel: string;
  detail: string;
  highlights: string[];
}

export const GLOBAL_ENGAGEMENTS: GlobalEngagement[] = [
  {
    id: "multilateral",
    title: "Multilateral Leadership",
    eyebrow: "Global Governance",
    stat: "6+",
    statLabel: "Major Multilateral Forums",
    detail:
      "Active founding and leadership roles across the United Nations, G20, BRICS, Quad, Shanghai Cooperation Organisation, and the Voice of the Global South.",
    highlights: ["United Nations", "G20", "BRICS", "Quad", "Global South"],
  },
  {
    id: "climate-isa",
    title: "International Solar Alliance & CDRI",
    eyebrow: "Climate & Resilience",
    stat: "120+",
    statLabel: "Partner & Signatory Nations",
    detail:
      "Co-founded the International Solar Alliance (ISA) and Coalition for Disaster Resilient Infrastructure (CDRI), headquartered in India.",
    highlights: ["ISA Headquarters", "CDRI", "Clean Energy", "Resilient Infra"],
  },
  {
    id: "diplomacy-trade",
    title: "Diplomatic Missions & Global Trade",
    eyebrow: "Economic Corridors",
    stat: "190+",
    statLabel: "Diplomatic Missions Worldwide",
    detail:
      "Over 190 diplomatic missions and posts worldwide, expanding Comprehensive Economic Partnership Agreements and digital trade corridors.",
    highlights: ["Embassies & Posts", "CEPA & FTAs", "Digital Trade", "DPI Diplomacy"],
  },
  {
    id: "diaspora",
    title: "Global Indian Diaspora",
    eyebrow: "People-to-People",
    stat: "35M+",
    statLabel: "NRIs & PIOs Globally",
    detail:
      "More than 35 million Persons of Indian Origin and Non-Resident Indians contributing across science, enterprise, and cultural exchange globally.",
    highlights: ["Science & Tech", "Global Enterprise", "Cultural Exchange", "Pravasi Bharatiya"],
  },
];
