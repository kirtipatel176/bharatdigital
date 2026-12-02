"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Grid, Layers, Search, X } from "lucide-react";
import {
  STATE_REGIONS,
  STATES_AND_UTS,
  type IndiaRegion,
  type StateUT,
} from "@/data/states";
import { IndiaMapCanvas } from "@/components/interactive/IndiaMapCanvas";
import { StateInfoPanel } from "@/components/interactive/StateInfoPanel";
import { Badge } from "@/components/ui/badge";

type FilterOption =
  | { kind: "all"; label: string }
  | { kind: "type"; value: "State" | "Union Territory"; label: string }
  | { kind: "region"; value: IndiaRegion; label: string };

const FILTER_OPTIONS: FilterOption[] = [
  { kind: "all", label: "All Regions" },
  { kind: "type", value: "State", label: "States (28)" },
  { kind: "type", value: "Union Territory", label: "Union Territories (8)" },
  { kind: "region", value: "North", label: "Northern India" },
  { kind: "region", value: "South", label: "Southern India" },
  { kind: "region", value: "East", label: "Eastern India" },
  { kind: "region", value: "West", label: "Western India" },
  { kind: "region", value: "Central", label: "Central India" },
  { kind: "region", value: "North-East", label: "Northeastern India" },
];

export function matchesStateQuery(st: StateUT, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (st.name.toLowerCase().includes(q)) return true;
  if (st.capital.toLowerCase().includes(q)) return true;
  if (st.region.toLowerCase().includes(q)) return true;
  if (st.aliases?.some((alias) => alias.toLowerCase().includes(q))) return true;
  return false;
}

export function InteractiveIndiaMap({
  showDirectory = true,
}: {
  showDirectory?: boolean;
}) {
  const [selectedState, setSelectedState] = useState<StateUT>(
    STATES_AND_UTS.find((s) => s.id === "gj") ?? STATES_AND_UTS[0]
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterOption>(FILTER_OPTIONS[0]);
  const [directoryView, setDirectoryView] = useState<"grid" | "regional">("grid");

  const filteredStates = useMemo(() => {
    return STATES_AND_UTS.filter((st) => {
      if (activeFilter.kind === "type" && st.type !== activeFilter.value) {
        return false;
      }
      if (activeFilter.kind === "region" && st.region !== activeFilter.value) {
        return false;
      }
      return matchesStateQuery(st, searchTerm);
    });
  }, [searchTerm, activeFilter]);

  const searchSuggestions = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return [];
    return STATES_AND_UTS.filter((st) => matchesStateQuery(st, q)).slice(0, 8);
  }, [searchTerm]);

  const matchingIds = useMemo(
    () => new Set(filteredStates.map((s) => s.id)),
    [filteredStates]
  );

  const hasActiveFilter =
    activeFilter.kind !== "all" || searchTerm.trim().length > 0;

  const handleSelectState = (st: StateUT) => {
    setSelectedState(st);
  };

  const handleSelectSearchSuggestion = (st: StateUT) => {
    setSelectedState(st);
    setSearchTerm(st.name);
    setSearchFocused(false);
  };

  const groupedByRegion = useMemo(() => {
    const groups = new Map<IndiaRegion, StateUT[]>();
    for (const reg of STATE_REGIONS) {
      const items = filteredStates.filter((s) => s.region === reg);
      if (items.length > 0) {
        groups.set(reg, items);
      }
    }
    return groups;
  }, [filteredStates]);

  return (
    <div className="flex flex-col gap-5 lg:gap-7">
      {/* Search & Filter Toolbar (Above the map on all viewports) */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input with Autocomplete */}
          <div className="relative w-full lg:max-w-md">
            <Search
              className="absolute left-3.5 top-3 h-4 w-4 text-[#86868B] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search a state or Union Territory..."
              aria-label="Search a state or Union Territory"
              className="w-full h-10 pl-10 pr-9 rounded-full border border-[#E5E7EB] bg-white text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-2.5 h-5 w-5 rounded-full flex items-center justify-center text-[#86868B] hover:bg-[#F5F5F7]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            {searchFocused && searchSuggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Matching states and union territories"
                className="absolute z-30 mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white shadow-lg py-1.5 max-h-64 overflow-y-auto"
              >
                {searchSuggestions.map((st) => (
                  <li key={st.id} role="option" aria-selected={st.id === selectedState.id}>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSelectSearchSuggestion(st)}
                      className="w-full px-3.5 py-2 text-left hover:bg-[#F7F8FA] flex items-center justify-between gap-2 text-xs"
                    >
                      <span>
                        <strong className="font-semibold text-[#1D1D1F]">
                          {st.name}
                        </strong>
                        <span className="text-[#86868B] ml-1.5">
                          • Capital: {st.capital}
                        </span>
                      </span>
                      <span className="text-[11px] text-[#0066CC] font-medium shrink-0">
                        {st.type === "Union Territory" ? "UT" : "State"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="hidden lg:block text-xs text-[#86868B]">
            Showing <strong className="text-[#1D1D1F]">{filteredStates.length}</strong> of{" "}
            <strong className="text-[#1D1D1F]">36</strong> territories (28 States &amp; 8 UTs)
          </p>
        </div>

        {/* Region & Type Filter Pills — Single-Row Horizontal Scroll on Mobile */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
          role="group"
          aria-label="Filter map and directory by region or administrative type"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = opt.label === activeFilter.label;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setActiveFilter(opt)}
                aria-pressed={isActive}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                  isActive
                    ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                    : "bg-white text-[#1D1D1F] border-[#E5E7EB] hover:border-[#0066CC] hover:text-[#0066CC]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Editorial Layout: ~65% Map / ~35% Panel on Desktop, Map then Panel on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8">
          <IndiaMapCanvas
            states={STATES_AND_UTS}
            selectedState={selectedState}
            matchingIds={matchingIds}
            hasActiveFilter={hasActiveFilter}
            onSelectState={handleSelectState}
          />
        </div>

        <div className="lg:col-span-4">
          <StateInfoPanel selectedState={selectedState} />
        </div>
      </div>

      {/* Supporting Searchable Directory: Explore States and Union Territories */}
      {showDirectory && (
        <div className="order-3 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-[#17202A]">
              Explore States and Union Territories
            </h3>
            <p className="text-xs text-[#667085] mt-1">
              Browse all 28 States and 8 Union Territories. Select any card to focus it on the map or open its full profile.
            </p>
          </div>

          <div
            className="inline-flex rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] p-1 self-start"
            role="group"
            aria-label="Directory layout view"
          >
            <button
              type="button"
              onClick={() => setDirectoryView("grid")}
              aria-pressed={directoryView === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                directoryView === "grid"
                  ? "bg-white text-[#17202A] shadow-xs"
                  : "text-[#667085] hover:text-[#17202A]"
              }`}
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              All ({filteredStates.length})
            </button>
            <button
              type="button"
              onClick={() => setDirectoryView("regional")}
              aria-pressed={directoryView === "regional"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                directoryView === "regional"
                  ? "bg-white text-[#17202A] shadow-xs"
                  : "text-[#667085] hover:text-[#17202A]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              By Region
            </button>
          </div>
        </div>

        {filteredStates.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-[#17202A]">
              No states or Union Territories match &ldquo;{searchTerm}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveFilter(FILTER_OPTIONS[0]);
              }}
              className="mt-3 text-xs font-medium text-[#174A83] hover:underline"
            >
              Reset search and filters
            </button>
          </div>
        ) : directoryView === "grid" ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStates.map((st) => (
              <DirectoryCard
                key={st.id}
                st={st}
                active={st.id === selectedState.id}
                onSelect={() => handleSelectState(st)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {Array.from(groupedByRegion.entries()).map(([region, items]) => (
              <div key={region}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#667085] mb-3">
                  {region} India ({items.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {items.map((st) => (
                    <DirectoryCard
                      key={st.id}
                      st={st}
                      active={st.id === selectedState.id}
                      onSelect={() => handleSelectState(st)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      )}
    </div>
  );
}

function DirectoryCard({
  st,
  active,
  onSelect,
}: {
  st: StateUT;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      className={`rounded-xl border transition-colors overflow-hidden flex flex-col justify-between ${
        active
          ? "border-[#000080] bg-[#EFF6FF]/40 ring-1 ring-[#000080]"
          : "border-[#E5E7EB] bg-white hover:border-[#174A83]"
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className="text-left w-full focus:outline-none"
      >
        <div className="relative h-24 w-full bg-[#F7F8FA]">
          <Image
            src={st.image}
            alt={`${st.name} representative view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            loading="lazy"
            className="object-cover object-center"
          />
        </div>
        <div className="p-3.5 pb-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#17202A] truncate">
              {st.name}
            </span>
            <Badge variant={st.type === "State" ? "navy" : "saffron"}>
              {st.type === "State" ? "State" : "UT"}
            </Badge>
          </div>
          <p className="text-xs text-[#667085] mt-1 truncate">
            Capital: {st.capital} • {st.region}
          </p>
        </div>
      </button>

      <div className="px-3.5 pb-3 pt-1 flex items-center justify-between border-t border-[#F1F5F9]">
        <button
          type="button"
          onClick={onSelect}
          className="text-[11px] font-medium text-[#667085] hover:text-[#000080]"
        >
          {active ? "Selected on map" : "Focus on map"}
        </button>
        <Link
          href={`/states/${st.slug}`}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#174A83] hover:underline"
        >
          Explore <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
