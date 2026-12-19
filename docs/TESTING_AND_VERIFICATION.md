# Testing & Verification Guide

## Automated Checks

```bash
npm run typecheck   # Strict TypeScript compiler check (tsc --noEmit)
npm run lint        # Next.js ESLint rules
npm test            # Vitest + React Testing Library unit/integration suite
npm run build       # Production Next.js App Router build
npm run test:e2e    # Playwright desktop & mobile browser tests
```

## Coverage Areas

- Specimen registry integrity (zero duplicates, all 11 systems covered, valid references)
- Knowledge graph integrity (zero broken source/target links, zero self-loops)
- Search synonym accuracy (`thigh bone`, `collarbone`, `shoulder blade`, `windpipe`, etc.)
- Assistant deterministic grounding, citations, and disclaimer presence
- Rate limiter enforcement
- Biomechanics physiological ROM clamping
- Atlas layer visibility, opacity clamping, isolation, and highlight reducers
- Learning progress persistence under `localStorage`
- API route validation & HTTP status codes (200/400/404)
- React Testing Library UI verification for `QuizRunner`, `AtlasFallback2D`, and `ProvenanceBadge`
