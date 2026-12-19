import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LUNATE_SPECIMEN: AnatomicalEntity = {
  id: "lunate",
  canonicalName: "Lunate Bone",
  latinName: "Os lunatum",
  synonyms: ["moon wrist bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short carpal bone",
  location: "Central proximal carpal row between scaphoid and triquetrum.",
  description: "Crescent-shaped keystone articulating proximally with distal radius.",
  structuralComposition: "Smooth hyaline cartilage surfaces.",
  biologicalFunction: "Central wrist flexion-extension mechanics.",
  internalAnatomy: "Proximal convex radial facet.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Radial and ulnar carpal arches.",
  innervation: "Median/interosseous branches.",
  modelAssetRef: { proceduralKey: "patella", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
