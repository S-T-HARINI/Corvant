import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TIBIALIS_ANTERIOR_SPECIMEN: AnatomicalEntity = {
  id: "tibialis-anterior",
  canonicalName: "Tibialis Anterior",
  latinName: "Musculus tibialis anterior",
  synonyms: ["shin muscle"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anterior leg dorsiflexor",
  location: "Lateral surface of the tibial shaft crossing medially to the foot.",
  description: "Raises the toes during swing phase of gait to prevent foot drop and controls forefoot lowering at heel strike.",
  structuralComposition: "Long belly tapering into medial ankle tendon.",
  biologicalFunction: "Ankle dorsiflexion and foot inversion.",
  internalAnatomy: "Inserts onto medial cuneiform and 1st metatarsal base.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Anterior tibial artery.",
  innervation: "Deep fibular nerve (L4\u2013L5).",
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
