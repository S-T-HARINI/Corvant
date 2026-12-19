# CORVANT Scientific Data Model

Every anatomical entity in CORVANT implements `AnatomicalEntity` (`src/types/anatomy.ts`).

## Identifier Consistency

A single canonical `id` (e.g., `"femur"`, `"heart"`, `"biceps-brachii"`, `"osteon"`) is used identically across:
- Catalogue listings & system pages
- Global search & synonym resolution
- 3D mesh selection in the 10-layer Human Atlas
- Specimen detail routes (`/specimens/[id]`)
- Knowledge graph edges (`sourceId`, `targetId`)
- Microscopic chain links
- Quiz questions & guided tours
- Contextual AI assistant lookups

## Provenance & Validation Status

Each entity carries explicit provenance metadata:
- `kind`: `illustrative_procedural` | `authored_mesh` | `licensed_dataset` | `segmented_medical_imaging`
- `validated`: `boolean` (`false` for all illustrative procedural geometry)
- `validationStatus`: `illustrative_unvalidated` | `peer_reviewed_content_illustrative_mesh` | `validated_scientific_dataset`

Missing biological fields (e.g., `bloodSupply` or `innervation` for subcellular or acellular structures) are explicitly set to `null` rather than fabricated.
