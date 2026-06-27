"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { fieldCls, labelCls } from "@/components/ui/field";
import { useConfig, useI18n } from "@/components/config-provider";
import { CUSTOMERS, customerName } from "@/lib/data";
import { localizeService } from "@/lib/i18n";

export function NewWorkOrderButton() {
  const { config } = useConfig();
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
    }, 1100);
  }

  return (
    <>
      <Button
        size="sm"
        onClick={() => setOpen(true)}
        aria-label={t("newWorkOrder")}
        className="px-2.5 sm:px-3.5"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">{t("newWorkOrder")}</span>
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={t("newWorkOrder")}
      >
        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Plus className="h-6 w-6 rotate-45" />
            </div>
            <p className="mt-4 font-semibold text-gray-900">{t("woCreated")}</p>
            <p className="mt-1 text-sm text-gray-500">{t("demoNotSaved")}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className={labelCls} htmlFor="wo-customer">
                {t("customer")}
              </label>
              <select id="wo-customer" required className={fieldCls}>
                {CUSTOMERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {customerName(c, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="wo-vehicle">
                  {t("vehicle")}
                </label>
                <input
                  id="wo-vehicle"
                  required
                  placeholder="2021 Toyota Land Cruiser"
                  className={fieldCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="wo-service">
                  {t("service")}
                </label>
                <select id="wo-service" required className={fieldCls}>
                  {config.serviceTypes.map((s) => (
                    <option key={s.name} value={s.name}>
                      {localizeService(s.name, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="wo-mechanic">
                  {t("assignMechanic")}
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
                  {t("estimatedCost")}
                </label>
                <input
                  id="wo-estimate"
                  type="number"
                  min={0}
                  placeholder="60"
                  className={fieldCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="wo-notes">
                {t("notesOptional")}
              </label>
              <textarea
                id="wo-notes"
                rows={3}
                placeholder={t("symptomsPlaceholder")}
                className={fieldCls}
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                {t("cancel")}
              </Button>
              <Button type="submit">{t("createWorkOrder")}</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
