import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PECTORALIS_MINOR_SPECIMEN: AnatomicalEntity = {
  id: "pectoralis-minor",
  canonicalName: "Pectoralis Minor",
  latinName: "Musculus pectoralis minor",
  synonyms: ["deep chest muscle"],
  system: "muscular",
  bodyRegion: "thorax",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Thin triangular deep chest muscle",
  location: "Ribs 3\u20135 to coracoid process of scapula.",
  description: "Stabilizes, depresses, and protracts scapula; landmark splitting axillary artery into 3 parts.",
  structuralComposition: "Three fleshy slips beneath pectoralis major.",
  biologicalFunction: "Scapular positioning and accessory inspiration.",
  internalAnatomy: "Brachial plexus cords pass deep to it.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Thoracoacromial trunk.",
  innervation: "Medial pectoral nerve (C8\u2013T1).",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
