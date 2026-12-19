# CORVANT Asset Provenance & Attribution Register

## Primary 3D Human Atlas Dataset (Realistic GLB Meshes)

CORVANT's interactive 3D Human Atlas (`/atlas`), Home Hero preview, and macroscopic Specimen Explorer views render **2,827+ individually named anatomical structures** from **Z-Anatomy / BodyParts3D**, compressed with Draco and bundled in `public/models/`:

| File | System | Nodes | Meshes | Size | License |
|---|---|---:|---:|---:|---|
| `skeletal.glb` | Skeletal System | 277 | 160 | 1.86 MB | CC BY-SA 4.0 |
| `joints.glb` | Joints, Cartilage & Ligaments | 349 | 184 | 0.92 MB | CC BY-SA 4.0 |
| `muscular.glb` | Muscular System & Fascia | 669 | 341 | 4.50 MB | CC BY-SA 4.0 |
| `nervous.glb` | Nervous System (Brain, Spinal Cord, Cranial & Peripheral Nerves) | 580 | 317 | 3.80 MB | CC BY-SA 4.0 |
| `cardiovascular.glb` | Heart, Arterial & Venous Trees | 676 | 429 | 5.61 MB | CC BY-SA 4.0 |
| `visceral.glb` | Thoracic, Abdominal & Pelvic Organs | 118 | 105 | 1.84 MB | CC BY-SA 4.0 |
| `lymphatic.glb` | Lymphatic Vessels, Nodes & Thymus | 158 | 100 | 0.42 MB | CC BY-SA 4.0 |

### Required Attribution (`public/models/LICENSE-Z-ANATOMY.txt`)

- **"BodyParts3D — The Database Center for Life Science (DBCLS) — CC BY-SA 2.1 Japan"**
- **"Z-Anatomy — The open source atlas of anatomy — CC BY-SA 4.0"**
- Adapted sub-models: *"Brainder" and "White matter"* (University of Washington), *"Cranial Nerves and Foramina"* (University of Dundee, CAHID — CC BY 4.0), *"Anatomy of the Inner Ear"* (University of Dundee School of Medicine — CC BY-NC-SA 4.0), and *"Kidney"* (lissiecowley — CC BY-NC 4.0).
- Draco web-ready GLB exports sourced via open-source Z-Anatomy web packaging (`nqwrc/3d-anatomy`).

## Fallback & Microscopic/Simulation Geometry

| Asset Group | Provenance Kind | Validation Status |
|---|---|---|
| Microscopic Multi-Scale Scenes (Osteon, Cells, Sarcomere, Alveolus, etc.) | `illustrative_procedural` | `illustrative_unvalidated` (`validated: false`) |
| Bone / Kidney Cutaway Views | `illustrative_procedural` | `illustrative_unvalidated` (`validated: false`) |
| Physiology & Biomechanics Qualitative Rigs | `illustrative_procedural` | `illustrative_unvalidated` (`validated: false`) |
| Schematic Cross-Sectional Plates (`/imaging`) | Illustrative schematic vector plates | NOT patient CT/MRI scans |
