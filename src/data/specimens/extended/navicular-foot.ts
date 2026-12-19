import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const NAVICULAR_FOOT_SPECIMEN: AnatomicalEntity = {
  id: "navicular-foot",
  canonicalName: "Navicular (Foot)",
  latinName: "Os naviculare",
  synonyms: ["foot boat bone"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short tarsal bone",
  location: "Medial midfoot between talus and cuneiforms.",
  description: "Keystone of the medial longitudinal arch receiving the tibialis posterior tendon.",
  structuralComposition: "Curved boat-like profile.",
  biologicalFunction: "Arch support and midfoot stability.",
  internalAnatomy: "Medial tuberosity insertion site.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Dorsalis pedis and medial plantar arteries.",
  innervation: "Deep fibular and tibial nerves.",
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
