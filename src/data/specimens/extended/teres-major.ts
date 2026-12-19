import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TERES_MAJOR_SPECIMEN: AnatomicalEntity = {
  id: "teres-major",
  canonicalName: "Teres Major",
  latinName: "Musculus teres major",
  synonyms: ["lat helper"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Thick rounded scapular muscle",
  location: "Inferior angle of scapula to medial lip of humeral groove.",
  description: "Adducts and medially rotates humerus synergistically with latissimus dorsi.",
  structuralComposition: "Cylindrical muscular belly.",
  biologicalFunction: "Shoulder extension and internal rotation.",
  internalAnatomy: "Forms inferior border of quadrangular space.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Subscapular and circumflex scapular arteries.",
  innervation: "Lower subscapular nerve (C5\u2013C6).",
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
