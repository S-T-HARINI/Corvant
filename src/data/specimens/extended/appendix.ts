import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const APPENDIX_SPECIMEN: AnatomicalEntity = {
  id: "appendix",
  canonicalName: "Vermiform Appendix",
  latinName: "Appendix vermiformis",
  synonyms: ["appendix"],
  system: "digestive",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Blind tubular lymphoid pouch",
  location: "Attached posteromedially to cecum in right lower quadrant.",
  description: "Contains dense mucosa-associated lymphoid tissue and serves as a protected biofilm reservoir for commensal gut microbiota.",
  structuralComposition: "Circumferential lymphoid follicles inside submucosa.",
  biologicalFunction: "Microbiome resilience and mucosal immunity.",
  internalAnatomy: "Variable retrocecal or pelvic tip position.",
  relevantTissues: ["Colonic mucosa", "Dense lymphoid tissue"],
  bloodSupply: "Appendicular artery (ileocolic branch).",
  innervation: "T10 visceral afferents & vagus.",
  modelAssetRef: { proceduralKey: "spleen", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
