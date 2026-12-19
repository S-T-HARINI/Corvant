import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HEPATIC_PORTAL_VEIN_SPECIMEN: AnatomicalEntity = {
  id: "hepatic-portal-vein",
  canonicalName: "Hepatic Portal Vein",
  latinName: "Vena portae hepatis",
  synonyms: ["portal vein"],
  system: "cardiovascular",
  bodyRegion: "abdomen",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Unique venous-to-capillary conduit",
  location: "Formed posterior to pancreatic neck entering liver porta hepatis.",
  description: "Delivers ~75% of hepatic blood inflow packed with absorbed nutrients from GI tract, spleen, and pancreas for first-pass processing.",
  structuralComposition: "Bridges gastrointestinal capillary beds to hepatic sinusoids without traversing the heart.",
  biologicalFunction: "Nutrient routing and detoxification delivery to liver.",
  internalAnatomy: "Confluence of splenic and superior mesenteric veins.",
  relevantTissues: ["Endothelium", "Smooth muscle"],
  bloodSupply: "Drains GI tract & spleen.",
  innervation: "Autonomic hepatic plexus.",
  modelAssetRef: { proceduralKey: "liver", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
