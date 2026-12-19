# Deployment Guide

CORVANT builds cleanly as a standard Next.js 15 App Router application requiring zero mandatory external databases or API keys.

## Production Build

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```

## Optional Environment Variables

See `.env.example`:
- `OPENAI_API_KEY` / `OPENAI_MODEL` — Enables server-side RAG mode for `/api/assistant`.
- `ASSISTANT_RATE_LIMIT_MAX` / `ASSISTANT_RATE_LIMIT_WINDOW_MS` — Adjusts `/api/assistant` rate limiting.
- `DATABASE_URL` — Reserved for optional PostgreSQL catalogue backing in future releases.

## Security Headers

Configured in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `poweredByHeader: false`
