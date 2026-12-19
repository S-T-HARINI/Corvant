import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PHRENIC_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "phrenic-nerve",
  canonicalName: "Phrenic Nerve",
  latinName: "Nervus phrenicus",
  synonyms: ["diaphragm nerve"],
  system: "nervous",
  bodyRegion: "thorax",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed somatic nerve (C3\u2013C5)",
  location: "Descends anterior scalene through mediastinum flanking pericardium to diaphragm.",
  description: "Sole motor nerve driving the diaphragm and key sensory conduit for central diaphragmatic pleura and pericardium.",
  structuralComposition: "Left and right paired trunks.",
  biologicalFunction: "Rhythmic involuntary and voluntary inspiration.",
  internalAnatomy: "Anterior to lung hila.",
  relevantTissues: ["Myelinated motor & sensory axons"],
  bloodSupply: "Pericardiophrenic artery.",
  innervation: "Cervical roots C3, C4, C5.",
  modelAssetRef: { proceduralKey: "spinal-cord", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
