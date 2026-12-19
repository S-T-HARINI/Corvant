import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TENSOR_FASCIAE_LATAE_SPECIMEN: AnatomicalEntity = {
  id: "tensor-fasciae-latae",
  canonicalName: "Tensor Fasciae Latae (TFL)",
  latinName: "Musculus tensor fasciae latae",
  synonyms: ["tfl"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Superficial anterolateral hip muscle",
  location: "Anterior iliac crest inserting into iliotibial (IT) band.",
  description: "Tenses the IT band to stabilize the extended knee and assist hip flexion and abduction.",
  structuralComposition: "Short proximal belly joining long fibrous IT tract.",
  biologicalFunction: "Lateral knee bracing in single-leg stance.",
  internalAnatomy: "Works synergistically with gluteus maximus.",
  relevantTissues: ["Skeletal muscle", "Iliotibial band"],
  bloodSupply: "Superior gluteal & lateral circumflex femoral.",
  innervation: "Superior gluteal nerve (L4\u2013S1).",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "openstax-ap2e"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
