"use client";

import React, { useEffect, useMemo, useState } from "react";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { ExternalLink, MapPin } from "lucide-react";
import {
  INDIA_MARKER,
  PARTNERSHIP_MARKERS,
  WORLD_REGIONS,
  type PartnershipMarker,
  type WorldRegionData,
  type WorldRegionId,
} from "@/data/world-diplomacy";

const MAP_WIDTH = 960;
const MAP_HEIGHT = 500;

interface WorldTopology extends Topology {
  objects: {
    countries: GeometryCollection;
    land?: GeometryCollection;
  };
}

export function WorldPresenceMap() {
  const [topology, setTopology] = useState<WorldTopology | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<WorldRegionId>("asia");
  const [hoveredMarker, setHoveredMarker] = useState<PartnershipMarker | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/world-110m.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load world map (${res.status})`);
        return res.json() as Promise<WorldTopology>;
      })
      .then((data) => {
        if (!cancelled) {
          setTopology(data);
          setLoadError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(
            err instanceof Error ? err.message : "Unable to load world map data."
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedRegion: WorldRegionData = useMemo(
    () => WORLD_REGIONS.find((r) => r.id === selectedRegionId) ?? WORLD_REGIONS[0],
    [selectedRegionId]
  );

  const regionMarkers = useMemo(
    () => PARTNERSHIP_MARKERS.filter((m) => m.regionId === selectedRegionId),
    [selectedRegionId]
  );

  const { projection, pathGen, countries, graticulePath, spherePath } = useMemo(() => {
    const proj = geoNaturalEarth1()
      .scale(175)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 16]);
    const path = geoPath(proj);
    const grat = path(geoGraticule10()) ?? "";
    const sphere = path({ type: "Sphere" }) ?? "";

    if (!topology) {
      return {
        projection: proj,
        pathGen: path,
        countries: [] as GeoJSON.Feature[],
        graticulePath: grat,
        spherePath: sphere,
      };
    }

    const fc = feature(topology, topology.objects.countries) as unknown as GeoJSON.FeatureCollection;
    // Exclude Antarctica (010) for a balanced diplomatic projection
    const filtered = fc.features.filter((f) => String(f.id) !== "010");
    return {
      projection: proj,
      pathGen: path,
      countries: filtered,
      graticulePath: grat,
      spherePath: sphere,
    };
  }, [topology]);

  const indiaXY = projection(INDIA_MARKER.coordinates);

  return (
    <div className="space-y-6">
      {/* Region Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select world region"
        className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {WORLD_REGIONS.map((region) => {
          const isActive = region.id === selectedRegionId;
          return (
            <button
              key={region.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedRegionId(region.id);
                setHoveredMarker(null);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                isActive
                  ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                  : "bg-white text-[#1D1D1F] border-[#E5E7EB] hover:bg-[#F5F5F7]"
              }`}
            >
              {region.name}
            </button>
          );
        })}
      </div>

      {/* Map + Information Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Cartographic Map Canvas */}
        <div className="lg:col-span-8 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 sm:p-5 flex flex-col justify-between relative overflow-hidden">
          {loadError ? (
            <div className="flex items-center justify-center min-h-[300px] text-sm text-[#86868B]">
              {loadError}
            </div>
          ) : !topology ? (
            <div className="min-h-[300px] sm:min-h-[400px] flex items-center justify-center text-sm text-[#86868B]">
              Loading cartographic projection…
            </div>
          ) : (
            <div className="relative w-full">
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                role="img"
                aria-label={`World map highlighting India and diplomatic partnership hubs in ${selectedRegion.name}`}
                className="w-full h-auto block select-none"
              >
                {/* Ocean Sphere */}
                <path
                  d={spherePath}
                  fill="#F1F5F9"
                  stroke="#CBD5E1"
                  strokeWidth={1}
                />

                {/* Latitude / Longitude Graticule */}
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={0.55}
                />

                {/* Countries */}
                <g>
                  {countries.map((country, index) => {
                    const isIndia = String(country.id) === "356";
                    const d = pathGen(country) ?? "";
                    return (
                      <path
                        key={country.id ?? index}
                        d={d}
                        fill={isIndia ? "#FF9933" : "#FFFFFF"}
                        fillOpacity={isIndia ? 0.88 : 1}
                        stroke={isIndia ? "#B45309" : "#CBD5E1"}
                        strokeWidth={isIndia ? 0.9 : 0.55}
                      />
                    );
                  })}
                </g>

                {/* Geodesic Connection Arcs from New Delhi to Selected Region Hubs */}
                <g>
                  {regionMarkers.map((marker) => {
                    const arcPath =
                      pathGen({
                        type: "LineString",
                        coordinates: [INDIA_MARKER.coordinates, marker.coordinates],
                      }) ?? "";
                    return (
                      <path
                        key={`arc-${marker.id}`}
                        d={arcPath}
                        fill="none"
                        stroke="#000080"
                        strokeOpacity={0.28}
                        strokeWidth={1.15}
                        strokeDasharray="3 3"
                      />
                    );
                  })}
                </g>

                {/* Clickable Region Labels on Map */}
                <g>
                  {WORLD_REGIONS.map((region) => {
                    const pos = projection(region.center);
                    if (!pos) return null;
                    const isActive = region.id === selectedRegionId;
                    return (
                      <g
                        key={`label-${region.id}`}
                        transform={`translate(${pos[0]}, ${pos[1]})`}
                        onClick={() => {
                          setSelectedRegionId(region.id);
                          setHoveredMarker(null);
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          x={-44}
                          y={-11}
                          width={88}
                          height={22}
                          rx={11}
                          fill={isActive ? "#1D1D1F" : "#FFFFFF"}
                          fillOpacity={isActive ? 0.9 : 0.85}
                          stroke={isActive ? "#1D1D1F" : "#CBD5E1"}
                          strokeWidth={0.8}
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={9.5}
                          fontWeight={600}
                          fill={isActive ? "#FFFFFF" : "#1D1D1F"}
                        >
                          {region.name}
                        </text>
                      </g>
                    );
                  })}
                </g>

                {/* India Origin Marker */}
                {indiaXY && (
                  <g transform={`translate(${indiaXY[0]}, ${indiaXY[1]})`}>
                    <circle r={6.5} fill="#FF9933" fillOpacity={0.25} />
                    <circle
                      r={3.5}
                      fill="#FF9933"
                      stroke="#FFFFFF"
                      strokeWidth={1.2}
                    />
                  </g>
                )}

                {/* Partnership Markers */}
                <g>
                  {PARTNERSHIP_MARKERS.map((marker) => {
                    const pos = projection(marker.coordinates);
                    if (!pos) return null;
                    const isInRegion = marker.regionId === selectedRegionId;
                    const isHovered = hoveredMarker?.id === marker.id;

                    return (
                      <g
                        key={marker.id}
                        transform={`translate(${pos[0]}, ${pos[1]})`}
                        onClick={() => {
                          setSelectedRegionId(marker.regionId);
                          setHoveredMarker(marker);
                        }}
                        onMouseEnter={() => setHoveredMarker(marker)}
                        onMouseLeave={() => setHoveredMarker(null)}
                        className="cursor-pointer"
                      >
                        {isInRegion && (
                          <circle
                            r={isHovered ? 9 : 7}
                            fill="#000080"
                            fillOpacity={0.14}
                          />
                        )}
                        <circle
                          r={isInRegion ? 4 : 2.75}
                          fill={isInRegion ? "#000080" : "#64748B"}
                          stroke="#FFFFFF"
                          strokeWidth={1.1}
                        />
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Map Legend & Hover Readout */}
              <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 text-xs text-[#86868B]">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF9933] inline-block" />
                    <span className="text-[#1D1D1F] font-medium">India</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#000080] inline-block" />
                    <span>Diplomatic &amp; Partnership Hubs</span>
                  </span>
                </div>
                <span className="text-[#1D1D1F] font-medium">
                  {hoveredMarker
                    ? `${hoveredMarker.city}, ${hoveredMarker.country} — ${hoveredMarker.missionType}`
                    : "Natural Earth Projection · Click a region or marker"}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Region Information Panel */}
        <aside
          aria-live="polite"
          className="lg:col-span-4 rounded-xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0071E3]">
              Regional Engagement
            </p>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              {selectedRegion.name}
            </h3>
            <p className="mt-3 text-sm text-[#86868B] leading-relaxed">
              {selectedRegion.summary}
            </p>

            <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F]">
                Diplomatic Presence
              </p>
              <p className="mt-1.5 text-xs text-[#86868B] leading-relaxed">
                {selectedRegion.diplomaticScope}
              </p>
            </div>

            <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F] mb-2.5">
                Key Multilateral &amp; Bilateral Frameworks
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedRegion.keyFrameworks.map((fw) => (
                  <span
                    key={fw}
                    className="rounded-md border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F]"
                  >
                    {fw}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D1D1F] mb-2.5">
                Key Mission Hubs in {selectedRegion.name}
              </p>
              <ul className="space-y-2">
                {regionMarkers.map((marker) => (
                  <li
                    key={marker.id}
                    className="flex items-start gap-2 text-xs text-[#1D1D1F]"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 text-[#000080] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold">{marker.city}</span>{" "}
                      <span className="text-[#86868B]">· {marker.missionType}</span>
                      <p className="text-[11px] text-[#86868B]">{marker.focus}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2 text-[11px] text-[#86868B]">
            <span className="truncate">{selectedRegion.source}</span>
            <a
              href={selectedRegion.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#0066CC] hover:underline font-medium shrink-0"
            >
              <span>MEA</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
