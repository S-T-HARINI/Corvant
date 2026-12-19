import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const VESTIBULOCOCHLEAR_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "vestibulocochlear-nerve",
  canonicalName: "Vestibulocochlear Nerve (CN VIII)",
  latinName: "Nervus vestibulocochlearis",
  synonyms: ["cranial nerve viii", "auditory nerve"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Special sensory cranial nerve",
  location: "Inner ear through internal acoustic meatus to brainstem.",
  description: "Conveys hearing from cochlea and equilibrium/head acceleration from semicircular canals.",
  structuralComposition: "Vestibular and cochlear divisions.",
  biologicalFunction: "Audition and balance stabilization.",
  internalAnatomy: "Synapses in cochlear and vestibular nuclei.",
  relevantTissues: ["Myelinated bipolar axons"],
  bloodSupply: "Labyrinthine artery.",
  innervation: "Spiral and vestibular ganglia.",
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
