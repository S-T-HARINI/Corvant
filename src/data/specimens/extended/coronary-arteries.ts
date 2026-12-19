import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CORONARY_ARTERIES_SPECIMEN: AnatomicalEntity = {
  id: "coronary-arteries",
  canonicalName: "Coronary Arteries",
  latinName: "Arteriae coronariae",
  synonyms: ["heart arteries", "lad", "rca"],
  system: "cardiovascular",
  bodyRegion: "thorax",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Medium muscular end-arteries",
  location: "Epicardial surface of the heart originating at left and right aortic sinuses.",
  description: "Supply oxygenated blood exclusively to the constantly active myocardium, filling predominantly during ventricular diastole.",
  structuralComposition: "Tunica media rich in smooth muscle responding dynamically to metabolic adenosine.",
  biologicalFunction: "Sustains myocardial oxygen delivery and contractile performance.",
  internalAnatomy: "RCA, LMCA bifurcating into LAD and LCx.",
  relevantTissues: ["Endothelium", "Smooth muscle", "Elastic laminae"],
  bloodSupply: "Aortic root sinuses of Valsalva.",
  innervation: "Autonomic coronary vasomotor plexus.",
  modelAssetRef: { proceduralKey: "heart-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "guyton-14"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
