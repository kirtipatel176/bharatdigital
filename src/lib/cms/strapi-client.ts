import { NEWS_ITEMS, type NewsItem } from "@/data/news";
import { GOVERNMENT_SCHEMES, type GovernmentScheme } from "@/data/schemes";
import { STATES_AND_UTS, type StateUT } from "@/data/states";

export type EditorialWorkflowStage =
  | "draft"
  | "fact_check"
  | "review"
  | "approved"
  | "published";

export interface CMSMetadata {
  source: "strapi" | "verified-seed";
  workflowStage: EditorialWorkflowStage;
  lastVerifiedAt: string;
}

const STRAPI_URL = process.env.STRAPI_API_URL;
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

async function fetchStrapi<T>(endpoint: string): Promise<T | null> {
  if (!STRAPI_URL) return null;
  try {
    const res = await fetch(`${STRAPI_URL.replace(/\/$/, "")}/api/${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      },
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getNewsContent(): Promise<{ items: NewsItem[]; meta: CMSMetadata }> {
  const remote = await fetchStrapi<{ data: NewsItem[] }>("news-items?populate=*");
  if (remote?.data?.length) {
    return {
      items: remote.data,
      meta: { source: "strapi", workflowStage: "published", lastVerifiedAt: new Date().toISOString() },
    };
  }
  return {
    items: NEWS_ITEMS,
    meta: { source: "verified-seed", workflowStage: "published", lastVerifiedAt: "2026-12-01" },
  };
}

export async function getSchemesContent(): Promise<{ items: GovernmentScheme[]; meta: CMSMetadata }> {
  const remote = await fetchStrapi<{ data: GovernmentScheme[] }>("government-schemes?populate=*");
  if (remote?.data?.length) {
    return {
      items: remote.data,
      meta: { source: "strapi", workflowStage: "published", lastVerifiedAt: new Date().toISOString() },
    };
  }
  return {
    items: GOVERNMENT_SCHEMES,
    meta: { source: "verified-seed", workflowStage: "published", lastVerifiedAt: "2026-12-01" },
  };
}

export async function getStatesContent(): Promise<{ items: StateUT[]; meta: CMSMetadata }> {
  const remote = await fetchStrapi<{ data: StateUT[] }>("states-and-uts?populate=*");
  if (remote?.data?.length) {
    return {
      items: remote.data,
      meta: { source: "strapi", workflowStage: "published", lastVerifiedAt: new Date().toISOString() },
    };
  }
  return {
    items: STATES_AND_UTS,
    meta: { source: "verified-seed", workflowStage: "published", lastVerifiedAt: "2026-12-01" },
  };
}
