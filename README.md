# Social Desk

A responsive AI-assisted social media command center for small businesses and creators. Built with Next.js App Router, TypeScript, and Tailwind CSS, following the **Phantom Command** design system from the supplied Google Stitch export.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Screens

- **Overview** — workspace KPIs, performance, upcoming content, and trend highlights.
- **Trend Research** — searchable sample trends with loading, empty, and retryable error states.
- **Post Composer** — one idea adapted into editable LinkedIn, Instagram, X, and YouTube Shorts drafts, with an AI-style image placeholder and visible prompt.
- **Content Calendar** — scheduled content, approval queue, and configurable automation rules.
- **Analytics** — sample reach, engagement, channel comparisons, and best-time insights.
- **Connect Accounts** — clearly labelled sample authorization dialogs; no real passwords or external sign-in.

## Approval workflow

New posts enter **Needs approval**. Approval changes the post to **Draft** with an approved flag. The user then takes a separate **Schedule** action to move it to **Scheduled**. No automatic publishing occurs.

## Architecture

- `src/data/mock.ts` — sample trends, accounts, scheduled posts, and analytics.
- `src/lib/ai.ts` — local asynchronous trend research, per-platform draft generation, and image placeholder simulation.
- `src/app/page.tsx` — dashboard screens and local interaction state.
- `src/app/globals.css` — Phantom dark design tokens and responsive component styling.
- `DESIGN_SYSTEM.md` — imported Stitch design-system reference.

No environment variables or real API calls are required. The `.env.example` file is included for future integrations.

All demo data and connection state are local and reset on refresh.
