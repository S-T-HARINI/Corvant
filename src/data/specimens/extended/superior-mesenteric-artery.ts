import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SUPERIOR_MESENTERIC_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "superior-mesenteric-artery",
  canonicalName: "Superior Mesenteric Artery",
  latinName: "Arteria mesenterica superior",
  synonyms: ["sma"],
  system: "cardiovascular",
  bodyRegion: "abdomen",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Unpaired visceral artery",
  location: "Anterior abdominal aorta at L1 just below celiac trunk.",
  description: "Supplies midgut from distal duodenum through proximal two-thirds of transverse colon.",
  structuralComposition: "Long radiating jejunal, ileal, and colic arterial arcades.",
  biologicalFunction: "Midgut nutrient-absorption perfusion.",
  internalAnatomy: "Crosses anteriorly over left renal vein and duodenum.",
  relevantTissues: ["Endothelium", "Smooth muscle"],
  bloodSupply: "Abdominal aorta.",
  innervation: "SMA autonomic plexus.",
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
