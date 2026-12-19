import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TRAPEZIUS_SPECIMEN: AnatomicalEntity = {
  id: "trapezius",
  canonicalName: "Trapezius",
  latinName: "Musculus trapezius",
  synonyms: ["traps"],
  system: "muscular",
  bodyRegion: "back",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large diamond-shaped superficial muscle",
  location: "Superior posterior neck and upper back spanning occiput to T12.",
  description: "Coordinates scapular elevation, retraction, upward rotation, and depression.",
  structuralComposition: "Upper, middle, and lower functional fiber groups.",
  biologicalFunction: "Dynamic scapulothoracic control and head posture.",
  internalAnatomy: "Broad midline ligamentum nuchae/spinous attachment.",
  relevantTissues: ["Skeletal muscle", "Aponeurosis"],
  bloodSupply: "Transverse cervical artery.",
  innervation: "Spinal accessory nerve (CN XI) + C3\u2013C4 proprioception.",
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
