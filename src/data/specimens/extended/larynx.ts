import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LARYNX_SPECIMEN: AnatomicalEntity = {
  id: "larynx",
  canonicalName: "Larynx",
  latinName: "Larynx",
  synonyms: ["voice box"],
  system: "respiratory",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Cartilaginous phonation & airway valve",
  location: "Anterior neck C3\u2013C6 between pharynx and trachea.",
  description: "Protects the lower airway during swallowing via epiglottis closure and produces voice via vibrating vocal folds.",
  structuralComposition: "Thyroid, cricoid, epiglottic, and paired arytenoid cartilages.",
  biologicalFunction: "Airway patency, aspiration defense, and phonation.",
  internalAnatomy: "Glottis, true vocal cords, false vestibular folds.",
  relevantTissues: ["Hyaline & elastic cartilage", "Intrinsic laryngeal muscles"],
  bloodSupply: "Superior and inferior laryngeal arteries.",
  innervation: "Vagus nerve (SLN and recurrent laryngeal).",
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
