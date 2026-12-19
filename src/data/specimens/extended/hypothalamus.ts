import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HYPOTHALAMUS_SPECIMEN: AnatomicalEntity = {
  id: "hypothalamus",
  canonicalName: "Hypothalamus",
  latinName: "Hypothalamus",
  synonyms: ["homeostatic center"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Diencephalic neuroendocrine hub",
  location: "Floor and lower walls of the third ventricle superior to pituitary gland.",
  description: "Master regulator bridging nervous system and endocrine axis for temperature, thirst, hunger, circadian rhythm, and autonomic tone.",
  structuralComposition: "Clustered neurosecretory nuclei including SCN, PVN, and SON.",
  biologicalFunction: "Homeostatic control and pituitary hormone regulation.",
  internalAnatomy: "Stalks into pituitary via infundibulum.",
  relevantTissues: ["CNS neurosecretory neurons"],
  bloodSupply: "Circle of Willis perforating branches.",
  innervation: "Bidirectional limbic/autonomic connections.",
  modelAssetRef: { proceduralKey: "brain-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
