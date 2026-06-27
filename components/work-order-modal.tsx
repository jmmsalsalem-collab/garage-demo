"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { fieldCls, labelCls } from "@/components/ui/field";
import { useConfig } from "@/components/config-provider";
import { CUSTOMERS } from "@/lib/data";

export function NewWorkOrderButton() {
  const { config } = useConfig();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Demo only — no persistence. Show a confirmation, then close.
    setSubmitted(true);
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
    }, 1100);
  }

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4" /> New Work Order
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New Work Order"
        subtitle="Create a job ticket and assign a mechanic"
      >
        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
              <Plus className="h-6 w-6 rotate-45" />
            </div>
            <p className="mt-4 font-semibold text-white">Work order created</p>
            <p className="mt-1 text-sm text-zinc-400">
              Demo only — not saved to a database.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className={labelCls} htmlFor="wo-customer">
                Customer
              </label>
              <select id="wo-customer" required className={fieldCls}>
                {CUSTOMERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="wo-vehicle">
                  Vehicle
                </label>
                <input
                  id="wo-vehicle"
                  required
                  placeholder="2019 Honda Accord"
                  className={fieldCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="wo-service">
                  Service type
                </label>
                <select id="wo-service" required className={fieldCls}>
                  {config.serviceTypes.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="wo-mechanic">
                  Assign mechanic
                </label>
                <select id="wo-mechanic" required className={fieldCls}>
                  {config.mechanics.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="wo-estimate">
                  Estimated cost
                </label>
                <input
                  id="wo-estimate"
                  type="number"
                  min={0}
                  placeholder="450"
                  className={fieldCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="wo-notes">
                Notes (optional)
              </label>
              <textarea
                id="wo-notes"
                rows={3}
                placeholder="Reported symptoms, customer requests…"
                className={fieldCls}
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Create work order</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
