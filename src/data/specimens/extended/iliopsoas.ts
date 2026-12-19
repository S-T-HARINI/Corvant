import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ILIOPSOAS_SPECIMEN: AnatomicalEntity = {
  id: "iliopsoas",
  canonicalName: "Iliopsoas",
  latinName: "Musculus iliopsoas",
  synonyms: ["hip flexor", "psoas"],
  system: "muscular",
  bodyRegion: "pelvis",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Composite deep flexor muscle",
  location: "Merges psoas major (lumbar spine) and iliacus (iliac fossa) under inguinal ligament to lesser trochanter.",
  description: "The strongest primary flexor of the hip joint and key lumbar stabilizer.",
  structuralComposition: "Bipartite muscular confluence sharing common femoral tendon.",
  biologicalFunction: "Hip flexion and upright trunk control.",
  internalAnatomy: "Psoas major + iliacus.",
  relevantTissues: ["Skeletal muscle", "Common tendon"],
  bloodSupply: "Iliolumbar and lumbar arteries.",
  innervation: "Femoral nerve (iliacus) & L1\u2013L3 rami (psoas).",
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
