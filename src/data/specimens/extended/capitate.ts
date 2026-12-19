import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CAPITATE_SPECIMEN: AnatomicalEntity = {
  id: "capitate",
  canonicalName: "Capitate",
  latinName: "Os capitatum",
  synonyms: ["largest carpal bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short carpal bone",
  location: "Center of distal carpal row.",
  description: "Largest carpal bone acting as the rotational pivot for wrist flexion-extension and deviation.",
  structuralComposition: "Rounded head fitting scaphoid-lunate socket.",
  biologicalFunction: "Central wrist load column.",
  internalAnatomy: "Articulates with 7 neighboring bones.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Palmar/dorsal carpal arches.",
  innervation: "Interosseous nerves.",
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
