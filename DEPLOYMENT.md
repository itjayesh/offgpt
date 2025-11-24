# Deployment Guide

This guide covers various deployment options for OffGPT.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local Development](#local-development)
- [Docker Deployment](#docker-deployment)
- [Vercel Deployment](#vercel-deployment)
- [AWS Deployment](#aws-deployment)
- [Railway Deployment](#railway-deployment)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before deploying OffGPT, ensure you have:

1. A PostgreSQL database (local or cloud-hosted)
2. At least one AI provider API key (OpenAI or Anthropic)
3. Node.js 20+ installed (for local development)
4. Docker installed (for containerized deployment)

## Local Development

### Setup

```bash
# Clone the repository
git clone https://github.com/itjayesh/offgpt.git
cd offgpt

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
nano .env

# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# Run development server
npm run dev
```

Visit http://localhost:3000

## Docker Deployment

### Option 1: Docker Compose (Recommended)

Includes both the application and PostgreSQL database:

```bash
# Create .env file
cp .env.example .env

# Edit .env with your API keys
nano .env

# Start services
docker-compose up -d

# Check logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Option 2: Docker with External Database

```bash
# Build image
docker build -t offgpt .

# Run container
docker run -d \
  -p 3000:3000 \
  --name offgpt \
  -e DATABASE_URL="postgresql://user:pass@host:5432/dbname" \
  -e NEXTAUTH_URL="https://your-domain.com" \
  -e NEXTAUTH_SECRET="$(openssl rand -base64 32)" \
  -e OPENAI_API_KEY="sk-..." \
  -e ANTHROPIC_API_KEY="sk-ant-..." \
  offgpt

# View logs
docker logs -f offgpt
```

## Vercel Deployment

### 1. Prepare Your Database

Set up a PostgreSQL database using:
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com/)
- [Neon](https://neon.tech/)
- [Railway](https://railway.app/)

### 2. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_URL
vercel env add NEXTAUTH_SECRET
vercel env add OPENAI_API_KEY
vercel env add ANTHROPIC_API_KEY

# Deploy to production
vercel --prod
```

Or use the Vercel dashboard:

1. Import your GitHub repository
2. Configure environment variables
3. Deploy

### 3. Run Migrations

After deployment, run database migrations:

```bash
# Set production database URL
export DATABASE_URL="your-production-db-url"

# Run migrations
npx prisma migrate deploy
```

## AWS Deployment

### Using AWS Amplify

1. **Create a new Amplify app**
   - Connect your GitHub repository
   - Select the branch to deploy

2. **Configure build settings**

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
        - npx prisma generate
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

3. **Add environment variables** in Amplify Console

4. **Deploy**

### Using ECS (Elastic Container Service)

1. **Build and push Docker image to ECR**

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

# Build image
docker build -t offgpt .

# Tag image
docker tag offgpt:latest YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/offgpt:latest

# Push image
docker push YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/offgpt:latest
```

2. **Create RDS PostgreSQL instance**

3. **Create ECS Task Definition** with environment variables

4. **Create ECS Service** and deploy

## Railway Deployment

Railway provides an easy deployment with database included:

1. **Click "Deploy on Railway"** or use CLI:

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add PostgreSQL
railway add postgresql

# Deploy
railway up
```

2. **Add environment variables** in Railway dashboard:
   - `NEXTAUTH_SECRET`
   - `OPENAI_API_KEY`
   - `ANTHROPIC_API_KEY`
   - `NEXTAUTH_URL` (set to your Railway URL)

3. **Run migrations**:

```bash
railway run npx prisma migrate deploy
```

## Environment Variables

### Required Variables

```env
DATABASE_URL=postgresql://user:password@host:5432/dbname?schema=public
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-secret-key-here
```

### Optional Variables (at least one required)

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

### Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

## Database Setup

### PostgreSQL on Different Platforms

**Vercel Postgres:**
```bash
vercel postgres create
```

**Supabase:**
1. Create project at https://supabase.com
2. Copy connection string from Settings > Database

**Neon:**
1. Create project at https://neon.tech
2. Copy connection string

**Railway:**
```bash
railway add postgresql
```

**Local PostgreSQL:**
```bash
# macOS
brew install postgresql
brew services start postgresql

# Ubuntu/Debian
sudo apt-get install postgresql
sudo service postgresql start

# Create database
createdb offgpt
```

### Running Migrations

```bash
# Development
npm run db:migrate

# Production
npx prisma migrate deploy
```

## Troubleshooting

### Database Connection Issues

**Error: Can't reach database server**
- Check DATABASE_URL format
- Ensure database is running
- Verify firewall/security group settings
- Check SSL requirements (add `?sslmode=require` if needed)

**Error: Schema doesn't exist**
```bash
npx prisma db push
```

### Build Errors

**Module not found**
```bash
rm -rf node_modules .next
npm install
npm run build
```

**Prisma Client not generated**
```bash
npx prisma generate
```

### Runtime Errors

**Authentication not working**
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Ensure cookies are enabled

**AI responses failing**
- Verify API keys are correct
- Check API key has sufficient credits
- Verify no CORS issues

### Docker Issues

**Container exits immediately**
```bash
docker logs offgpt
```

**Database connection in Docker**
- Use `host.docker.internal` instead of `localhost` on macOS/Windows
- Use container name from docker-compose
- Check network settings

## Performance Optimization

### Caching

Add Redis for session caching:

```typescript
// In auth.ts
import { RedisAdapter } from "@next-auth/redis-adapter"
import { Redis } from "ioredis"

const redis = new Redis(process.env.REDIS_URL)

export const authOptions = {
  adapter: RedisAdapter(redis),
  // ...
}
```

### Database Optimization

- Enable connection pooling
- Add database indexes
- Use read replicas for scaling

### CDN

- Deploy static assets to CDN
- Use Vercel Edge Network
- Configure CloudFront for AWS

## Monitoring

### Logging

```typescript
// Add logging middleware
import { NextResponse } from 'next/server'

export function middleware(request: Request) {
  console.log('Request:', request.method, request.url)
  return NextResponse.next()
}
```

### Error Tracking

Integrate Sentry:

```bash
npm install @sentry/nextjs
```

### Uptime Monitoring

- UptimeRobot
- Pingdom
- StatusCake

## Security Checklist

- [ ] Set strong NEXTAUTH_SECRET
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Regular security updates
- [ ] Database backups
- [ ] API key rotation

## Scaling

### Horizontal Scaling

- Use load balancer
- Deploy multiple instances
- Session persistence with Redis

### Database Scaling

- Connection pooling (PgBouncer)
- Read replicas
- Vertical scaling

### Caching

- Redis for sessions
- CDN for static assets
- API response caching

---

For more help, open an issue on GitHub or check the main README.
