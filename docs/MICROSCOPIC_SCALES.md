# Multi-Scale Microscopic Exploration

CORVANT intentionally avoids fake continuous physical zoom between incompatible spatial scales. Every microscopic level is rendered as an independent 3D scene with explicit scale bars, breadcrumbs, and provenance badges.

## Supported Chains (`src/data/microscopic-chains.ts`)

1. **Bone Tissue (`bone-chain`)**: Femur (~45 cm) → Osteon (~250 µm) → Bone Cells (~25 µm) → Hydroxyapatite & Collagen (~100 nm)
2. **Skeletal Muscle (`muscle-chain`)**: Muscle & Fascicles (~2–6 cm) → Muscle Fiber & Myofibril (~50 µm) → Sarcomere (~2.2 µm)
3. **Nervous Tissue (`nervous-chain`)**: Peripheral Nerve & Fascicles (~4–12 mm) → Myelinated Axon & Nodes of Ranvier (~10 µm)
4. **Skin (`skin-chain`)**: Epidermis/Dermis/Hypodermis Block (~3 mm) → Keratinocyte & Organelles (~20 µm)
5. **Respiratory (`respiratory-chain`)**: Bronchus & Bronchiole (~2–10 mm) → Alveolar Sac & Capillaries (~250 µm)
