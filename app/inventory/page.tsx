import { AlertTriangle, Package } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { INVENTORY } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";

export default function InventoryPage() {
  const low = INVENTORY.filter((p) => p.inStock <= p.reorderLevel);
  const stockValue = INVENTORY.reduce((s, p) => s + p.inStock * p.unitCost, 0);
  const rows = [...INVENTORY].sort(
    (a, b) => a.inStock - a.reorderLevel - (b.inStock - b.reorderLevel),
  );

  return (
    <AppShell
      title="Inventory"
      subtitle={`${INVENTORY.length} parts tracked`}
    >
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Parts SKUs"
          value={String(INVENTORY.length)}
          icon={Package}
        />
        <KpiCard
          label="Low / Reorder"
          value={String(low.length)}
          icon={AlertTriangle}
          hint="at or below level"
        />
        <KpiCard
          label="Stock Value"
          value={formatCurrency(stockValue)}
          icon={Package}
        />
      </div>

      {low.length > 0 && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <span className="font-semibold">{low.length} parts</span> are at or
            below their reorder level:{" "}
            {low.map((p) => p.name).join(", ")}.
          </p>
        </div>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Part</th>
                <th className="px-5 py-3 font-medium">Part #</th>
                <th className="px-5 py-3 text-right font-medium">In Stock</th>
                <th className="px-5 py-3 text-right font-medium">Reorder At</th>
                <th className="px-5 py-3 font-medium">Supplier</th>
                <th className="px-5 py-3 text-right font-medium">Unit Cost</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const isLow = p.inStock <= p.reorderLevel;
                return (
                  <tr
                    key={p.id}
                    className={cn(
                      "border-b border-steel-800 last:border-0 transition-colors hover:bg-steel-800/40",
                      isLow && "bg-red-500/[0.04]",
                    )}
                  >
                    <td className="px-5 py-3.5 font-medium text-white">
                      {p.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-zinc-500">
                      {p.partNo}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span
                        className={cn(
                          "inline-flex min-w-[2.5rem] justify-center rounded-md px-2 py-0.5 font-medium",
                          isLow
                            ? "bg-red-500/15 text-red-300"
                            : "text-zinc-200",
                        )}
                      >
                        {p.inStock}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-zinc-400">
                      {p.reorderLevel}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-300">
                      {p.supplier}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-zinc-300">
                      {formatCurrency(p.unitCost)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
