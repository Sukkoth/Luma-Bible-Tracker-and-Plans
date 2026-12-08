# Luma

**Bible Reading Tracker, Plans & Study Notes** — a calm, full-stack Scripture reading tracker, study workspace, and community fellowship platform built with Next.js, Drizzle ORM, PostgreSQL, and Better Auth.

Luma brings together multi-canon progress tracking, adaptive reading plans, passage-anchored study notes, AI-powered study & plan generation, group accountability, and offline-ready PWA support in one unified sanctuary.

![Luma Hero Section](./public/images/hero-preview.png)

## Why Luma?

Most Bible apps assume a single 66-book canon, punish readers with rigid streak counters, and scatter reading progress, notes, and group accountability across disconnected tools. Luma solves this by unifying personal devotion, study, and community in one habit-forming workspace:

- **Multi-Canon & Multi-Tracker System** — Create and switch between independent reading trackers (e.g., _Personal Reading_, _Gospels & Study_, _Church Cohort_) across 4 historical biblical canons: **Protestant** (66 books), **Catholic** (73 books), **Eastern Orthodox** (76 books), and **Ethiopian Orthodox** (81 books).
- **Daily Devotional Hub & Analytics (`/home`)** — Track reading velocity (`ch/day`), projected finish dates, concentric OT/NT/daily activity rings, a 16-week activity heatmap, testament/book coverage visualizations, and 24-hour reading rhythm charts.
- **Timezone-Aware Streaks & Grace-Filled Freeze Shields** — Evaluates streaks in the user's local timezone. Reaching 7 consecutive active reading days unlocks up to 3 Streak Freeze Shields that automatically protect streaks on busy days instead of resetting progress to zero.
- **Integrated Bible Reader, Highlights & Notes (`/bible`)** — Distraction-free reading across multiple translations (NIV, NASB2020, AMP, ASV, NASV, and more) with adjustable typography, color-coded text-selection highlights, passage-anchored notes, and an inline plan bar for checking off today's assigned reading.
- **Adaptive, Custom & Importable Reading Plans (`/plans`)** — Enroll in curated blueprints (1-Year Chronological, 1-Year Blended, NT in 90 Days, etc.) with customizable daily pacing and rest days, build custom plans via a 3-step builder, import schedules from CSV/JSON, export printable PDFs, and pause or catch up without losing progress.
- **Luma AI Studio (`/ai`)** — Dual-mode AI workspace with persistent folder-organized history:
  - _Conversational Mode_: Ask theological questions, explore word studies, and trace cross-references with interactive Bible verse hover links and one-click **Save to Study Notes**.
  - _Plan Generator Mode_: Describe a reading goal in natural language, refine the day-by-day schedule, and save or start it directly in your plans catalog.
- **Passage-Anchored Study Notes Studio (`/notes`)** — Rich-text TipTap journal with folders, pinning, archiving, and deep links back to the exact verse or reading plan session that inspired the note.
- **Community Fellowships & Group Plans (`/groups`)** — Create private invite-only cohorts or discoverable public fellowships with synchronized group reading plans, pinned bulletins, shared reflections, leader approval queues, role management, and privacy-respecting leaderboards.
- **Achievements & Shareable Milestones (`/achievements`)** — Unlock milestones across streaks, books, canons, fellowships, and plans, complete with toast celebrations and shareable milestone cards.
- **PWA, Push Reminders & Data Portability (`/settings`, `/offline`)** — Installable Progressive Web App with offline fallback, scheduled Web Push daily reading reminders, dark/light themes, full JSON backup & restore, and optional privacy-first Umami analytics.

## Tech Stack

- **Framework:** Next.js 16.5.1 (App Router, React 19.3, React Compiler)
- **Language & Styling:** TypeScript, Tailwind CSS v4, Radix UI, Lucide Icons
- **Database & Auth:** PostgreSQL, Drizzle ORM, Better Auth
- **AI & Rich Text:** Vercel AI SDK (`ai`, `@ai-sdk/groq`, `@ai-sdk/openai-compatible`), Streamdown, TipTap
- **Charts & Validation:** Recharts, Valibot, `nuqs`
- **Testing & Tooling:** Bun, Playwright, ESLint, Prettier

## Getting Started

1. **Install dependencies:**

   ```bash
   bun install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your PostgreSQL `DATABASE_URL`, `BETTER_AUTH_SECRET`, and any optional keys (`RESEND_API_KEY`, VAPID keys, `YOUVERSION_APP_KEY`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID`).

3. **Set up the database:**

   ```bash
   bun run db:push
   # Optional: seed demo data
   bun run seed:demo
   ```

4. **Start the development server:**

   ```bash
   bun dev
   ```

   Open [http://localhost:4040](http://localhost:4040) in your browser.

## Scripts

| Command                | Description                                   |
| ---------------------- | --------------------------------------------- |
| `bun dev`              | Start Next.js development server on port 4040 |
| `bun run build`        | Build production bundle                       |
| `bun run start`        | Start production server on port 4040          |
| `bun run lint`         | Run ESLint                                    |
| `bun run format:check` | Check formatting with Prettier                |
| `bun run db:push`      | Push Drizzle schema to PostgreSQL             |
| `bun run db:migrate`   | Run Drizzle migrations                        |
| `bun run db:studio`    | Open Drizzle Studio                           |
| `bun run seed:demo`    | Seed demo data                                |
| `bun run test:e2e`     | Run Playwright E2E test suite                 |
