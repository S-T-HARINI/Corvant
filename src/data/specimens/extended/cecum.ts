import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CECUM_SPECIMEN: AnatomicalEntity = {
  id: "cecum",
  canonicalName: "Cecum",
  latinName: "Caecum",
  synonyms: ["first large intestine"],
  system: "digestive",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Blind-ended colonic pouch",
  location: "Right iliac fossa receiving ileum at ileocecal valve.",
  description: "Initiates colonic fluid recovery and microbial fermentation of residual carbohydrates.",
  structuralComposition: "Thin haustrated wall with appendiceal orifice.",
  biologicalFunction: "Transition from small to large intestine.",
  internalAnatomy: "Ileocecal valve limits colonic reflux.",
  relevantTissues: ["Goblet-rich columnar mucosa", "Smooth muscle"],
  bloodSupply: "Ileocolic artery (SMA).",
  innervation: "Enteric and vagal fibers.",
  modelAssetRef: { proceduralKey: "pancreas", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
