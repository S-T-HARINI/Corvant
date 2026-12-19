# CORVANT 3D Anatomical Models Directory

Place licensed, Blender-compatible **GLB / glTF 2.0** anatomical assets in this directory when integrating external datasets.

## Required Coordinate System Convention

All GLB/glTF assets must conform to CORVANT's shared metric coordinate system (defined in `src/lib/assets/coordinate-system.ts`):

- **Units**: Meters (`1 unit = 1 m`)
- **Up Axis**: `+Y` (superior)
- **Anterior Axis**: `+Z` (facing forward toward the default anterior camera)
- **Left / Right**: Subject's right is `-X`, subject's left is `+X` (standard anatomical position)
- **Origin**: Ground plane midpoint between the feet (`y = 0`)
- **Reference Adult Height**: `1.72 m`

## Licensing & Provenance

Do NOT place copyrighted or unlicensed anatomical models here. Every external asset must be registered in `src/lib/assets/asset-registry.ts` with:
- `source` (dataset/author)
- `license` (e.g. CC-BY 4.0, CC0, BodyParts3D attribution)
- `kind` (`licensed_dataset` | `segmented_medical_imaging` | `authored_mesh` | `illustrative_procedural`)
- `validated` (`boolean`)

When no GLB file is present for a specimen ID, CORVANT gracefully renders its labeled **illustrative procedural 3D representation**.
