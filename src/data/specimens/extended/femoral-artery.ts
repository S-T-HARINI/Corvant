import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const FEMORAL_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "femoral-artery",
  canonicalName: "Femoral Artery",
  latinName: "Arteria femoralis",
  synonyms: ["thigh artery"],
  system: "cardiovascular",
  bodyRegion: "lower_limb",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large muscular artery",
  location: "Anterior thigh inside femoral triangle descending adductor canal to popliteal fossa.",
  description: "Primary arterial supply to the lower limb; gives off profunda femoris supplying thigh muscles and femur.",
  structuralComposition: "Thick muscular wall supporting upright hydrostatic pressures.",
  biologicalFunction: "Lower-limb perfusion.",
  internalAnatomy: "Continuation of external iliac artery beneath inguinal ligament.",
  relevantTissues: ["Endothelium", "Thick smooth muscle media"],
  bloodSupply: "External iliac artery.",
  innervation: "Autonomic vasomotor fibers.",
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
