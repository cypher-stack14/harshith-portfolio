# Harshith Kanna — Portfolio

Editorial-style developer portfolio built with **Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion**. Fully static output, ready for 1-click deployment on Vercel.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (static)
npm run lint    # ESLint — passes with zero warnings
```

## Editing content

**Every word, link, and metric on the site lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Change copy, project narratives, stats, nav links, milestones, or the marquee tickers there — no component edits needed.

| Section | Data export | Component |
| --- | --- | --- |
| Sticky header / nav | `site`, `nav` | `src/components/Header.tsx` |
| Hero + stats strip | `hero` | `src/components/Hero.tsx` |
| Marquee tickers | `marquee` | `src/components/Marquee.tsx` |
| Narrative + 01/03 pillar switcher | `person`, `pillars` | `src/components/Pillars.tsx` |
| Selected work + drawer accordion | `work` | `src/components/Work.tsx` |
| Process strip + capabilities table | `think` | `src/components/Think.tsx` |
| Milestones timeline | `milestones` | `src/components/Timeline.tsx` |
| Footer / contact | `footer`, `site` | `src/components/Footer.tsx` |

## Things to replace before going live

1. **`public/resume.pdf`** — currently a placeholder. Drop the real CV in its place (same filename) and the header/hero/footer links all work.
2. **`site.email` and `site.linkedin`** in `src/data/portfolio.ts` — verify they're the addresses you want published.

## Design system

- Alabaster paper (`#F8F8F6`), warm off-black ink, 1px hairline borders, warm amber accent; obsidian (`#0B0B0C`) footer band. Tokens live in `src/app/globals.css` (`:root` + Tailwind `@theme`).
- Display type: Plus Jakarta Sans (tight tracking). Micro-labels: JetBrains Mono, uppercase, `0.14em` tracking (`.eyebrow` utility).
- **MOTION ON / OFF** toggle in the header disables all Framer Motion transitions and pauses the marquees; it persists in `localStorage` and defaults to OFF for users with `prefers-reduced-motion`.

## Deploy

Push to a Git repo and import it on [vercel.com/new](https://vercel.com/new) — no configuration needed; the build is fully static.
