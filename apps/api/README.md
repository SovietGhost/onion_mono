# API

NestJS backend API with Bun runtime.

## Development

```bash
# Start dev server (http://localhost:3000)
bun run start:dev

# Build
bun run build

# Production
bun run start:prod
```

## Testing

```bash
# Unit tests
bun run test

# E2E tests
bun run test:e2e

# Coverage
bun run test:cov
```

## Structure

```
src/
  app.module.ts      # Root module
  app.controller.ts  # Main controller
  app.service.ts     # Main service
  main.ts           # Entry point
```
