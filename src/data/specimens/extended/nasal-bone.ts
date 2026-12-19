import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const NASAL_BONE_SPECIMEN: AnatomicalEntity = {
  id: "nasal-bone",
  canonicalName: "Nasal Bones",
  latinName: "Ossa nasalia",
  synonyms: ["bridge of nose"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired small flat facial bones",
  location: "Superior bridge of external nose.",
  description: "Support the upper nasal pyramid attaching to lateral nasal cartilages inferiorly.",
  structuralComposition: "Thin oblong cortical plates.",
  biologicalFunction: "External nasal framework.",
  internalAnatomy: "Join midline at internasal suture.",
  relevantTissues: ["Compact bone"],
  bloodSupply: "Facial and ophthalmic branches.",
  innervation: "CN V1 external nasal nerve.",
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
