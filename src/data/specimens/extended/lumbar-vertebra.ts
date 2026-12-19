import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LUMBAR_VERTEBRA_SPECIMEN: AnatomicalEntity = {
  id: "lumbar-vertebra",
  canonicalName: "Lumbar Vertebra",
  latinName: "Vertebra lumbalis",
  synonyms: ["lower back vertebra"],
  system: "skeletal",
  bodyRegion: "back",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Irregular load-bearing vertebra",
  location: "Lower back region (L1\u2013L5) between thorax and sacrum.",
  description: "Possesses the largest kidney-shaped vertebral bodies and hatchet-shaped spinous processes to sustain high axial compressive loads.",
  structuralComposition: "Thick cancellous core bearing bipedal trunk weight.",
  biologicalFunction: "Shock absorption, sagittal mobility, and protection of cauda equina.",
  internalAnatomy: "Massive body, triangular vertebral foramen, short sturdy pedicles.",
  relevantTissues: ["Compact cortex", "Trabecular core", "Red bone marrow"],
  bloodSupply: "Lumbar segmental arteries from abdominal aorta.",
  innervation: "Sinuvertebral and dorsal rami.",
  modelAssetRef: { proceduralKey: "vertebra", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
