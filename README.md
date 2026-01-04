# Bun Monorepo Template

A minimal fullstack monorepo template using Bun, featuring:

- **Backend:** NestJS API (`apps/api`)
- **Frontend:** React + Vite + Tailwind (`apps/web`)
- **Shared:** Common types and utilities (`libs/common`)
- **Linting:** Biome for consistent code formatting

## Quick Start

```bash
# Install dependencies
bun install

# Run API (http://localhost:3000)
bun run dev:api

# Run Web (http://localhost:5173)
bun run dev:web

# Run both
bun run dev:api & bun run dev:web
```

## Project Structure

```
apps/
  api/          # NestJS backend
  web/          # React frontend
libs/
  common/       # Shared code
```

## Commands

```bash
# Development
bun run dev:api      # Start API in watch mode
bun run dev:web      # Start web dev server

# Build
bun run build:api    # Build API for production
bun run build:web    # Build web for production

# Testing
bun run test:api     # Run API tests

# Linting
bun run lint         # Check all files
bun run lint:fix     # Fix issues
bun run format       # Format code
```

## Adding New Apps/Libs

```bash
# New app
mkdir -p apps/my-app
cd apps/my-app && bun init

# New lib
mkdir -p libs/my-lib
cd libs/my-lib && bun init
```

Then add to root `package.json` workspaces if needed.

## License

MIT
