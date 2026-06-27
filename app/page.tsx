import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Why } from "@/components/why";
import { ChatWidget } from "@/components/chat-widget";
import { ButtonLink } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Why />

        {/* CTA band */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-steel-700 bg-steel-850 px-6 py-14 text-center sm:px-12">
              <div className="pointer-events-none absolute inset-0 brand-glow" />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Hear a noise you can&apos;t explain? Let&apos;s figure it out.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
                  Chat with Max, our AI mechanic, for a free first opinion — or
                  book a slot and we&apos;ll take it from there.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <ButtonLink href="/book" size="lg">
                    Book an appointment
                    <ArrowRight className="h-5 w-5" />
                  </ButtonLink>
                  <p className="text-sm text-zinc-500">
                    or tap the chat bubble, bottom-right →
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
