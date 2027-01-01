# AN3S — Andries Liebenberg Portfolio & AI Lab

Portfolio, services ledger, venture showcase, AI tools, and interactive AN3S Lab for Andries Liebenberg (`https://an3s.info/`).

## Tech Stack

- **Frontend:** Vite 5, React 18, TypeScript, Tailwind CSS (vendored AN3S Design System), shadcn-ui / Radix UI, Framer Motion, TanStack Query
- **Backend:** Supabase Auth, PostgreSQL (RLS + `private.has_role`), Deno Edge Functions (`ai-lab-demo`, `an3s-concierge`, `performance-brief`, `send-contact-email`)
- **Testing & Checks:** Vitest, ESLint, Deno tests, Design System guard (`npm run check:ds`)

## Local Development

```sh
# 1. Copy environment template and fill in public Supabase values
cp .env.example .env

# 2. Install dependencies (this repo uses npm / package-lock.json)
npm ci

# 3. Start the dev server (runs on http://localhost:8080)
npm run dev
```

## Verification Commands

```sh
npm run check:ds     # AN3S design-system integrity guard
npx tsc --noEmit     # TypeScript typecheck
npm run lint         # ESLint
npm test             # Vitest unit/component tests
npm run build        # Production build
```

## Key Notes

- Never edit generated files under `src/design-system/`; sync upstream changes with `npm run ds:sync`.
- Respect `PROTECTED_CONTENT.md` and `AGENTS.md` before modifying existing routes, content, or media.
- See `PROJECT_MEMORY.md` for current architecture, status matrix, and decisions.
- Deployment is managed via Lovable / custom domain `https://an3s.info/`.
