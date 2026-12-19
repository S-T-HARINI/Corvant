import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const THALAMUS_SPECIMEN: AnatomicalEntity = {
  id: "thalamus",
  canonicalName: "Thalamus",
  latinName: "Thalamus",
  synonyms: ["sensory relay"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired ovoid diencephalic nucleus complex",
  location: "Dorsal diencephalon flanking the third ventricle.",
  description: "Primary gating relay for virtually all sensory modalities (except olfaction) en route to cerebral cortex.",
  structuralComposition: "Multiple specialized nuclei (VPL, VPM, LGN, MGN, pulvinar).",
  biologicalFunction: "Sensory gating, alertness, and motor loop integration.",
  internalAnatomy: "Subdivided by internal medullary lamina.",
  relevantTissues: ["CNS gray nuclei", "White matter laminae"],
  bloodSupply: "Posterior cerebral and posterior communicating perforators.",
  innervation: "Thalamocortical radiation loops.",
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
