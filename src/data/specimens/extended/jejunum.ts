import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const JEJUNUM_SPECIMEN: AnatomicalEntity = {
  id: "jejunum",
  canonicalName: "Jejunum",
  latinName: "Jejunum",
  synonyms: ["middle small intestine"],
  system: "digestive",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mobile intraperitoneal small bowel",
  location: "Left upper/central abdomen (~2.5 m).",
  description: "Primary high-capacity segment for absorbing sugars, amino acids, water-soluble vitamins, and fats.",
  structuralComposition: "Tallest plicae circulares, longest villi, and richest arterial arcades.",
  biologicalFunction: "Peak nutrient absorption.",
  internalAnatomy: "Few arterial arcades with long vasa recta.",
  relevantTissues: ["Absorptive enterocytes", "Lacteals", "Smooth muscle"],
  bloodSupply: "Superior mesenteric artery jejunal branches.",
  innervation: "Enteric nervous system + vagus/SMA.",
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
