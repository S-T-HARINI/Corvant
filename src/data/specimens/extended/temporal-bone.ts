import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TEMPORAL_BONE_SPECIMEN: AnatomicalEntity = {
  id: "temporal-bone",
  canonicalName: "Temporal Bone",
  latinName: "Os temporale",
  synonyms: ["temple bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired irregular cranial bone",
  location: "Inferolateral skull framing the ear and TMJ.",
  description: "Houses the middle and inner ear (cochlea and vestibular labyrinths) inside the ultra-dense petrous portion.",
  structuralComposition: "Squamous, mastoid (air cells), petrous, and tympanic parts.",
  biologicalFunction: "Acoustic/equilibrium housing and mandibular articulation.",
  internalAnatomy: "External acoustic meatus, mastoid process, zygomatic process, styloid process.",
  relevantTissues: ["Dense petrous bone", "Mastoid air cells"],
  bloodSupply: "Superficial temporal, posterior auricular, middle meningeal arteries.",
  innervation: "CN V3, VII, VIII, IX, X proximity.",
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
