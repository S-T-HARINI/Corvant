import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PHARYNX_SPECIMEN: AnatomicalEntity = {
  id: "pharynx",
  canonicalName: "Pharynx",
  latinName: "Pharynx",
  synonyms: ["throat"],
  system: "respiratory",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Shared fibromuscular airway/food conduit",
  location: "Posterior to nasal cavity, mouth, and larynx (skull base to C6).",
  description: "Directs air into larynx/trachea and food boluses into esophagus during coordinated swallowing.",
  structuralComposition: "Nasopharynx, oropharynx, and laryngopharynx.",
  biologicalFunction: "Airflow passage, swallowing, and vocal resonance.",
  internalAnatomy: "Three overlapping pharyngeal constrictor muscles.",
  relevantTissues: ["Stratified squamous & ciliated mucosa", "Skeletal muscle"],
  bloodSupply: "Ascending pharyngeal and facial arteries.",
  innervation: "CN IX (sensory) and CN X (motor).",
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
