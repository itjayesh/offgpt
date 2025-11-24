# Contributing to OffGPT

Thank you for your interest in contributing to OffGPT!

## Development Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies
4. Create a feature branch
5. Make your changes
6. Submit a pull request

## Code Style

### Backend
- Use TypeScript
- Follow ESLint rules
- Add JSDoc comments for public methods
- Write unit tests for new features

### Frontend
- Use TypeScript and React hooks
- Follow component structure conventions
- Use TailwindCSS for styling
- Keep components small and focused

## Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Build process or tooling changes

Example:
```
feat: add chatbot analytics dashboard
fix: resolve authentication token expiry issue
docs: update API documentation for excel tools
```

## Pull Request Process

1. Update documentation for any changed functionality
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers

## Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Questions?

Open an issue for discussion before starting major changes.
