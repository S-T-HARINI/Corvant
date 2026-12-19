import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HAIR_FOLLICLE_SPECIMEN: AnatomicalEntity = {
  id: "hair-follicle",
  canonicalName: "Hair Follicle",
  latinName: "Folliculus pili",
  synonyms: ["pilosebaceous unit"],
  system: "integumentary",
  bodyRegion: "systemic",
  layerNumbers: [2, 10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Dermal epithelial mini-organ",
  location: "Oblique epidermal invagination rooted in dermis/hypodermis.",
  description: "Produces keratinized hair shafts for thermal/UV protection while hosting stem cells for epidermal wound re-epithelialization.",
  structuralComposition: "Dermal papilla, hair matrix, root sheaths, arrector pili muscle.",
  biologicalFunction: "Hair cycling, protection, and tactile amplification.",
  internalAnatomy: "Associated with sebaceous gland and sensory collar.",
  relevantTissues: ["Keratinocytes", "Smooth muscle (arrector pili)"],
  bloodSupply: "Dermal capillary papilla loop.",
  innervation: "Free nerve endings & sympathetic (arrector pili).",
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
