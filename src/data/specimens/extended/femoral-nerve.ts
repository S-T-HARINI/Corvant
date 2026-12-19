import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const FEMORAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "femoral-nerve",
  canonicalName: "Femoral Nerve",
  latinName: "Nervus femoralis",
  synonyms: ["anterior thigh nerve"],
  system: "nervous",
  bodyRegion: "lower_limb",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed peripheral nerve (L2\u2013L4)",
  location: "Exits beneath inguinal ligament lateral to femoral artery.",
  description: "Primary motor nerve to quadriceps femoris (knee extension) and iliacus/sartorius; sensory via saphenous nerve to medial leg.",
  structuralComposition: "Largest branch of the lumbar plexus.",
  biologicalFunction: "Anterior thigh motor and medial leg cutaneous sensation.",
  internalAnatomy: "Divides into anterior and posterior divisions in femoral triangle.",
  relevantTissues: ["Peripheral myelinated axons"],
  bloodSupply: "Lateral circumflex femoral vasa nervorum.",
  innervation: "L2\u2013L4 ventral rami.",
  modelAssetRef: { proceduralKey: "neuron", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "grays-42"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
