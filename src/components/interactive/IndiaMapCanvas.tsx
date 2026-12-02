"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { geoGraticule, geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { AlertCircle, Maximize2, Minus, Plus, RotateCcw } from "lucide-react";
import type { StateUT } from "@/data/states";

interface GeoFeatureProperties {
  st_nm: string;
  st_code: string;
}

type IndiaFeature = GeoJSON.Feature<GeoJSON.Geometry, GeoFeatureProperties>;
type IndiaFeatureCollection = GeoJSON.FeatureCollection<
  GeoJSON.Geometry,
  GeoFeatureProperties
>;

interface IndiaMapCanvasProps {
  states: StateUT[];
  selectedState: StateUT;
  matchingIds: Set<string>;
  hasActiveFilter: boolean;
  onSelectState: (state: StateUT) => void;
}

const SVG_WIDTH = 800;
const SVG_HEIGHT = 860;
const SMALL_TERRITORY_IDS = new Set(["ch", "dl", "py", "dn", "ga", "sk", "ld"]);

export function IndiaMapCanvas({
  states,
  selectedState,
  matchingIds,
  hasActiveFilter,
  onSelectState,
}: IndiaMapCanvasProps) {
  const [geoData, setGeoData] = useState<IndiaFeatureCollection | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<StateUT | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/data/india-states.geojson")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load geographic boundaries (${res.status})`);
        }
        return res.json() as Promise<IndiaFeatureCollection>;
      })
      .then((data) => {
        if (!cancelled) {
          setGeoData(data);
          setLoadError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(
            err instanceof Error
              ? err.message
              : "Unable to load India boundary dataset."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const stateByGeoName = useMemo(() => {
    const map = new Map<string, StateUT>();
    for (const st of states) {
      map.set(st.geoJsonId, st);
    }
    return map;
  }, [states]);

  // Main projection fitted to the complete extent of India (including Ladakh, J&K, Arunachal, Gujarat, Islands)
  const { pathGenerator, projection, graticulePath, featurePaths, lakshadweepInset, andamanInset } =
    useMemo(() => {
      if (!geoData) {
        return {
          pathGenerator: null,
          projection: null,
          graticulePath: "",
          featurePaths: [],
          lakshadweepInset: null,
          andamanInset: null,
        };
      }

      const proj = geoMercator().fitExtent(
        [
          [28, 22],
          [SVG_WIDTH - 28, SVG_HEIGHT - 28],
        ],
        geoData as GeoPermissibleObjects
      );
      const pathGen = geoPath(proj);
      const graticule = pathGen(geoGraticule().step([6, 6])()) ?? "";

      const paths = geoData.features.map((feature: IndiaFeature) => {
        const st = stateByGeoName.get(feature.properties.st_nm) ?? null;
        const d = pathGen(feature as GeoPermissibleObjects) ?? "";
        const centroid = pathGen.centroid(feature as GeoPermissibleObjects);
        return {
          feature,
          state: st,
          d,
          centroid:
            Number.isFinite(centroid[0]) && Number.isFinite(centroid[1])
              ? (centroid as [number, number])
              : null,
        };
      });

      const buildInset = (geoName: string, boxSize: number) => {
        const feat = geoData.features.find(
          (f) => f.properties.st_nm === geoName
        );
        if (!feat) return null;
        const insetProj = geoMercator().fitExtent(
          [
            [12, 12],
            [boxSize - 12, boxSize - 12],
          ],
          feat as GeoPermissibleObjects
        );
        const insetPath = geoPath(insetProj)(feat as GeoPermissibleObjects) ?? "";
        const st = stateByGeoName.get(geoName) ?? null;
        return { d: insetPath, state: st, boxSize };
      };

      return {
        pathGenerator: pathGen,
        projection: proj,
        graticulePath: graticule,
        featurePaths: paths,
        lakshadweepInset: buildInset("Lakshadweep", 104),
        andamanInset: buildInset("Andaman and Nicobar Islands", 104),
      };
    }, [geoData, stateByGeoName]);

  const handleZoomIn = () => setZoom((z) => Math.min(3.5, Number((z + 0.4).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.4).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (zoom <= 1) return;
    if ((e.target as HTMLElement).closest("[data-region-interactive='true']")) {
      return;
    }
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = (e.clientX - dragStartRef.current.x) / zoom;
    const dy = (e.clientY - dragStartRef.current.y) / zoom;
    setPan({
      x: Math.max(-260, Math.min(260, dragStartRef.current.panX + dx)),
      y: Math.max(-260, Math.min(260, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleKeySelect = (
    e: React.KeyboardEvent,
    st: StateUT | null
  ) => {
    if (!st) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectState(st);
    }
  };

  // Compute SVG transform centered around the SVG midpoint
  const mapTransform = `translate(${SVG_WIDTH / 2 + pan.x * zoom}, ${
    SVG_HEIGHT / 2 + pan.y * zoom
  }) scale(${zoom}) translate(${-SVG_WIDTH / 2}, ${-SVG_HEIGHT / 2})`;

  const selectedProjectionCoords = useMemo(() => {
    if (!projection) return null;
    const pt = projection(selectedState.coordinates);
    return pt ? (pt as [number, number]) : null;
  }, [projection, selectedState.coordinates]);

  return (
    <div className="relative rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] overflow-hidden">
      {/* Top Status Bar: Legend & Live Hover Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white/90 backdrop-blur-sm border-b border-[#E5E7EB]">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#17202A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#000080]" aria-hidden="true" />
            28 States
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#17202A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF9933]" aria-hidden="true" />
            8 Union Territories
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#667085]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#DBEAFE] border border-[#000080]" aria-hidden="true" />
            Selected
          </span>
        </div>

        <div
          className="text-xs font-medium text-[#17202A] min-h-[20px] flex items-center"
          aria-live="polite"
        >
          {hoveredState ? (
            <span className="inline-flex items-center gap-1.5 text-[#000080]">
              <span className="font-semibold">{hoveredState.name}</span>
              <span className="text-[#667085]">• Capital: {hoveredState.capital}</span>
            </span>
          ) : (
            <span className="text-[#667085]">
              Selected: <strong className="text-[#17202A]">{selectedState.name}</strong> ({selectedState.capital})
            </span>
          )}
        </div>
      </div>

      {/* Map Viewport */}
      <div className="relative w-full bg-[#F7F8FA]">
        {!geoData && !loadError && (
          <div
            className="flex flex-col items-center justify-center min-h-[460px] lg:min-h-[620px] gap-3 text-sm text-[#667085]"
            role="status"
          >
            <div className="h-8 w-8 rounded-full border-2 border-[#E5E7EB] border-t-[#000080] animate-spin" />
            <p>Loading India administrative boundaries…</p>
          </div>
        )}

        {loadError && (
          <div
            className="flex flex-col items-center justify-center min-h-[420px] p-8 text-center gap-3"
            role="alert"
          >
            <AlertCircle className="h-8 w-8 text-[#174A83]" aria-hidden="true" />
            <p className="text-sm font-medium text-[#17202A]">
              Geographic boundary layer could not be loaded.
            </p>
            <p className="text-xs text-[#667085] max-w-md">
              {loadError}. You can still explore all 28 States and 8 Union Territories using the searchable directory below.
            </p>
          </div>
        )}

        {geoData && pathGenerator && (
          <div className="relative w-full">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              preserveAspectRatio="xMidYMid meet"
              role="region"
              aria-label="Interactive administrative map of India showing all 28 States and 8 Union Territories including Jammu and Kashmir, Ladakh, Lakshadweep, and Andaman and Nicobar Islands"
              className={`w-full h-auto max-h-[700px] block select-none ${
                zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <title>Map of India — 28 States and 8 Union Territories</title>
              <desc>
                Complete administrative boundary map of India from Ladakh and Jammu and Kashmir in the north to Tamil Nadu, Lakshadweep, and Andaman and Nicobar Islands in the south, and Gujarat in the west to Arunachal Pradesh in the east.
              </desc>

              {/* Soft Ocean / Background Canvas */}
              <rect
                x={0}
                y={0}
                width={SVG_WIDTH}
                height={SVG_HEIGHT}
                fill="#F8FAFC"
              />

              <g
                transform={mapTransform}
                style={{ transition: isDragging ? "none" : "transform 220ms ease-out" }}
              >
                {/* Subtle Cartographic Graticule Hairlines */}
                {graticulePath && (
                  <path
                    d={graticulePath}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeOpacity={0.65}
                    strokeWidth={0.6}
                    vectorEffect="non-scaling-stroke"
                    className="pointer-events-none"
                  />
                )}
                {/* State & UT Polygons */}
                {featurePaths.map(({ feature, state: st, d }) => {
                  const isSelected = st?.id === selectedState.id;
                  const isHovered = st?.id === hoveredState?.id;
                  const isDimmed =
                    hasActiveFilter && st ? !matchingIds.has(st.id) : false;

                  let fill = "#FFFFFF";
                  if (isSelected) fill = "#DBEAFE";
                  else if (isHovered) fill = "#EFF6FF";
                  else if (isDimmed) fill = "#F1F5F9";

                  const stroke = isSelected
                    ? "#000080"
                    : isHovered
                    ? "#174A83"
                    : "#94A3B8";

                  const strokeWidth = isSelected ? 1.8 : isHovered ? 1.3 : 0.75;

                  return (
                    <path
                      key={feature.properties.st_nm}
                      d={d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      vectorEffect="non-scaling-stroke"
                      strokeLinejoin="round"
                      opacity={isDimmed && !isSelected ? 0.55 : 1}
                      data-region-interactive="true"
                      role={st ? "button" : undefined}
                      tabIndex={st ? 0 : undefined}
                      aria-label={
                        st
                          ? `${st.name}, ${st.type}, Capital: ${st.capital}`
                          : feature.properties.st_nm
                      }
                      aria-pressed={st ? isSelected : undefined}
                      className="outline-none transition-colors duration-150 cursor-pointer focus-visible:stroke-[#000080] focus-visible:stroke-[2.2]"
                      onMouseEnter={() => st && setHoveredState(st)}
                      onMouseLeave={() => setHoveredState(null)}
                      onClick={() => st && onSelectState(st)}
                      onKeyDown={(e) => handleKeySelect(e, st)}
                    />
                  );
                })}

                {/* Clickable Markers for Small Territories (always easy to tap/click) */}
                {projection &&
                  states
                    .filter((st) => SMALL_TERRITORY_IDS.has(st.id))
                    .map((st) => {
                      const pt = projection(st.coordinates);
                      if (!pt) return null;
                      const isSelected = st.id === selectedState.id;
                      const isUT = st.type === "Union Territory";
                      return (
                        <g
                          key={`marker-${st.id}`}
                          transform={`translate(${pt[0]}, ${pt[1]})`}
                          data-region-interactive="true"
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${st.name} (${st.type}), Capital: ${st.capital}`}
                          aria-pressed={isSelected}
                          className="cursor-pointer outline-none"
                          onMouseEnter={() => setHoveredState(st)}
                          onMouseLeave={() => setHoveredState(null)}
                          onClick={() => onSelectState(st)}
                          onKeyDown={(e) => handleKeySelect(e, st)}
                        >
                          <circle r={10 / zoom} fill="transparent" />
                          {isSelected && (
                            <circle
                              r={7.5 / zoom}
                              fill="none"
                              stroke="#000080"
                              strokeWidth={1.5 / zoom}
                            />
                          )}
                          <circle
                            r={(isSelected ? 4.5 : 3.6) / zoom}
                            fill={isUT ? "#FF9933" : "#000080"}
                            stroke="#FFFFFF"
                            strokeWidth={1.2 / zoom}
                          />
                          {st.id === "ld" && (
                            <text
                              x={-8 / zoom}
                              y={12 / zoom}
                              textAnchor="end"
                              fontSize={8.5 / zoom}
                              fontWeight={isSelected ? 700 : 500}
                              fill={isSelected ? "#000080" : "#475569"}
                              className="pointer-events-none select-none"
                            >
                              Lakshadweep
                            </text>
                          )}
                        </g>
                      );
                    })}

                {/* Selected Capital / Territory Pin Indicator */}
                {selectedProjectionCoords && (
                  <g
                    transform={`translate(${selectedProjectionCoords[0]}, ${selectedProjectionCoords[1]})`}
                    className="pointer-events-none"
                  >
                    <circle
                      r={6.5 / zoom}
                      fill="#000080"
                      fillOpacity={0.14}
                      stroke="#000080"
                      strokeWidth={1.2 / zoom}
                    />
                    <circle
                      r={2.8 / zoom}
                      fill="#000080"
                      stroke="#FFFFFF"
                      strokeWidth={1 / zoom}
                    />
                  </g>
                )}

                {/* Minimal Editorial Labels for Major / Key Regions at Default View */}
                {featurePaths.map(({ state: st, centroid }) => {
                  if (!st || !centroid) return null;
                  const showLabel =
                    zoom >= 1.6 ||
                    [
                      "la",
                      "jk",
                      "rj",
                      "mp",
                      "mh",
                      "up",
                      "gj",
                      "ka",
                      "ap",
                      "tn",
                      "od",
                      "wb",
                      "br",
                      "as",
                      "ar",
                    ].includes(st.id);
                  if (!showLabel) return null;

                  const isSelected = st.id === selectedState.id;
                  const shortName =
                    st.id === "ar"
                      ? "Arunachal Pr."
                      : st.id === "jk"
                      ? "J & K"
                      : st.name;

                  return (
                    <text
                      key={`label-${st.id}`}
                      x={centroid[0]}
                      y={centroid[1]}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={9.5 / zoom}
                      fontWeight={isSelected ? 700 : 500}
                      fill={isSelected ? "#000080" : "#475569"}
                      className="pointer-events-none select-none"
                    >
                      {shortName}
                    </text>
                  );
                })}
              </g>
            </svg>

            {/* Zoom Controls (Top Right) */}
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-1 rounded-xl border border-[#E5E7EB] bg-white/95 backdrop-blur-sm p-1 shadow-sm">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in map"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-[#17202A] hover:bg-[#F7F8FA] transition-colors"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                aria-label="Zoom out map"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-[#17202A] hover:bg-[#F7F8FA] disabled:opacity-40 transition-colors"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset map view to full India extent"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-[#17202A] hover:bg-[#F7F8FA] transition-colors"
              >
                {zoom > 1 ? (
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Island Locator Insets Bar (Dedicated Strip — Never Overlaps Kerala or Mainland) */}
            {(lakshadweepInset?.state || andamanInset?.state) && (
              <div className="grid grid-cols-2 gap-2.5 px-3 py-2.5 bg-white border-t border-[#E5E7EB]">
                {lakshadweepInset && lakshadweepInset.state && (
                  <button
                    type="button"
                    onClick={() => onSelectState(lakshadweepInset.state!)}
                    aria-label={`Lakshadweep Island Locator Inset — Capital: ${lakshadweepInset.state.capital}`}
                    aria-pressed={selectedState.id === lakshadweepInset.state.id}
                    className={`flex items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                      selectedState.id === lakshadweepInset.state.id
                        ? "border-[#000080] bg-[#EFF6FF]/50 ring-1 ring-[#000080]"
                        : "border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#0066CC]"
                    }`}
                  >
                    <svg
                      viewBox={`0 0 ${lakshadweepInset.boxSize} ${lakshadweepInset.boxSize}`}
                      aria-hidden="true"
                      className="w-11 h-10 shrink-0 bg-white rounded-md border border-[#E5E7EB]"
                    >
                      <path
                        d={lakshadweepInset.d}
                        fill={
                          selectedState.id === lakshadweepInset.state.id
                            ? "#DBEAFE"
                            : "#F8FAFC"
                        }
                        stroke="#000080"
                        strokeWidth={2}
                      />
                      <circle cx={52} cy={52} r={5} fill="#FF9933" stroke="#FFFFFF" strokeWidth={1.5} />
                    </svg>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#1D1D1F] truncate">
                        Lakshadweep
                      </span>
                      <span className="block text-[10px] text-[#86868B] truncate">
                        Inset • {lakshadweepInset.state.capital}
                      </span>
                    </div>
                  </button>
                )}

                {andamanInset && andamanInset.state && (
                  <button
                    type="button"
                    onClick={() => onSelectState(andamanInset.state!)}
                    aria-label={`Andaman and Nicobar Islands Locator Inset — Capital: ${andamanInset.state.capital}`}
                    aria-pressed={selectedState.id === andamanInset.state.id}
                    className={`flex items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                      selectedState.id === andamanInset.state.id
                        ? "border-[#000080] bg-[#EFF6FF]/50 ring-1 ring-[#000080]"
                        : "border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#0066CC]"
                    }`}
                  >
                    <svg
                      viewBox={`0 0 ${andamanInset.boxSize} ${andamanInset.boxSize}`}
                      aria-hidden="true"
                      className="w-11 h-10 shrink-0 bg-white rounded-md border border-[#E5E7EB]"
                    >
                      <path
                        d={andamanInset.d}
                        fill={
                          selectedState.id === andamanInset.state.id
                            ? "#DBEAFE"
                            : "#F8FAFC"
                        }
                        stroke="#000080"
                        strokeWidth={1.5}
                      />
                    </svg>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#1D1D1F] truncate">
                        Andaman &amp; Nicobar
                      </span>
                      <span className="block text-[10px] text-[#86868B] truncate">
                        Inset • {andamanInset.state.capital}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
