import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CELIAC_TRUNK_SPECIMEN: AnatomicalEntity = {
  id: "celiac-trunk",
  canonicalName: "Celiac Trunk",
  latinName: "Truncus coeliacus",
  synonyms: ["celiac artery"],
  system: "cardiovascular",
  bodyRegion: "abdomen",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short unpaired visceral artery",
  location: "Anterior abdominal aorta at T12.",
  description: "Primary foregut artery perfusing liver, stomach, spleen, gallbladder, and proximal pancreas/duodenum.",
  structuralComposition: "Branches immediately into left gastric, splenic, and common hepatic arteries.",
  biologicalFunction: "Foregut arterial supply.",
  internalAnatomy: "Classic trifurcation.",
  relevantTissues: ["Endothelium", "Smooth muscle"],
  bloodSupply: "Abdominal aorta.",
  innervation: "Celiac ganglion autonomic fibers.",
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
