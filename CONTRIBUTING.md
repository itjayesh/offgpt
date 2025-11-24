# Contributing to OffGPT

Thank you for your interest in contributing to OffGPT! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

Before creating a bug report, please check existing issues to avoid duplicates.

**When reporting bugs, include:**
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, Node version, browser)
- Error messages or logs

### Suggesting Enhancements

We welcome feature suggestions! Please:
- Use a clear, descriptive title
- Provide a detailed description of the proposed feature
- Explain why this enhancement would be useful
- Include mockups or examples if applicable

### Pull Requests

1. **Fork the repository** and create your branch from `main`

```bash
git checkout -b feature/amazing-feature
```

2. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

3. **Test your changes**

```bash
# Run linter
npm run lint

# Test the application
npm run dev
```

4. **Commit your changes**

```bash
git commit -m "Add some amazing feature"
```

Use clear, descriptive commit messages:
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `style: format code`
- `refactor: restructure code`
- `test: add tests`
- `chore: update dependencies`

5. **Push to your fork**

```bash
git push origin feature/amazing-feature
```

6. **Open a Pull Request**
   - Provide a clear description of the changes
   - Reference any related issues
   - Include screenshots for UI changes

## Development Setup

### Prerequisites

- Node.js 20+
- PostgreSQL
- Git

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/offgpt.git
cd offgpt

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Generate Prisma Client
npm run db:generate

# Set up database
npm run db:push

# Run development server
npm run dev
```

## Project Structure

```
offgpt/
├── src/
│   ├── app/              # Next.js app directory
│   ├── components/       # React components
│   ├── lib/             # Utility functions and configs
│   └── types/           # TypeScript type definitions
├── prisma/              # Database schema
└── public/              # Static assets
```

## Coding Guidelines

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid using `any` type

```typescript
// Good
interface UserProps {
  name: string;
  email: string;
}

// Avoid
const user: any = { ... }
```

### React Components

- Use functional components with hooks
- Keep components focused and small
- Use proper prop types

```typescript
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export function Button({ onClick, children, disabled }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{children}</button>;
}
```

### Styling

- Use Tailwind CSS utilities
- Follow existing component patterns
- Maintain responsive design

```typescript
<div className="flex items-center justify-between p-4 hover:bg-accent">
  {/* Content */}
</div>
```

### API Routes

- Use proper HTTP methods
- Implement error handling
- Validate input data
- Return consistent response formats

```typescript
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Implementation

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

## Areas for Contribution

### High Priority

- [ ] Add user profile management
- [ ] Implement conversation search
- [ ] Add file upload support
- [ ] Improve mobile responsiveness
- [ ] Add dark mode toggle
- [ ] Implement rate limiting
- [ ] Add unit tests
- [ ] Add integration tests

### Medium Priority

- [ ] Add more AI providers (Google Gemini, Cohere)
- [ ] Implement conversation sharing
- [ ] Add conversation export (PDF, Markdown)
- [ ] Add system prompts/templates
- [ ] Improve error handling
- [ ] Add analytics dashboard

### Documentation

- [ ] Add API documentation
- [ ] Create video tutorials
- [ ] Translate documentation
- [ ] Add code examples
- [ ] Improve troubleshooting guide

## Testing

Currently, the project needs test coverage. Contributions to testing are highly appreciated!

### Adding Tests

```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Run tests (once implemented)
npm test
```

## Database Changes

When modifying the database schema:

1. Update `prisma/schema.prisma`
2. Create a migration:

```bash
npm run db:migrate
```

3. Document the changes in your PR

## Adding New AI Providers

To add support for a new AI provider:

1. Create a new file in `src/lib/ai/provider-name.ts`
2. Implement the streaming function
3. Add models to the models array
4. Update `src/lib/ai/index.ts`
5. Add handling in `src/app/api/chat/route.ts`
6. Update documentation

## Documentation Updates

When updating documentation:

- Keep it clear and concise
- Include code examples
- Update relevant screenshots
- Check for broken links
- Ensure proper formatting

## Questions?

If you have questions:
- Check existing documentation
- Search existing issues
- Open a new discussion
- Ask in the pull request

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to OffGPT!
