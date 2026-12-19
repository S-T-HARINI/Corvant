import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HAMATE_SPECIMEN: AnatomicalEntity = {
  id: "hamate",
  canonicalName: "Hamate",
  latinName: "Os hamatum",
  synonyms: ["hook wrist bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short carpal bone",
  location: "Medial distal carpal row.",
  description: "Recognizable by its palmar hook (hamulus) anchoring the transverse carpal ligament.",
  structuralComposition: "Wedge-shaped body with projecting hook.",
  biologicalFunction: "Carpal tunnel medial boundary and grip anchor.",
  internalAnatomy: "Supports 4th and 5th metacarpals.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Ulnar carpal branches.",
  innervation: "Deep ulnar nerve proximity.",
  modelAssetRef: { proceduralKey: "patella", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
