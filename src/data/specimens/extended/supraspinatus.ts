import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SUPRASPINATUS_SPECIMEN: AnatomicalEntity = {
  id: "supraspinatus",
  canonicalName: "Supraspinatus",
  latinName: "Musculus supraspinatus",
  synonyms: ["rotator cuff top"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Rotator cuff skeletal muscle",
  location: "Supraspinous fossa of scapula passing beneath acromion to greater tubercle.",
  description: "Initiates the first 0\u00b0\u201315\u00b0 of arm abduction and stabilizes the humeral head centrally in the glenoid fossa.",
  structuralComposition: "Fusiform belly with tendon vulnerable to subacromial compression.",
  biologicalFunction: "Abduction initiation and dynamic cuff compression.",
  internalAnatomy: "Part of SITS rotator cuff.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Suprascapular artery.",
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
