"use client";

import { BarChart3 } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { revenueData } from "./placeholder-data";

const ranges = ["Monthly", "Quarterly", "Yearly"] as const;

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl bg-zinc-900 px-3 py-2 text-xs text-white shadow-lg">
      <p className="mb-1 font-medium">{label}</p>
      <p className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
        One-Time Revenue{" "}
        <span className="font-semibold">
          R{payload[0].value.toLocaleString()}
        </span>
      </p>
      <p className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-200" />
        Recurring Revenue{" "}
        <span className="font-semibold">
          R{payload[1].value.toLocaleString()}
        </span>
      </p>
    </div>
  );
}

export default function SalesRevenueChart() {
  const [range, setRange] = useState<(typeof ranges)[number]>("Monthly");

  return (
    <div className="flex-1 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <BarChart3 className="h-4 w-4 text-zinc-400" />
          Sales Revenue
        </h2>
        <div className="flex gap-1 rounded-lg bg-zinc-50 p-1 text-xs">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                range === r
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-600"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-4 text-xs text-zinc-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-600" /> One-Time
          Revenue
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-200" /> Recurring
          Revenue
        </span>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueData} barGap={2} barCategoryGap={20}>
            <CartesianGrid vertical={false} stroke="#F1F1F4" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#A1A1AA", fontSize: 12 }}
            />
            <Tooltip cursor={{ fill: "#F5F3FF" }} content={<CustomTooltip />} />
            <Bar
              dataKey="oneTime"
              stackId="a"
              fill="#6C4CE0"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="recurring"
              stackId="a"
              fill="#D9CCFB"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
