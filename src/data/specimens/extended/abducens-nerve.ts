import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ABDUCENS_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "abducens-nerve",
  canonicalName: "Abducens Nerve (CN VI)",
  latinName: "Nervus abducens",
  synonyms: ["cranial nerve vi"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pure motor cranial nerve",
  location: "Pontomedullary junction to lateral rectus muscle.",
  description: "Abducts the eye laterally away from the midline.",
  structuralComposition: "Courses through Dorello's canal and cavernous sinus.",
  biologicalFunction: "Lateral ocular abduction.",
  internalAnatomy: "Single muscle effector.",
  relevantTissues: ["Myelinated motor axons"],
  bloodSupply: "Pontine basilar branches.",
  innervation: "Abducens nucleus.",
  modelAssetRef: { proceduralKey: "neuron", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
