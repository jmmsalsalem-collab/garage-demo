# AutoPulse AI — AI-Powered Auto Garage Demo

A polished, production-style demo for a modern auto garage, featuring an AI mechanic ("Max") powered by Claude. Built with Next.js 14 (App Router), Tailwind CSS, and the Vercel AI SDK.

## Features

- **Landing page** — hero, services grid, "why us" stats, and CTA, all on a dark steel + accent theme.
- **AI Mechanic chat** — a floating chat widget where customers describe car problems and Max diagnoses, estimates costs, and recommends services. Streams responses from Claude.
- **Book Appointment** (`/book`) — a clean booking form with vehicle + service details.
- **Template Settings** (`/settings`) — rebrand the whole site live: business name, brand color, services, hours, phone, and address. Persists to `localStorage`.

## Tech

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (runtime-themeable brand color via CSS variables)
- Vercel AI SDK (`ai`) + `@ai-sdk/anthropic`
- Claude `claude-sonnet-4-6`
- lucide-react icons

## Getting started

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000.

## Environment

| Variable            | Description                                   |
| ------------------- | --------------------------------------------- |
| `ANTHROPIC_API_KEY` | Your Anthropic API key (the AI chat needs it) |

The AI route lives at `app/api/chat/route.ts`. Without a key set, the chat widget shows a friendly error and the rest of the site works normally.

## Deploy

Deployed on Vercel. Set `ANTHROPIC_API_KEY` in the Vercel project's Environment Variables for the AI mechanic to work in production.
