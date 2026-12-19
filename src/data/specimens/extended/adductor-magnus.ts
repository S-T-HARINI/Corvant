import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ADDUCTOR_MAGNUS_SPECIMEN: AnatomicalEntity = {
  id: "adductor-magnus",
  canonicalName: "Adductor Magnus",
  latinName: "Musculus adductor magnus",
  synonyms: ["inner thigh adductor"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Massive triangular thigh muscle",
  location: "Medial compartment of thigh.",
  description: "Largest medial thigh muscle comprising an adductor part and a hamstring-like extensor part.",
  structuralComposition: "Forms adductor hiatus for femoral vessels.",
  biologicalFunction: "Hip adduction and thigh extension.",
  internalAnatomy: "Dual nerve supply reflects dual embryology.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Profunda femoris and obturator arteries.",
  innervation: "Obturator nerve & tibial part of sciatic.",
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
