import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const GLUTEUS_MAXIMUS_SPECIMEN: AnatomicalEntity = {
  id: "gluteus-maximus",
  canonicalName: "Gluteus Maximus",
  latinName: "Musculus gluteus maximus",
  synonyms: ["glutes", "glute max"],
  system: "muscular",
  bodyRegion: "pelvis",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Massive quadrilateral skeletal muscle",
  location: "Superficial posterior buttock overlying the hip joint.",
  description: "Largest and heaviest individual skeletal muscle, essential for upright bipedal posture, stair climbing, and sprinting.",
  structuralComposition: "Thick coarse fascicles inserting into gluteal tuberosity and iliotibial tract.",
  biologicalFunction: "Powerful hip extension and external rotation.",
  internalAnatomy: "Deep and superficial insertion bands.",
  relevantTissues: ["Skeletal muscle", "Iliotibial band fibers"],
  bloodSupply: "Superior and inferior gluteal arteries.",
  innervation: "Inferior gluteal nerve (L5\u2013S2).",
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
