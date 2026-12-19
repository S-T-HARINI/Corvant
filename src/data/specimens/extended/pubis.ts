import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PUBIS_SPECIMEN: AnatomicalEntity = {
  id: "pubis",
  canonicalName: "Pubis",
  latinName: "Os pubis",
  synonyms: ["pubic bone"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anteroinferior pelvic component",
  location: "Anterior midline pelvis meeting contralaterally at the pubic symphysis.",
  description: "Completes the anterior pelvic ring and contributes the anterior fifth of the acetabulum.",
  structuralComposition: "Superior and inferior rami enclosing the obturator foramen.",
  biologicalFunction: "Anterior ring stability and adductor muscle origin.",
  internalAnatomy: "Pubic crest, pubic tubercle, symphyseal surface.",
  relevantTissues: ["Compact bone", "Trabecular core", "Fibrocartilage symphysis"],
  bloodSupply: "Obturator and internal pudendal arteries.",
  innervation: "Ilioinguinal and obturator nerves.",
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
