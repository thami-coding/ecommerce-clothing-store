import { Boxes, ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { topProducts } from "./placeholder-data";

export default function TopProducts() {
  return (
    <div className="flex-1 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <Boxes className="h-4 w-4 text-zinc-400" />
          Top Products
        </h2>
        <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
          <button className="flex items-center gap-1 hover:text-zinc-800">
            <ArrowUpDown className="h-3.5 w-3.5" /> Sort
          </button>
          <button className="flex items-center gap-1 hover:text-zinc-800">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filter
          </button>
        </div>
      </div>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-zinc-400">
              <th className="pb-2 font-medium">Product</th>
              <th className="pb-2 font-medium">Stocks</th>
              <th className="pb-2 font-medium">Price</th>
              <th className="pb-2 font-medium">Sales</th>
              <th className="pb-2 font-medium">Earnings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {topProducts.map((p) => (
              <tr key={p.id} className="text-zinc-700">
                <td className="flex items-center gap-2 py-3 font-medium text-zinc-900">
                  <span className="text-base">{p.emoji}</span>
                  {p.name}
                </td>
                <td className="py-3">{p.stock.toLocaleString()}</td>
                <td className="py-3">R{p.price.toFixed(2)}</td>
                <td className="py-3">{p.sales.toLocaleString()}</td>
                <td className="py-3 font-medium text-zinc-900">
                  R{p.earnings.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
