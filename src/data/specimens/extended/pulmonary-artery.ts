import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PULMONARY_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "pulmonary-artery",
  canonicalName: "Pulmonary Artery Trunk",
  latinName: "Truncus pulmonalis",
  synonyms: ["pulmonary trunk"],
  system: "cardiovascular",
  bodyRegion: "thorax",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large elastic artery (deoxygenated)",
  location: "Originates at right ventricular outflow tract, splitting under aortic arch.",
  description: "Carries low-pressure deoxygenated blood from right ventricle to bilateral lungs for gas exchange.",
  structuralComposition: "Distensible elastic walls tailored for low pulmonary vascular resistance.",
  biologicalFunction: "Delivers venous blood to alveolar capillaries.",
  internalAnatomy: "Bifurcates into right and left pulmonary arteries.",
  relevantTissues: ["Endothelium", "Elastic tunica media"],
  bloodSupply: "Vasa vasorum.",
  innervation: "Autonomic pulmonary plexus.",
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
