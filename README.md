# OffGPT - AI Chat Platform

A modern, full-featured AI chatbot platform built with Next.js 14, featuring multiple AI providers (OpenAI & Anthropic), real-time streaming responses, and a beautiful UI.

## Features

- **Multiple AI Providers**: Support for both OpenAI (GPT-4, GPT-3.5) and Anthropic (Claude 3 Opus, Sonnet, Haiku)
- **Real-time Streaming**: Server-Sent Events for streaming AI responses
- **Conversation Management**: Create, view, and delete conversation threads
- **Modern UI**: Clean, responsive interface built with Tailwind CSS and shadcn/ui
- **Code Highlighting**: Syntax highlighting for code blocks with Prism
- **Markdown Support**: Full markdown rendering with GitHub Flavored Markdown
- **Authentication**: Secure authentication with NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Docker Support**: Ready for containerized deployment
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **AI SDKs**: OpenAI SDK, Anthropic SDK
- **Markdown**: react-markdown, remark-gfm
- **Code Highlighting**: react-syntax-highlighter

## Prerequisites

- Node.js 20 or higher
- PostgreSQL database
- OpenAI API key (optional)
- Anthropic API key (optional)

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/itjayesh/offgpt.git
cd offgpt
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/offgpt?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"  # Generate with: openssl rand -base64 32

# OpenAI (optional)
OPENAI_API_KEY="sk-your-openai-api-key"

# Anthropic (optional)
ANTHROPIC_API_KEY="sk-ant-your-anthropic-api-key"
```

### 4. Set up the database

```bash
# Generate Prisma Client
npm run db:generate

# Push the schema to your database
npm run db:push

# Or run migrations
npm run db:migrate
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Docker Deployment

### Using Docker Compose (Recommended)

The easiest way to deploy OffGPT is using Docker Compose, which includes both the application and PostgreSQL database:

```bash
# Create a .env file with your API keys
cp .env.example .env
# Edit .env and add your API keys

# Start the services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the services
docker-compose down
```

The application will be available at http://localhost:3000

### Using Docker (Application Only)

If you have an external PostgreSQL database:

```bash
# Build the image
docker build -t offgpt .

# Run the container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:password@host:5432/offgpt" \
  -e NEXTAUTH_URL="http://localhost:3000" \
  -e NEXTAUTH_SECRET="your-secret" \
  -e OPENAI_API_KEY="your-openai-key" \
  -e ANTHROPIC_API_KEY="your-anthropic-key" \
  offgpt
```

## Project Structure

```
offgpt/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   ├── chat/          # Chat streaming endpoint
│   │   │   └── conversations/ # Conversation management
│   │   ├── auth/
│   │   │   └── signin/        # Sign-in page
│   │   ├── chat/              # Main chat interface
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page (redirects to chat)
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── chat/              # Chat-specific components
│   │   │   ├── chat-input.tsx
│   │   │   ├── markdown-renderer.tsx
│   │   │   ├── message.tsx
│   │   │   └── sidebar.tsx
│   │   ├── providers/         # Context providers
│   │   └── ui/                # Reusable UI components
│   ├── lib/
│   │   ├── ai/                # AI provider integrations
│   │   │   ├── anthropic.ts
│   │   │   ├── openai.ts
│   │   │   └── index.ts
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── prisma.ts          # Prisma client
│   │   └── utils.ts           # Utility functions
│   └── types/
│       └── next-auth.d.ts     # TypeScript type definitions
├── .env.example               # Environment variables template
├── docker-compose.yml         # Docker Compose configuration
├── Dockerfile                 # Docker configuration
└── package.json               # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Features in Detail

### AI Provider Support

OffGPT supports multiple AI providers:

**OpenAI Models:**
- GPT-4 Turbo
- GPT-4
- GPT-3.5 Turbo

**Anthropic Models:**
- Claude 3 Opus
- Claude 3 Sonnet
- Claude 3 Haiku

Switch between models on the fly using the model selector in the chat interface.

### Streaming Responses

All AI responses are streamed in real-time using Server-Sent Events (SSE), providing a smooth, ChatGPT-like experience.

### Conversation Management

- Create new conversations
- View conversation history
- Delete conversations
- Automatic conversation titling

### Authentication

Simple credential-based authentication (demo mode) that creates users on the fly. In production, you should implement proper authentication with password hashing or OAuth providers.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_URL` | Base URL of your application | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js (generate with `openssl rand -base64 32`) | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Optional* |
| `ANTHROPIC_API_KEY` | Anthropic API key | Optional* |

*At least one AI provider API key is required for the chat functionality to work.

## Deployment

### Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- AWS (Amplify, ECS, EC2)
- Google Cloud Platform
- Azure
- Railway
- Render
- Fly.io

Make sure to:
1. Set up a PostgreSQL database
2. Configure environment variables
3. Run database migrations

## Development

### Adding a New AI Provider

1. Create a new file in `src/lib/ai/` (e.g., `provider-name.ts`)
2. Implement the streaming function
3. Add models to the models array
4. Update `src/lib/ai/index.ts`
5. Add handling in `src/app/api/chat/route.ts`

### Customizing the UI

All UI components are built with shadcn/ui and can be easily customized:

- Modify theme colors in `src/app/globals.css`
- Customize components in `src/components/ui/`
- Adjust layout in component files

## Security Considerations

- The current authentication is simplified for demo purposes
- In production, implement:
  - Proper password hashing (bcrypt/argon2)
  - OAuth providers (Google, GitHub, etc.)
  - Rate limiting
  - CORS configuration
  - Input validation
  - API key rotation
  - Security headers

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [OpenAI](https://openai.com/)
- [Anthropic](https://www.anthropic.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Prisma](https://www.prisma.io/)
- [NextAuth.js](https://next-auth.js.org/)

---

Built with ❤️ using Next.js and TypeScript
