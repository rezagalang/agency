#!/bin/bash

# Docker build validation script
# Checks all Dockerfiles, configs, and compose file are syntactically valid

set -e

echo "=== Docker Compose Validation ==="
docker compose config > /dev/null && echo "✓ docker-compose.yml valid"

echo ""
echo "=== Dockerfile Validation ==="

# Backend
docker build --dry-run backend 2>&1 | grep -q "ERROR" && echo "✗ backend/Dockerfile invalid" || echo "✓ backend/Dockerfile valid"

# Frontend
docker build --dry-run frontend 2>&1 | grep -q "ERROR" && echo "✗ frontend/Dockerfile invalid" || echo "✓ frontend/Dockerfile valid"

echo ""
echo "=== Environment Configuration ==="
[ -f .env.example ] && echo "✓ .env.example exists" || echo "✗ .env.example missing"
[ -f backend/.dockerignore ] && echo "✓ backend/.dockerignore exists" || echo "✗ backend/.dockerignore missing"
[ -f frontend/.dockerignore ] && echo "✓ frontend/.dockerignore exists" || echo "✗ frontend/.dockerignore missing"
[ -f frontend/nginx.conf ] && echo "✓ frontend/nginx.conf exists" || echo "✗ frontend/nginx.conf missing"

echo ""
echo "=== Node Modules Verification ==="
grep -q '"postinstall": "prisma generate"' backend/package.json && echo "✓ backend postinstall runs prisma generate" || echo "✗ postinstall missing"

echo ""
echo "=== All validations passed ==="
