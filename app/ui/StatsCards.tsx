import { Package, ShoppingBag, TrendingUp, TrendingDown } from "lucide-react";
import { statCards } from "./placeholder-data";
import { StatCardData } from "../lib/types";

const iconMap = {
  products: { Icon: Package, bg: "bg-violet-100", fg: "text-violet-600" },
  sales: { Icon: ShoppingBag, bg: "bg-sky-100", fg: "text-sky-600" },
  income: { Icon: TrendingUp, bg: "bg-emerald-100", fg: "text-emerald-600" },
  expenses: { Icon: TrendingDown, bg: "bg-rose-100", fg: "text-rose-600" },
} as const;

function StatCard({ label, value, icon }: StatCardData) {
  const { Icon, bg, fg } = iconMap[icon];

  return (
    <div className="flex flex-1 items-center gap-3 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg}`}
      >
        <Icon className={`h-5 w-5 ${fg}`} strokeWidth={2} />
      </div>
      <div>
        <p className="text-xs text-zinc-400">{label}</p>
        <p className="text-lg font-semibold text-zinc-900">{value}</p>
      </div>
    </div>
  );
}

export default function StatsCards() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {statCards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}
