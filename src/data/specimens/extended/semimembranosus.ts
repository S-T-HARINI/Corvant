import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SEMIMEMBRANOSUS_SPECIMEN: AnatomicalEntity = {
  id: "semimembranosus",
  canonicalName: "Semimembranosus",
  latinName: "Musculus semimembranosus",
  synonyms: ["deep medial hamstring"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Broad medial hamstring muscle",
  location: "Deep posteromedial thigh underneath semitendinosus.",
  description: "Features a flat membranous proximal tendon and generates high hamstring flexion torque.",
  structuralComposition: "Proximal flat aponeurosis expanding into stout belly.",
  biologicalFunction: "Knee flexion, internal rotation, and hip extension.",
  internalAnatomy: "Inserts onto posterior medial tibial condyle.",
  relevantTissues: ["Skeletal muscle", "Broad membranous tendon"],
  bloodSupply: "Profunda femoris perforators.",
  innervation: "Tibial division of sciatic nerve.",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
