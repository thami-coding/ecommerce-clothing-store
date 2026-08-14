"use client";

import { useState } from "react";
import {
  LayoutGrid,
  Package,
  ShoppingCart,
  BarChart3,
  Users,
  FileText,
  Store,
  CreditCard,
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Moon,
} from "lucide-react";

const mainLinks = [
  { label: "Dashboard", icon: LayoutGrid, active: true },
  { label: "Products", icon: Package },
  {
    label: "Orders",
    icon: ShoppingCart,
    children: ["All Orders", "Returns", "Order Tracking"],
  },
  { label: "Sales", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Reports", icon: FileText },
];

const settingsLinks = [
  { label: "Marketplace Sync", icon: Store },
  { label: "Payment Gateways", icon: CreditCard },
  { label: "Settings", icon: Settings },
  { label: "Help Center", icon: HelpCircle },
];

export default function Sidebar() {
  const [ordersOpen, setOrdersOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col justify-between border-r border-zinc-100 bg-white px-4 py-5">
      <div>
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">
            T
          </div>
          <span className="text-lg font-semibold text-zinc-900">Threaded</span>
        </div>

        <button className="mt-6 flex w-full items-center justify-between rounded-xl bg-zinc-900 px-3 py-2.5 text-sm font-medium text-white">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Username
          </span>
          <ChevronDown className="h-4 w-4 opacity-70" />
        </button>

        <p className="mb-2 mt-6 px-2 text-[11px] font-semibold tracking-wider text-zinc-400">
          MAIN
        </p>
        <nav className="flex flex-col gap-0.5">
          {mainLinks.map((link) => {
            const Icon = link.icon;
            const hasChildren = "children" in link && link.children;
            return (
              <div key={link.label}>
                <button
                  onClick={() => hasChildren && setOrdersOpen((v) => !v)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    link.active
                      ? "bg-violet-50 font-medium text-violet-700"
                      : "text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                    {link.label}
                  </span>
                  {hasChildren &&
                    (ordersOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                    ))}
                </button>
                {hasChildren && ordersOpen && (
                  <div className="ml-[1.65rem] mt-0.5 flex flex-col gap-0.5 border-l border-zinc-100 pl-4">
                    {link.children!.map((child) => (
                      <button
                        key={child}
                        className="rounded-lg px-2 py-1.5 text-left text-sm text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <p className="mb-2 mt-6 px-2 text-[11px] font-semibold tracking-wider text-zinc-400">
          SETTINGS
        </p>
        <nav className="flex flex-col gap-0.5">
          {settingsLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50"
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
                {link.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setDarkMode((v) => !v)}
          className="mt-4 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50"
        >
          <span className="flex items-center gap-2.5">
            <Moon className="h-4 w-4" strokeWidth={2} />
            Dark Mode
          </span>
          <span
            className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
              darkMode ? "bg-violet-600" : "bg-zinc-200"
            }`}
          >
            <span
              className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
                darkMode ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>
    </aside>
  );
}
