"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "ai/react";
import { Bot, MessageSquare, Send, Sparkles, User, X } from "lucide-react";
import { useConfig } from "@/components/config-provider";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "My check-engine light is on",
  "Grinding noise when I brake",
  "How much for an oil change?",
  "AC blowing warm air",
];

export function ChatWidget() {
  const { config } = useConfig();
  const [open, setOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    append,
    isLoading,
    error,
  } = useChat({
    api: "/api/chat",
    body: { businessName: config.businessName },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with our AI mechanic"}
        className={cn(
          "fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand text-brand-fg shadow-brand transition-transform duration-200 hover:scale-105 active:scale-95",
        )}
      >
        {!open && (
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/60" />
        )}
        <span className="relative">
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageSquare className="h-6 w-6" />
          )}
        </span>
      </button>

      {/* Panel */}
      {open && (
        <div className="animate-slide-up fixed bottom-24 right-5 z-50 flex h-[560px] max-h-[calc(100vh-7rem)] w-[calc(100vw-2.5rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-steel-700 bg-steel-900 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-steel-700 bg-steel-850 px-4 py-3.5">
            <div className="relative grid h-10 w-10 place-items-center rounded-full bg-brand text-brand-fg">
              <Bot className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-steel-850 bg-emerald-400" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Max · AI Mechanic
              </p>
              <p className="text-xs text-emerald-400">Online · replies instantly</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-zinc-400 hover:bg-steel-700 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {messages.length === 0 && (
              <div className="space-y-4">
                <Bubble role="assistant">
                  Hey, I&apos;m Max — the AI mechanic at {config.businessName}. 👋
                  Tell me what your car&apos;s doing and I&apos;ll help you figure
                  out what&apos;s wrong and what it might cost. What are you
                  driving?
                </Bubble>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => append({ role: "user", content: s })}
                      className="rounded-full border border-steel-600 bg-steel-800 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-brand/60 hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <Bubble key={m.id} role={m.role === "user" ? "user" : "assistant"}>
                {m.content}
              </Bubble>
            ))}

            {isLoading &&
              messages[messages.length - 1]?.role === "user" && (
                <Bubble role="assistant">
                  <span className="flex gap-1 py-1">
                    <Dot /> <Dot delay="150ms" /> <Dot delay="300ms" />
                  </span>
                </Bubble>
              )}

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                Something went wrong reaching the AI. Make sure
                ANTHROPIC_API_KEY is set, then try again.
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-steel-700 bg-steel-850 p-3"
          >
            <div className="flex items-end gap-2 rounded-xl border border-steel-600 bg-steel-900 px-3 py-2 focus-within:border-brand/60">
              <input
                value={input}
                onChange={handleInputChange}
                placeholder="Describe the problem…"
                className="flex-1 bg-transparent py-1 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand text-brand-fg transition-opacity disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
              <Sparkles className="h-3 w-3" />
              Estimates are guidance only — confirmed at your appointment.
            </p>
          </form>
        </div>
      )}
    </>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "assistant";
  children: React.ReactNode;
}) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-2.5", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full",
          isUser
            ? "bg-steel-700 text-zinc-300"
            : "bg-brand text-brand-fg",
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={cn(
          "max-w-[78%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-brand text-brand-fg"
            : "rounded-tl-sm border border-steel-700 bg-steel-800 text-zinc-200",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Dot({ delay = "0ms" }: { delay?: string }) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full bg-zinc-500"
      style={{ animationDelay: delay }}
    />
  );
}
