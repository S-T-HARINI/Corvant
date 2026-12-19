import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SUBMANDIBULAR_GLAND_SPECIMEN: AnatomicalEntity = {
  id: "submandibular-gland",
  canonicalName: "Submandibular Gland",
  latinName: "Glandula submandibularis",
  synonyms: ["lower salivary gland"],
  system: "digestive",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed seromucous salivary gland",
  location: "Submandibular triangle beneath body of mandible.",
  description: "Generates ~65\u201370% of unstimulated baseline resting saliva delivered via Wharton's duct under the tongue.",
  structuralComposition: "Mixed serous and mucous acini with serous demilunes.",
  biologicalFunction: "Continuous oral hydration and antimicrobial enzyme secretion.",
  internalAnatomy: "Superficial and deep lobes wrapping mylohyoid.",
  relevantTissues: ["Mixed seromucous epithelium"],
  bloodSupply: "Facial and lingual arteries.",
  innervation: "Facial nerve (CN VII) chorda tympani.",
  modelAssetRef: { proceduralKey: "thyroid", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
