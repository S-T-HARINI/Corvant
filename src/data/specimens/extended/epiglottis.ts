import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const EPIGLOTTIS_SPECIMEN: AnatomicalEntity = {
  id: "epiglottis",
  canonicalName: "Epiglottis",
  latinName: "Epiglottis",
  synonyms: ["throat flap"],
  system: "respiratory",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Leaf-shaped elastic cartilage flap",
  location: "Posterior to tongue base anchoring superiorly inside larynx.",
  description: "Folds posteriorly over the laryngeal inlet during swallowing to prevent food/liquid aspiration into the trachea.",
  structuralComposition: "Flexible elastic cartilage matrix recovering immediately after swallowing.",
  biologicalFunction: "Lower airway protection.",
  internalAnatomy: "Lingual and laryngeal mucosal surfaces.",
  relevantTissues: ["Elastic cartilage", "Non-keratinized stratified squamous epithelium"],
  bloodSupply: "Superior laryngeal artery.",
  innervation: "Internal branch of superior laryngeal nerve (CN X).",
  modelAssetRef: { proceduralKey: "lungs-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
