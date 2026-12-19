import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CEREBELLUM_SPECIMEN: AnatomicalEntity = {
  id: "cerebellum",
  canonicalName: "Cerebellum",
  latinName: "Cerebellum",
  synonyms: ["little brain"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Posterior cranial fossa brain division",
  location: "Inferior to occipital lobes, dorsal to pons and medulla.",
  description: "Integrates vestibular, proprioceptive, and cortical motor signals to calibrate posture, balance, and precision timing.",
  structuralComposition: "Tightly folded folia with Purkinje cell cortex and deep cerebellar nuclei.",
  biologicalFunction: "Motor learning, balance, and movement smoothing.",
  internalAnatomy: "Paired hemispheres, central vermis, arbor vitae white matter.",
  relevantTissues: ["Gray matter cortex", "Myelinated white matter"],
  bloodSupply: "SCA, AICA, and PICA cerebellar arteries.",
  innervation: "Intrinsic cerebellar circuitry.",
  modelAssetRef: { proceduralKey: "brain-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
