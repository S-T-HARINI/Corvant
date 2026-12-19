# CORVANT Progressive Content & Asset Roadmap

CORVANT distinguishes cleanly between a production-ready interactive architecture and the long-term scientific authoring objective of exhaustive human anatomy coverage.

## Completed Foundations
- 10-layer metric 3D Human Atlas with camera presets, isolation, opacity, exploded anatomy, sectional clipping planes, layer sweep, and 2D SVG fallback.
- All 11 anatomical organ systems with **200+ structured specimen records** and typed knowledge-graph relationships.
- Deep 8-level Femur reference implementation down to osteons, bone cells, hydroxyapatite, and Type I collagen matrix.
- 5 independent multi-scale microscopic exploration chains.
- Qualitative Physiology Laboratory (8 demonstrations) and ROM-clamped Biomechanics Laboratory (4 joint rigs).
- Schematic Medical Imaging Studio with local-only zero-PHI dataset previewer.
- Synonym-aware search, deterministic/RAG contextual assistant, API endpoints, Learning Center (quizzes, flashcards, tours, exercises, glossary), Vitest + RTL tests, and Playwright E2E spec.

## Future Licensed Scientific Upgrades
1. Integrate **BodyParts3D** or **NIH 3D** licensed GLB/glTF meshes into `public/models/` aligned to CORVANT's 1.72 m coordinate frame.
2. Add optional PostgreSQL + Prisma/Drizzle persistence when multi-user curation is required.
3. Add validated DICOM/NIfTI browser viewer module for de-identified research datasets (e.g., OpenNeuro / Visible Human Project).
4. Expand quantitative physiological ODE solvers clearly separated from qualitative educational animations.
