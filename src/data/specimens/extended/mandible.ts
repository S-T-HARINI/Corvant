import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const MANDIBLE_SPECIMEN: AnatomicalEntity = {
  id: "mandible",
  canonicalName: "Mandible",
  latinName: "Mandibula",
  synonyms: ["jawbone", "lower jaw"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Irregular U-shaped facial bone",
  location: "Inferior facial skeleton articulating at bilateral temporomandibular joints (TMJ).",
  description: "The strongest and only freely movable bone of the skull, bearing lower dentition and powering mastication.",
  structuralComposition: "Dense alveolar and basilar cortical bone with internal mandibular canal.",
  biologicalFunction: "Chewing, speech articulation, and lower facial contour.",
  internalAnatomy: "Body, ramus, angle, coronoid process, condylar head, mental foramen.",
  relevantTissues: ["Dense compact bone", "Trabecular core", "Fibrocartilage at TMJ"],
  bloodSupply: "Inferior alveolar artery (maxillary branch).",
  innervation: "Mandibular nerve (CN V3).",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
