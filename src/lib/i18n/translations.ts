export type Locale = "en" | "hi" | "gu";

export const LOCALE_LABELS: Record<Locale, { name: string; nativeName: string }> = {
  en: { name: "English", nativeName: "English" },
  hi: { name: "Hindi", nativeName: "हिन्दी" },
  gu: { name: "Gujarati", nativeName: "ગુજરાતી" },
};

export interface Dictionary {
  brandName: string;
  tagline: string;
  unofficialNotice: string;
  skipToContent: string;
  accessibility: string;
  fontSize: string;
  highContrast: string;
  reducedMotion: string;
  nav: {
    home: string;
    about: string;
    government: string;
    citizenInfo: string;
    development: string;
    culture: string;
    world: string;
    search: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  search: {
    title: string;
    placeholder: string;
    popularLabel: string;
    button: string;
    noResults: string;
  };
  sections: {
    quickAccess: string;
    aboutIndia: string;
    government: string;
    states: string;
    development: string;
    economy: string;
    science: string;
    culture: string;
    global: string;
    news: string;
    data: string;
  };
  footer: {
    disclaimer: string;
    copyright: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    brandName: "Bharat Digital",
    tagline: "The Nation. The People. The Future.",
    unofficialNotice: "Independent Concept Portal — Not an official Government of India website",
    skipToContent: "Skip to main content",
    accessibility: "Accessibility",
    fontSize: "Text Size",
    highContrast: "High Contrast",
    reducedMotion: "Reduce Motion",
    nav: {
      home: "Home",
      about: "About India",
      government: "Government",
      citizenInfo: "Citizen Information",
      development: "Development",
      culture: "Culture & Heritage",
      world: "India & The World",
      search: "Search",
    },
    hero: {
      eyebrow: "Republic of India • Information & Civic Architecture",
      headline: "A Nation of Heritage. A Future of Possibilities.",
      supporting:
        "Discover India — its people, democratic institutions, rich civilisation, remarkable diversity, and vision for the future.",
      ctaPrimary: "Discover India",
      ctaSecondary: "Explore the Republic",
    },
    search: {
      title: "Universal Government Information Search",
      placeholder: "Search government information, ministries, schemes and institutions...",
      popularLabel: "Popular searches:",
      button: "Search",
      noResults: "No matching records found. Try another keyword or clear filters.",
    },
    sections: {
      quickAccess: "Quick Government Access",
      aboutIndia: "Discover the Nation",
      government: "Government & Democracy",
      states: "Explore States & Union Territories",
      development: "National Development",
      economy: "Economy & Opportunities",
      science: "Science, Technology & Innovation",
      culture: "Culture, Heritage & Tourism",
      global: "India on the Global Stage",
      news: "Latest News & Official Announcements",
      data: "National Data & Achievements",
    },
    footer: {
      disclaimer:
        "This is an independent, unofficial project concept and is not affiliated with or endorsed by the Government of India.",
      copyright: "© 2026 Bharat Digital Concept Portal. Educational & informational architecture.",
    },
  },
  hi: {
    brandName: "भारत डिजिटल",
    tagline: "राष्ट्र। जन। भविष्य।",
    unofficialNotice: "स्वतंत्र अवधारणा पोर्टल — भारत सरकार की आधिकारिक वेबसाइट नहीं",
    skipToContent: "मुख्य सामग्री पर जाएँ",
    accessibility: "सुगम्यता",
    fontSize: "फ़ॉन्ट आकार",
    highContrast: "उच्च कंट्रास्ट",
    reducedMotion: "गति कम करें",
    nav: {
      home: "मुख्य पृष्ठ",
      about: "भारत परिचय",
      government: "सरकार",
      citizenInfo: "नागरिक सूचना",
      development: "विकास",
      culture: "संस्कृति एवं विरासत",
      world: "भारत और विश्व",
      search: "खोजें",
    },
    hero: {
      eyebrow: "भारत गणराज्य • सूचना एवं नागरिक संरचना",
      headline: "विरासत का राष्ट्र। संभावनाओं का भविष्य।",
      supporting:
        "विश्व के सबसे बड़े लोकतंत्र — इसकी संस्थाओं, नागरिकों, उपलब्धियों और भविष्य की दृष्टि का अन्वेषण करें।",
      ctaPrimary: "भारत को जानें",
      ctaSecondary: "शासन व्यवस्था देखें",
    },
    search: {
      title: "सार्वभौमिक सरकारी सूचना खोज",
      placeholder: "सरकारी जानकारी, मंत्रालय, योजनाएँ और संस्थान खोजें...",
      popularLabel: "लोकप्रिय खोजें:",
      button: "खोजें",
      noResults: "कोई मेल खाने वाला रिकॉर्ड नहीं मिला। कृपया अन्य शब्द आज़माएँ।",
    },
    sections: {
      quickAccess: "त्वरित सरकारी पहुँच",
      aboutIndia: "राष्ट्र को जानें",
      government: "सरकार और लोकतंत्र",
      states: "राज्य एवं केंद्र शासित प्रदेश",
      development: "राष्ट्रीय विकास",
      economy: "अर्थव्यवस्था और अवसर",
      science: "विज्ञान, प्रौद्योगिकी और नवाचार",
      culture: "संस्कृति, विरासत और पर्यटन",
      global: "वैश्विक मंच पर भारत",
      news: "नवीनतम समाचार एवं आधिकारिक घोषणाएँ",
      data: "राष्ट्रीय डेटा एवं उपलब्धियाँ",
    },
    footer: {
      disclaimer:
        "यह एक स्वतंत्र, अनौपचारिक परियोजना अवधारणा है और भारत सरकार से संबद्ध या समर्थित नहीं है।",
      copyright: "© 2026 भारत डिजिटल अवधारणा पोर्टल। शैक्षिक एवं सूचनात्मक संरचना।",
    },
  },
  gu: {
    brandName: "ભારત ડિજિટલ",
    tagline: "રાષ્ટ્ર. જનતા. ભવિષ્ય.",
    unofficialNotice: "સ્વતંત્ર કોન્સેપ્ટ પોર્ટલ — ભારત સરકારની સત્તાવાર વેબસાઇટ નથી",
    skipToContent: "મુખ્ય સામગ્રી પર જાઓ",
    accessibility: "સુગમતા",
    fontSize: "ફોન્ટ કદ",
    highContrast: "ઉચ્ચ કોન્ટ્રાસ્ટ",
    reducedMotion: "ગતિ ઘટાડો",
    nav: {
      home: "મુખ્ય પૃષ્ઠ",
      about: "ભારત પરિચય",
      government: "સરકાર",
      citizenInfo: "નાગરિક માહિતી",
      development: "વિકાસ",
      culture: "સંસ્કૃતિ અને વારસો",
      world: "ભારત અને વિશ્વ",
      search: "શોધો",
    },
    hero: {
      eyebrow: "ભારત ગણરાજ્ય • માહિતી અને નાગરિક માળખું",
      headline: "વારસાનું રાષ્ટ્ર. શક્યતાઓનું ભવિષ્ય.",
      supporting:
        "વિશ્વની સૌથી મોટી લોકશાહી — તેની સંસ્થાઓ, લોકો, સિદ્ધિઓ અને ભવિષ્યની દ્રષ્ટિનું અન્વેષણ કરો.",
      ctaPrimary: "ભારતને જાણો",
      ctaSecondary: "સરકારનું માળખું જુઓ",
    },
    search: {
      title: "સાર્વત્રિક સરકારી માહિતી શોધ",
      placeholder: "સરકારી માહિતી, મંત્રાલયો, યોજનાઓ અને સંસ્થાઓ શોધો...",
      popularLabel: "લોકપ્રિય શોધ:",
      button: "શોધો",
      noResults: "કોઈ મેળ ખાતા પરિણામો મળ્યા નથી. કૃપા કરીને અન્ય શબ્દ અજમાવો.",
    },
    sections: {
      quickAccess: "ઝડપી સરકારી ઍક્સેસ",
      aboutIndia: "રાષ્ટ્રને જાણો",
      government: "સરકાર અને લોકશાહી",
      states: "રાજ્યો અને કેન્દ્રશાસિત પ્રદેશો",
      development: "રાષ્ટ્રીય વિકાસ",
      economy: "અર્થતંત્ર અને તકો",
      science: "વિજ્ઞાન, ટેકનોલોજી અને નવીનતા",
      culture: "સંસ્કૃતિ, વારસો અને પ્રવાસન",
      global: "વૈશ્વિક મંચ પર ભારત",
      news: "તાજા સમાચાર અને સત્તાવાર જાહેરાતો",
      data: "રાષ્ટ્રીય ડેટા અને સિદ્ધિઓ",
    },
    footer: {
      disclaimer:
        "આ એક સ્વતંત્ર, બિનસત્તાવાર પ્રોજેક્ટ કોન્સેપ્ટ છે અને તે ભારત સરકાર સાથે જોડાયેલ કે સમર્થિત નથી.",
      copyright: "© 2026 ભારત ડિજિટલ કોન્સેપ્ટ પોર્ટલ. શૈક્ષણિક અને માહિતીપ્રદ માળખું.",
    },
  },
};
