# CORVANT Architecture Overview

## Layered Design

1. **Domain Types (`src/types/`)**  
   Strict TypeScript interfaces shared across UI, 3D rendering, API routes, search, knowledge graph, labs, and tests.

2. **Scientific Data Modules (`src/data/`)**  
   Pure structured data decoupled from UI and rendering:
   - `references.ts` — Verified standard anatomical textbooks & terminologies.
   - `systems.ts` — All 11 major human organ systems.
   - `layers.ts` — 10-layer atlas stack metadata and explode vectors.
   - `synonyms.ts` — Common-name to anatomical-term resolution map.
   - `specimens/` — Modular anatomical specimen records across all 11 systems.
   - `femur-hierarchy.ts` — Deep 8-level reference hierarchy for the femur.
   - `relationships.ts` — Typed directed knowledge-graph edges.
   - `microscopic-chains.ts` — 5 independent multi-scale hierarchies.
   - `physiology-sims.ts` & `biomechanics-joints.ts` — Educational lab configs.
   - `imaging-plates.ts` — Illustrative schematic cross-sectional plates.
   - `learning/` — Tours, pathways, quizzes, glossary, and dissection exercises.

3. **Core Libraries (`src/lib/`)**  
   - `anatomy-registry.ts` — Indexed lookups & integrity checks.
   - `knowledge-graph.ts` — Cycle-safe traversal & subgraph extraction.
   - `search-engine.ts` — Weighted search with synonym boosting.
   - `assistant-engine.ts` — Deterministic grounded QA + optional server-side LLM RAG.
   - `rate-limit.ts` — Sliding-window rate limiter for `/api/assistant`.
   - `assets/` — Shared coordinate frame, WebGL detection, asset registry, GLTF loader with caching and graceful fallback.

4. **3D Engine (`src/components/three/`)**  
   All R3F/Three.js scenes are client-only (`"use client"`) and imported via `next/dynamic(..., { ssr: false })` so SSR never touches `window` or WebGL. Clipping planes require `gl={{ localClippingEnabled: true }}`.

5. **App Routes (`src/app/`)**  
   App Router pages covering Home, Human Atlas, Anatomical Systems, Specimen Explorer, Femur Deep Reference, Microscopic Explorer, Physiology Lab, Biomechanics Lab, Medical Imaging Studio, Catalogue & Knowledge Graph, Search, Learning Center, About, and REST APIs.
