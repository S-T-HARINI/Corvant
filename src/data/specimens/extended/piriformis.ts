import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PIRIFORMIS_SPECIMEN: AnatomicalEntity = {
  id: "piriformis",
  canonicalName: "Piriformis",
  latinName: "Musculus piriformis",
  synonyms: ["deep hip rotator"],
  system: "muscular",
  bodyRegion: "pelvis",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pear-shaped deep gluteal muscle",
  location: "Anterior sacrum exiting greater sciatic foramen to greater trochanter.",
  description: "External rotator of extended hip; key anatomical landmark above sciatic nerve exit.",
  structuralComposition: "Tapers through sciatic foramen.",
  biologicalFunction: "Hip external rotation and posterior cuff stability.",
  internalAnatomy: "Sciatic nerve typically emerges immediately inferior.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Superior/inferior gluteal arteries.",
  innervation: "Nerve to piriformis (S1\u2013S2).",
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
