import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CARTILAGE_HYALINE_SPECIMEN: AnatomicalEntity = {
  id: "cartilage-hyaline",
  canonicalName: "Hyaline Articular Cartilage",
  latinName: "Cartilago hyalina",
  synonyms: ["joint cartilage"],
  system: "skeletal",
  bodyRegion: "systemic",
  layerNumbers: [9, 10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Avascular glassy connective tissue",
  location: "Covering synovial joint surfaces, costal cartilages, nose, trachea, and larynx.",
  description: "Ultra-smooth, low-friction, load-distributing matrix rich in Type II collagen and hydrating aggrecan proteoglycans.",
  structuralComposition: "Chondrocytes housed inside lacunae; completely avascular and aneural.",
  biologicalFunction: "Shock absorption and near-frictionless joint gliding.",
  internalAnatomy: "Superficial tangential, middle, deep, and calcified zones.",
  relevantTissues: ["Type II collagen", "Proteoglycans", "Chondrocytes"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "femur-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "ross-histology-8"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
