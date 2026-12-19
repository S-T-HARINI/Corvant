import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const GREAT_SAPHENOUS_VEIN_SPECIMEN: AnatomicalEntity = {
  id: "great-saphenous-vein",
  canonicalName: "Great Saphenous Vein",
  latinName: "Vena saphena magna",
  synonyms: ["saphenous vein"],
  system: "cardiovascular",
  bodyRegion: "lower_limb",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Longest superficial vein",
  location: "Medial foot ascending anterior to medial malleolus and medial thigh to femoral vein.",
  description: "Returns superficial lower-limb venous blood assisted by frequent bicuspid valves.",
  structuralComposition: "Superficial subcutaneous course.",
  biologicalFunction: "Superficial venous drainage of medial leg and thigh.",
  internalAnatomy: "Terminates at saphenofemoral junction.",
  relevantTissues: ["Endothelium", "Valved venous wall"],
  bloodSupply: "Drains plantar/dorsal venous arch.",
  innervation: "Accompanied by saphenous nerve distally.",
  modelAssetRef: { proceduralKey: "heart-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
