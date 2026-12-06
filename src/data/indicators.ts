export interface NationalIndicator {
  id: string;
  title: string;
  category: "Economy" | "Demographics" | "Education" | "Healthcare" | "Infrastructure" | "Energy" | "Digital";
  value: string;
  unit: string;
  source: string;
  sourceUrl: string;
  referencePeriod: string;
  lastUpdated: string;
  note: string;
}

export interface ChartPoint {
  period: string;
  value: number;
  label?: string;
}

export const NATIONAL_INDICATORS: NationalIndicator[] = [
  {
    id: "ind-gdp-growth",
    title: "Real GDP Growth Rate",
    category: "Economy",
    value: "8.2",
    unit: "% (Annual)",
    source: "Ministry of Statistics & Programme Implementation (MoSPI)",
    sourceUrl: "https://www.mospi.gov.in",
    referencePeriod: "FY 2023–24 (Provisional Estimates)",
    lastUpdated: "2024-05-31",
    note: "Constant 2011–12 prices; driven by manufacturing, construction, and services.",
  },
  {
    id: "ind-population",
    title: "Estimated Population",
    category: "Demographics",
    value: "1.40",
    unit: "Billion (Projected)",
    source: "Office of the Registrar General & Census Commissioner / MoHFW",
    sourceUrl: "https://censusindia.gov.in",
    referencePeriod: "2024 Population Projections",
    lastUpdated: "2024-07-01",
    note: "Projection based on Technical Group on Population Projections (2011–2036).",
  },
  {
    id: "ind-renewable-capacity",
    title: "Non-Fossil Fuel Installed Power Capacity",
    category: "Energy",
    value: "200+",
    unit: "GW (Gigawatts)",
    source: "Ministry of New and Renewable Energy (MNRE)",
    sourceUrl: "https://mnre.gov.in",
    referencePeriod: "October 2024",
    lastUpdated: "2024-10-31",
    note: "Includes solar, wind, large hydro, bio-power, and nuclear capacity.",
  },
  {
    id: "ind-upi-volume",
    title: "UPI Monthly Transaction Volume",
    category: "Digital",
    value: "16.58",
    unit: "Billion Transactions / Month",
    source: "National Payments Corporation of India (NPCI)",
    sourceUrl: "https://www.npci.org.in",
    referencePeriod: "October 2024",
    lastUpdated: "2024-11-01",
    note: "Unified Payments Interface real-time retail payment volume.",
  },
  {
    id: "ind-highway-network",
    title: "National Highway Network Length",
    category: "Infrastructure",
    value: "1,46,145",
    unit: "Kilometres",
    source: "Ministry of Road Transport & Highways (MoRTH)",
    sourceUrl: "https://morth.nic.in",
    referencePeriod: "FY 2023–24",
    lastUpdated: "2024-06-30",
    note: "Expanded from 91,287 km in 2014 to 1,46,145 km in 2024.",
  },
  {
    id: "ind-literacy",
    title: "Literacy Rate (Age 7+)",
    category: "Education",
    value: "77.7",
    unit: "% (National Survey)",
    source: "National Statistical Office (NSO) / MoSPI",
    sourceUrl: "https://www.mospi.gov.in",
    referencePeriod: "PLFS / NSO Household Survey",
    lastUpdated: "2023-12-31",
    note: "Continuous upward trend across urban and rural India.",
  },
  {
    id: "ind-imr",
    title: "Infant Mortality Rate (IMR)",
    category: "Healthcare",
    value: "28",
    unit: "per 1,000 live births",
    source: "Sample Registration System (SRS), RGI",
    sourceUrl: "https://censusindia.gov.in",
    referencePeriod: "SRS Bulletin (2020–22)",
    lastUpdated: "2023-10-15",
    note: "Substantial multi-decade reduction in maternal and infant mortality.",
  },
  {
    id: "ind-rail-electrification",
    title: "Broad Gauge Rail Electrification",
    category: "Infrastructure",
    value: "96.5",
    unit: "% of Broad Gauge Network",
    source: "Ministry of Railways",
    sourceUrl: "https://indianrailways.gov.in",
    referencePeriod: "FY 2024–25",
    lastUpdated: "2024-09-30",
    note: "Advancing towards 100% electrified broad gauge railway network.",
  },
];

export const GDP_GROWTH_SERIES: ChartPoint[] = [
  { period: "FY20", value: 3.9 },
  { period: "FY21", value: -5.8 },
  { period: "FY22", value: 9.7 },
  { period: "FY23", value: 7.0 },
  { period: "FY24", value: 8.2 },
];

export const RENEWABLE_CAPACITY_SERIES: ChartPoint[] = [
  { period: "2019", value: 127 },
  { period: "2020", value: 137 },
  { period: "2021", value: 151 },
  { period: "2022", value: 168 },
  { period: "2023", value: 180 },
  { period: "2024", value: 203 },
];

export const SECTOR_GVA_SERIES = [
  { sector: "Services", share: 54.7 },
  { sector: "Industry & Manufacturing", share: 27.6 },
  { sector: "Agriculture & Allied", share: 17.7 },
];

export type IndiaInNumbersCategory =
  | "Economy"
  | "Population"
  | "Infrastructure"
  | "Education"
  | "Healthcare"
  | "Energy"
  | "Digital India";

export interface IndiaInNumbersCard {
  id: string;
  badgeLabel: string;
  filterCategory: IndiaInNumbersCategory;
  accentColor: "saffron" | "blue" | "green";
  title: string;
  value: string;
  subtitle: string;
  source: string;
  sourceUrl: string;
  updated: string;
}

export const INDIA_IN_NUMBERS_CARDS: IndiaInNumbersCard[] = [
  {
    id: "num-gdp-growth",
    badgeLabel: "ECONOMY",
    filterCategory: "Economy",
    accentColor: "saffron",
    title: "Real GDP Growth Rate",
    value: "8.2%",
    subtitle: "in 2024–25 (Annual)",
    source: "Ministry of Statistics & Programme Implementation",
    sourceUrl: "https://www.mospi.gov.in",
    updated: "30 May 2025",
  },
  {
    id: "num-population",
    badgeLabel: "POPULATION",
    filterCategory: "Population",
    accentColor: "blue",
    title: "Estimated Population",
    value: "1.46 Billion",
    subtitle: "as per 2024 Projections",
    source: "Office of the Registrar General & Census Commissioner",
    sourceUrl: "https://censusindia.gov.in",
    updated: "01 Mar 2024",
  },
  {
    id: "num-power-capacity",
    badgeLabel: "ENERGY",
    filterCategory: "Energy",
    accentColor: "green",
    title: "Installed Power Capacity",
    value: "200+ GW",
    subtitle: "Non-Fossil Fuel Capacity",
    source: "Ministry of New and Renewable Energy",
    sourceUrl: "https://mnre.gov.in",
    updated: "31 Oct 2024",
  },
  {
    id: "num-upi",
    badgeLabel: "DIGITAL",
    filterCategory: "Digital India",
    accentColor: "blue",
    title: "UPI Monthly Transactions",
    value: "16.58 Billion",
    subtitle: "in October 2024",
    source: "National Payments Corporation of India",
    sourceUrl: "https://www.npci.org.in",
    updated: "01 Nov 2024",
  },
  {
    id: "num-highway",
    badgeLabel: "INFRASTRUCTURE",
    filterCategory: "Infrastructure",
    accentColor: "green",
    title: "National Highway Length",
    value: "1,46,145 km",
    subtitle: "as of 2024",
    source: "Ministry of Road Transport & Highways",
    sourceUrl: "https://morth.nic.in",
    updated: "30 Sep 2024",
  },
  {
    id: "num-literacy",
    badgeLabel: "EDUCATION",
    filterCategory: "Education",
    accentColor: "blue",
    title: "Literacy Rate (Age 7+)",
    value: "77.7%",
    subtitle: "as per 2011 Census",
    source: "Office of the Registrar General & Census Commissioner",
    sourceUrl: "https://censusindia.gov.in",
    updated: "09 Mar 2011",
  },
  {
    id: "num-imr",
    badgeLabel: "HEALTHCARE",
    filterCategory: "Healthcare",
    accentColor: "saffron",
    title: "Infant Mortality Rate (IMR)",
    value: "28",
    subtitle: "per 1,000 live births",
    source: "Sample Registration System (SRS), RGI",
    sourceUrl: "https://censusindia.gov.in",
    updated: "2021",
  },
  {
    id: "num-rail",
    badgeLabel: "INFRASTRUCTURE",
    filterCategory: "Infrastructure",
    accentColor: "green",
    title: "Broad Gauge Rail Electrification",
    value: "96.5%",
    subtitle: "of Broad Gauge Network",
    source: "Ministry of Railways",
    sourceUrl: "https://indianrailways.gov.in",
    updated: "30 Jun 2024",
  },
];
