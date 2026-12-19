import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RECTUM_SPECIMEN: AnatomicalEntity = {
  id: "rectum",
  canonicalName: "Rectum",
  latinName: "Rectum",
  synonyms: ["terminal bowel"],
  system: "digestive",
  bodyRegion: "pelvis",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pelvic distal gastrointestinal tube",
  location: "Anterior to sacrum and coccyx curving into anal canal.",
  description: "Temporary compliant storage reservoir initiating the defecation stretch reflex.",
  structuralComposition: "Three transverse Houston valves; lacks taeniae coli.",
  biologicalFunction: "Fecal storage and continence coordination.",
  internalAnatomy: "Ampulla expands before voiding.",
  relevantTissues: ["Goblet-rich mucosa", "Continuous smooth muscle"],
  bloodSupply: "Superior, middle, and inferior rectal arteries.",
  innervation: "Pelvic splanchnic (S2\u2013S4) & hypogastric nerves.",
  modelAssetRef: { proceduralKey: "bladder", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
