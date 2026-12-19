import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const INFRASPINATUS_SPECIMEN: AnatomicalEntity = {
  id: "infraspinatus",
  canonicalName: "Infraspinatus",
  latinName: "Musculus infraspinatus",
  synonyms: ["rotator cuff back"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Rotator cuff external rotator",
  location: "Infraspinous fossa of posterior scapula.",
  description: "Primary external (lateral) rotator of the glenohumeral joint and posterior humeral stabilizer.",
  structuralComposition: "Thick triangular belly inserting on middle facet of greater tubercle.",
  biologicalFunction: "Lateral arm rotation and cuff stability.",
  internalAnatomy: "Part of SITS rotator cuff.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Suprascapular and circumflex scapular arteries.",
  innervation: "Suprascapular nerve (C5\u2013C6).",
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
