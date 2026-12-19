import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CUBOID_SPECIMEN: AnatomicalEntity = {
  id: "cuboid",
  canonicalName: "Cuboid Bone",
  latinName: "Os cuboideum",
  synonyms: ["lateral tarsal bone"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short tarsal bone",
  location: "Lateral midfoot anterior to calcaneus.",
  description: "Stabilizes lateral longitudinal foot arch and provides groove for fibularis longus tendon.",
  structuralComposition: "Cube-shaped cancellous bone.",
  biologicalFunction: "Lateral forefoot force transfer.",
  internalAnatomy: "Peroneal groove on plantar surface.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Lateral tarsal and plantar arteries.",
  innervation: "Sural and lateral plantar nerves.",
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
