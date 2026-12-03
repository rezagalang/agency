# Docker Deployment Architecture - Agency Website

## Overview

Production-ready Docker containerization with:
- Frontend: React 19 + Vite, served by Nginx
- Backend: Node.js 20 + Express, runs migrations
- Database: PostgreSQL 17
- Networking: Docker internal bridge network
- Storage: Named volumes for persistence

All orchestrated via Docker Compose.

## Services

### frontend (Nginx)
- Builds React app to dist/
- Serves static files with caching headers
- Reverse proxies /api/* to backend
- SPA fallback routing via try_files
- Port: configurable (FRONTEND_PORT, default 80)
- Healthcheck: HTTP GET /

### backend (Node.js)
- Runs `prisma migrate deploy` on startup
- Serves /api/* endpoints
- Trusts proxy headers from Nginx (trust proxy = 1)
- PORT: 5000 (internal, not exposed to host)
- Healthcheck: HTTP GET /api/health
- User: nodejs (uid 1001)
- Volumes: uploads_data at /app/uploads

### db (PostgreSQL)
- Version: postgres:17-alpine
- Internal only (no host port exposure by default)
- Healthcheck: pg_isready
- Volume: postgres_data
- Credentials from .env

## Volumes

- **postgres_data**: PostgreSQL database directory
- **uploads_data**: Backend /app/uploads (file uploads)

Both persistent across container restarts.

## Environment Variables

Required:
```
POSTGRES_DB=agency_db
POSTGRES_USER=agency_user
POSTGRES_PASSWORD=...

DATABASE_URL=postgresql://agency_user:PASSWORD@db:5432/agency_db

JWT_SECRET=... (min 16 chars)
NODE_ENV=production

CLIENT_ORIGIN=http://localhost (or your domain)

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=... (min 10 chars)

FRONTEND_PORT=80
VITE_API_URL=/api
```

## Startup Sequence

1. `docker compose up -d`
2. PostgreSQL container starts, initializes
3. Database healthcheck passes
4. Backend container starts, waits for db:service_healthy
5. Backend runs: `npx prisma migrate deploy`
6. Backend listens on 5000
7. Frontend container starts, depends_on backend
8. Nginx healthcheck passes
9. All containers marked healthy

Frontend accessible at http://localhost:FRONTEND_PORT

## Dockerfile Strategy

### Backend (Multi-stage)

Stage 1 (builder):
- Node 20 Alpine
- npm ci (uses package-lock.json)
- Prisma generate (postinstall)
- Copies prisma/schema.prisma and migrations

Stage 2 (production):
- Node 20 Alpine
- adduser nodejs (non-root, uid 1001)
- Copy node_modules from stage 1
- Copy Prisma artifacts
- mkdir /app/uploads
- Runs: `prisma migrate deploy && npm start`

Result: lean image, Prisma ready, non-root user.

### Frontend (Multi-stage)

Stage 1 (builder):
- Node 20 Alpine
- npm ci
- VITE_API_URL=/api (relative path)
- npm run build → dist/

Stage 2 (production):
- Nginx Alpine
- Remove default.conf
- Copy nginx.conf
- Copy dist/ from stage 1
- adduser nginx (non-root, uid 1001)
- Runs nginx daemon off

Result: tiny image, React SPA served, Nginx reverse proxy configured.

## Nginx Configuration

Key features:
- `/api/*` → proxy to http://backend:5000
- `/uploads/*` → proxy to http://backend:5000
- `/` → serves index.html (SPA fallback)
- Hash-busted assets: 30d cache
- index.html: no-cache
- Trust headers: X-Real-IP, X-Forwarded-For, X-Forwarded-Proto
- Body size limit: 10M

## Security

- Non-root users (nodejs, nginx)
- No secrets in Dockerfiles
- .env excluded from images (.dockerignore)
- .env excluded from git (.gitignore)
- Database not exposed to host (no ports config)
- Helmet middleware active (backend)
- CORS configured via CLIENT_ORIGIN
- JWT_SECRET required, min 16 chars
- Multiple build stages (slim production images)

## Production Considerations

1. Use .env secrets, or Docker secrets for Swarm/K8s
2. Reverse proxy behind Caddy/Traefik for SSL
3. Persistent backups of postgres_data volume
4. Monitor container health via `docker compose ps`
5. Logs: `docker compose logs -f SERVICE`
6. Scale: prepare for multi-instance with shared volume strategy (NFS)

## Files Created

```
D:\Project\agency/
├── docker-compose.yml
├── .env.example
├── DOCKER_DEPLOYMENT.md
├── backend/
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .dockerignore
└── backend/
    └── src/
        └── app.js (trust proxy added)
```

## Quick Commands

Build:
```bash
docker compose build --no-cache
```

Start:
```bash
docker compose up -d
```

Logs:
```bash
docker compose logs -f
```

Stop:
```bash
docker compose down
```

Database backup:
```bash
docker compose exec -T db pg_dump -U agency_user agency_db | gzip > backup.sql.gz
```

Access database:
```bash
docker compose exec db psql -U agency_user -d agency_db
```

Restart backend:
```bash
docker compose restart backend
```

Check health:
```bash
docker compose ps
```
