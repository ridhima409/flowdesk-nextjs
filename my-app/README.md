# Flowdesk

A small-team project tracker — TypeScript + Next.js (App Router) + Tailwind CSS v4.

## What's inside

- **Landing page** (`/`) — hero with a live "pipeline" animation, features, pricing, FAQ, and a closing call-to-action.
- **Dashboard** (`/dashboard`) — sidebar, topbar, and an interactive kanban board (`Backlog → In Progress → Review → Done`) backed by typed sample data.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page, and
[http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the board.

## Structure

```
src/
  app/
    page.tsx            # landing page
    dashboard/page.tsx  # dashboard route
    layout.tsx          # root layout, fonts, metadata
    globals.css         # design tokens + Tailwind theme
  components/
    landing/            # SiteNav, Hero, Features, Pricing, Faq, CtaBand, Footer
    dashboard/          # DashboardSidebar, DashboardTopbar, Board, TaskCard
  lib/
    data.ts             # shared types (Task, Stage) + sample data
```

## Notes

- Fonts (Fraunces, Inter, JetBrains Mono) load via `next/font/google` — no manual `<link>` tags, self-hosted at build time.
- The board on `/dashboard` is a client component (`"use client"`); clicking **Move →** on a card advances it to the next stage using local React state.
- Styling is Tailwind v4 only — no Bootstrap/Sass, to keep the CSS pipeline single-source.
