import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TRIGEMINAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "trigeminal-nerve",
  canonicalName: "Trigeminal Nerve (CN V)",
  latinName: "Nervus trigeminus",
  synonyms: ["cranial nerve v"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed cranial nerve",
  location: "Pons exiting through three skull foramina (V1, V2, V3).",
  description: "Primary sensory nerve of the face/cornea/oral cavity and motor nerve for muscles of mastication.",
  structuralComposition: "Ophthalmic (V1), maxillary (V2), and mandibular (V3) divisions.",
  biologicalFunction: "Facial sensation and chewing motor control.",
  internalAnatomy: "Trigeminal ganglion in Meckel's cave.",
  relevantTissues: ["Peripheral sensory & motor axons"],
  bloodSupply: "Inferolateral trunk and meningeal branches.",
  innervation: "Pontine trigeminal nuclei.",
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
