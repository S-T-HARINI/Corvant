import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const GLOSSOPHARYNGEAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "glossopharyngeal-nerve",
  canonicalName: "Glossopharyngeal Nerve (CN IX)",
  latinName: "Nervus glossopharyngeus",
  synonyms: ["cranial nerve ix"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed cranial nerve",
  location: "Medulla exiting through jugular foramen.",
  description: "Conveys posterior tongue taste, gag reflex sensation, carotid baroreceptor tone, and parotid secretion.",
  structuralComposition: "Sensory, parasympathetic, and stylopharyngeus motor fibers.",
  biologicalFunction: "Swallowing reflex and blood pressure sensing.",
  internalAnatomy: "Gives off tympanic and carotid sinus nerves.",
  relevantTissues: ["Mixed peripheral axons"],
  bloodSupply: "Ascending pharyngeal branches.",
  innervation: "Medullary nuclei.",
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
