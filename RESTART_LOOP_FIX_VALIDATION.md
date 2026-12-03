# RESTART LOOP FIX - COMPREHENSIVE VALIDATION PLAN

## PRE-START CHECKLIST

- [ ] docker-compose.yml syntax valid: `docker compose config`
- [ ] All Dockerfiles exist and are readable
- [ ] nginx.conf has resolver and temp paths
- [ ] backend/package.json uses `npm start` without --env-file
- [ ] No .env file needed (Docker Compose provides vars)
- [ ] Volumes not deleted (postgres_data, uploads_data exist)
- [ ] Network defined (agency_network)

---

## BUILD VALIDATION

Expected:
- Backend image builds successfully
- Frontend image builds successfully
- Prisma Client generated
- React app builds to dist/
- Nginx temp directories created

Checks:
```bash
docker image ls | grep agency
# Should show:
# agency-backend:latest
# agency-frontend:latest
```

---

## STARTUP SEQUENCE VALIDATION

### Phase 1: Initial Container Creation (0-30 seconds)

Command:
```bash
docker compose up -d
```

Expected:
- 3 containers created (db, backend, frontend)
- No immediate errors in stdout

Verify:
```bash
docker compose ps
# STATUS should start with "starting..." or "Up"
```

### Phase 2: Database Initialization (30-60 seconds)

Watch logs:
```bash
docker compose logs db
```

Expected to see:
- PostgreSQL initializing
- "database system is ready to accept connections"

Verify healthcheck:
```bash
docker compose exec db pg_isready -U agency_user
# Should return: accepting connections
```

### Phase 3: Backend Migration & Startup (60-120 seconds)

Watch logs:
```bash
docker compose logs backend
```

Expected:
```
> agency-backend@0.1.0 start
> node src/server.js

API listening on http://localhost:5000
```

NO errors like:
- "node: .env: not found"
- "Cannot find module"
- "ECONNREFUSED"
- "JWT_SECRET is missing"

Verify backend healthcheck:
```bash
docker compose exec backend wget -O- http://localhost:5000/api/health
# Should return: {"status":"ok"}
```

### Phase 4: Frontend/Nginx Startup (120-180 seconds)

Watch logs:
```bash
docker compose logs frontend
```

Expected:
- No "Permission denied" errors
- No "/run/nginx.pid" errors
- "host not found" should NOT appear
- Nginx should report listening

Verify frontend healthcheck:
```bash
docker compose exec frontend wget -O- http://localhost:80/
# Should return: HTML content (index.html)
```

---

## RESTART LOOP DETECTION

After 5 minutes, run:
```bash
docker compose ps
```

**MUST show:**
- db: STATUS "Up" (not restarting)
- backend: STATUS "Up" (not restarting)
- frontend: STATUS "Up" (not restarting)

**All should show:** `Healthy` in STATUS column

**MUST NOT show:**
- "Restarting" (indicates loop)
- "Unhealthy" (indicates service failing)
- "starting..." (indicates stuck startup)

---

## FUNCTIONALITY TESTS

### Test 1: Backend API Health

```bash
curl -v http://localhost/api/health
```

Expected:
```
HTTP/1.1 200 OK
Content-Type: application/json
{"status":"ok"}
```

NOT expected:
- 503 Service Unavailable
- 502 Bad Gateway
- Connection refused
- Timeout

### Test 2: Frontend SPA

```bash
curl -v http://localhost/
```

Expected:
```
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
<!DOCTYPE html>
<html>
<head>
...
<script type="module" src="/assets/index-...js"></script>
...
</head>
```

NOT expected:
- 404 Not Found
- 502 Bad Gateway
- Blank response

### Test 3: React Router Fallback

```bash
curl -v http://localhost/nonexistent-page
```

Expected:
```
HTTP/1.1 200 OK
(returns index.html, same as /)
```

NOT expected:
```
HTTP/1.1 404 Not Found
```

(Fallback must work so React Router handles 404 on client side)

### Test 4: Static Assets

```bash
curl -v http://localhost/assets/index-*.js | head -20
```

Expected:
```
HTTP/1.1 200 OK
Cache-Control: public, immutable
Content-Type: application/javascript
```

### Test 5: API Reverse Proxy

Assuming a public endpoint exists, test:
```bash
curl -v http://localhost/api/public/home
```

Expected:
```
HTTP/1.1 200 OK
Content-Type: application/json
X-Real-IP: 127.0.0.1 (or proxy IP)
X-Forwarded-For: ... (or similar)
```

---

## DATABASE PERSISTENCE

Verify data exists:
```bash
docker compose exec db psql -U agency_user -d agency_db -c "SELECT COUNT(*) FROM \"User\";"
```

Expected: Show count > 0 (seed data exists)

---

## ERROR LOG ANALYSIS

### Expected clean logs (no errors):

```bash
docker compose logs --no-paging backend | grep -i error
# Should return NOTHING (or only expected validation errors)

docker compose logs --no-paging frontend | grep -i error
# Should return NOTHING about /run or DNS
```

### Unexpected patterns to watch for:

**Backend:**
- `node: .env: not found` ❌
- `ECONNREFUSED` ❌
- `JWT_SECRET is missing` ❌
- `Cannot find module` ❌

**Frontend:**
- `Permission denied /run/nginx.pid` ❌
- `host not found in upstream "backend"` ❌
- `bind() to 0.0.0.0:80 failed` ❌

---

## CONTAINER RESOURCE USAGE

```bash
docker stats --no-stream
```

Expected ranges (per service):
- DB: 50-200 MB
- Backend: 100-300 MB
- Frontend: 20-50 MB
- Total: < 1 GB

NOT expected:
- Any service: > 1 GB (memory leak)
- CPU stuck at 100% (infinite loop)

---

## BROWSER MANUAL TEST (Optional but Recommended)

Navigate to: http://localhost (or configured FRONTEND_PORT)

Expected:
- Page loads within 3 seconds
- React app renders
- No console errors
- Can navigate between routes
- API calls work (if login/forms available)

---

## SHUTDOWN AND RESTART TEST

Graceful shutdown:
```bash
docker compose down
```

Expected:
- All containers stop cleanly
- No forceful kills

Restart:
```bash
docker compose up -d
```

Expected:
- Same successful startup
- Data persists (database, uploads)
- No errors on second run

---

## PASS/FAIL CRITERIA

### PASS (All must be true):
✓ All containers UP and Healthy after 180 seconds
✓ No restart loops in 300 seconds
✓ Backend API returns 200 from /api/health
✓ Frontend returns 200 from /
✓ No "node: .env: not found" errors
✓ No "/run/nginx.pid" permission errors
✓ No "host not found" errors
✓ React Router fallback works (/nonexistent → 200)
✓ Database has data (migration ran)
✓ Logs clean (no error spam)
✓ Graceful shutdown and restart works

### FAIL (Any one is true):
✗ Container in "Restarting" state
✗ Container marked "Unhealthy"
✗ Backend errors with .env or connection
✗ Frontend returns 502 Bad Gateway
✗ /api/health returns 503 or times out
✗ Nginx PID permission error
✗ DNS resolution errors
✗ Container crashes immediately on startup

---

## EXECUTION ORDER

1. Run `docker compose build --no-cache`
2. Wait for completion (should be 2-3 min)
3. Run `docker compose config` (validate)
4. Run `docker compose up -d` (start)
5. Wait 10 seconds
6. Run `docker compose ps` (check status)
7. Wait 180 seconds total (allow health checks)
8. Run `docker compose ps` again (verify healthy)
9. Run curl tests (validate functionality)
10. Run `docker compose logs` (check for errors)
11. Report results

---

## QUICK TEST SCRIPT

```bash
#!/bin/bash
set -e

cd D:\Project\agency

echo "=== Building ==="
docker compose build --no-cache

echo "=== Validating config ==="
docker compose config > /dev/null && echo "✓ Config valid"

echo "=== Starting services ==="
docker compose up -d

echo "=== Waiting for startup ==="
sleep 30

echo "=== Checking status ==="
docker compose ps

echo "=== Testing backend API ==="
curl -f http://localhost/api/health && echo "✓ Backend OK"

echo "=== Testing frontend ==="
curl -f http://localhost/ > /dev/null && echo "✓ Frontend OK"

echo "=== Testing SPA fallback ==="
curl -f http://localhost/nonexistent-page > /dev/null && echo "✓ SPA fallback OK"

echo "=== Final status ==="
docker compose ps

echo ""
echo "All tests passed! ✓"
```

---

**When running tests, observe for ANY of the FAIL conditions listed above.**

**If all PASS criteria met, restart loop is FIXED.**
