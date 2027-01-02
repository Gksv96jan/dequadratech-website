# DeQuadraTech — Agent Instructions (canonical)

This file is the single source of truth for every AI tool (OpenCode, Claude Code,
Codex, Cursor, Windsurf, Gemini CLI). `CLAUDE.md`, `.cursorrules`, and `GEMINI.md`
only point back here — edit rules here, not in those files.

## What this project is

Marketing website for **DeQuadraTech**, an IT services company.
Stack: **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4**.
There is no database or CMS. The only server code is `POST /api/contact`,
which validates the form server-side and sends it via Resend (env: `RESEND_API_KEY`,
`CONTACT_FROM_EMAIL` — see `.env.example`). The form keeps `mailto:`/Gmail compose
as fallbacks; nothing is stored beyond the delivered email itself.

## Portability contract — read this first

The whole project lives in this one folder (designed to sit on an external SSD and
be opened on any Mac / Windows / Linux machine). Rules:

1. **Nothing project-specific may live outside this folder.** No global
   `~/.config/opencode`, `~/.claude`, or `~/.agents` installs, no global npm
   packages. Project skills live in `.opencode/skills/`, MCP config in
   `opencode.json` + `.mcp.json`, npm cache in `.npm-cache/` (see `.npmrc`).
2. **No symlinks.** The SSD is exFAT, which cannot store them reliably and Windows
   cannot use macOS ones. `CLAUDE.md`/`.cursorrules`/`GEMINI.md` are short pointer
   files, not symlinks.
3. **`node_modules/` and `.next/` are disposable.** Never edit them, never rely on
   them. On a new machine: `npm ci` (uses `package-lock.json`) then `npm run dev`.
   If `node_modules/.bin/*` shims are broken (possible after copying from exFAT),
   delete `node_modules` and run `npm ci` again on an APFS/NTFS/ext4 filesystem.
4. **exFAT warning:** this SSD uses 1 MiB allocation blocks, so every file costs
   at least 1 MiB of real space (a full `node_modules` is ~48 GB allocated here —
   that is why it is deleted before copying/committing and rebuilt with `npm ci`).
   ExFAT also drops Unix executable bits — invoke binaries with `node ...` /
   `npx ...` from the project root, not by expecting `+x` permissions. macOS also
   litters exFAT volumes with `._*` AppleDouble junk files; they are gitignored
   and lint-ignored — delete them (`find . -name '._*' -delete`) if they appear.
   On a machine with APFS/NTFS/ext4 the same folder works normally. The repo's
   local git config sets `core.symlinks=false`, `core.fileMode=false`,
   `core.autocrlf=false` for the same reason — keep them.
5. Never commit `.npm-cache/`, `node_modules/`, or `.next/` (see `.gitignore`).

## Commands

```bash
npm ci            # install exactly what package-lock.json pins (Node >= 20.9)
npm run dev       # local development server
npm run build     # production build — must pass before any change is "done"
npm run lint      # eslint (eslint-config-next)
npm run typecheck # tsc --noEmit
```

Always run `lint`, `typecheck`, and `build` after code changes and report results.

## Documentation freshness (Context7 MCP)

`opencode.json` and `.mcp.json` both register **Context7**
(`https://mcp.context7.com/mcp` / `@upstash/context7-mcp`). Before using any
Next.js, React, or Tailwind API you are not 100% sure of, resolve the library
with Context7 and read the current docs instead of guessing from memory —
these frameworks move fast and stale syntax is the #1 failure mode here.

## Skills installed in `.opencode/skills/` (125 skills, project-local)

| Source | Skills | Notes |
| --- | --- | --- |
| `farmage/opencode-skills` | 67 specialist skills (`nextjs-developer`, `react-expert`, `typescript-pro`, `security-reviewer`, …) | OpenCode-native; copied from that repo's `skills/` |
| `addyosmani/agent-skills` | 26 workflow skills (`frontend-ui-engineering`, `accessibility-engineering`, `planning-and-task-breakdown`, `shipping-and-launch`, …) | Structured planning, accessibility, frontend best practice |
| `Leonxlnx/taste-skill` | `design-taste-frontend`, `taste-copywriting` | Art direction / typography / anti-template-AI-look rules. **Its `assets/` library (~5,500 stock files) was intentionally not copied** — the skill's own docs allow cutting the library; re-clone the repo if you need the photo/asset library |
| `AgriciDaniel/claude-seo` | 30 SEO skills (`seo`, `seo-technical`, `seo-schema`, `seo-sitemap`, `seo-page`, `seo-content`, `seo-local`, `seo-geo`, `seo-google`, …) | Technical/on-page/schema/sitemap/local/AI-search SEO playbooks. Upstream Python runners not copied (Claude-specific paths) — see `.opencode/skills/SOURCES.md` |

Full provenance and re-install commands: `.opencode/skills/SOURCES.md`.
For non-OpenCode agents: read the relevant `SKILL.md` files in `.opencode/skills/`
directly — `AGENTS.md` (this file) is what they auto-discover.

Most relevant for everyday work on this site: `nextjs-developer`, `react-expert`,
`typescript-pro`, `frontend-ui-engineering`, `accessibility-engineering`,
`design-taste-frontend`, `taste-copywriting`, `performance-optimization`,
`security-and-hardening`, `shipping-and-launch`, `seo-technical`, `seo-schema`,
`seo-sitemap`, `seo-page`, `seo-content`, `seo-geo`.

## Code map

```
src/
  lib/site.ts        Single source of truth for company details & copy data.
                     >>> Email + domain confirmed by owner. Phone only if supplied. <<<
  app/
    layout.tsx       Fonts, metadata, header/footer shell, skip-link
    page.tsx         Home: hero, quadrant explorer, process, capabilities,
                     engagement models, FAQ, CTA
    services/        /services — four service quadrants in detail
    about/           /about — why "Quadra", how we work
    contact/         /contact — contact form (Resend-backed) + direct details
    api/contact/     route.ts — POST /api/contact: server validation + Resend send
    sitemap.ts       /sitemap.xml        robots.ts   /robots.txt
    icon.png         Official DQ logo favicon (original: assets/brand/)    not-found.tsx / error.tsx
  components/
    Logo.tsx  Header.tsx  Footer.tsx     (server components except Header menu state)
    QuadrantExplorer.tsx                 (client: click/keys to switch quadrant)
    SeamCompare.tsx                      (client: About before/after seam slider)
    Tilt.tsx  Reveal.tsx                 (client: hero pointer-tilt; scroll-rise reveal)
    Faq.tsx                              (server component: native <details> accordion, no JS)
    ContactForm.tsx                      (client: validation, /api/contact send, mailto/Gmail fallback)
```

Conventions:

- **Server Components by default.** Add `"use client"` only for state/browser APIs
  (mark those files' components: Header, QuadrantExplorer, SeamCompare, Tilt, Reveal, ContactForm).
- Import alias `@/*` → `src/*`. No relative `../../` imports across folders.
- All company facts (email, services, FAQs, capabilities) come from `src/lib/site.ts`.
  Never hard-code an email/phone/stat in a component, and never invent client names,
  metrics, certifications, or testimonials — if a fact isn't in `site.ts`, don't claim it.
- Tailwind v4: theme tokens are CSS-first in `src/app/globals.css` (`@theme`).
  Use token classes (`bg-ink`, `text-accent-strong`, `font-display`) — don't add
  arbitrary hex values in components.

## Design system (from `design-taste-frontend` + `taste-copywriting`)

- Brand motif: the **quadrant** — a 2×2 grid (De*Quadra*Tech) used for the four
  service blocks. The official logo is the owner's DQ monogram (`public/logo.png`,
  original in `assets/brand/`).
- Palette: ink `#11151A`, warm paper `#F6F3EC`, brand red-orange (vermillion,
  hue 8° — midway between pure red and the original orange, per owner request
  2026-12-31) — `accent-strong #BB3723` (deep red-orange; text on paper/cream,
  button/large fills) and brightened `accent #D77F71` only for small text on
  dark backgrounds (≥4.7:1 in their roles; large fills always use
  `accent-strong` — the bright tint reads pastel as a solid block). The logo
  asset itself is unchanged.
  No purple/neon gradients, no glassmorphism, no glow.
- Type: Space Grotesk (display) + Inter (body) via `next/font`. Plain, concrete
  copy — short sentences, real words, no invented claims.
- Accessibility bar: WCAG 2.2 AA. Semantic landmarks, skip-link, visible focus,
  keyboard-operable controls, `prefers-reduced-motion` respected (see globals.css).
- Layouts must be checked at mobile width (~390px) and desktop width — no
  overlapped text, no horizontal scroll.

## Before deploying (owner TODOs in `src/lib/site.ts`)

1. Email is set (`business@dequadratech.com`, supplied by owner) and the
   production domain is confirmed as `dequadratech.com` (owner, 2026-12-31).
   Official DQ logo supplied by owner and integrated (`public/logo.png`,
   `src/app/icon.png`; original archived in `assets/brand/`). Owner will also supply Twitter and
   LinkedIn URLs (set `site.socials` in `src/lib/site.ts` — footer and Twitter
   metadata pick them up automatically). About intentionally uses NO stock
   photos — generic stock imagery was rejected by the owner (2027-01-01) as
   AI-template looking; the page uses the code-drawn `SeamCompare` demo
   instead. Do not add stock photos without an explicit owner request; a real
   owner/team photo would be welcome if supplied.
2. Add a real phone number / office location only if the owner supplies them.
3. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the production URL so
   canonicals/sitemap/OG metadata are correct.
4. Contact form backend is LIVE (`/api/contact` + Resend on Vercel, activated
   2027-01-01): domain verified in Resend (DKIM + SPF CNAMEs at Hostinger DNS;
   MX/SPF at apex remain Zoho's for the `business@` mailbox — do not add
   Resend's receiving MX), env vars set in Vercel, production domain
   `dequadratech.com` on Vercel (apex A `216.198.79.1`, www CNAME redirect to
   apex). Free tiers in use: Resend 3,000/mo (100/day), Vercel Hobby functions
   1M invocations/mo (confirm commercial-use terms before relying on Hobby
   long-term). Secrets live only in Vercel env settings — never in git/chat.

## Definition of done for any change

`npm run lint && npm run typecheck && npm run build` pass; page checked at
mobile + desktop widths; keyboard-only pass over any new interactive element;
no new files outside this folder; temporary files cleaned up.
