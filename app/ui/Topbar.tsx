"use client";

import { Bell, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>

      <div className="flex items-center gap-4">
        <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-100 hover:bg-zinc-50">
          <Bell className="h-4 w-4 text-zinc-500" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-medium text-white">
            2
          </span>
        </button>

        <button className="flex items-center gap-1.5">
          <div className="h-9 w-9 rounded-full bg-linear-to-br from-violet-300 to-indigo-400" />
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
        </button>
      </div>
    </div>
  );
}
