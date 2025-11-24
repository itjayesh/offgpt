# OffGPT Setup Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker & Docker Compose (optional)

## Quick Start with Docker

The easiest way to run OffGPT is using Docker Compose:

```bash
# Clone the repository
git clone <repo-url>
cd offgpt

# Create .env file
cp backend/.env.example backend/.env

# Edit .env and add your API keys
# OPENAI_API_KEY=your-key-here

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Local Development Setup

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# - Add your OpenAI API key
# - Configure database connection
# - Set JWT secret

# Start PostgreSQL and Redis (with Docker)
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:14-alpine
docker run -d -p 6379:6379 redis:7-alpine

# Run migrations (auto-sync in development)
npm run dev

# Or build and run
npm run build
npm start
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm run preview
```

## Environment Variables

### Backend (.env)

```env
# Server
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=offgpt
DB_USER=postgres
DB_PASSWORD=your_password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d

# OpenAI
OPENAI_API_KEY=sk-your-api-key
OPENAI_MODEL=gpt-4-turbo-preview

# Stripe (optional)
STRIPE_SECRET_KEY=sk_test_your_key

# Email (optional)
SENDGRID_API_KEY=your_key
```

## Database Schema

The application uses Sequelize ORM with automatic migrations in development mode. Tables will be created automatically on first run.

Core models:
- Users
- Chatbots
- Conversations
- Messages
- KnowledgeBase
- APIIntegrations
- ExcelTemplates

## API Documentation

API is available at: `http://localhost:5000/api/v1`

### Authentication Endpoints

- POST `/api/v1/auth/register` - Register new user
- POST `/api/v1/auth/login` - Login
- POST `/api/v1/auth/logout` - Logout

### Chatbot Endpoints

- GET `/api/v1/chatbots` - List all chatbots
- POST `/api/v1/chatbots` - Create chatbot
- GET `/api/v1/chatbots/:id` - Get chatbot details
- PUT `/api/v1/chatbots/:id` - Update chatbot
- DELETE `/api/v1/chatbots/:id` - Delete chatbot
- POST `/api/v1/chatbots/:id/chat` - Chat with bot

### Integration Endpoints

- GET `/api/v1/integrations` - List integrations
- POST `/api/v1/integrations` - Create integration
- POST `/api/v1/integrations/:id/test` - Test integration

### Excel Tools Endpoints

- POST `/api/v1/excel/generate-formula` - Generate Excel formula
- POST `/api/v1/excel/validate-data` - Validate data
- POST `/api/v1/excel/clean-data` - Clean data

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

### Database Connection Error

```bash
# Check PostgreSQL is running
docker ps

# Restart PostgreSQL
docker restart offgpt-postgres

# Check logs
docker logs offgpt-postgres
```

### OpenAI API Errors

- Verify your API key is valid
- Check you have credits in your OpenAI account
- Ensure OPENAI_API_KEY is set in .env

## Production Deployment

### Using Docker Compose

```bash
# Build images
docker-compose build

# Start in production mode
docker-compose up -d

# View logs
docker-compose logs -f backend
```

### Manual Deployment

1. Build backend:
```bash
cd backend
npm install
npm run build
```

2. Build frontend:
```bash
cd frontend
npm install
npm run build
```

3. Deploy built files to your server
4. Set up reverse proxy (nginx/Apache)
5. Configure SSL certificates
6. Set up environment variables
7. Start services with PM2 or systemd

## Support

For issues and questions:
- GitHub Issues: <repo-url>/issues
- Documentation: /docs
