import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const WRIST_JOINT_SPECIMEN: AnatomicalEntity = {
  id: "wrist-joint",
  canonicalName: "Wrist (Radiocarpal) Joint",
  latinName: "Articulatio radiocarpalis",
  synonyms: ["radiocarpal joint"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [9],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Synovial condyloid (ellipsoid) joint",
  location: "Junction between distal radius/articular disc and proximal scaphoid/lunate/triquetrum.",
  description: "Permits biaxial flexion-extension and radial-ulnar deviation for dexterous hand orientation.",
  structuralComposition: "Supported by palmar/dorsal radiocarpal and collateral ligaments.",
  biologicalFunction: "Fine hand positioning and grip leverage.",
  internalAnatomy: "Ellipsoidal articular socket.",
  relevantTissues: ["Hyaline cartilage", "Triangular fibrocartilage complex"],
  bloodSupply: "Palmar and dorsal carpal arches.",
  innervation: "Anterior/posterior interosseous and ulnar nerves.",
  modelAssetRef: { proceduralKey: "elbow-joint", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "neumann-3"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
