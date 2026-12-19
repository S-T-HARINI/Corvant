import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const MAXILLA_SPECIMEN: AnatomicalEntity = {
  id: "maxilla",
  canonicalName: "Maxilla",
  latinName: "Maxilla",
  synonyms: ["upper jaw"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired irregular facial bone",
  location: "Central midface forming the upper jaw, hard palate, nasal floor, and inferior orbit.",
  description: "Fuses anteriorly at the intermaxillary suture and houses the large pyramidal maxillary paranasal sinuses.",
  structuralComposition: "Pneumatized thin cortical walls framing alveolar tooth sockets.",
  biologicalFunction: "Supports upper dentition and shapes orbital and nasal cavities.",
  internalAnatomy: "Frontal, zygomatic, alveolar, and palatine processes; infraorbital foramen.",
  relevantTissues: ["Compact bone", "Trabecular bone", "Respiratory sinus mucosa"],
  bloodSupply: "Maxillary artery branches.",
  innervation: "Maxillary nerve (CN V2).",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
