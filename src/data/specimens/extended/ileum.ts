import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ILEUM_SPECIMEN: AnatomicalEntity = {
  id: "ileum",
  canonicalName: "Ileum",
  latinName: "Ileum",
  synonyms: ["distal small intestine"],
  system: "digestive",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Distal small bowel (~3.5 m)",
  location: "Lower right abdominal quadrant terminating at cecum.",
  description: "Absorbs vitamin B12 (with intrinsic factor), recycles bile salts (enterohepatic circulation), and houses immune Peyer's patches.",
  structuralComposition: "Prominent aggregated lymphoid nodules (Peyer's patches).",
  biologicalFunction: "B12/bile acid recovery and mucosal immunity.",
  internalAnatomy: "Dense arterial arcades with short vasa recta.",
  relevantTissues: ["Enterocytes", "Mucosal lymphoid tissue"],
  bloodSupply: "Superior mesenteric artery ileal branches.",
  innervation: "Enteric & autonomic plexuses.",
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
