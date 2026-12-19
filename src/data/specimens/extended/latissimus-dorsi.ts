import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LATISSIMUS_DORSI_SPECIMEN: AnatomicalEntity = {
  id: "latissimus-dorsi",
  canonicalName: "Latissimus Dorsi",
  latinName: "Musculus latissimus dorsi",
  synonyms: ["lats", "back muscle"],
  system: "muscular",
  bodyRegion: "back",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Broad triangular sheet muscle",
  location: "Lower posterior thoracic wall ascending to the humeral intertubercular sulcus.",
  description: "Expansive climbing/pulling muscle generating powerful shoulder extension, adduction, and medial rotation.",
  structuralComposition: "Originates via thoracolumbar fascia across lower spine and iliac crest.",
  biologicalFunction: "Arm adduction, extension, and trunk elevation.",
  internalAnatomy: "Broad lumbar aponeurosis tapering to axillary fold.",
  relevantTissues: ["Skeletal muscle", "Thoracolumbar fascia"],
  bloodSupply: "Thoracodorsal artery.",
  innervation: "Thoracodorsal nerve (C6\u2013C8).",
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
