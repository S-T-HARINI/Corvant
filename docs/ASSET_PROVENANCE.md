# CORVANT Asset Provenance Register

## Built-In Procedural 3D Geometry

All built-in 3D meshes rendered by CORVANT in the Human Atlas, Specimen Explorer, Microscopic Explorer, Physiology Laboratory, and Biomechanics Laboratory are procedurally generated using Three.js primitives, `LatheGeometry`, `TubeGeometry`, `ExtrudeGeometry`, and `CatmullRomCurve3`.

| Asset Group | Provenance Kind | License | Validation Status |
|---|---|---|---|
| 10-Layer Human Atlas (Layers 01–10) | `illustrative_procedural` | Project source (MIT-compatible) | `illustrative_unvalidated` (`validated: false`) |
| Individual Specimen 3D Meshes | `illustrative_procedural` | Project source | `illustrative_unvalidated` (`validated: false`) |
| Femur 8-Level Reference Meshes | `illustrative_procedural` | Project source | `illustrative_unvalidated` (`validated: false`) |
| Microscopic Multi-Scale Scenes | `illustrative_procedural` | Project source | `illustrative_unvalidated` (`validated: false`) |
| Physiology & Biomechanics Rigs | `illustrative_procedural` | Project source | `illustrative_unvalidated` (`validated: false`) |

## External Licensed Dataset Integration

To upgrade any specimen with scientifically segmented anatomical meshes:
1. Obtain appropriately licensed GLB/glTF 2.0 geometry (e.g., **BodyParts3D** CC-BY-SA 2.1 JP, **NIH 3D Print Exchange** public-domain/CC models, or institutional CT/MRI segmentations).
2. Align to CORVANT's metric coordinate frame (`src/lib/assets/coordinate-system.ts`).
3. Place the `.glb` file in `public/models/`.
4. Register provenance, source, license, and attribution in `src/lib/assets/asset-registry.ts`.
