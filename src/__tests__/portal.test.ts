import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { STATES_AND_UTS } from "@/data/states";
import { searchPortal } from "@/data/search-index";
import { matchesStateQuery } from "@/components/interactive/InteractiveIndiaMap";
import { DICTIONARY } from "@/lib/i18n/translations";
import { NATIONAL_INDICATORS } from "@/data/indicators";
import { NEWS_ITEMS } from "@/data/news";

describe("Bharat Digital — Data Integrity & Search", () => {
  it("contains exactly 28 States and 8 Union Territories (36 total)", () => {
    const states = STATES_AND_UTS.filter((s) => s.type === "State");
    const uts = STATES_AND_UTS.filter((s) => s.type === "Union Territory");
    expect(states).toHaveLength(28);
    expect(uts).toHaveLength(8);
    expect(STATES_AND_UTS).toHaveLength(36);

    for (const item of STATES_AND_UTS) {
      expect(item.capital.length).toBeGreaterThan(0);
      expect(item.officialWebsite).toMatch(/^https:\/\//);
      expect(item.coordinates).toHaveLength(2);
      expect(item.image).toMatch(/^\/images\//);
      expect(item.areaSqKm).toBeGreaterThan(0);
      expect(item.sources.length).toBeGreaterThan(0);
      for (const src of item.sources) {
        expect(src.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("maps all 36 states and UTs 1-to-1 to verified GeoJSON administrative boundaries", () => {
    const geoPath = path.resolve(process.cwd(), "public/data/india-states.geojson");
    const geo = JSON.parse(fs.readFileSync(geoPath, "utf8")) as {
      features: { properties: { st_nm: string } }[];
    };
    const geoNames = new Set(geo.features.map((f) => f.properties.st_nm));
    expect(geoNames.size).toBe(36);

    for (const item of STATES_AND_UTS) {
      expect(geoNames.has(item.geoJsonId)).toBe(true);
    }

    expect(geoNames.has("Ladakh")).toBe(true);
    expect(geoNames.has("Jammu and Kashmir")).toBe(true);
    expect(geoNames.has("Lakshadweep")).toBe(true);
    expect(geoNames.has("Andaman and Nicobar Islands")).toBe(true);
  });

  it("supports searching states, UTs, capitals, and spelling variations", () => {
    const find = (q: string) =>
      STATES_AND_UTS.filter((s) => matchesStateQuery(s, q)).map((s) => s.id);

    expect(find("Gujrat")).toContain("gj");
    expect(find("Orissa")).toContain("od");
    expect(find("Pondicherry")).toContain("py");
    expect(find("Leh")).toContain("la");
    expect(find("J&K")).toContain("jk");
    expect(find("Gandhinagar")).toContain("gj");
  });

  it("supports typo-tolerant and category-filtered search", () => {
    const schemeResults = searchPortal("Ayushman", "Schemes");
    expect(schemeResults.length).toBeGreaterThan(0);
    expect(schemeResults[0].category).toBe("Schemes");

    // Typo tolerance ("Gujrat" -> "Gujarat")
    const typoResults = searchPortal("Gujrat", "States & UTs");
    expect(typoResults.some((r) => r.title.includes("Gujarat"))).toBe(true);
  });

  it("provides complete multilingual translations and unofficial disclaimer", () => {
    for (const locale of ["en", "hi", "gu"] as const) {
      expect(DICTIONARY[locale].brandName.length).toBeGreaterThan(0);
      expect(DICTIONARY[locale].footer.disclaimer.length).toBeGreaterThan(20);
      expect(DICTIONARY[locale].hero.headline.length).toBeGreaterThan(10);
    }
  });

  it("attributes every national indicator and news item to an authoritative source", () => {
    for (const ind of NATIONAL_INDICATORS) {
      expect(ind.value.length).toBeGreaterThan(0);
      expect(ind.unit.length).toBeGreaterThan(0);
      expect(ind.source.length).toBeGreaterThan(0);
      expect(ind.referencePeriod.length).toBeGreaterThan(0);
      expect(ind.lastUpdated.length).toBeGreaterThan(0);
    }

    for (const item of NEWS_ITEMS) {
      expect(item.originalSource.length).toBeGreaterThan(0);
      expect(item.sourceUrl).toMatch(/^https:\/\//);
      expect(item.publicationDate.length).toBeGreaterThan(0);
    }
  });
});
