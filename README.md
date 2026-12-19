# CORVANT — THE HUMAN ATLAS

> **Every Layer. Every Structure. Every Detail.**

CORVANT is an interactive 3D human anatomy exploration platform built with Next.js (App Router), React, TypeScript, Tailwind CSS, Three.js, React Three Fiber, and Drei.

## Features

- **Central 3D Human Atlas (`/atlas`)** — 10 spatially aligned anatomical layers, 360° camera controls with 6 anatomical viewpoints, isolation, transparency, exploded anatomy, sectional clipping planes (sagittal, coronal, transverse), layer transitions, and non-destructive structure highlighting.
- **Anatomical Systems (`/systems`)** — Complete catalogue architecture covering all 11 major human organ systems.
- **Specimen Explorer (`/specimens`)** — Reusable 14-section specimen view with interactive 3D models, landmark focusing, blood/nerve supply, tissues, relationships, and references.
- **Femur Reference Implementation (`/specimens/femur`)** — Deep 8-level hierarchy from Complete Skeleton down to Osteons, Bone Cells, Hydroxyapatite crystals, and Type I Collagen matrix.
- **Multi-Scale Microscopic Explorer (`/microscopic`)** — Explicit scale transitions across Bone, Muscle, Nervous Tissue, Skin, and Respiratory hierarchies.
- **Physiology Laboratory (`/labs/physiology`)** — Qualitative educational demonstrations of the cardiac cycle, breathing mechanics, muscle contraction, neural impulse propagation, blood circulation, and kidney filtration.
- **Biomechanics Laboratory (`/labs/biomechanics`)** — ROM-constrained interactive rigs for Elbow, Knee, and Shoulder joints with anatomical movement planes.
- **Medical Imaging Studio (`/imaging`)** — Clearly labeled illustrative schematic cross-sectional anatomical plates (Axial, Coronal, Sagittal) with windowing controls and an extensible client-side loader for licensed datasets.
- **Anatomical Catalogue & Knowledge Graph (`/catalogue`)** — Filterable directory and interactive node-link relationship explorer.
- **Intelligent Search (`/search` & `Ctrl+K`)** — Weighted anatomical search with common-name synonym resolution.
- **Contextual AI Anatomy Assistant** — Drawer-based educational assistant with optional server-side LLM integration and a grounded deterministic knowledge-base fallback.
- **Anatomy Learning Center (`/learn`)** — Guided tours, learning pathways, dissection exercises, anatomical glossary, and interactive quizzes with local progress tracking.

## Scientific Honesty & Asset Provenance

All built-in 3D geometry is explicitly tagged as **`illustrative_procedural`** (`validated: false`). Schematic imaging plates are clearly labeled as illustrative plates rather than patient CT/MRI scans. Physiology and biomechanics demonstrations distinguish qualitative educational visualizations from validated numerical simulations.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

See [CORVANT_DEVELOPMENT_STATUS.md](./CORVANT_DEVELOPMENT_STATUS.md) for current implementation progress, asset provenance, and known limitations.
