# CORVANT 10-Layer Anatomical Stack Guide

Every layer in `/atlas` shares the exact same metric Y-up coordinate frame (`1.72 m` adult reference height) defined in `src/lib/assets/coordinate-system.ts`.

| Layer | Code | Name | Default Visible | Default Opacity | Explode Vector |
|---|---|---|---|---|---|
| 01 | `01` | External Anatomy | Yes | 18% | `[0, 0, 0.85]` |
| 02 | `02` | Skin and Subcutaneous Tissue | No | 35% | `[0, 0, 0.60]` |
| 03 | `03` | Superficial and Deep Fascia | No | 40% | `[0, 0, 0.38]` |
| 04 | `04` | Muscular System | Yes | 45% | `[0.35, 0, 0.22]` |
| 05 | `05` | Circulatory System | Yes | 92% | `[-0.28, 0.04, 0.14]` |
| 06 | `06` | Nervous System | Yes | 95% | `[0.22, 0.12, -0.18]` |
| 07 | `07` | Internal Organs | Yes | 90% | `[0, 0.05, 0.12]` |
| 08 | `08` | Skeletal System | Yes | 100% | `[0, 0, -0.22]` |
| 09 | `09` | Joints, Cartilage, and Ligaments | Yes | 85% | `[-0.22, -0.04, -0.05]` |
| 10 | `10` | Internal Tissue & Microscopic Markers | Yes | 100% | `[0.45, 0.08, 0.25]` |

## Preset Combinations

- **Balanced Atlas**: Layers 1, 4, 5, 6, 7, 8, 9, 10 with translucent outer layers.
- **Neurovascular + Skeleton**: Layers 5, 6, 8, 9 for arterial/neural bone relationships.
- **Musculoskeletal**: Layers 4, 8, 9.
- **Cardiopulmonary**: Layers 5, 7, 8 (low skeletal opacity).
- **All 10 Layers**: Simultaneous graduated transparency across the complete stack.
