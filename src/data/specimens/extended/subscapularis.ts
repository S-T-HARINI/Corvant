import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SUBSCAPULARIS_SPECIMEN: AnatomicalEntity = {
  id: "subscapularis",
  canonicalName: "Subscapularis",
  latinName: "Musculus subscapularis",
  synonyms: ["rotator cuff front"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anterior rotator cuff muscle",
  location: "Subscapular fossa on anterior coastal surface of scapula.",
  description: "Powerful medial rotator of the humerus balancing posterior rotator cuff forces.",
  structuralComposition: "Multipennate anterior sheet inserting on lesser tubercle.",
  biologicalFunction: "Medial humeral rotation and anterior joint stability.",
  internalAnatomy: "Part of SITS rotator cuff.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Subscapular artery.",
  innervation: "Upper and lower subscapular nerves (C5\u2013C6).",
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
