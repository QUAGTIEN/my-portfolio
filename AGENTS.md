<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project: AIoT Engineer Portfolio

Personal portfolio with a public site and an admin panel for editing content.
Read `docs/PLAN.md` (goals, stack, roadmap) and `docs/STRUCTURE.md` (folders, conventions) before changing code.

## Stack

Next.js 16.4 (App Router, `cacheComponents: true`) · React 19 · TypeScript · Tailwind CSS v4 ·
Supabase (Postgres, Auth, Storage) via `@supabase/ssr` · react-hook-form + zod · `motion` · Vercel.

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build. Run it before saying a change is done
- `npm run lint`: ESLint

## Next.js 16 rules that differ from older versions

- **`middleware.ts` is renamed `proxy.ts`** (export `proxy` or default). It lives at `src/proxy.ts`.
  Docs: `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.
- **Cache Components are on.** Cache public reads with `'use cache'` + `cacheTag(...)` and invalidate
  them from Server Actions with `updateTag(tag)`. A `'use cache'` function must not call
  `cookies()`/`headers()`, so use `src/lib/supabase/public.ts` (no cookies) inside it.
  Docs: `01-app/01-getting-started/08-caching.md`, `04-functions/updateTag.md`.
- **Reading the session is request-time.** Put admin UI that reads the user behind `<Suspense>`.
  Docs: `01-app/02-guides/authentication-with-cache-components.md`.
- `params` and `searchParams` are Promises: `await` them.
- Page and layout props use the global helpers `PageProps<'/route'>` and `LayoutProps<'/route'>`.

## Project rules

- UI text is **Vietnamese**. Code, identifiers and commit messages are English.
- Use the design tokens from `src/app/globals.css` (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`,
  `border-line`, `text-accent`, `text-accent-display`, `bg-highlight`, `text-on-highlight`, `bg-tint`, `bg-mist`, `bg-graphite`).
  Never hard-code hex colours in components (exception: `src/lib/og.tsx`, because ImageResponse cannot read CSS variables).
- Contrast: `text-accent` (#c93400) for small orange text, `text-accent-display` (#f04e00) only for large text
  (≥ 24px, or ≥ 18.66px bold 700; semibold 600 does not count). `#ff5f00` (`highlight`) is for backgrounds and decoration, not small text.
- Visual style (approved 2026-12-16, inspired by typeform.com): dark hero, then light sections. Centred headings
  (Be Vietnam Pro 500, 42/60px), large rounded panels (`rounded-[32px] md:rounded-[64px]`), white cards, `mist` pastel panel behind projects, orange as the only accent. The only glow allowed is the thin
  orange line of `HeroCurve` (`shadow-horizon`); no other neon, glow or decorative gradients, no small ornaments around text.
- Liquid glass (utilities in `globals.css`): action buttons use `liquid liquid-orange liquid-press rounded-full`, the footer
  uses `liquid liquid-panel`, selected filters and skill icons use `liquid`. Highlights stay neutral white: no colour patches
  inside black glass, and white text on glass must keep a contrast of at least 4.5:1.
- Motion: purposeful and subtle (import from `motion/react`). Avoid gimmicks that look AI-generated (floating binary, glows, spinning orbits). Every animation must respect prefers-reduced-motion; keep server HTML readable without JS.
- Font: Be Vietnam Pro (supports Vietnamese diacritics). Do not switch to a font without the `vietnamese` subset.
- Data access goes through `src/lib/data/*`. Mutations go through Server Actions in `src/lib/actions/*`.
  Every action re-checks that the caller is the admin and never trusts the proxy alone.
- Database changes go into `supabase/schema.sql` (and `src/lib/types.ts`) in the same change.
- Never commit `.env.local` or any Supabase secret / service-role key. The app only needs the publishable (anon) key.
- `mockups/` is static design reference, not part of the app. Do not import from it.
