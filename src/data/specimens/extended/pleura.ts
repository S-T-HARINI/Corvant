import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PLEURA_SPECIMEN: AnatomicalEntity = {
  id: "pleura",
  canonicalName: "Pleura & Pleural Cavity",
  latinName: "Pleura",
  synonyms: ["lung lining"],
  system: "respiratory",
  bodyRegion: "thorax",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Double-layered serous membrane",
  location: "Wraps lung surfaces (visceral) and lines thoracic wall (parietal).",
  description: "Thin lubricating serous fluid layer generates negative cohesive coupling allowing lungs to expand seamlessly with chest wall.",
  structuralComposition: "Mesothelial monolayer resting on fibroelastic subserosa.",
  biologicalFunction: "Frictionless ventilation and elastic coupling.",
  internalAnatomy: "Costodiaphragmatic recess.",
  relevantTissues: ["Simple squamous mesothelium", "Fibroelastic connective tissue"],
  bloodSupply: "Intercostal (parietal) & bronchial (visceral) arteries.",
  innervation: "Phrenic/intercostal (parietal, pain-sensitive).",
  modelAssetRef: { proceduralKey: "lungs-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
