"use client";

import { PieChart as PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { topCategories, totalCategorySales } from "./placeholder-data";

export default function TopCategories() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <PieChartIcon className="h-4 w-4 text-zinc-400" />
          Top Categories
        </h2>
        <button className="text-xs font-medium text-violet-600">See All</button>
      </div>

      <div className="relative mx-auto mt-2 h-44 w-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={topCategories}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={78}
              paddingAngle={3}
              cornerRadius={6}
              stroke="none"
            >
              {topCategories.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-[11px] text-zinc-400">Total Sales</p>
          <p className="text-base font-semibold text-zinc-900">
            {totalCategorySales}
          </p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
        {topCategories.map((c) => (
          <li
            key={c.name}
            className="flex items-center justify-between text-xs text-zinc-500"
          >
            <span className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.name}
            </span>
            <span className="flex items-center gap-3">
              <span className="text-zinc-700">R{c.value.toString()}</span>
              <span className="w-8 text-right font-medium text-zinc-900">
                {c.percent}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
