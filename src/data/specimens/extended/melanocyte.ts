import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const MELANOCYTE_SPECIMEN: AnatomicalEntity = {
  id: "melanocyte",
  canonicalName: "Melanocyte",
  latinName: "Melanocytus",
  synonyms: ["pigment cell"],
  system: "integumentary",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Dendritic pigment-producing cell",
  location: "Stratum basale of epidermis (~1 per 5\u201310 keratinocytes).",
  description: "Synthesizes UV-absorbing melanin inside melanosomes transferred to neighboring keratinocytes.",
  structuralComposition: "Neural-crest-derived dendritic cell.",
  biologicalFunction: "Photoprotection of keratinocyte nuclear DNA.",
  internalAnatomy: "Forms epidermal melanin units.",
  relevantTissues: ["Dendritic pigment cell"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "skin-block", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ross-histology-8", "openstax-ap2e"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
