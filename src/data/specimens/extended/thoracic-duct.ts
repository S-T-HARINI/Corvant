import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const THORACIC_DUCT_SPECIMEN: AnatomicalEntity = {
  id: "thoracic-duct",
  canonicalName: "Thoracic Duct",
  latinName: "Ductus thoracicus",
  synonyms: ["main lymph duct"],
  system: "lymphatic",
  bodyRegion: "thorax",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Largest lymphatic vessel",
  location: "Ascends from cisterna chyli (L1\u2013L2) through aortic hiatus to left venous angle.",
  description: "Drains ~75% of the body's lymph (both legs, abdomen, left thorax, left arm, left head/neck) back into venous blood.",
  structuralComposition: "Thin-walled valved vessel preventing retrograde flow.",
  biologicalFunction: "Systemic interstitial fluid and chylomicron return.",
  internalAnatomy: "Terminates at junction of left internal jugular and subclavian veins.",
  relevantTissues: ["Endothelium", "Thin smooth muscle", "One-way valves"],
  bloodSupply: "Vasa vasorum.",
  innervation: "Sympathetic fibers.",
  modelAssetRef: { proceduralKey: "spinal-cord", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
