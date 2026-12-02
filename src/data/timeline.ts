export interface TimelineMilestone {
  id: string;
  era: string;
  year: string;
  title: string;
  summary: string;
  significance: string;
}

export const HISTORICAL_TIMELINE: TimelineMilestone[] = [
  {
    id: "indus-valley",
    era: "Ancient Civilisation",
    year: "c. 3300 – 1300 BCE",
    title: "Indus–Sarasvati (Harappan) Civilisation",
    summary: "Urban centres such as Dholavira, Lothal, Rakhigarhi, and Kalibangan pioneered grid town planning, drainage, and maritime trade.",
    significance: "Established one of the world's earliest urban civilisations in South Asia.",
  },
  {
    id: "mauryan-gupta",
    era: "Classical & Imperial Eras",
    year: "322 BCE – 550 CE",
    title: "Mauryan & Gupta Golden Ages",
    summary: "Ashoka's edicts articulated dharma and civic welfare, while Gupta-era scholars (Aryabhata, Sushruta) advanced mathematics, astronomy, and medicine.",
    significance: "Shaped India's philosophical, mathematical (decimal zero), and administrative traditions.",
  },
  {
    id: "medieval-synthesis",
    era: "Medieval & Early Modern",
    year: "11th – 18th Century",
    title: "Architectural, Bhakti & Cultural Synthesis",
    summary: "Emergence of Chola bronzes, Vijayanagara temples, Indo-Islamic monuments, and the Bhakti and Sufi movements promoting vernacular literature.",
    significance: "Deepened India's pluralistic linguistic, musical, and architectural heritage.",
  },
  {
    id: "independence-1947",
    era: "Independence",
    year: "15 August 1947",
    title: "Independence of India",
    summary: "Following a historic mass freedom movement led by diverse leaders and citizens across the subcontinent, India attained independence.",
    significance: "Marked the end of colonial rule and the beginning of democratic self-governance.",
  },
  {
    id: "constitution-1950",
    era: "Republic of India",
    year: "26 January 1950",
    title: "Adoption of the Constitution & Republic Day",
    summary: "Drafted by the Constituent Assembly chaired by Dr. Rajendra Prasad with Dr. B.R. Ambedkar leading the Drafting Committee.",
    significance: "Established India as a Sovereign Democratic Republic with universal adult franchise.",
  },
  {
    id: "science-green-rev",
    era: "Nation Building",
    year: "1960s – 1980s",
    title: "Green & White Revolutions and Space Foundations",
    summary: "Agricultural self-sufficiency, Operation Flood dairy cooperatives, and founding of ISRO (1969) with Aryabhata satellite (1975).",
    significance: "Transformed food security and built indigenous scientific and technological institutions.",
  },
  {
    id: "reforms-1991",
    era: "Economic Transformation",
    year: "1991",
    title: "Economic Liberalisation & Global Integration",
    summary: "Structural reforms opened India's economy to global trade, private enterprise, and rapid expansion in IT and services.",
    significance: "Accelerated GDP growth and lifted millions out of extreme poverty.",
  },
  {
    id: "contemporary-dpi-space",
    era: "Contemporary India",
    year: "2010s – Present",
    title: "Digital Public Infrastructure & Lunar South Pole Milestone",
    summary: "Aadhaar, UPI, and DigiLocker transformed financial and civic inclusion, while Chandrayaan-3 (2023) achieved a historic lunar south pole soft landing.",
    significance: "Positioned India as a global leader in frugal space exploration and open digital infrastructure.",
  },
];
