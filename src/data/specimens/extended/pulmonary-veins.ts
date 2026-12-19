import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PULMONARY_VEINS_SPECIMEN: AnatomicalEntity = {
  id: "pulmonary-veins",
  canonicalName: "Pulmonary Veins",
  latinName: "Venae pulmonales",
  synonyms: ["oxygenated lung veins"],
  system: "cardiovascular",
  bodyRegion: "thorax",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large veins (oxygenated)",
  location: "Typically four valveless trunks bridging lung hila to posterior left atrium.",
  description: "Return freshly oxygenated blood directly from alveolar capillaries to the left atrium.",
  structuralComposition: "Thin muscular sleeves extending from left atrial myocardium.",
  biologicalFunction: "Completes pulmonary gas-exchange circuit.",
  internalAnatomy: "Superior/inferior right and left pulmonary veins.",
  relevantTissues: ["Endothelium", "Thin smooth muscle"],
  bloodSupply: "Vasa vasorum.",
  innervation: "Autonomic atrial fibers.",
  modelAssetRef: { proceduralKey: "heart-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
