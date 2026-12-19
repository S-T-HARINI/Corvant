# Search Engine & Contextual AI Assistant

## Intelligent Search (`src/lib/search-engine.ts`)

Search computes weighted scores across canonical names, scientific/Latin names, synonyms, body regions, classifications, organ systems, and descriptions. Common-name synonym mappings live in `src/data/synonyms.ts` (e.g., `thigh bone → femur`, `collarbone → clavicle`, `shoulder blade → scapula`, `windpipe → trachea`).

## Contextual AI Anatomy Assistant (`src/lib/assistant-engine.ts`)

- **Default Mode (`deterministic_kb`)**: Runs locally with zero external API keys required, answering questions directly from CORVANT's verified catalogue, relationships, and femur hierarchy.
- **Optional RAG Mode (`llm_rag`)**: Automatically activates when `OPENAI_API_KEY` is configured on the server. Never exposes keys to client bundles.
- **Rate Limiting**: `POST /api/assistant` enforces a sliding-window rate limit via `src/lib/rate-limit.ts` (default 20 requests / 60s).
- **Safety**: Educational only, non-diagnostic, never fabricates citations or DOIs.
