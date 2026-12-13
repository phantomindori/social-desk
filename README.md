# Social Desk

A responsive social media manager dashboard built with Next.js App Router, TypeScript and Tailwind CSS. The visual system follows the creator screens from the supplied Google Stitch export (PulseFlow Creator Studio).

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
- **Overview** — reach, engagement, upcoming content and trend shortcuts.
- **Trend Research** — searchable sample trend feed with loading, empty and retryable error states.
- **Post Composer** — editable LinkedIn, Instagram, X and YouTube Shorts drafts side by side, plus a styled AI image placeholder and visible prompt.
- **Content Calendar** — weekly schedule, approval queue and configurable automation suggestions.
- **Analytics** — sample metrics, performance chart and channel comparisons.
- **Connect Accounts** — sample authorization dialogs; no real passwords, OAuth or external calls.

## Approval workflow
Drafts are saved as **Needs approval**. The user must explicitly select **Approve & schedule** before a post changes to **Scheduled**. The approval rule is always on. No automatic publishing occurs.

## Architecture
- `src/data/mock.ts` — all trend, account, post and analytics sample data.
- `src/lib/ai.ts` — async mock trend research, per-platform draft generation and image placeholder generation.
- `src/app/page.tsx` — dashboard UI and local interaction state.
- `src/app/globals.css` — Stitch-aligned visual tokens and responsive component styles.
- `DESIGN_SYSTEM.md` — design token reference.

No environment variables are required. The `.env.example` file is intentionally empty of secrets.
