import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const STERNOCLEIDOMASTOID_SPECIMEN: AnatomicalEntity = {
  id: "sternocleidomastoid",
  canonicalName: "Sternocleidomastoid (SCM)",
  latinName: "Musculus sternocleidomastoideus",
  synonyms: ["scm", "neck muscle"],
  system: "muscular",
  bodyRegion: "head_neck",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Two-headed anterior-lateral neck muscle",
  location: "Spans from sternum and clavicle obliquely up to mastoid process.",
  description: "Unilateral contraction tilts head ipsilaterally and rotates chin contralaterally; bilateral flexes neck.",
  structuralComposition: "Sternal and clavicular heads dividing neck triangles.",
  biologicalFunction: "Cervical rotation, flexion, and accessory inspiration.",
  internalAnatomy: "Landmark bisecting anterior and posterior neck triangles.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Occipital and superior thyroid arteries.",
  innervation: "Spinal accessory nerve (CN XI).",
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
