import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OSTEOBLAST_SPECIMEN: AnatomicalEntity = {
  id: "osteoblast",
  canonicalName: "Osteoblast",
  latinName: "Osteoblastus",
  synonyms: ["bone-forming cell"],
  system: "skeletal",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Specialized bone-forming cell",
  location: "Active remodeling surfaces of cortical and trabecular bone.",
  description: "Synthesizes unmineralized organic osteoid (Type I collagen) and initiates calcium-phosphate mineralization.",
  structuralComposition: "Cuboidal cell rich in rough ER and Golgi apparatus.",
  biologicalFunction: "Bone deposition, growth, and fracture repair.",
  internalAnatomy: "Differentiates from mesenchymal stem cells; matures into osteocyte.",
  relevantTissues: ["Bone lining cells"],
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
