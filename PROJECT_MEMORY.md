# PROJECT_MEMORY.md

> **Revision:** 2027-01-01 (Rev 1 — Read-Only Evidence-Based Audit)
> **Repository Root:** `d:\Dev X\GitHub\andries-liebenberg-my-eventful-pursuit`
> **Operating Mode:** Local-first, read-only audit baseline. Zero secrets stored here.

---

## 1. Project Identity

- **Project Name:** AN3S — Andries Liebenberg (`package.json` still uses template name `vite_react_shadcn_ts`)
- **Primary Purpose:** Portfolio, services ledger, venture showcase, AI tools, and interactive AN3S Lab for Andries Liebenberg (`https://an3s.info/`), operating in South Africa (ZAR pricing, POPIA scope).
- **Target Personas:**
  - Prospective South African business clients evaluating AN3S services (design, web/app dev, workflow automation, events, strategy).
  - Potential investors, partners, and venture collaborators viewing company profiles and generating Performance Briefs.
  - Site visitors exploring interactive AI Lab rooms and workshops (`/lab`, `/lab/:slug`, `/lab/workshop`).
  - Site owner (Andries) managing contact enquiries via `/auth` and `/admin`.
- **Core Workflows:**
  1. Marketing & services discovery (`/`, `/services`, `/work`, `/about`, `/expertise/*`, `/ai/*`).
  2. Venture browsing & AI executive brief generation (`/companies`, `/companies/:slug`, `performance-brief` edge function).
  3. AN3S Concierge Q&A grounded in service catalogue (`FloatingConciergeButton`, `an3s-concierge` edge function).
  4. Interactive AI Lab demos with PII scrubbing & daily cap (`/lab/*`, `ai-lab-demo` edge function).
  5. Contact enquiry submission with required service selection & POPIA consent (`/contact`, `send-contact-email` edge function).
  6. Admin enquiry triage (`/auth` → `/admin` backed by `contact_submissions` & `private.has_role` RLS).

---

## 2. Tech Stack & Architecture

- **Frontend:** Vite `5.4.19`, React `18.3.1`, TypeScript `5.8.3` (`strict: false`), React Router DOM `6.30.1`, TanStack Query `5.83.0`.
- **Styling & Design System:** Tailwind CSS `3.4.17` + vendored AN3S Design System (`src/design-system/`, 15 intact files verified by `npm run check:ds`), Radix UI / shadcn-ui, `framer-motion` `12.23.26` (`LazyMotion`).
- **Forms & Data Viz:** `react-hook-form` `7.61.1`, `zod` `3.25.76`, `recharts` `2.15.4`, `jspdf` `4.2.1`, `html2canvas` `1.4.1`.
- **Backend / Cloud:** Supabase JS `2.89.0`, 4 Deno Edge Functions (`ai-lab-demo`, `an3s-concierge`, `performance-brief`, `send-contact-email`), PostgreSQL via Supabase (`supabase/migrations/`, 5 files) and Drizzle (`drizzle/migrations/`, 3 files; `drizzle/schema.ts` blank).
- **AI Gateway:** Lovable AI Gateway (`https://ai-gateway.lovable.dev/chat/completions`) using `LOVABLE_API_KEY` secret in Supabase Edge Functions (`google/gemini-3.8-flash` in Concierge, `google/gemini-2.5-flash` in Performance Brief, `google/gemini-3.1-flash-lite` in AI Lab Demo).
- **Testing & Linting:** Vitest `3.2.4` (16 test files in `src/`), Deno test files (2 `validation_test.ts` files), ESLint `9.32.0`, custom DS checker (`scripts/check-design-system.mjs`).
- **CI:** `.github/workflows/design-system.yml` (runs `check-design-system.mjs` only; no build/lint/test/tsc jobs).

### Architecture Flow Diagram

```mermaid
flowchart LR
    Visitor["Browser Visitor"] --> SPA["React 18 + Vite SPA"]
    AdminUser["Admin Owner"] --> SPA
    SPA --> Router["React Router (32 pages)"]
    Router --> DS["AN3S Design System (tokens.css / preset)"]
    Router --> EF_Contact["Edge Fn: send-contact-email"]
    Router --> EF_Concierge["Edge Fn: an3s-concierge"]
    Router --> EF_Brief["Edge Fn: performance-brief"]
    Router --> EF_Lab["Edge Fn: ai-lab-demo"]
    Router --> SupaAuth["Supabase Auth + RLS"]
    EF_Contact --> DB[("PostgreSQL (Supabase)")]
    EF_Lab --> DB
    SupaAuth --> DB
    EF_Concierge --> AI["Lovable AI Gateway"]
    EF_Brief --> AI
    EF_Lab --> AI
```

---

## 3. Feature Status Matrix

| Feature / Area | Status | Evidence | Notes |
| --- | --- | --- | --- |
| Design System & Guard | Complete | `npm run check:ds` passed (15 vendored files) | Zero hard-coded colours/fonts in checked sources |
| Core Portfolio / Services / Work / About | Complete | `src/App.tsx`, `src/pages/*` (32 pages) | Motion v1, persistent nav & nebula film wired |
| AN3S Lab (Galaxy, Rooms, Workshops) | Complete | `src/pages/lab/*`, `supabase/functions/ai-lab-demo/` | PII scrubbing + atomic 300/day cap; missing from `supabase/config.toml` |
| AN3S Concierge | Complete | `src/hooks/useConciergeChat.ts`, `supabase/functions/an3s-concierge/` | IP SHA-256 hashed; in-memory rate limit only |
| Performance Brief Generator | Complete | `supabase/functions/performance-brief/index.ts` | Logs raw IP; leftover `index.ts.orig` present |
| Contact Enquiry Storage | Partial | `supabase/functions/send-contact-email/index.ts` | Stores rows with POPIA consent; email sending unconfigured (`emailStatus: "not_configured"`) |
| Admin Dashboard & Auth | Complete | `src/pages/Admin.tsx`, `src/pages/Auth.tsx`, `private.has_role` | Open signup UI still shown on `/auth`; no DSAR export |
| ROI Calculator | Complete (Hidden) | `AGENTS.md`, `src/components/ai-tools/calculator/` | Intentionally hidden on Home |
| Venture Pages (6 pending ventures) | Partial | `roadmap.md:75` | Missing approved descriptions/roles for 6 ventures |
| POPIA Legal Documentation | Partial | `src/pages/Privacy.tsx:31` | Dated Jan 2025; lacks retention schedule & Information Officer details |
| CI Pipeline (Build/Test/Lint/TSC) | Incomplete | `.github/workflows/design-system.yml` | Only runs `check-design-system.mjs` |
| Local Git & Dependencies | Broken (env) | `.git` missing, `node_modules` absent | Cannot run `git log`, `tsc`, `eslint`, or `vitest` locally |

---

## 4. Environment Variables (Keys Only — Values Redacted)

- `.env` keys detected:
  - `VITE_SUPABASE_PROJECT_ID=[REDACTED_SECRET]`
  - `VITE_SUPABASE_PUBLISHABLE_KEY=[REDACTED_SECRET]`
  - `VITE_SUPABASE_URL=[REDACTED_SECRET]`
- Edge Function runtime secrets referenced in code:
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `LOVABLE_API_KEY`
- Note: `.env` is **not** listed in `.gitignore` (only `*.local` is ignored).

---

## 5. Known Debt & Active Decisions

1. **Additive-only protection:** `PROTECTED_CONTENT.md` guards existing routes, sections, data, AI tools, edge functions, hooks, and contact details.
2. **Design system governance:** Never edit `src/design-system/` directly; sync from upstream via `npm run ds:sync`.
3. **Top open risks:**
   - Missing `.env` in `.gitignore`
   - Wildcard CORS (`*`) on all 4 edge functions
   - Raw IP storage/logging in `send-contact-email` & `performance-brief` (POPIA)
   - Missing `ErrorBoundary` around `<Routes>` in `src/App.tsx`
   - `tsconfig.app.json` has `strict: false`
   - Dual migration history (`supabase/migrations/` vs `drizzle/migrations/`)
   - In-memory rate limiting resets on Edge Function cold starts
   - Missing `node_modules` and `.git` in current local workspace

---

## 6. Audit Log

| Timestamp | Revision | Action | Summary |
| --- | --- | --- | --- |
| 2027-01-01T02:25+02:00 | Rev 1 | Initial read-only audit | Mapped 192 `src/` files, 32 pages, 4 edge functions, 16 Vitest + 2 Deno test files. Ran `npm run check:ds` (PASS). Documented `.git` missing, `node_modules` missing, security/POPIA/CI/TS gaps. |
| 2027-01-01T14:31+02:00 | Rev 4 | Production build verified | `npm run build` PASS (`sitemap.xml` 52 entries, 2589 modules transformed, main bundle `469.08 kB` / `153.11 kB` gzip). Baseline committed (`5a3478d8`). |
| 2027-01-01T15:54+02:00 | Rev 5 | Design system sync & legacy asset cleanup | Synced 23 files from local `an3s-design-system\dist\web` (`a0c65006c632`). Replaced `public/favicon.svg` (`685 KB` → `944 B` exact copy of `an3s-mark.svg`). Deleted unreferenced `src/assets/loading-screen.gif` (`5.5 MB`) and `src/assets/logo.svg` (`685 KB`). Removed obsolete entries from `LEGACY_BRAND_ASSETS`. Committed `af9a872`. |
| 2027-01-01T15:57+02:00 | Rev 6 | First-party SEO assets & hook fix | Replaced external Lovable GCS share/logo URLs in `index.html` and `Seo.tsx` with exact DS copies (`public/an3s-share.png`, `public/an3s-mark-512.png`). Wrapped `Admin.tsx` `fetchSubmissions` in `useCallback` to clear `react-hooks/exhaustive-deps` warning. `check:ds` PASS. |
