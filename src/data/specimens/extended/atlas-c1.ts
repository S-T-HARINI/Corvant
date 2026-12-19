import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ATLAS_C1_SPECIMEN: AnatomicalEntity = {
  id: "atlas-c1",
  canonicalName: "Atlas (C1 Vertebra)",
  latinName: "Atlas",
  synonyms: ["c1", "first cervical vertebra"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Ring-shaped cervical vertebra",
  location: "Superior-most vertebra directly supporting the occipital condyles of the skull.",
  description: "Lacks a vertebral body and spinous process; permits flexion-extension ('nodding yes') at the atlanto-occipital joint.",
  structuralComposition: "Anterior and posterior bony arches linking paired lateral masses.",
  biologicalFunction: "Head support and sagittal flexion-extension.",
  internalAnatomy: "Superior articular facets, transverse foramina for vertebral arteries.",
  relevantTissues: ["Compact bone", "Trabecular lateral masses"],
  bloodSupply: "Vertebral artery segmental branches.",
  innervation: "Suboccipital nerve (C1).",
  modelAssetRef: { proceduralKey: "vertebra", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
