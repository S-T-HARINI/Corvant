import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OSTEOCYTE_SPECIMEN: AnatomicalEntity = {
  id: "osteocyte",
  canonicalName: "Osteocyte",
  latinName: "Osteocytus",
  synonyms: ["mature bone cell"],
  system: "skeletal",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mechanosensory resident bone cell",
  location: "Entrapped inside lacunae throughout mineralized bone matrix.",
  description: "Detects fluid shear stress through dendritic canalicular networks to coordinate bone remodeling.",
  structuralComposition: "Stellate morphology with 40\u201360 cytoplasmic processes.",
  biologicalFunction: "Mechanical sensing and mineral homeostasis.",
  internalAnatomy: "Communicates via gap junctions (connexin-43).",
  relevantTissues: ["Osseous tissue network"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "osteon", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ross-histology-8", "openstax-ap2e"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
