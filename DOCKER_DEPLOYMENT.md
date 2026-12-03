# Docker Deployment Guide

Production-ready Agency Website deployment using Docker and Docker Compose.

## Prerequisites

- Docker Engine 24+
- Docker Compose 2.20+
- Git

## Setup

### 1. Clone & Configure

```bash
git clone <repo>
cd agency
cp .env.example .env
```

### 2. Update .env

Edit `.env` and change:

```
POSTGRES_PASSWORD=your_secure_db_password
JWT_SECRET=your_long_random_secret_min_16_chars
ADMIN_PASSWORD=your_secure_admin_password
CLIENT_ORIGIN=https://yourdomain.com  # or http://localhost for local dev
FRONTEND_PORT=80  # change if 80 is occupied
```

Security requirements:
- `POSTGRES_PASSWORD`: min 16 chars, alphanumeric + special chars
- `JWT_SECRET`: min 16 chars, use `openssl rand -base64 32`
- `ADMIN_PASSWORD`: min 12 chars, complex password
- `CLIENT_ORIGIN`: must match domain frontend is served from

### 3. Build & Start

```bash
docker compose build
docker compose up -d
```

Verify services:
```bash
docker compose ps
```

All services should show `healthy` status after 10-30 seconds.

### 4. Verify Deployment

Frontend: http://localhost (or your FRONTEND_PORT)

API health: http://localhost/api/health

Admin login: use ADMIN_EMAIL and ADMIN_PASSWORD from .env

## Daily Operations

### View Logs

All services:
```bash
docker compose logs -f
```

Specific service:
```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f db
```

Filter by time:
```bash
docker compose logs --since 10m -f backend
```

### Stop Application

```bash
docker compose down
```

This stops and removes containers but preserves volumes (database & uploads intact).

### Restart Services

Restart all:
```bash
docker compose restart
```

Restart specific service:
```bash
docker compose restart backend
```

### Update Application

After pulling new code:

```bash
docker compose build --no-cache
docker compose up -d
```

New migrations run automatically on backend startup.

### Database Management

#### Backup

```bash
docker compose exec -T db pg_dump -U agency_user agency_db > backup.sql
```

Credentials from .env: POSTGRES_USER, POSTGRES_DB

#### Restore

```bash
docker compose exec -T db psql -U agency_user agency_db < backup.sql
```

Stop backend before restore:
```bash
docker compose stop backend
docker compose exec -T db psql -U agency_user agency_db < backup.sql
docker compose start backend
```

#### Access Database Shell

```bash
docker compose exec db psql -U agency_user -d agency_db
```

#### Run Migrations Manually

```bash
docker compose exec backend npx prisma migrate deploy
```

#### Seed Database

```bash
docker compose exec backend npm run db:seed
```

#### Reset Database (DESTRUCTIVE)

Delete volume and recreate:
```bash
docker compose down -v
docker compose up -d
```

This deletes all data permanently.

## Troubleshooting

### Services Not Healthy

Check logs:
```bash
docker compose logs backend
```

Common issues:
- **Database not ready**: wait 20s, database takes time to initialize
- **Backend can't connect to DB**: verify DATABASE_URL in .env, check db healthcheck
- **Frontend build failed**: check Node version, verify npm packages

Restart unhealthy service:
```bash
docker compose restart backend
```

### Database Connection Failed

Verify CONNECTION_URL in .env:
```
DATABASE_URL=postgresql://POSTGRES_USER:POSTGRES_PASSWORD@db:5432/POSTGRES_DB
```

Check DB logs:
```bash
docker compose logs db
```

Confirm DB is running and healthy:
```bash
docker compose ps db
```

### Prisma Migration Failed

Check error:
```bash
docker compose logs backend
```

Manual migrate:
```bash
docker compose exec backend npx prisma migrate deploy
```

If stuck, check migration history:
```bash
docker compose exec backend npx prisma migrate status
```

### Nginx 502 Bad Gateway

Backend not responding. Check:
```bash
docker compose ps backend
docker compose logs backend
```

Ensure backend healthcheck passes:
```bash
docker compose exec backend wget -O- http://localhost:5000/api/health
```

### Frontend API Connection Error

Verify VITE_API_URL in .env is `/api` (relative path, not localhost).

Check Nginx is proxying correctly:
```bash
docker compose logs frontend
```

Test API through Nginx:
```bash
curl http://localhost/api/health
```

### File Upload Permission Denied

Backend runs as non-root user. Check uploads volume:
```bash
docker compose exec backend ls -la /app/uploads
```

Should be owned by nodejs user (uid 1001). Recreate volume if needed:
```bash
docker compose down -v
docker compose up -d
```

### Port Already in Use

FRONTEND_PORT (default 80) in use. Options:

1. Change FRONTEND_PORT in .env:
   ```
   FRONTEND_PORT=8080
   ```
   Then access at http://localhost:8080

2. Or stop other service using port 80

### Container Unhealthy

Healthchecks fail if service takes too long to start. Increase start_period or retries in docker-compose.yml if needed.

Check specific service:
```bash
docker compose exec backend wget -O- http://localhost:5000/api/health
```

### Volumes Not Persisting

Confirm volumes exist:
```bash
docker volume ls | grep agency
```

Verify mount paths in running container:
```bash
docker compose exec backend mount | grep uploads
```

### Rebuild Stuck

Clear build cache:
```bash
docker compose build --no-cache
```

## Production Deployment

### On Linux Server

1. Install Docker and Docker Compose
2. Clone repo to `/opt/agency` or similar
3. Create `.env` with production values
4. Use non-root user to manage compose

Systemd service example (`/etc/systemd/system/agency.service`):

```ini
[Unit]
Description=Agency Website Docker Compose
After=docker.service
Requires=docker.service

[Service]
Type=oneshot
User=www-data
WorkingDirectory=/opt/agency
ExecStart=/usr/bin/docker compose up -d
ExecStop=/usr/bin/docker compose down
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
```

Enable:
```bash
sudo systemctl enable agency
sudo systemctl start agency
```

### SSL/TLS

Place reverse proxy (Caddy, HAProxy) in front of Nginx or:

1. Add SSL certs to Nginx volume
2. Update nginx.conf with SSL config
3. Add ports 443 in docker-compose.yml

Example for self-signed cert:
```bash
docker compose exec frontend openssl req -x509 -newkey rsa:4096 -keyout /etc/nginx/ssl/key.pem -out /etc/nginx/ssl/cert.pem -days 365 -nodes
```

Then reference in nginx.conf.

### Environment Variables as Docker Secrets

For tighter security, use Docker secrets instead of .env:

```bash
echo "your_secure_password" | docker secret create jwt_secret -
```

Reference in compose:
```yaml
secrets:
  jwt_secret:
    external: true

services:
  backend:
    secrets:
      - jwt_secret
    environment:
      JWT_SECRET_FILE: /run/secrets/jwt_secret
```

Then backend reads: `const secret = fs.readFileSync('/run/secrets/jwt_secret', 'utf8')`

### Monitoring

Basic health monitoring:
```bash
watch -n 5 'docker compose ps'
```

Log aggregation: forward to syslog or ELK stack

Resource monitoring:
```bash
docker stats
```

### Backups

Automated daily backup:
```bash
#!/bin/bash
BACKUP_DIR=/backups/agency
mkdir -p $BACKUP_DIR
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
docker compose -f /opt/agency/docker-compose.yml exec -T db pg_dump -U agency_user agency_db | gzip > $BACKUP_DIR/db_$TIMESTAMP.sql.gz
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete  # Keep 30 days
```

Add to crontab:
```
0 2 * * * /usr/local/bin/agency_backup.sh
```

## Support

For issues, check logs first:
```bash
docker compose logs --tail 100 backend
```

Common patterns in backend logs:
- `DATABASE_URL is invalid`: verify database config
- `JWT_SECRET is missing or too short`: check .env
- `Connection refused`: database not ready, wait longer
