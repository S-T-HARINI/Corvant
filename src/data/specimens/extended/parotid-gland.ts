import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PAROTID_GLAND_SPECIMEN: AnatomicalEntity = {
  id: "parotid-gland",
  canonicalName: "Parotid Gland",
  latinName: "Glandula parotidea",
  synonyms: ["salivary gland"],
  system: "digestive",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Largest paired serous salivary gland",
  location: "Anterior-inferior to external ear draped over mandibular ramus.",
  description: "Secretes amylase-rich watery saliva via Stensen's duct into the oral vestibule opposite the upper 2nd molar.",
  structuralComposition: "Pure serous acini traversed superficially by facial nerve (CN VII).",
  biologicalFunction: "Oral lubrication and starch digestion initiation.",
  internalAnatomy: "Deep and superficial lobes split by CN VII plane.",
  relevantTissues: ["Serous glandular epithelium"],
  bloodSupply: "External carotid terminal branches.",
  innervation: "Glossopharyngeal (CN IX) via otic ganglion.",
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
