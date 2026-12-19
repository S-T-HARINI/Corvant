import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const STERNUM_SPECIMEN: AnatomicalEntity = {
  id: "sternum",
  canonicalName: "Sternum",
  latinName: "Sternum",
  synonyms: ["breastbone"],
  system: "skeletal",
  bodyRegion: "thorax",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Flat midline thoracic bone",
  location: "Anterior center of the chest wall linking costal cartilages of ribs 1\u20137.",
  description: "Tripartite flat bone shielding the heart and great vessels while serving as a lifelong source of active red bone marrow.",
  structuralComposition: "Thin cortical tables enclosing rich hematopoietic spongy bone.",
  biologicalFunction: "Anterior thoracic shield and pectoral girdle anchor.",
  internalAnatomy: "Manubrium, sternal angle (Louis), body, xiphoid process.",
  relevantTissues: ["Compact bone", "Trabecular diplo\u00eb", "Red bone marrow"],
  bloodSupply: "Internal thoracic artery perforators.",
  innervation: "Intercostal nerves (T1\u2013T6).",
  modelAssetRef: { proceduralKey: "rib-cage", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
