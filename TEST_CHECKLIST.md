# Agency Site - Test Checklist

> Updated after the full QA audit (2026-12-05). Every automated item below was
> executed against the running app — see `FINAL_REPORT.md` for raw counts and
> `BUG_REPORT.md` for the bugs found and fixed along the way.

## Dev Environment
- Backend: http://localhost:4000 ✓ (verified `GET /api/health` → `{"status":"ok"}`)
- Frontend: http://localhost:5173 ✓ (verified HTTP 200)
- Database: PostgreSQL seeded with images ✓ (seed counts verified)

## Public Pages (Test All Routes) — automated in `e2e/public.spec.js`
- [x] `/` - Homepage loads, images display (E2E: *homepage renders every section*)
- [x] `/about` - About page renders (E2E: *header navigation reaches every public page*, *about page renders every section from the CMS*)
- [x] `/services` - Services list shows 4 items (E2E: *services list shows seeded services*)
- [x] `/services/business-financial-advisory` - Detail page loads (same test)
- [x] `/case-studies` - 5 case studies display (navigation test)
- [x] `/blog` - 4 blog posts show (E2E: *blog list and article detail render*)
- [x] `/blog/preparing-for-growth` - Article detail loads (same test; content backfilled — BUG-004)
- [x] `/contact` - Form renders, validation works (E2E: *contact form validates input and submits*)
- [x] Unknown route shows the 404 page (E2E: *unknown route shows the 404 page*)

## Contact Form — automated in E2E + `frontend/src/pages/ContactPage.test.jsx`
- [x] Empty submit shows validation errors (E2E + unit)
- [x] Invalid email shows error (unit)
- [x] Valid submit succeeds, shows success message (unit; real API call in E2E)
- [x] Form resets after success (unit)
- [x] API POST to `/api/public/contact` works (API harness + E2E)

## Admin CMS — automated in `e2e/admin.spec.js` + `backend/test/api.test.js`
- [x] Navigate to `/admin/login` (E2E)
- [x] Login with the admin credentials stored in `backend/.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`) (E2E + API harness)
- [x] Dashboard loads with stats (API harness: all 7 counters numeric)
- [x] Edit section: hero (title, description, image) (E2E: *section editor saves and the change shows on the homepage*)
- [x] Save changes persist (same test — change verified on public homepage)
- [x] Media library shows upload button (E2E)
- [x] Upload image succeeds (E2E: *media upload shows preview*; API harness: file served, then deleted)
- [x] CRUD service: create, read, update, delete (E2E + API harness full lifecycle)
- [x] Logout works, redirects to login (E2E: *logout ends the session and protects admin pages again*)
- [x] Protected pages redirect without a session (E2E)
- [x] Search + status filter on list pages (E2E)

## Images — automated in `e2e/public.spec.js`
- [x] Hero image displays (broken-image assertion at 5 breakpoints)
- [x] Service cards show images
- [x] Case study photos display
- [x] Blog thumbnails load
- [x] Partner logos render (text or `<img>`; unit-tested)
- [x] All Unsplash URLs load without 404 (`document.images` naturalWidth check)

## Responsive — automated (no longer manual)
- [x] Desktop 1440 px: full layout, no horizontal scroll
- [x] 1280 px: no horizontal scroll (regression test for BUG-003)
- [x] Tablet 768 px: layout scales, no overflow
- [x] Mobile 390 / 360 px: no overflow, touch layout intact

## API Endpoints - automated in `backend/test/api.test.js` (43) + harness (124)
```bash
# Public endpoints
curl http://localhost:4000/api/public/home
curl http://localhost:4000/api/public/services
curl http://localhost:4000/api/public/case-studies

# Admin (requires JWT token from login; credentials come from backend/.env)
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$ADMIN_EMAIL\",\"password\":\"$ADMIN_PASSWORD\"}"
```
- [x] All public endpoints return correct shapes (harness)
- [x] Auth guard: every `/admin/*` route returns 401 without a token (7 routes tested)
- [x] Validation: 400 + `VALIDATION_ERROR` on bad/missing/wrong-typed input
- [x] Duplicate slug → 409, unknown id → 404
- [x] Rate limit: 10 logins/15 min → 429 `RATE_LIMITED`
- [x] Uploads: type/size/magic-byte checks, traversal rejected, delete removes file
- [x] Reorder endpoint changes and restores order
- [x] SQL injection attempt handled; no stack traces/hashes/tokens leaked in errors
- [x] CORS allows only the configured origin
- [x] JSON bodies > 1 MB → 413

## Browser Console — automated via `trackPageErrors` in every E2E test
- [x] No JavaScript errors (expected 401s on auth probes are filtered; favicon noise filtered)
- [x] No network 404s for app resources
- [x] No console warnings related to images

## Build Test
```bash
npm run build  # Frontend production build
```
- [x] Vite build succeeds (no warnings after vendor split — BUG-008)
- [x] No warnings about missing dependencies

## Security / Dependencies
- [x] `npm audit` backend: 0 vulnerabilities
- [x] `npm audit` frontend: 0 vulnerabilities
- [x] Passwords stored as bcrypt hashes, never plaintext
- [x] JWT cookie flags + CORS verified
- [x] No secrets hardcoded in docs or tests

---

## Critical Issues Found

See `BUG_REPORT.md` — 10 bugs found and fixed (2 high, 4 medium, 2 low, 2 dependency/security), including a full homepage crash on missing CTA data, an 8 px overflow at 1280 px, empty blog articles, a backend crash from an undeclared `dotenv` dependency, a 740 kB bundle bloat from `import * as lucide-react`, and a Windows EBUSY dev-server crash.

---

## Sign-Off
- Tester: automated QA audit (API harness + node:test + Vitest + Playwright)
- Date: 2026-12-05
- Status: **PASS** - 124 API + 43 backend + 31 frontend + 15 E2E = **213/213 automated checks green**
