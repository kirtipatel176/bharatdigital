"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  GDP_GROWTH_SERIES,
  RENEWABLE_CAPACITY_SERIES,
} from "@/data/indicators";

export function EconomyCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Real GDP Growth Rate Chart */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#174A83]">
            Macroeconomic Trajectory
          </p>
          <h3 className="text-lg font-semibold text-[#17202A] mt-1">
            Real GDP Growth Rate (% Annual)
          </h3>
          <p className="text-xs text-[#667085] mt-1">
            Source: Ministry of Statistics &amp; Programme Implementation (MoSPI) • Constant 2011–12 Prices
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={GDP_GROWTH_SERIES} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis dataKey="period" tick={{ fill: "#667085", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#667085", fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E5E7EB",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="value" name="GDP Growth (%)" fill="#000080" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Renewable / Non-Fossil Capacity Chart */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#138808]">
            Energy Transition
          </p>
          <h3 className="text-lg font-semibold text-[#17202A] mt-1">
            Non-Fossil Fuel Power Capacity (GW)
          </h3>
          <p className="text-xs text-[#667085] mt-1">
            Source: Ministry of New and Renewable Energy (MNRE) &amp; Central Electricity Authority
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={RENEWABLE_CAPACITY_SERIES} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis dataKey="period" tick={{ fill: "#667085", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#667085", fontSize: 12 }} axisLine={false} tickLine={false} unit=" GW" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E5E7EB",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                name="Capacity (GW)"
                stroke="#138808"
                fill="#138808"
                fillOpacity={0.12}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
