import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OLFACTORY_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "olfactory-nerve",
  canonicalName: "Olfactory Nerve (CN I)",
  latinName: "Nervus olfactorius",
  synonyms: ["cranial nerve i", "smell nerve"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pure sensory cranial nerve",
  location: "Cribriform plate of ethmoid bone.",
  description: "Transmits olfactory receptor signals from nasal mucosa to olfactory bulb.",
  structuralComposition: "Unmyelinated bundles forming fila olfactoria.",
  biologicalFunction: "Sense of smell (olfaction).",
  internalAnatomy: "Terminates in olfactory bulb.",
  relevantTissues: ["Unmyelinated sensory axons"],
  bloodSupply: "Ethmoidal arterial branches.",
  innervation: "CN I bipolar olfactory neurons.",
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
