import { Bot, Receipt, Timer, Wrench } from "lucide-react";

const STATS = [
  { value: "30k+", label: "Vehicles serviced" },
  { value: "4.9★", label: "Average rating" },
  { value: "60min", label: "Avg. oil change" },
  { value: "24mo", label: "Repair warranty" },
];

const FEATURES = [
  {
    icon: Bot,
    title: "AI mechanic on call",
    body: "Describe the noise, the light, the smell. Max — our AI mechanic — narrows it down and tells you what it'll likely cost before you book.",
  },
  {
    icon: Receipt,
    title: "Upfront, honest pricing",
    body: "Every quote is itemized and approved by you before a wrench turns. No mystery fees, no upsells you didn't ask for.",
  },
  {
    icon: Timer,
    title: "In and out, fast",
    body: "Most routine services are done same-day. We text you live status updates so you're never left guessing.",
  },
  {
    icon: Wrench,
    title: "Certified craftsmanship",
    body: "ASE-certified technicians, OEM-grade parts, and a 24-month warranty on every major repair we complete.",
  },
];

export function Why() {
  return (
    <section id="why" className="scroll-mt-20 border-y border-steel-800 bg-steel-900/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 rounded-2xl border border-steel-700/70 bg-steel-850/60 p-2 sm:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl px-6 py-7 text-center"
            >
              <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm text-zinc-400">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
              Why drivers trust us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The garage that treats you like you can read the receipt
            </h2>
            <p className="mt-4 text-lg text-zinc-400">
              We pair seasoned technicians with AI that translates engine-speak
              into plain English — so you always know what&apos;s happening to
              your car and why.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-steel-700/80 bg-steel-850 p-6"
              >
                <div className="grid h-11 w-11 place-items-center rounded-lg border border-steel-600 bg-steel-800 text-brand">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
