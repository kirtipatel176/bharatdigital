import { STATES_AND_UTS } from "./states";
import { MINISTRIES, CONSTITUTIONAL_INSTITUTIONS, OFFICIAL_PORTALS, GOVERNMENT_PUBLICATIONS } from "./government";
import { GOVERNMENT_SCHEMES } from "./schemes";
import { NEWS_ITEMS } from "./news";

export type SearchCategory =
  | "All"
  | "Schemes"
  | "Ministries"
  | "States & UTs"
  | "Institutions"
  | "Publications & Portals"
  | "News";

export interface SearchDocument {
  id: string;
  title: string;
  category: Exclude<SearchCategory, "All">;
  description: string;
  href: string;
  externalUrl?: string;
  tags: string[];
}

export const SEARCH_CATEGORIES: SearchCategory[] = [
  "All",
  "Schemes",
  "Ministries",
  "States & UTs",
  "Institutions",
  "Publications & Portals",
  "News",
];

export const POPULAR_SEARCHES = [
  "Government Schemes",
  "Ministries",
  "Constitution",
  "States and Union Territories",
  "National Policies",
];

function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const scheme of GOVERNMENT_SCHEMES) {
    docs.push({
      id: `scheme-${scheme.id}`,
      title: scheme.name,
      category: "Schemes",
      description: `${scheme.level} Scheme • ${scheme.department}. ${scheme.objective}`,
      href: `/schemes/${scheme.slug}`,
      externalUrl: scheme.officialUrl,
      tags: [scheme.shortName, scheme.category, scheme.level, "government schemes", "policy", "national policies"],
    });
  }

  for (const ministry of MINISTRIES) {
    docs.push({
      id: `ministry-${ministry.id}`,
      title: ministry.name,
      category: "Ministries",
      description: `${ministry.category} — ${ministry.mandate}`,
      href: `/directory?q=${encodeURIComponent(ministry.name)}`,
      externalUrl: ministry.officialWebsite,
      tags: ["ministries", ministry.category, ...ministry.keyDepartments],
    });
  }

  for (const st of STATES_AND_UTS) {
    docs.push({
      id: `state-${st.id}`,
      title: `${st.name} (${st.type})`,
      category: "States & UTs",
      description: `Capital: ${st.capital} • Region: ${st.region}. ${st.overview}`,
      href: `/states/${st.slug}`,
      externalUrl: st.officialWebsite,
      tags: ["states and union territories", st.capital, st.region, ...st.officialLanguages],
    });
  }

  for (const inst of CONSTITUTIONAL_INSTITUTIONS) {
    docs.push({
      id: `inst-${inst.id}`,
      title: inst.title,
      category: "Institutions",
      description: `${inst.branch} (${inst.constitutionalArticle}) — ${inst.summary}`,
      href: `/government#${inst.id}`,
      externalUrl: inst.officialUrl,
      tags: ["constitution", "democracy", inst.branch, inst.constitutionalArticle],
    });
  }

  for (const pub of GOVERNMENT_PUBLICATIONS) {
    docs.push({
      id: `pub-${pub.id}`,
      title: pub.title,
      category: "Publications & Portals",
      description: `${pub.publisher} (${pub.year}) — ${pub.summary}`,
      href: `/citizen-services#publications`,
      externalUrl: pub.officialUrl,
      tags: ["publications", "constitution", "national policies", pub.category],
    });
  }

  for (const portal of OFFICIAL_PORTALS) {
    docs.push({
      id: `portal-${portal.name}`,
      title: portal.name,
      category: "Publications & Portals",
      description: `${portal.category} — ${portal.description}`,
      href: `/citizen-services#portals`,
      externalUrl: portal.url,
      tags: ["official portals", portal.category],
    });
  }

  for (const item of NEWS_ITEMS) {
    docs.push({
      id: `news-${item.id}`,
      title: item.title,
      category: "News",
      description: `${item.originalSource} • ${item.summary}`,
      href: `/news/${item.slug}`,
      externalUrl: item.sourceUrl,
      tags: ["news", item.category, item.originalSource],
    });
  }

  return docs;
}

const INDEX = buildSearchIndex();

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = Math.min(prev, dp[j], dp[j - 1]) + 1;
      }
      prev = temp;
    }
  }
  return dp[n];
}

function tokenScore(queryToken: string, haystackWords: string[]): number {
  if (queryToken.length < 2) return 0;
  let best = 0;
  for (const word of haystackWords) {
    if (word === queryToken) return 10;
    if (word.startsWith(queryToken)) best = Math.max(best, 7);
    else if (word.includes(queryToken)) best = Math.max(best, 5);
    else if (queryToken.length >= 4 && Math.abs(word.length - queryToken.length) <= 2) {
      const dist = levenshtein(queryToken, word);
      if (dist <= 1) best = Math.max(best, 4);
      else if (dist === 2 && queryToken.length >= 6) best = Math.max(best, 2);
    }
  }
  return best;
}

export function searchPortal(
  query: string,
  category: SearchCategory = "All",
  limit = 30
): SearchDocument[] {
  const trimmed = query.trim().toLowerCase();
  const pool = category === "All" ? INDEX : INDEX.filter((d) => d.category === category);

  if (!trimmed) {
    return pool.slice(0, limit);
  }

  const queryTokens = trimmed.split(/\s+/).filter(Boolean);

  const scored = pool
    .map((doc) => {
      const titleWords = doc.title.toLowerCase().split(/[\s\-—,/()]+/).filter(Boolean);
      const bodyWords = `${doc.description} ${doc.tags.join(" ")}`
        .toLowerCase()
        .split(/[\s\-—,/()]+/)
        .filter(Boolean);

      let score = 0;
      if (doc.title.toLowerCase().includes(trimmed)) score += 20;
      if (doc.tags.some((t) => t.toLowerCase() === trimmed)) score += 15;

      for (const token of queryTokens) {
        const titleMatch = tokenScore(token, titleWords) * 2;
        const bodyMatch = tokenScore(token, bodyWords);
        score += Math.max(titleMatch, bodyMatch);
      }

      return { doc, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.doc);

  return scored;
}
