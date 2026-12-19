import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const POPLITEAL_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "popliteal-artery",
  canonicalName: "Popliteal Artery",
  latinName: "Arteria poplitea",
  synonyms: ["behind knee artery"],
  system: "cardiovascular",
  bodyRegion: "lower_limb",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Medium muscular artery",
  location: "Deepest structure in posterior popliteal fossa behind knee.",
  description: "Continuity of femoral artery issuing genicular collaterals around the knee before splitting into tibial arteries.",
  structuralComposition: "Deep against posterior knee capsule.",
  biologicalFunction: "Knee collateral and lower-leg blood supply.",
  internalAnatomy: "Splits into anterior tibial and tibioperoneal trunk.",
  relevantTissues: ["Endothelium", "Smooth muscle"],
  bloodSupply: "Femoral artery.",
  innervation: "Autonomic fibers.",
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
