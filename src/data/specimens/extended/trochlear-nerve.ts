import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TROCHLEAR_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "trochlear-nerve",
  canonicalName: "Trochlear Nerve (CN IV)",
  latinName: "Nervus trochlearis",
  synonyms: ["cranial nerve iv"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pure motor cranial nerve",
  location: "Dorsal midbrain to superior oblique eye muscle.",
  description: "The only cranial nerve emerging dorsally from the brainstem; rotates eye downward and inward.",
  structuralComposition: "Slender intracranial course.",
  biologicalFunction: "Superior oblique eye movement.",
  internalAnatomy: "Decussates completely in midbrain.",
  relevantTissues: ["Myelinated motor axons"],
  bloodSupply: "Superior cerebellar artery branches.",
  innervation: "Trochlear nucleus.",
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
