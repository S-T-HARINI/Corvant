import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PARATHYROID_GLANDS_SPECIMEN: AnatomicalEntity = {
  id: "parathyroid-glands",
  canonicalName: "Parathyroid Glands",
  latinName: "Glandulae parathyroideae",
  synonyms: ["calcium glands"],
  system: "endocrine",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Four pea-sized endocrine glands",
  location: "Posterior aspect of right and left thyroid lobes.",
  description: "Secrete parathyroid hormone (PTH) to raise serum Ca2+ via bone remodeling, renal Ca2+ retention, and vitamin D activation.",
  structuralComposition: "Chief (principal) cells and eosinophilic oxyphil cells.",
  biologicalFunction: "Tight regulation of extracellular calcium homeostasis.",
  internalAnatomy: "Typically two superior and two inferior glands.",
  relevantTissues: ["Endocrine chief cells", "Fenestrated capillaries"],
  bloodSupply: "Inferior thyroid arteries.",
  innervation: "Cervical sympathetic fibers (vasomotor).",
  modelAssetRef: { proceduralKey: "thyroid", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "guyton-14"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
