import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SEBACEOUS_GLAND_SPECIMEN: AnatomicalEntity = {
  id: "sebaceous-gland",
  canonicalName: "Sebaceous Gland",
  latinName: "Glandula sebacea",
  synonyms: ["oil gland"],
  system: "integumentary",
  bodyRegion: "systemic",
  layerNumbers: [2, 10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Branched acinar holocrine gland",
  location: "Dermis emptying primarily into upper hair follicles.",
  description: "Releases lipid-rich sebum lubricating skin/hair, reducing water loss, and maintaining a mildly acidic antimicrobial barrier.",
  structuralComposition: "Holocrine lobules bursting whole lipid-filled sebocytes.",
  biologicalFunction: "Waterproofing and cutaneous lipid barrier.",
  internalAnatomy: "Absent from palms and soles.",
  relevantTissues: ["Sebocyte epithelial acini"],
  bloodSupply: "Dermal capillary plexus.",
  innervation: "Primarily androgen-hormone regulated.",
  modelAssetRef: { proceduralKey: "skin-block", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "ross-histology-8"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
