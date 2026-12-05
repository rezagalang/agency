# BUG REPORT — Agency Project QA Audit

Audit date: 2026-12-04 → 2026-12-05
Method: live API testing (custom harness), Playwright E2E, Vitest unit tests, `node --test` backend tests, manual code review, `npm audit`.

Status legend: **FIXED** = bug confirmed, fixed, and retested · **OPEN** = known, documented, not fixed (reason given) · **CLOSED** = not a bug.

---

## BUG-001 — Documentation contains wrong admin credentials (MEDIUM)

**Status: FIXED**

Docs (`README.md`, `HANDOFF.md`, `IMPLEMENTATION_STATUS.md`, `TEST_CHECKLIST.md`) told testers to log in with `admin@example.com` / `ChangeMe123!@#`. Those credentials do not exist; the real admin account is created by `backend/prisma/seed.js` from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env`.

- **Impact:** testers could not log in; risk of someone "fixing" it by changing the real password.
- **Fix:** all docs now reference `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env` without hardcoding any secret. Verified with a repo-wide search: no `ChangeMe123` / `admin@example.com` remains in documentation (test fixtures using mock emails are unaffected).
- **Retest:** grep across `*.md` returns no matches.

---

## BUG-002 — Homepage crashes (white screen) when a section loses nested CTA fields (HIGH)

**Status: FIXED**

`HeroSection`, `CTABanner`, and `BlogSection` accessed nested fields unconditionally (`data.primaryCta.href`, `data.secondaryCta.href`, `data.link.href`). The section editor (Zod `jsonObject` schema) accepts *any* JSON object, so saving a hero/CTA/blog section without those nested keys is a normal, supported operation.

- **Reproduction (confirmed on live server):** `PUT /api/admin/sections/hero` with content missing `primaryCta` → homepage renders blank; console: `Cannot read properties of undefined (reading 'href')`.
- **Fix:** optional chaining + conditional rendering in `frontend/src/components/home/HeroSection.jsx`, `CTABanner.jsx`, `BlogSection.jsx` — buttons/links simply don't render when the data isn't there.
- **Retest:** diagnostic script re-ran the same PUT → page renders H1 correctly, zero page errors, content restored afterwards. Regression test added: `frontend/src/pages/HomePage.test.jsx` → *"still renders when optional nested CTA structures are missing (regression)"*.

---

## BUG-003 — Horizontal overflow (8 px) at 1280 px viewport (MEDIUM)

**Status: FIXED**

Carousel prev/next arrow buttons (`-left-12` / `-right-12`, visible from `xl:` = 1280 px) pushed `scrollWidth` to 1288 px on a 1280 px viewport → horizontal scrollbar on the exact breakpoint where the container (`max-w-site: 1280px`) touches the screen edge.

- **Reproduction:** Playwright assertion failed at 1280 px: `scrollWidth 1288 > clientWidth 1280`; element dump located the two arrow `<button>`s at `[-8..32]` and `[1248..1288]`.
- **Fix:** `frontend/src/components/common/Carousel.jsx` — side arrows now appear only from `min-[1400px]`, inline small arrows are used below that.
- **Retest:** Playwright E2E *"no broken images and no horizontal overflow at every breakpoint"* passes at 1440/1280/768/390/360 px.

---

## BUG-004 — All seeded blog articles have empty detail pages (MEDIUM)

**Status: FIXED**

`backend/prisma/seed.js` never mapped `body`/`excerpt`, and `seedData.js` didn't define them → all 4 published posts rendered an empty `<div>` on `/blog/:slug`.

- **Reproduction:** DB check showed `hasBody: false, hasExcerpt: false` for all 4 posts.
- **Fix:**
  1. `seedData.js` — added real `excerpt` + `body` content for all 4 articles (new installs get full content).
  2. `seed.js` — now maps `excerpt`/`body`.
  3. `backend/prisma/backfill-blog.mjs` — one-time, non-destructive backfill that **only** fills rows where `body`/`excerpt` are empty (never overwrites existing content); run once, updated 4 rows.
  4. `ContentPages.jsx` — defensive fallback text when an article truly has no content.
- **Retest:** script output `done: 4 row(s) updated`; detail endpoint now returns full body; E2E blog detail test passes.

---

## BUG-005 — Footer column links all point to `#` (LOW)

**Status: FIXED**

`Footer.jsx` rendered every footer info/service item as `<Link to="#">` — clicking navigated nowhere (dead links). The footer settings schema only stores label strings, and no route data exists for them.

- **Fix:** `frontend/src/components/layout/Footer.jsx` — labels are mapped to real routes when one exists (`About us`→`/about`, `Case studies`→`/case-studies`, `News & articles`→`/blog`, `Contact`→`/contact`, service names→`/services`, …); labels without a matching page render as plain text instead of a dead link.
- **Retest:** E2E homepage (console + navigation) passes; no `to="#"` remains in `frontend/src`.

---

## BUG-006 — `dotenv` imported but not a declared dependency (HIGH)

**Status: FIXED**

`backend/src/server.js` line 1 is `import 'dotenv/config.js'`, but `dotenv` was only a *transitive devOptional* dependency (via Prisma's `c12`). Running `npm audit fix` pruned it → **backend crashed with `ERR_MODULE_NOT_FOUND` on every restart**.

- **Reproduction (confirmed):** touched `server.js` → `node --watch` restarted → `Cannot find package 'dotenv'`; `/api/health` unreachable.
- **Fix:** `dotenv` added as an explicit dependency in `backend/package.json`.
- **Retest:** backend restarts cleanly; `/api/health` → `{"status":"ok"}`; full backend suite passes.

---

## BUG-007 — Homepage carousel arrows break layout (covered by BUG-003)

Same root cause as BUG-003; kept separate in the test log for traceability. **Status: FIXED** (same change).

---

## BUG-008 — Bundle size: 1,298 kB main chunk / 71% of it Lucide icons (MEDIUM, performance)

**Status: FIXED**

`frontend/src/components/common/Icon.jsx` used `import * as Lucide from 'lucide-react'`, pulling the **entire 2,600-icon catalog** into the main bundle.

- **Measurement (before/after builds):**
  | chunk | before | after |
  |---|---|---|
  | index (first-load) | 1,074 kB (232 kB gz) | **375 kB (113 kB gz)** |
  | lucide catalog | inlined | 717 kB **lazy** (loaded only on demand) |
  | vendor split | none | react 52 kB / motion 71 kB / net 102 kB |
- **Fix:**
  1. Named-import registry of 187 popular icons (all seed-data icons + common business/UI icons) rendered synchronously — tree-shaking works.
  2. Icons outside the registry fall back to a dynamic `import('lucide-react')` (cached after first use), so **the full catalog still works** — no feature removed, only lazy-loaded. Unknown/typo names still fall back to `Circle`, as before.
  3. `vite.config.js`: `manualChunks` for react/motion/net vendors; `chunkSizeWarningLimit: 750` with an explanatory comment (the 717 kB Lucide chunk is intentionally lazy).
- **Retest:** `npm run build` completes with **no warnings**; frontend unit tests 31/31; E2E homepage passes (icons render).

---

## BUG-009 — Dependency vulnerabilities (npm audit) (HIGH)

**Status: FIXED**

| package | severity | advisory | fix |
|---|---|---|---|
| `zod` 3.25.76 (backend + frontend) | high | GHSA-mrhx-c7xc-m3w5 memory exhaustion on oversized collections | upgraded to **zod 4.6.7** |
| `tar` ≤8.0.1 via `bcrypt@5.1.1` → `@mapbox/node-pre-gyp` | critical | multiple path-traversal/DoS advisories | upgraded to **bcrypt 6.0.0** (drops node-pre-gyp/tar entirely) |
| `deepmerge-ts`, `effect` via `prisma` toolchain | high | stack exhaustion / ReDoS | `npm audit fix` (lockfile update) |
| frontend `zod` | high | same as above | zod 4.6.7 + `@hookform/resolvers` **3 → 7** (v3 resolver can't handle zod 4) |

- **Retest after upgrades:** backend 39/39 (including bcrypt hash compatibility with the existing `$2b$12$` seed hash), frontend 31/31, API harness 124/124, E2E 15/15, `npm audit` → **0 vulnerabilities in both backend and frontend**.

---

## BUG-010 — Dev server crashes with EBUSY watching `frontend.zip` (LOW, Windows-only)

**Status: FIXED**

Vite's file watcher tried to watch `frontend/frontend.zip` (a user archive, frequently locked by an antivirus/archiver process on Windows) and the thrown `EBUSY` error killed the dev server process entirely.

- **Reproduction (observed live):** frontend background shell exited with `Error: EBUSY: resource busy or locked, watch 'D:\Project\agency\frontend\frontend.zip'`.
- **Fix:** `frontend/vite.config.js` — `server.watch.ignored: ['**/*.zip']`. Archives are irrelevant to HMR; the file itself was **not** touched or deleted.
- **Retest:** dev server restarted → `http://localhost:5173` returns HTTP 200; subsequent E2E run passed against it.

---

## Observations (not bugs, documented)

1. **Main bundle still 375 kB (113 kB gz)** — acceptable for a marketing site; further gains would require lazy public routes (judged not worth the UX trade-off in this audit).
2. **`admin/config.js` icon field hint** lists example names; with BUG-008's fallback, any Lucide name still works (rare names lazy-load).
3. **Footer search form** does nothing (`onSubmit` preventDefault) — decorative by design; no search backend exists. Not changed.
4. **Seed `navItem` rows** all use `location: 'header'`; `footer-info`/`footer-services` enum exists in the schema but is not exposed in the admin UI nor consumed by the public API — unused feature surface, harmless.
5. **Login rate limit** (10/15 min/IP, in-memory) is active — test runs restart the backend between suites to reset it (documented in test scripts).

---

## Test evidence summary (final)

| suite | result | when |
|---|---|---|
| API harness (live server, 124 checks) | **124/124 PASS** | after all fixes |
| Backend `node --test` (39 tests) | **39/39 PASS** | after all fixes |
| Frontend Vitest (31 tests) | **31/31 PASS** | after all fixes |
| Playwright E2E (15 tests) | **15/15 PASS** | after all fixes |
| `npm run build` | success, no warnings | after BUG-008 |
| `npm audit` (backend + frontend) | **0 vulnerabilities** | after BUG-009 |
