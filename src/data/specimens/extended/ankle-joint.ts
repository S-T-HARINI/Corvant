import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ANKLE_JOINT_SPECIMEN: AnatomicalEntity = {
  id: "ankle-joint",
  canonicalName: "Ankle (Talocrural) Joint",
  latinName: "Articulatio talocruralis",
  synonyms: ["talocrural joint"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [9],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Synovial hinge joint",
  location: "Mortise formed by distal tibia/fibula articulating over the talar dome.",
  description: "Drives sagittal dorsiflexion and plantarflexion essential for walking push-off and ground clearance.",
  structuralComposition: "Stable mortise reinforced by medial deltoid and lateral talofibular ligaments.",
  biologicalFunction: "Lower-limb propulsion and terrain adaptation.",
  internalAnatomy: "Tibiotalar and fibulotalar surfaces.",
  relevantTissues: ["Hyaline cartilage", "Dense collateral ligaments"],
  bloodSupply: "Perimalleolar arterial network.",
  innervation: "Deep fibular and tibial nerves.",
  modelAssetRef: { proceduralKey: "knee-joint", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
