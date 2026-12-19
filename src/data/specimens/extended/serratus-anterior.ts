import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SERRATUS_ANTERIOR_SPECIMEN: AnatomicalEntity = {
  id: "serratus-anterior",
  canonicalName: "Serratus Anterior",
  latinName: "Musculus serratus anterior",
  synonyms: ["boxer muscle"],
  system: "muscular",
  bodyRegion: "thorax",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Saw-toothed lateral thoracic muscle",
  location: "Originates along ribs 1\u20138 wrapping to medial border of scapula.",
  description: "Protracts and upwardly rotates the scapula while holding it flush against the rib cage.",
  structuralComposition: "Distinct muscular digitations attaching along lateral ribs.",
  biologicalFunction: "Scapular protraction and overhead arm reach.",
  internalAnatomy: "Damage causes winged scapula.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Lateral thoracic artery.",
  innervation: "Long thoracic nerve (C5\u2013C7).",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
