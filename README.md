# Social Desk

A responsive social media command center built with Next.js App Router, TypeScript and Tailwind CSS. Uses local sample data and simulated AI helpers only; no social-network or AI API calls.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Screens
- Overview — reach, engagement, channel health and upcoming posts.
- Research — searchable sample trend feed.
- Composer — editable LinkedIn, Instagram, X and YouTube Shorts drafts plus a styled image placeholder and prompt.
- Calendar — monthly planning, approval queue and automation rules.
- Analytics — sample reach and channel performance.
- Connections — simulated sign-in only; never enter real passwords.

## Approval rule
Generated drafts are marked `Needs approval`. The user must explicitly approve a draft before it becomes `Scheduled`. No automatic publishing occurs.

## Architecture
- `src/data/mock.ts`: trends, accounts, posts and analytics fixtures.
- `src/lib/ai.ts`: replaceable async mock research, copy and image functions.
- `src/app`: dashboard UI, layout and styles.

No environment variables are required. See `.env.example`.
cd social-desk
npm install
npm run build
npm run build
