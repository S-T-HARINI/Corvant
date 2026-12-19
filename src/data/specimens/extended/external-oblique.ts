import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const EXTERNAL_OBLIQUE_SPECIMEN: AnatomicalEntity = {
  id: "external-oblique",
  canonicalName: "External Oblique",
  latinName: "Musculus obliquus externus abdominis",
  synonyms: ["side abs"],
  system: "muscular",
  bodyRegion: "abdomen",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Broad flat abdominal sheet",
  location: "Superficial lateral abdominal wall angled inferomedially ('hands in pockets').",
  description: "Contributes to trunk rotation, lateral flexion, and abdominal wall compression.",
  structuralComposition: "Fleshy lateral fibers passing into midline aponeurosis and inguinal ligament.",
  biologicalFunction: "Contralateral trunk rotation and postural bracing.",
  internalAnatomy: "Forms lower border as inguinal ligament.",
  relevantTissues: ["Skeletal muscle", "Broad aponeurosis"],
  bloodSupply: "Lower posterior intercostal and subcostal arteries.",
  innervation: "Thoracoabdominal (T7\u2013T11) & subcostal (T12) nerves.",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
