import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CALCANEUS_SPECIMEN: AnatomicalEntity = {
  id: "calcaneus",
  canonicalName: "Calcaneus",
  latinName: "Calcaneus",
  synonyms: ["heel bone"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large irregular tarsal bone",
  location: "Posterior inferior foot forming the prominence of the heel.",
  description: "Largest tarsal bone, absorbing heel-strike impact and acting as the lever arm for the Achilles tendon.",
  structuralComposition: "Thin cortical shell over dense stress-aligned trabecular arches.",
  biologicalFunction: "Weight bearing and plantarflexion leverage.",
  internalAnatomy: "Calcaneal tuberosity, sustentaculum tali, subtalar articular facets.",
  relevantTissues: ["Trabecular bone", "Compact cortex"],
  bloodSupply: "Posterior tibial and fibular calcaneal branches.",
  innervation: "Tibial and sural nerves.",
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
