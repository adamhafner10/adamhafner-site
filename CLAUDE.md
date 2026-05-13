@AGENTS.md

# adamhafner.com

Adam Hafner's personal site. Mav-style resource hub at adamhafner.com (https://mavgpt.ai/ was the structural reference). Founder-of-Cadence personal brand, gated lead magnets, IG → ManyChat funnel.

## Stack
- Next.js 16.2.4 (App Router, Turbopack), React 19, TypeScript
- Tailwind v4 (`@theme` in `src/app/globals.css`), Geist font
- MDX content via `next-mdx-remote/rsc` + `gray-matter`
- `lucide-react@^1.11` — old version, no `Instagram` / `Youtube` exports. Use `src/components/social-icons.tsx` for brand icons.

## Routes
- `/` home, `/resources` hub, `/r/[slug]` resource detail, `/about` timeline, `/work-with-me` services + apply form
- `/api/unlock` (email gate), `/api/apply` (work-with-me form)
- **Don't recreate:** `/intel` and `/work` were deleted; their content lives in `/r/filestream-weekend` and `/r/pre-call-briefing`

## Adding a resource
1. Drop PDF in `public/pdfs/<slug>.pdf` (lead-magnet PDFs come from `~/cadence/content-os/data/lead-magnets/<uuid>/v*.pdf`)
2. Create `src/content/resources/<slug>.mdx` with frontmatter: `title, lede, category, date (YYYY-MM-DD), readMin, pdf?, igKeyword?, preview, includes[]`
3. Long prompts go in `src/content/resources/_prompts.ts` keyed by `<slug>.<id>` and rendered with `<Prompt id="<slug>.<id>" />`
4. Categories: `Prompts | Frameworks | Workflows | Tools | Systems | Field Notes`

## Gate mechanism
- Cookie `ah_unlocked=1` set by `src/lib/gate.ts` → checked in `src/app/r/[slug]/page.tsx`
- Email path: `POST /api/unlock` validates email, forwards to `EMAIL_CAPTURE_WEBHOOK`, sets cookie
- ManyChat path: link is `https://adamhafner.com/r/<slug>?t=<MANYCHAT_TOKEN>` → `src/proxy.ts` strips `?t=`, sets cookie, redirects to clean URL
- **Don't put gate logic in middleware.ts** — Next 16 renamed it to `proxy.ts` and the export must be `proxy(request)`, not `middleware(request)`

## Required env vars (Vercel)
- `MANYCHAT_TOKEN` — shared secret, paste same value in ManyChat link append
- `EMAIL_CAPTURE_WEBHOOK` — receives `{email, source, at}` JSON
- `APPLY_WEBHOOK` — same shape for `/work-with-me` form (falls back to `EMAIL_CAPTURE_WEBHOOK` if unset)

## Design tokens (`src/app/globals.css`)
- Palette: cream `#F5F0E8` + warm terra `#C44E1B` + black. **NOT oxblood.** Adam explicitly approved the Mav-style palette override for this site (2026-05-04). Personal oxblood rule applies elsewhere.
- Tokens: `--color-bg`, `--color-bg-2`, `--color-fg`, `--color-muted`, `--color-line`, `--color-card`, `--color-accent` (terra). `--color-oxblood-*` exists as alias for back-compat — don't use it for new code.
- Style: editorial, type-led, single accent used sparingly. Avoid heavy `border-2 border-fg` or full-bleed black sections — they fight the Mav vibe.

## Deploy
- `vercel --prod --yes` from repo root. CLI authed, project linked (scope `admin-28137322`, project `adamhafner-site`).
- DNS: GoDaddy. Apex `A 76.76.21.21`, `CNAME www → cname.vercel-dns.com`. Watch GoDaddy's default `A @ Parked` record.
- **Don't `pkill -f "next dev"`** — Adam keeps Content OS on port 3000 and other Next apps running. Let Next pick a free port, or skip the local preview and deploy directly.

## Build / dev
- `npm run build` (Turbopack)
- `npm run dev` — port 3000 will likely be Adam's Content OS; Next will fall back to 3001 automatically
- When Tailwind v4 `@theme` token changes don't hot-reload, kill ONLY your own dev PID and `rm -rf .next` before restart

## Other notes
- Portrait: `/public/images/adam.jpg` (4:5). Falls back to AH monogram via `PortraitCard`. No image yet.
- About timeline (`src/app/about/page.tsx`) is sketched from memory — Adam should swap real numbers/dates before any big launch
- `src/lib/resources.ts` has `normalizeDate()` because gray-matter parses YAML dates as `Date` objects, not strings; the page-level `fmtDate()` handles both forms
- The Next 16 docs that matter for this repo live in `node_modules/next/dist/docs/01-app/` — read them before assuming v15 behavior
