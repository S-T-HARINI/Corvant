import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ULNA_SPECIMEN: AnatomicalEntity = {
  id: "ulna",
  canonicalName: "Ulna",
  latinName: "Ulna",
  synonyms: ["medial forearm bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Long bone (appendicular skeleton)",
  location: "Medial forearm parallel to the radius from elbow to wrist.",
  description: "Stabilizes the elbow hinge via the trochlear notch gripping the humeral trochlea.",
  structuralComposition: "Triangular cortical diaphysis tapering toward a narrow distal head.",
  biologicalFunction: "Primary stabilizing axis for elbow flexion-extension.",
  internalAnatomy: "Olecranon, coronoid process, trochlear notch, radial notch, ulnar styloid.",
  relevantTissues: ["Compact bone", "Trabecular bone", "Hyaline articular cartilage"],
  bloodSupply: "Ulnar and anterior interosseous arteries.",
  innervation: "Ulnar and median nerve branches.",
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
