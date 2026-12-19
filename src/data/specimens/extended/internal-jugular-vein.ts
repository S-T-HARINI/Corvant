import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const INTERNAL_JUGULAR_VEIN_SPECIMEN: AnatomicalEntity = {
  id: "internal-jugular-vein",
  canonicalName: "Internal Jugular Vein",
  latinName: "Vena jugularis interna",
  synonyms: ["jugular vein", "ijv"],
  system: "cardiovascular",
  bodyRegion: "head_neck",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Major cranial venous drain",
  location: "Exits jugular foramen descending inside carotid sheath lateral to carotid artery.",
  description: "Primary low-resistance drainage route for cerebral venous sinuses into the brachiocephalic vein.",
  structuralComposition: "Compliant thin wall collapsing under low central venous pressure.",
  biologicalFunction: "Returns cranial and facial venous blood to SVC.",
  internalAnatomy: "Superior and inferior bulbs.",
  relevantTissues: ["Endothelium", "Thin adventitia"],
  bloodSupply: "Vasa vasorum.",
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
