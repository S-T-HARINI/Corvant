import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HEPATOCYTE_SPECIMEN: AnatomicalEntity = {
  id: "hepatocyte",
  canonicalName: "Hepatocyte",
  latinName: "Hepatocytus",
  synonyms: ["liver cell"],
  system: "digestive",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Polygonal parenchymal liver cell",
  location: "Radiating plates within hepatic lobules (~80% of liver volume).",
  description: "Executes gluconeogenesis, urea cycle detoxification, bile synthesis, and albumin/clotting-factor production.",
  structuralComposition: "Abundant smooth/rough ER, mitochondria, and peroxisomes.",
  biologicalFunction: "Metabolic homeostasis and xenobiotic biotransformation.",
  internalAnatomy: "Polarized sinusoidal and bile canalicular membranes.",
  relevantTissues: ["Epithelial parenchymal cell"],
  bloodSupply: "Hepatic sinusoid blood flow.",
  innervation: null,
  modelAssetRef: { proceduralKey: "liver", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
