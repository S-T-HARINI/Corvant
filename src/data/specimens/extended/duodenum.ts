import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const DUODENUM_SPECIMEN: AnatomicalEntity = {
  id: "duodenum",
  canonicalName: "Duodenum",
  latinName: "Duodenum",
  synonyms: ["first small intestine"],
  system: "digestive",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Retroperitoneal C-shaped bowel segment",
  location: "Curves around head of pancreas from pylorus to duodenojejunal flexure.",
  description: "Neutralizes acidic gastric chyme with bicarbonate while mixing bile and pancreatic enzymes.",
  structuralComposition: "Brunner's alkaline submucosal glands and circular folds.",
  biologicalFunction: "Chemical neutralization and early digestion.",
  internalAnatomy: "Superior, descending (major duodenal papilla), horizontal, ascending parts.",
  relevantTissues: ["Simple columnar villous mucosa", "Smooth muscle"],
  bloodSupply: "Gastroduodenal and superior mesenteric arteries.",
  innervation: "Vagus & celiac/SMA autonomic plexuses.",
  modelAssetRef: { proceduralKey: "pancreas", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
