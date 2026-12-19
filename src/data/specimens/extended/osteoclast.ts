import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OSTEOCLAST_SPECIMEN: AnatomicalEntity = {
  id: "osteoclast",
  canonicalName: "Osteoclast",
  latinName: "Osteoclastus",
  synonyms: ["bone-resorbing cell"],
  system: "skeletal",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Multinucleated resorptive bone cell",
  location: "Howship's lacunae along bone remodeling surfaces.",
  description: "Secretes H+ protons and cathepsin K beneath a ruffled border to dissolve mineral and degrade collagen.",
  structuralComposition: "Derived from hematopoietic monocyte/macrophage lineage.",
  biologicalFunction: "Controlled bone resorption and calcium release.",
  internalAnatomy: "Contains 3\u201320+ nuclei and abundant mitochondria.",
  relevantTissues: ["Macrophage-lineage cell"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "osteon", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
