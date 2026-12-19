import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const INTERCOSTAL_MUSCLES_SPECIMEN: AnatomicalEntity = {
  id: "intercostal-muscles",
  canonicalName: "Intercostal Muscles",
  latinName: "Musculi intercostales",
  synonyms: ["rib muscles"],
  system: "muscular",
  bodyRegion: "thorax",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Layered thoracic wall muscles",
  location: "Filling the 11 intercostal spaces between ribs.",
  description: "External intercostals elevate ribs during inspiration; internal/innermost depress ribs during forced expiration.",
  structuralComposition: "Three oriented fiber layers shielding neurovascular bundle.",
  biologicalFunction: "Chest wall rigidity and rib-pump breathing.",
  internalAnatomy: "VAN bundle runs inside inferior costal groove.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Intercostal arteries.",
  innervation: "Intercostal nerves (T1\u2013T11).",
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
