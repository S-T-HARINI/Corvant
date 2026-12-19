import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ISLETS_OF_LANGERHANS_SPECIMEN: AnatomicalEntity = {
  id: "islets-of-langerhans",
  canonicalName: "Pancreatic Islets",
  latinName: "Insulae pancreaticae",
  synonyms: ["islets of langerhans"],
  system: "endocrine",
  bodyRegion: "abdomen",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Microscopic endocrine clusters",
  location: "Scattered throughout exocrine pancreas (~1 million islets).",
  description: "Sense blood glucose directly and secrete antagonistic hormones insulin (beta cells) and glucagon (alpha cells).",
  structuralComposition: "Alpha (glucagon), beta (insulin), delta (somatostatin), and PP cells.",
  biologicalFunction: "Systemic blood glucose homeostasis.",
  internalAnatomy: "Dense fenestrated capillary core.",
  relevantTissues: ["Endocrine epithelial cells"],
  bloodSupply: "Pancreatic arterial arcades.",
  innervation: "Vagal & sympathetic fibers.",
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
