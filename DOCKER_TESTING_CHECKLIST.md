# Docker Deployment Testing Checklist

## Pre-Deployment

- [ ] `.env` file created and populated with secure values
- [ ] `POSTGRES_PASSWORD` changed from defaults
- [ ] `JWT_SECRET` is at least 16 characters
- [ ] `ADMIN_PASSWORD` is at least 10 characters
- [ ] `CLIENT_ORIGIN` matches actual deployment domain
- [ ] `.gitignore` includes `.env` files
- [ ] No secrets hardcoded in Docker files or source code

## Build Verification

```bash
docker compose config
```

- [ ] No validation errors
- [ ] All services defined (db, backend, frontend)
- [ ] All volumes defined (postgres_data, uploads_data)
- [ ] Network defined (agency_network)

```bash
docker compose build
```

- [ ] backend image builds successfully
- [ ] frontend image builds successfully
- [ ] No "ERROR" in build output
- [ ] Image sizes reasonable (not bloated)

## Service Startup

```bash
docker compose up -d
```

- [ ] All containers created
- [ ] No immediate crashes

```bash
docker compose ps
```

After 30-60 seconds:
- [ ] All services show STATUS "Up"
- [ ] All services show "healthy" (not "starting" or "unhealthy")
  - [ ] agency_postgres: healthy
  - [ ] agency_backend: healthy
  - [ ] agency_frontend: healthy

## Database Verification

```bash
docker compose logs db
```

- [ ] PostgreSQL initialized
- [ ] No authentication errors
- [ ] Database "agency_db" created

```bash
docker compose exec db pg_isready -U agency_user
```

- [ ] Returns 0 (ready)

```bash
docker compose exec db psql -U agency_user -d agency_db -c "SELECT version();"
```

- [ ] PostgreSQL version displayed

## Backend Verification

```bash
docker compose logs backend
```

- [ ] "Prisma schema loaded from"
- [ ] "API listening on" (or similar)
- [ ] No "ECONNREFUSED" (db connection errors)
- [ ] No migration errors

```bash
docker compose exec backend wget -O- http://localhost:5000/api/health
```

- [ ] Response: `{"status":"ok"}`
- [ ] HTTP 200

```bash
curl http://localhost/api/health
```

(From host machine, through Nginx reverse proxy)

- [ ] Response: `{"status":"ok"}`
- [ ] HTTP 200

## Frontend Verification

```bash
docker compose logs frontend
```

- [ ] No Nginx errors
- [ ] "nginx entered RUNNING state"

```bash
curl http://localhost/
```

(Or configured FRONTEND_PORT)

- [ ] Returns HTML (index.html)
- [ ] Contains React app markup

```bash
curl -I http://localhost/
```

- [ ] HTTP 200
- [ ] `Content-Type: text/html`

```bash
curl http://localhost/assets/index-*.js
```

(Check actual filename from logs)

- [ ] Returns JavaScript
- [ ] HTTP 200

## API Integration

```bash
curl http://localhost/api/health
```

- [ ] HTTP 200
- [ ] JSON response

```bash
curl http://localhost/api/public/home
```

(Or relevant public endpoint)

- [ ] HTTP 200
- [ ] Valid JSON response
- [ ] No CORS errors in response headers

## Nginx Reverse Proxy

```bash
curl -v http://localhost/api/health 2>&1 | grep "X-"
```

- [ ] Headers forwarded from backend visible
- [ ] No "502 Bad Gateway"

```bash
curl -I http://localhost/assets/index-*.css
```

- [ ] HTTP 200
- [ ] `Cache-Control: public, immutable` or `30d`

```bash
curl -I http://localhost/index.html
```

- [ ] HTTP 200
- [ ] `Cache-Control: no-cache` or `no-store`
- [ ] NOT "30d" (index.html should not be cached aggressively)

## SPA Routing

```bash
curl http://localhost/nonexistent-route
```

- [ ] Returns index.html (HTTP 200)
- [ ] Does NOT return 404

```bash
curl http://localhost/admin
```

- [ ] Returns index.html
- [ ] React Router handles 404 on client side

```bash
curl http://localhost/api/nonexistent
```

- [ ] Returns 404 (API endpoints should NOT fallback to index.html)

## Volume Persistence

```bash
docker compose exec backend ls -la /app/uploads
```

- [ ] Directory exists
- [ ] Owned by nodejs user
- [ ] Writable

Create test file:

```bash
docker compose exec backend touch /app/uploads/test.txt
```

Stop and restart backend:

```bash
docker compose restart backend
```

Verify file still exists:

```bash
docker compose exec backend ls /app/uploads/test.txt
```

- [ ] File exists after restart

## Database Persistence

Verify data exists:

```bash
docker compose exec db psql -U agency_user -d agency_db -c "SELECT COUNT(*) FROM \"User\";"
```

- [ ] Shows count (seed data or existing records)

Stop and recreate all containers without deleting volumes:

```bash
docker compose down
docker compose up -d
```

Verify data still exists:

```bash
docker compose exec db psql -U agency_user -d agency_db -c "SELECT COUNT(*) FROM \"User\";"
```

- [ ] Same count as before
- [ ] Data persisted

## Authentication Flow (if manual testing possible)

Via browser at http://localhost:FRONTEND_PORT:

- [ ] Can access public homepage
- [ ] Can navigate to login page
- [ ] Login form loads
- [ ] Submitting login creates HTTP POST to /api/auth/login
- [ ] Success response includes JWT token
- [ ] Token stored in cookies or localStorage
- [ ] Can access admin pages after login
- [ ] Logout clears token
- [ ] Cannot access admin pages after logout (redirects to login)

## File Upload (if applicable)

Via browser or manual API call:

- [ ] Upload endpoint receives multipart form data
- [ ] File saved to /app/uploads volume
- [ ] Response includes file URL
- [ ] File persists after container restart
- [ ] File accessible via /uploads/* endpoint through Nginx

## Performance / Resource Usage

```bash
docker stats
```

- [ ] Memory usage reasonable (< 1GB combined)
- [ ] CPU not stuck at 100%
- [ ] No excessive disk I/O

## Logs Monitoring

```bash
docker compose logs -f --tail 50
```

- [ ] No continuous errors
- [ ] No "WARN" or "ERROR" spam
- [ ] Requests logged normally

## Cleanup & Stop

```bash
docker compose down
```

- [ ] All containers stopped
- [ ] No errors during shutdown

Verify volumes persist:

```bash
docker volume ls | grep agency
```

- [ ] postgres_data present
- [ ] uploads_data present

Restart:

```bash
docker compose up -d
```

- [ ] Data restored
- [ ] Services healthy again

## Production Readiness Checklist

- [ ] All health checks green
- [ ] No hardcoded secrets
- [ ] No development config in production
- [ ] Logs clean (no spam)
- [ ] Database backup tested
- [ ] Nginx reverse proxy working
- [ ] API accessible through proxy
- [ ] Frontend assets cached appropriately
- [ ] SPA routing working (no 404 on client routes)
- [ ] Database migrations ran (prisma migrate deploy executed)
- [ ] Volumes persistent (can survive container recreation)
- [ ] Non-root users (nodejs, nginx)
- [ ] File permissions correct
- [ ] All containers restart with `unless-stopped` policy

## If Issues Found

### Container won't start

```bash
docker compose logs SERVICE_NAME
```

Look for:
- Database connection errors (wait longer, increase healthcheck timeout)
- File not found errors (check volume mounts, permissions)
- Port conflicts (check FRONTEND_PORT, PORT in .env)

### Database migration failed

```bash
docker compose exec backend npx prisma migrate status
```

Check which migration failed. Manual intervention may be needed.

### Frontend build errors

```bash
docker compose logs frontend
```

Check for:
- Module not found
- Vite build errors
- Missing environment variables

### API returning 502

```bash
docker compose logs frontend
```

Nginx error logs show proxy failure. Check:

```bash
docker compose ps backend
docker compose logs backend
```

Is backend healthy and listening?

### Files not persisting

```bash
docker volume ls
docker volume inspect agency_uploads_data
```

Verify volume exists and has correct mount point in compose file.

### Excessive memory usage

Check if large data operations happening:

```bash
docker stats
docker compose logs backend | grep -i "memory\|heap"
```

May need to increase container resource limits in compose file.

## Sign-Off

After all checks pass:

- [ ] Ready for production deployment
- [ ] Team notified of deployment
- [ ] Monitoring set up
- [ ] Backup schedule confirmed
- [ ] Rollback procedure documented
