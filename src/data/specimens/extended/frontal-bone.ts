import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const FRONTAL_BONE_SPECIMEN: AnatomicalEntity = {
  id: "frontal-bone",
  canonicalName: "Frontal Bone",
  latinName: "Os frontale",
  synonyms: ["forehead bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Flat pneumatized cranial bone",
  location: "Anterior superior skull forming the forehead and orbital roofs.",
  description: "Encloses the frontal cerebral lobes and houses the bilateral frontal paranasal sinuses.",
  structuralComposition: "Inner and outer compact tables separated by diplo\u00eb.",
  biologicalFunction: "Anterior brain protection and supraorbital framing.",
  internalAnatomy: "Glabella, supraorbital notches, frontal sinuses.",
  relevantTissues: ["Compact bone", "Diplo\u00eb trabecular layer"],
  bloodSupply: "Supraorbital and middle meningeal arteries.",
  innervation: "Ophthalmic nerve (CN V1).",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
