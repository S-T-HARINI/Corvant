import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BONE_MARROW_SPECIMEN: AnatomicalEntity = {
  id: "bone-marrow",
  canonicalName: "Bone Marrow",
  latinName: "Medulla ossium",
  synonyms: ["red marrow", "yellow marrow"],
  system: "lymphatic",
  bodyRegion: "systemic",
  layerNumbers: [8, 10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Primary hematopoietic tissue",
  location: "Medullary cavities and trabecular spaces of flat and long bones.",
  description: "Red marrow generates all erythrocytes, platelets, and leukocytes (hematopoiesis); yellow marrow stores adipose energy.",
  structuralComposition: "Hematopoietic stem cells supported by reticular stroma and sinusoids.",
  biologicalFunction: "Blood cell production and B-lymphocyte maturation.",
  internalAnatomy: "Adult red marrow concentrates in pelvis, sternum, vertebrae, ribs, proximal femur.",
  relevantTissues: ["Hematopoietic cords", "Adipose tissue", "Sinusoidal capillaries"],
  bloodSupply: "Bone nutrient arteries.",
  innervation: "Sympathetic stromal fibers.",
  modelAssetRef: { proceduralKey: "osteon", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
