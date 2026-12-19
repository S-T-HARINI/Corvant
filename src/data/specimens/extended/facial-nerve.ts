import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const FACIAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "facial-nerve",
  canonicalName: "Facial Nerve (CN VII)",
  latinName: "Nervus facialis",
  synonyms: ["cranial nerve vii"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed cranial nerve",
  location: "Pontomedullary junction through internal acoustic meatus and stylomastoid foramen.",
  description: "Drives muscles of facial expression, conveys taste from anterior two-thirds of tongue, and supplies lacrimal/salivary glands.",
  structuralComposition: "Five terminal facial branches: temporal, zygomatic, buccal, marginal mandibular, cervical.",
  biologicalFunction: "Facial expression, taste, and autonomic gland secretion.",
  internalAnatomy: "Courses directly through parotid gland.",
  relevantTissues: ["Mixed peripheral axons"],
  bloodSupply: "Stylomastoid and labyrinthine arteries.",
  innervation: "Pontine facial motor nucleus.",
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
