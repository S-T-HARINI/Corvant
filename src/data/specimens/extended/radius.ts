import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RADIUS_SPECIMEN: AnatomicalEntity = {
  id: "radius",
  canonicalName: "Radius",
  latinName: "Radius",
  synonyms: ["lateral forearm bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Long bone (appendicular skeleton)",
  location: "Lateral forearm between the elbow capitulum and wrist scaphoid/lunate.",
  description: "Pivots around the ulna during pronation and supination while carrying the majority of load at the wrist joint.",
  structuralComposition: "Thick cortical shaft with flared distal trabecular metaphysis.",
  biologicalFunction: "Forearm rotation and wrist force transmission.",
  internalAnatomy: "Head, neck, radial tuberosity, interosseous border, radial styloid process.",
  relevantTissues: ["Compact bone", "Trabecular bone", "Hyaline articular cartilage"],
  bloodSupply: "Radial interosseous and nutrient branches.",
  innervation: "Posterior interosseous and radial nerves.",
  modelAssetRef: { proceduralKey: "humerus", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
