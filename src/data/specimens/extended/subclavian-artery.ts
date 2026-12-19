import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SUBCLAVIAN_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "subclavian-artery",
  canonicalName: "Subclavian Artery",
  latinName: "Arteria subclavia",
  synonyms: ["arm root artery"],
  system: "cardiovascular",
  bodyRegion: "thorax",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large elastic artery",
  location: "Arches superiorly over first rib beneath clavicle toward axilla.",
  description: "Supplies upper limb (continuing as axillary/brachial), cerebellum/brainstem (vertebral), and anterior chest wall (internal thoracic).",
  structuralComposition: "Elastic proximal segments transitioning to muscular branches.",
  biologicalFunction: "Upper-limb and posterior cerebral perfusion.",
  internalAnatomy: "Divided into 3 parts by anterior scalene muscle.",
  relevantTissues: ["Endothelium", "Elastic & smooth muscle layers"],
  bloodSupply: "Brachiocephalic (right) / aortic arch (left).",
  innervation: "Sympathetic vasomotor fibers.",
  modelAssetRef: { proceduralKey: "heart-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
