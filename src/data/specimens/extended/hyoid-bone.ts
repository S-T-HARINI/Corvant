import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HYOID_BONE_SPECIMEN: AnatomicalEntity = {
  id: "hyoid-bone",
  canonicalName: "Hyoid Bone",
  latinName: "Os hyoideum",
  synonyms: ["tongue bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "U-shaped unpaired axial bone",
  location: "Anterior midline neck at C3 level above the larynx.",
  description: "The only human bone that does not articulate directly with any other bone; suspended by suprahyoid and infrahyoid muscles.",
  structuralComposition: "Thin cortical body with paired greater and lesser horns.",
  biologicalFunction: "Dynamic anchor for swallowing, tongue movement, and phonation.",
  internalAnatomy: "Body, greater cornua, lesser cornua.",
  relevantTissues: ["Compact bone", "Trabecular core"],
  bloodSupply: "Lingual and superior thyroid arteries.",
  innervation: "Hypoglossal (CN XII) and ansa cervicalis (muscular).",
  modelAssetRef: { proceduralKey: "clavicle", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
