import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ILIUM_SPECIMEN: AnatomicalEntity = {
  id: "ilium",
  canonicalName: "Ilium",
  latinName: "Os ilii",
  synonyms: ["upper hip bone"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Broad curved pelvic bone component",
  location: "Superior wing of each hip bone (os coxae).",
  description: "Forms the broad iliac fossa and superior two-fifths of the acetabulum.",
  structuralComposition: "Thin central wing bordered by thick iliac crest rich in red marrow.",
  biologicalFunction: "Attachment for gluteal and abdominal musculature; weight transfer.",
  internalAnatomy: "Iliac crest, ASIS, AIIS, PSIS, greater sciatic notch.",
  relevantTissues: ["Compact tables", "Red marrow trabecular core"],
  bloodSupply: "Iliolumbar and superior gluteal arteries.",
  innervation: "Iliohypogastric and gluteal nerves.",
  modelAssetRef: { proceduralKey: "pelvis", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
