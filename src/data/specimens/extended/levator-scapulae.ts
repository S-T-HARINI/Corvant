import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LEVATOR_SCAPULAE_SPECIMEN: AnatomicalEntity = {
  id: "levator-scapulae",
  canonicalName: "Levator Scapulae",
  latinName: "Musculus levator scapulae",
  synonyms: ["shoulder elevator"],
  system: "muscular",
  bodyRegion: "head_neck",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Posterior neck-shoulder muscle",
  location: "C1\u2013C4 transverse processes to superior medial border of scapula.",
  description: "Elevates scapula and assists downward glenoid rotation.",
  structuralComposition: "Strap-like descending fibers.",
  biologicalFunction: "Postural neck/shoulder suspension.",
  internalAnatomy: "Deep to trapezius and SCM.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Dorsal scapular artery.",
  innervation: "C3\u2013C4 and dorsal scapular nerve (C5).",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
