import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { BookingForm } from "@/components/booking-form";
import { BookingAside } from "@/components/booking-aside";

export const metadata: Metadata = {
  title: "Book an Appointment — AutoPulse AI",
  description:
    "Schedule your service at AutoPulse AI. Oil changes, brakes, diagnostics, tires, engine and AC service — booked in under a minute.",
};

export default function BookPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-steel-800">
          <div className="pointer-events-none absolute inset-0 brand-glow" />
          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
              Book an appointment
            </p>
            <h1 className="mt-2 max-w-2xl text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Reserve your slot in under a minute
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-zinc-400">
              Tell us about your vehicle and what it needs. We&apos;ll confirm
              your time by text and have a bay ready when you arrive.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <BookingForm />
          <BookingAside />
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
