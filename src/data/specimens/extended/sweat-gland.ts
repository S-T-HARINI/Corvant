import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SWEAT_GLAND_SPECIMEN: AnatomicalEntity = {
  id: "sweat-gland",
  canonicalName: "Eccrine Sweat Gland",
  latinName: "Glandula sudoripara eccrina",
  synonyms: ["sweat gland"],
  system: "integumentary",
  bodyRegion: "systemic",
  layerNumbers: [2, 10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Coiled tubular exocrine gland",
  location: "Dermis across almost entire skin surface (highest density on palms/soles/forehead).",
  description: "Secretes hypotonic aqueous sweat whose evaporation drives primary human thermoregulatory cooling.",
  structuralComposition: "Deep coiled secretory bulb linked to straight dermal/epidermal duct.",
  biologicalFunction: "Evaporative heat dissipation.",
  internalAnatomy: "Excretes water, NaCl, urea, and trace electrolytes.",
  relevantTissues: ["Cuboidal secretory epithelium", "Myoepithelial cells"],
  bloodSupply: "Periglandular dermal capillary net.",
  innervation: "Sympathetic cholinergic fibers.",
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
