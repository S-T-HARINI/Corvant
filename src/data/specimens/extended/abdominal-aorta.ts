import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ABDOMINAL_AORTA_SPECIMEN: AnatomicalEntity = {
  id: "abdominal-aorta",
  canonicalName: "Abdominal Aorta",
  latinName: "Aorta abdominalis",
  synonyms: ["lower aorta"],
  system: "cardiovascular",
  bodyRegion: "abdomen",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large elastic systemic artery",
  location: "Retroperitoneal midline from T12 aortic hiatus to L4 bifurcation.",
  description: "Supplies abdominal organs, kidneys, GI tract, and lower extremities.",
  structuralComposition: "Gives celiac, SMA, renal, gonadal, IMA, and lumbar branches.",
  biologicalFunction: "Systemic abdominal and lower-limb arterial supply.",
  internalAnatomy: "Bifurcates into common iliac arteries at L4.",
  relevantTissues: ["Endothelium", "Elastic lamellae", "Smooth muscle"],
  bloodSupply: "Continuation of descending thoracic aorta.",
  innervation: "Aortic autonomic plexus.",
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
