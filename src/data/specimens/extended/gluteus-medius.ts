import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const GLUTEUS_MEDIUS_SPECIMEN: AnatomicalEntity = {
  id: "gluteus-medius",
  canonicalName: "Gluteus Medius",
  latinName: "Musculus gluteus medius",
  synonyms: ["hip abductor"],
  system: "muscular",
  bodyRegion: "pelvis",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Fan-shaped abductor muscle",
  location: "Lateral ilium inserting onto the greater trochanter of the femur.",
  description: "Prevents contralateral pelvic drop (Trendelenburg sign) during single-leg stance in walking and running.",
  structuralComposition: "Anterior, middle, and posterior radiating fibers.",
  biologicalFunction: "Hip abduction and level-pelvis gait stabilization.",
  internalAnatomy: "Inserts onto superolateral greater trochanter facet.",
  relevantTissues: ["Skeletal muscle", "Dense tendon"],
  bloodSupply: "Superior gluteal artery.",
  innervation: "Superior gluteal nerve (L4\u2013S1).",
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
