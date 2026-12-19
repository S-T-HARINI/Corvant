import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TONGUE_SPECIMEN: AnatomicalEntity = {
  id: "tongue",
  canonicalName: "Tongue",
  latinName: "Lingua",
  synonyms: ["glossa"],
  system: "digestive",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Muscular gustatory & speech organ",
  location: "Floor of oral cavity.",
  description: "Manipulates food during chewing/swallowing, articulates speech sounds, and houses taste buds inside lingual papillae.",
  structuralComposition: "Four intrinsic + four extrinsic striated skeletal muscles.",
  biologicalFunction: "Taste, mastication, deglutition, and phonation.",
  internalAnatomy: "Anterior 2/3 oral body and posterior 1/3 pharyngeal root.",
  relevantTissues: ["Skeletal muscle", "Keratinized/non-keratinized papillae"],
  bloodSupply: "Lingual artery (external carotid).",
  innervation: "CN XII (motor); CN V3/VII/IX (sensory/taste).",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
