import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/badge";
import {
  VEHICLES,
  customerById,
  ordersForVehicle,
  vehicleLabel,
} from "@/lib/data";
import { formatDate, daysAgo } from "@/lib/utils";

export default function VehiclesPage() {
  const rows = [...VEHICLES].sort((a, b) =>
    a.nextServiceDue.localeCompare(b.nextServiceDue),
  );

  return (
    <AppShell
      title="Vehicles"
      subtitle={`${VEHICLES.length} vehicles on record`}
    >
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Vehicle</th>
                <th className="px-5 py-3 font-medium">VIN</th>
                <th className="px-5 py-3 font-medium">Owner</th>
                <th className="px-5 py-3 text-right font-medium">Mileage</th>
                <th className="px-5 py-3 text-center font-medium">History</th>
                <th className="px-5 py-3 font-medium">Next Service Due</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((v) => {
                const owner = customerById(v.ownerId);
                const history = ordersForVehicle(v.id).length;
                const dueIn = -daysAgo(v.nextServiceDue); // positive = upcoming
                const soon = dueIn <= 14;
                return (
                  <tr
                    key={v.id}
                    className="border-b border-steel-800 last:border-0 transition-colors hover:bg-steel-800/40"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-medium text-white">
                      {vehicleLabel(v)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-zinc-500">
                      {v.vin}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-300">
                      {owner?.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-zinc-300">
                      {v.mileage.toLocaleString()} mi
                    </td>
                    <td className="px-5 py-3.5 text-center text-zinc-400">
                      {history}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-300">
                          {formatDate(v.nextServiceDue)}
                        </span>
                        {soon ? (
                          <Pill className="border-amber-500/30 bg-amber-500/10 text-amber-300">
                            {dueIn <= 0 ? "Overdue" : `Due in ${dueIn}d`}
                          </Pill>
                        ) : null}
                      </div>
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
