import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PLATELET_SPECIMEN: AnatomicalEntity = {
  id: "platelet",
  canonicalName: "Platelet (Thrombocyte)",
  latinName: "Thrombocytus",
  synonyms: ["thrombocyte", "blood platelet"],
  system: "cardiovascular",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anucleate cytoplasmic fragment",
  location: "Circulating inside bloodstream (~150k\u2013400k/\u00b5L).",
  description: "Derived from bone-marrow megakaryocytes; triggers primary hemostatic plug formation upon vascular endothelial injury.",
  structuralComposition: "Dense and alpha granules rich in clotting mediators.",
  biologicalFunction: "Vascular injury sealing and coagulation initiation.",
  internalAnatomy: "2\u20134 \u00b5m diameter; ~8\u201310-day lifespan.",
  relevantTissues: ["Cytoplasmic fragment"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "alveolus", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ross-histology-8", "guyton-14"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
