import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const INFERIOR_VENA_CAVA_SPECIMEN: AnatomicalEntity = {
  id: "inferior-vena-cava",
  canonicalName: "Inferior Vena Cava",
  latinName: "Vena cava inferior",
  synonyms: ["ivc"],
  system: "cardiovascular",
  bodyRegion: "abdomen",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Largest systemic vein",
  location: "Retroperitoneal abdomen right of abdominal aorta piercing diaphragm at T8 into right atrium.",
  description: "Returns deoxygenated blood from lower limbs, pelvis, kidneys, liver, and abdominal wall.",
  structuralComposition: "Valveless thin-walled high-capacitance conduit.",
  biologicalFunction: "Systemic venous return below the diaphragm.",
  internalAnatomy: "Formed at L5 by common iliac veins; receives renal and hepatic veins.",
  relevantTissues: ["Endothelium", "Smooth muscle", "Adventitia"],
  bloodSupply: "Vasa vasorum.",
  innervation: "Sparse autonomic innervation.",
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
