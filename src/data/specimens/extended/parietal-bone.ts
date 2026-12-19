import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PARIETAL_BONE_SPECIMEN: AnatomicalEntity = {
  id: "parietal-bone",
  canonicalName: "Parietal Bone",
  latinName: "Os parietale",
  synonyms: ["crown side bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired flat cranial bone",
  location: "Superolateral vault of the neurocranium.",
  description: "Forms the main roof and upper sidewalls of the cranial cavity joining at the sagittal suture.",
  structuralComposition: "Inner and outer compact tables with vascular meningeal grooves.",
  biologicalFunction: "Protects parietal cerebral cortex.",
  internalAnatomy: "Superior/inferior temporal lines, parietal eminence.",
  relevantTissues: ["Compact bone", "Diplo\u00eb"],
  bloodSupply: "Middle meningeal and superficial temporal arteries.",
  innervation: "CN V and upper cervical dural branches.",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
