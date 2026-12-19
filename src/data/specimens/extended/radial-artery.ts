import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RADIAL_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "radial-artery",
  canonicalName: "Radial Artery",
  latinName: "Arteria radialis",
  synonyms: ["wrist pulse artery"],
  system: "cardiovascular",
  bodyRegion: "upper_limb",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Medium muscular artery",
  location: "Lateral anterior forearm passing over distal radius.",
  description: "Superficial palpation site for radial arterial pulse; forms deep palmar arch of hand.",
  structuralComposition: "Parallel to brachioradialis tendon.",
  biologicalFunction: "Lateral forearm and hand perfusion.",
  internalAnatomy: "Accessible clinically at anatomical snuffbox and wrist.",
  relevantTissues: ["Endothelium", "Smooth muscle"],
  bloodSupply: "Brachial artery bifurcation.",
  innervation: "Periarterial sympathetic fibers.",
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
