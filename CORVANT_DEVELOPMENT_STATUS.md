# CORVANT — Development Status

**Repository**: `https://github.com/S-T-HARINI/Corvant.git`  
**Last Updated**: 2026-12-19  
**Current Phase**: Phase 1 — Repository Setup, Toolchain & Project Foundation

## Progress Summary

| Phase | Title | Status |
|---|---|---|
| 1 | Repository Audit/Setup, Toolchain & Domain Types | In Progress |
| 2 | Design System, Shared UI, Layout, Home & About | Pending |
| 3 | Core 3D Human Atlas Engine & Asset Pipeline | Pending |
| 4 | Complete 10-Layer Anatomical Model & Dissection | Pending |
| 5 | Scientific Data Architecture, Specimens & Catalogue | Pending |
| 6 | Deep Femur 8-Level Reference Implementation | Pending |
| 7 | Complete 11 Anatomical Systems Expansion | Pending |
| 8 | Multi-Scale Microscopic Explorer | Pending |
| 9 | Physiology & Biomechanics Laboratories | Pending |
| 10 | Medical Imaging Studio | Pending |
| 11 | Search, APIs, Contextual AI Assistant & Learning Center | Pending |
| 12 | Testing, Accessibility, Performance & Production Build | Pending |

## Asset Provenance Policy

- All built-in 3D meshes are labeled **`illustrative_procedural`** (`validated: false`).
- External GLB/glTF assets are supported via `src/lib/assets/gltf-loader.ts` and `public/models/`.
- All imaging plates in `/imaging` are explicitly labeled as **illustrative schematic cross-sectional anatomical plates**, not real patient CT/MRI scans.

## Known Limitations

- Detailed clinical/CT-segmented 3D anatomical meshes require external licensed datasets (e.g., BodyParts3D, Visible Human Project) placed in `public/models/`.
- AI Assistant uses deterministic knowledge-base retrieval unless `OPENAI_API_KEY` or `GEMINI_API_KEY` is configured on the server.
- No PostgreSQL database is required for standalone educational exploration; catalogue data is served from strongly typed local scientific modules.
