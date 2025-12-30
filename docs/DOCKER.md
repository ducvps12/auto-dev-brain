# 🐳 Docker Deployment Guide

Hướng dẫn deploy auto-dev-brain bằng Docker.

---

## 📋 Prerequisites

- Docker 20.10+
- Docker Compose 2.0+

**Install Docker:**
- Windows: https://docs.docker.com/desktop/install/windows-install/
- Mac: https://docs.docker.com/desktop/install/mac-install/
- Linux: https://docs.docker.com/engine/install/

---

## 🚀 Quick Start

### 1. Build Image

```bash
# Build Docker image
docker build -t auto-dev-brain .

# Verify image
docker images | grep auto-dev-brain
```

### 2. Run Container

```bash
# Run with environment variables
docker run -d \
  --name auto-dev-brain \
  -p 3000:3000 \
  -e MEGALLM_API_KEY=your_api_key_here \
  -e MEGALLM_MODEL=gpt-4 \
  -v $(pwd)/data:/app/data \
  -v $(pwd)/logs:/app/logs \
  auto-dev-brain

# Check logs
docker logs -f auto-dev-brain

# Check health
curl http://localhost:3000/health
```

### 3. Stop Container

```bash
# Stop
docker stop auto-dev-brain

# Remove
docker rm auto-dev-brain
```

---

## 🎯 Docker Compose (Recommended)

### 1. Create .env file

```bash
# Copy example
cp .env.example .env

# Edit .env
nano .env
```

**.env:**
```env
MEGALLM_API_KEY=your_api_key_here
MEGALLM_BASE_URL=https://ai.megallm.io/v1
MEGALLM_MODEL=gpt-4
```

### 2. Start Services

```bash
# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

### 3. Stop Services

```bash
# Stop
docker-compose stop

# Stop and remove
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## 🔧 Configuration

### Environment Variables

```yaml
# docker-compose.yml
environment:
  - NODE_ENV=production
  - PORT=3000
  - LOG_LEVEL=info
  - MEGALLM_API_KEY=${MEGALLM_API_KEY}
  - MEGALLM_BASE_URL=${MEGALLM_BASE_URL}
  - MEGALLM_MODEL=${MEGALLM_MODEL}
```

### Volumes

```yaml
volumes:
  - ./data:/app/data      # Persistent memory storage
  - ./logs:/app/logs      # Log files
```

### Ports

```yaml
ports:
  - "3000:3000"  # Host:Container
```

---

## 📊 Monitoring

### Health Check

```bash
# Docker health check
docker inspect --format='{{.State.Health.Status}}' auto-dev-brain

# Manual check
curl http://localhost:3000/health
```

### Logs

```bash
# View all logs
docker logs auto-dev-brain

# Follow logs
docker logs -f auto-dev-brain

# Last 100 lines
docker logs --tail 100 auto-dev-brain

# Since timestamp
docker logs --since 2025-11-17T10:00:00 auto-dev-brain
```

### Resource Usage

```bash
# Container stats
docker stats auto-dev-brain

# Detailed info
docker inspect auto-dev-brain
```

---

## 🔄 Updates

### Update Image

```bash
# Pull latest code
git pull

# Rebuild image
docker-compose build

# Restart with new image
docker-compose up -d
```

### Backup Data

```bash
# Backup memory.json
docker cp auto-dev-brain:/app/data/memory.json ./backup/

# Backup logs
docker cp auto-dev-brain:/app/logs ./backup/
```

### Restore Data

```bash
# Restore memory.json
docker cp ./backup/memory.json auto-dev-brain:/app/data/

# Restart container
docker-compose restart
```

---

## 🐛 Troubleshooting

### Container won't start

```bash
# Check logs
docker logs auto-dev-brain

# Check if port is in use
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux

# Remove and recreate
docker-compose down
docker-compose up -d
```

### API key error

```bash
# Check environment variables
docker exec auto-dev-brain env | grep MEGALLM

# Update .env and restart
docker-compose down
docker-compose up -d
```

### Out of memory

```bash
# Check memory usage
docker stats auto-dev-brain

# Increase memory limit
docker run -m 512m ...  # Limit to 512MB
```

### Permission errors

```bash
# Fix volume permissions
sudo chown -R 1000:1000 data logs

# Or run as root
docker run --user root ...
```

---

## 🚀 Production Deployment

### 1. Use Production Image

```dockerfile
# Multi-stage build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
CMD ["node", "src/index.js"]
```

### 2. Security

```yaml
# docker-compose.yml
services:
  auto-dev-brain:
    # ... other config ...
    security_opt:
      - no-new-privileges:true
    read_only: true
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    cap_add:
      - NET_BIND_SERVICE
```

### 3. Resource Limits

```yaml
services:
  auto-dev-brain:
    # ... other config ...
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

### 4. Restart Policy

```yaml
services:
  auto-dev-brain:
    # ... other config ...
    restart: unless-stopped
```

---

## 📈 Scaling

### Multiple Instances

```yaml
# docker-compose.yml
services:
  auto-dev-brain:
    # ... other config ...
    deploy:
      replicas: 3
```

### Load Balancer

```yaml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - auto-dev-brain
```

---

## 🔐 Secrets Management

### Docker Secrets

```bash
# Create secret
echo "your_api_key" | docker secret create megallm_key -

# Use in compose
services:
  auto-dev-brain:
    secrets:
      - megallm_key
    environment:
      - MEGALLM_API_KEY_FILE=/run/secrets/megallm_key

secrets:
  megallm_key:
    external: true
```

---

## 📚 Resources

- **Docker Docs:** https://docs.docker.com/
- **Docker Compose:** https://docs.docker.com/compose/
- **Best Practices:** https://docs.docker.com/develop/dev-best-practices/

---

**Happy Dockerizing! 🐳**
