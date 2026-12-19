import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const COCCYX_SPECIMEN: AnatomicalEntity = {
  id: "coccyx",
  canonicalName: "Coccyx",
  latinName: "Os coccygis",
  synonyms: ["tailbone"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Small triangular fused bone (axial skeleton)",
  location: "Inferior terminus of the vertebral column below the sacrum.",
  description: "Three to five typically fused vestigial segments serving as anchor for pelvic floor muscles and ligaments.",
  structuralComposition: "Small cancellous nodules with thin cortex.",
  biologicalFunction: "Attachment for levator ani, coccygeus, and anococcygeal ligament.",
  internalAnatomy: "Coccygeal cornua and transverse processes.",
  relevantTissues: ["Compact bone", "Trabecular bone"],
  bloodSupply: "Median sacral and inferior gluteal branches.",
  innervation: "Coccygeal nerve (Co1) and S4\u2013S5.",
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
