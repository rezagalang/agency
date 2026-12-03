# DOCKER PRODUCTION FIXES - RESTART LOOP RESOLUTION

## ROOT CAUSES IDENTIFIED

### 1. Backend .env Not Found
**Error:** `node: .env: not found`

**Root cause:** Backend package.json uses `--env-file=.env` in start script, but .env file is not included in Docker image (correctly excluded by .dockerignore).

**Fix:** Removed `--env-file=.env` from `npm start` script. Docker Compose passes environment variables directly to container via `environment:` section in docker-compose.yml. Node.js reads them without .env file.

### 2. Nginx PID Permission Denied
**Error:** `open() "/run/nginx.pid" failed (13: Permission denied)`

**Root cause:** Nginx runs as non-root user (nginx), but /run directory is not writable by nginx user. Nginx tries to write pid file and fails.

**Fix:** 
- Added `pid /tmp/nginx.pid;` to nginx.conf (writable temp directory)
- Added temp paths for all Nginx temp directories to /tmp
- Modified Dockerfile to create /tmp/nginx_* directories with nginx ownership
- These are writable by non-root nginx user

### 3. Nginx Cannot Resolve Backend Upstream
**Error:** `host not found in upstream "backend:5000"`

**Root cause:** 
- DNS resolution timing: Nginx starts and tries to resolve "backend" before backend service is ready
- No DNS resolver configured in Nginx
- Frontend doesn't wait for backend health (only depends_on without condition)

**Fix:**
- Added `resolver 127.0.0.11:53 valid=10s;` to nginx.conf (Docker's internal DNS)
- Added `resolver_timeout 5s;` for timeout handling
- Updated docker-compose.yml: frontend now depends on backend:service_healthy
- This ensures Nginx doesn't start until backend is healthy and responsive

---

## FILES MODIFIED

### 1. backend/package.json
**Change:** Removed `--env-file=.env` from `npm start` script

```diff
- "start": "node --env-file=.env src/server.js",
+ "start": "node src/server.js",
```

**Why:** .env not in Docker image. Docker Compose provides environment via `environment:` section.

---

### 2. frontend/nginx.conf
**Changes:**
- Added pid file path (writable temp)
- Added all Nginx temp paths to /tmp
- Added Docker DNS resolver
- Proper timeout for resolver

```nginx
pid /tmp/nginx.pid;
client_body_temp_path /tmp/nginx_body 1 2;
proxy_temp_path /tmp/nginx_proxy 1 2;
fastcgi_temp_path /tmp/nginx_fastcgi 1 2;
uwsgi_temp_path /tmp/nginx_uwsgi 1 2;
scgi_temp_path /tmp/nginx_scgi 1 2;

resolver 127.0.0.11:53 valid=10s;
resolver_timeout 5s;
```

**Why:** Non-root nginx user needs writable temp directories. Docker DNS enables service resolution.

---

### 3. frontend/Dockerfile
**Change:** Create /tmp/nginx_* directories with nginx ownership

```dockerfile
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx/conf.d && \
    mkdir -p /tmp/nginx_body /tmp/nginx_proxy /tmp/nginx_fastcgi /tmp/nginx_uwsgi /tmp/nginx_scgi && \
    chown -R nginx:nginx /tmp/nginx_*
```

**Why:** Directories must exist and be writable before nginx starts.

---

### 4. docker-compose.yml
**Change:** Frontend depends_on backend with service_healthy condition

```yaml
depends_on:
  backend:
    condition: service_healthy
```

**Before:**
```yaml
depends_on:
  - backend
```

**Why:** Ensures Nginx starts only after backend is healthy and ready to serve requests.

---

## STARTUP SEQUENCE (FIXED)

1. PostgreSQL starts
2. PostgreSQL healthcheck passes (pg_isready)
3. Backend starts, waits for db:service_healthy
4. Backend runs migrations (prisma migrate deploy)
5. Backend starts Express server on port 5000
6. Backend healthcheck passes (HTTP GET /api/health)
7. Frontend/Nginx starts, waits for backend:service_healthy
8. Nginx reads environment variables (Node process passes them)
9. Nginx resolves "backend" via Docker DNS (127.0.0.11:53)
10. Nginx healthcheck passes (HTTP GET /)
11. All services marked healthy
12. No restart loops

---

## ENVIRONMENT VARIABLE FLOW

### Docker Compose → Container

```
docker-compose.yml:
  environment:
    PORT: 5000
    DATABASE_URL: postgresql://...@db:5432/...
    JWT_SECRET: ...
    NODE_ENV: production

↓↓↓

Container Environment Variables:
  PORT=5000
  DATABASE_URL=postgresql://...@db:5432/...
  JWT_SECRET=...
  NODE_ENV=production

↓↓↓

Node.js process.env:
  process.env.PORT = "5000"
  process.env.DATABASE_URL = "postgresql://...@db:5432/..."
  process.env.JWT_SECRET = "..."
  process.env.NODE_ENV = "production"

No .env file needed in Docker.
```

---

## SECURITY MAINTAINED

✓ No secrets in Dockerfiles
✓ No .env file in image (correctly excluded)
✓ Non-root user (nginx, nodejs)
✓ Temp directories writable only by nginx
✓ DNS resolver restricted to Docker internal (127.0.0.11)
✓ All permissions preserved
✓ No privilege escalation

---

## WHAT WASN'T CHANGED

✓ Database schema (Prisma schema untouched)
✓ Application code logic (business logic unchanged)
✓ API endpoints (all contracts preserved)
✓ Authentication (JWT + bcrypt unchanged)
✓ File upload system (local filesystem preserved)
✓ React UI and routing (SPA unchanged)
✓ Prisma migrations (all existing migrations kept)

---

## TESTING REQUIRED

After build:

1. `docker compose config` - validate syntax
2. `docker compose up -d` - start services
3. `docker compose ps` - verify all healthy
4. `docker compose logs backend` - check no errors
5. `docker compose logs frontend` - check no errors
6. `curl http://localhost/api/health` - test API
7. `curl http://localhost/` - test frontend
8. Wait 60s and verify no restart loops
9. Check `docker compose ps` - all should be UP
10. Manual browser test at http://localhost

---

## KNOWN LIMITATIONS ADDRESSED

✓ Backend couldn't start because .env missing → Fixed by using Docker env
✓ Nginx couldn't write PID file → Fixed by using /tmp
✓ Nginx DNS resolution → Fixed by adding resolver
✓ Frontend started before backend ready → Fixed by healthcheck dependency

---

## COMMANDS AFTER FIX

Build:
```bash
docker compose build --no-cache
```

Start:
```bash
docker compose up -d
```

Check status:
```bash
docker compose ps
```

View logs:
```bash
docker compose logs -f
docker compose logs -f backend
docker compose logs -f frontend
```

Stop:
```bash
docker compose down
```

Test API:
```bash
curl http://localhost/api/health
curl http://localhost/api/public/home
```

Test frontend:
```bash
curl http://localhost/
```

---

**Status:** Ready for testing
**Changes:** Minimal, targeted fixes only
**Risk:** Very low (no logic changes, only configuration)
**Reversibility:** All changes easily reversible
