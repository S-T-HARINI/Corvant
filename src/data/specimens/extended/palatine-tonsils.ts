import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PALATINE_TONSILS_SPECIMEN: AnatomicalEntity = {
  id: "palatine-tonsils",
  canonicalName: "Palatine Tonsils",
  latinName: "Tonsillae palatinae",
  synonyms: ["tonsils"],
  system: "lymphatic",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "MALT secondary lymphoid organs",
  location: "Lateral oropharyngeal wall between palatoglossal and palatopharyngeal arches.",
  description: "Sample inhaled and ingested antigens via deep epithelial crypts to initiate mucosal adaptive immunity.",
  structuralComposition: "Lymphoid germinal centers beneath stratified squamous crypts.",
  biologicalFunction: "First-line oropharyngeal immune surveillance.",
  internalAnatomy: "Part of Waldeyer's tonsillar ring.",
  relevantTissues: ["Lymphoid tissue", "Crypt epithelium"],
  bloodSupply: "Tonsillar branch of facial artery.",
  innervation: "Glossopharyngeal nerve (CN IX).",
  modelAssetRef: { proceduralKey: "spleen", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
