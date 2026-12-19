import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PISIFORM_SPECIMEN: AnatomicalEntity = {
  id: "pisiform",
  canonicalName: "Pisiform",
  latinName: "Os pisiforme",
  synonyms: ["pea wrist bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Sesamoid carpal bone",
  location: "Palmar ulnar wrist inside flexor carpi ulnaris tendon.",
  description: "Increases leverage of FCU for wrist flexion and forms medial border of Guyon's canal.",
  structuralComposition: "Compact rounded nodule.",
  biologicalFunction: "Tendon fulcrum and nerve protection.",
  internalAnatomy: "Articulates solely with triquetrum.",
  relevantTissues: ["Trabecular core", "Compact shell"],
  bloodSupply: "Ulnar artery.",
  innervation: "Ulnar nerve twigs.",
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
