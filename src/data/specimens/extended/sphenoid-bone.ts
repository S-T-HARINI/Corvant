import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SPHENOID_BONE_SPECIMEN: AnatomicalEntity = {
  id: "sphenoid-bone",
  canonicalName: "Sphenoid Bone",
  latinName: "Os sphenoidale",
  synonyms: ["keystone cranial bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Unpaired butterfly-shaped cranial bone",
  location: "Central floor of the anterior and middle cranial fossae.",
  description: "Articulates with all other cranial bones and contains the sella turcica cradling the pituitary gland.",
  structuralComposition: "Pneumatized body housing sphenoidal sinuses.",
  biologicalFunction: "Structural keystone of skull base and cranial nerve conduits.",
  internalAnatomy: "Greater/lesser wings, sella turcica, pterygoid plates, optic canal.",
  relevantTissues: ["Compact bone", "Trabecular bone"],
  bloodSupply: "Maxillary and internal carotid branches.",
  innervation: "CN II, III, IV, V1, V2, VI traverse its foramina.",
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
