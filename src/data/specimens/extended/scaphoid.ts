import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SCAPHOID_SPECIMEN: AnatomicalEntity = {
  id: "scaphoid",
  canonicalName: "Scaphoid",
  latinName: "Os scaphoideum",
  synonyms: ["navicular of wrist"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short carpal bone",
  location: "Radial (thumb) side of the proximal carpal row.",
  description: "Boat-shaped bone bridging proximal and distal carpal rows; blood enters predominantly distally making proximal fractures prone to delayed healing.",
  structuralComposition: "Cancellous core wrapped in smooth articular cartilage.",
  biologicalFunction: "Wrist radial stability and load transfer from thumb.",
  internalAnatomy: "Tubercle, waist, proximal and distal poles.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Dorsal and palmar carpal branches of radial artery.",
  innervation: "Median and radial nerve branches.",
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
