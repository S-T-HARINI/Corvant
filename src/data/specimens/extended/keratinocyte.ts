import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const KERATINOCYTE_SPECIMEN: AnatomicalEntity = {
  id: "keratinocyte",
  canonicalName: "Keratinocyte",
  latinName: "Keratinocytus",
  synonyms: ["epidermal cell"],
  system: "integumentary",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Primary epidermal epithelial cell",
  location: "Constitutes ~90% of the epidermis.",
  description: "Produces tough cytoskeletal keratin filaments and lamellar lipid bodies sealing skin against water loss and microbes.",
  structuralComposition: "Undergoes programmed terminal differentiation toward stratum corneum.",
  biologicalFunction: "Barrier synthesis and epidermal renewal (~28 days).",
  internalAnatomy: "Linked mechanically by desmosomes.",
  relevantTissues: ["Stratified squamous epithelium"],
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
