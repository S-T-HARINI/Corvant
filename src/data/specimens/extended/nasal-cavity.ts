import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const NASAL_CAVITY_SPECIMEN: AnatomicalEntity = {
  id: "nasal-cavity",
  canonicalName: "Nasal Cavity",
  latinName: "Cavitas nasi",
  synonyms: ["nose cavity"],
  system: "respiratory",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Upper respiratory airway chamber",
  location: "Central midface between cribriform plate and hard palate.",
  description: "Conditions inspired air (warming, humidifying, filtering particulates) via turbulent scroll-like conchae and rich mucosa.",
  structuralComposition: "Ciliated respiratory epithelium plus superior olfactory mucosa.",
  biologicalFunction: "Air conditioning and olfaction.",
  internalAnatomy: "Superior, middle, inferior conchae and meatuses; nasal septum.",
  relevantTissues: ["Respiratory mucosa", "Olfactory neuroepithelium", "Hyaline cartilage"],
  bloodSupply: "Sphenopalatine, facial, and ethmoidal arteries.",
  innervation: "CN I (smell) and CN V1/V2 (sensation).",
  modelAssetRef: { proceduralKey: "lungs-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
