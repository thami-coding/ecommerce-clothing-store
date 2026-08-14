import { Activity, PackageX, Tag, RefreshCw } from "lucide-react";
import { recentActivity } from "./placeholder-data";
import { ActivityItem } from "../lib/types";

const iconMap = {
  order: { Icon: Activity, bg: "bg-blue-50", fg: "text-blue-500" },
  alert: { Icon: PackageX, bg: "bg-rose-50", fg: "text-rose-500" },
  campaign: { Icon: Tag, bg: "bg-violet-50", fg: "text-violet-500" },
  system: { Icon: RefreshCw, bg: "bg-emerald-50", fg: "text-emerald-500" },
} as const;

const tagStyles = {
  blue: "bg-blue-50 text-blue-600",
  red: "bg-rose-50 text-rose-600",
  purple: "bg-violet-50 text-violet-600",
  green: "bg-emerald-50 text-emerald-600",
} as const;

function Row({ icon, title, subtitle, tag, tagColor }: ActivityItem) {
  const { Icon, bg, fg } = iconMap[icon];
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full ${bg}`}
        >
          <Icon className={`h-4 w-4 ${fg}`} strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-900">{title}</p>
          <p className="text-xs text-zinc-400">{subtitle}</p>
        </div>
      </div>
      <span
        className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${tagStyles[tagColor]}`}
      >
        {tag}
      </span>
    </div>
  );
}

export default function RecentActivity() {
  return (
    <div className="flex-1 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <Activity className="h-4 w-4 text-zinc-400" />
          Recent Activity
        </h2>
        <button className="text-xs font-medium text-violet-600">See All</button>
      </div>
      <div className="mt-1 divide-y divide-zinc-50">
        {recentActivity.map((item) => (
          <Row key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
