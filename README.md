# DeQuadraTech — Website

Marketing website for **DeQuadraTech**, an IT services company.
Built with **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4**.

This project folder is fully self-contained: it is designed to live on an
external SSD and be opened on any Mac, Windows, or Linux machine with any
AI coding tool. Rules for AI tools live in [`AGENTS.md`](./AGENTS.md).

## Run it (any machine)

Requires Node.js **20.9 or newer**.

```bash
npm ci        # install dependencies exactly as pinned in package-lock.json
npm run dev   # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Checks:

```bash
npm run lint
npm run typecheck
```

## Portable folder layout

```
AGENTS.md            Canonical instructions for every AI tool
CLAUDE.md            Pointer to AGENTS.md (+ skill location) for Claude Code
.cursorrules         Pointer for Cursor        GEMINI.md   Pointer for Gemini CLI
opencode.json        OpenCode config + Context7 MCP (remote)
.mcp.json            Context7 MCP for Claude Code / other MCP clients
.opencode/skills/    95 project-local skills (see .opencode/skills/SOURCES.md)
.npmrc               Keeps the npm cache inside this folder (.npm-cache/)
src/                 Next.js source (app/, components/, lib/site.ts)
package.json         Dependencies — reinstall anywhere with `npm ci`
```

Notes for this SSD (exFAT):

- No symlinks are used — exFAT can't store them reliably across OSes.
- `node_modules/` copied from exFAT may lose its `.bin` shims. If scripts fail
  with "command not found", delete `node_modules/` and run `npm ci` again.
- exFAT drops Unix executable bits; use `npm`/`npx` invocations as shown above.

## Editing company details

Everything factual — email, domain, services, FAQs, capabilities — lives in
one file: [`src/lib/site.ts`](./src/lib/site.ts). Copy
[`.env.example`](./.env.example) to `.env.local` for local settings; in
production set the same variables in your host's environment settings.

The contact form sends through `POST /api/contact` (Next.js route handler +
[Resend](https://resend.com) free tier — 3,000 emails/month, 100/day).
Set `RESEND_API_KEY` and a verified-domain `CONTACT_FROM_EMAIL` (see
`.env.example`); without them the endpoint returns a friendly error and the
form falls back to composing the same message in the visitor's own mail app
or Gmail. Nothing is stored beyond the delivered email.

## Pages

- `/` — home: hero, four-quadrant services explorer, process, capabilities,
  ways to work with us, FAQ, contact call-to-action
- `/services` — the four service quadrants in detail
- `/about` — why "Quadra", and how engagements run
- `/contact` — contact form + direct email
