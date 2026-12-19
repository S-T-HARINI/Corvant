import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const AXIS_C2_SPECIMEN: AnatomicalEntity = {
  id: "axis-c2",
  canonicalName: "Axis (C2 Vertebra)",
  latinName: "Axis",
  synonyms: ["c2", "second cervical vertebra"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pivot cervical vertebra",
  location: "Directly inferior to the atlas (C1) in the upper neck.",
  description: "Features the vertical dens (odontoid process) projecting upward into C1, enabling horizontal head rotation ('shaking no').",
  structuralComposition: "Robust body with superior conical odontoid peg.",
  biologicalFunction: "Primary pivot for cervical axial rotation.",
  internalAnatomy: "Dens (odontoid process), superior articular facets, bifid spinous process.",
  relevantTissues: ["Compact bone", "Trabecular core"],
  bloodSupply: "Vertebral and ascending cervical arteries.",
  innervation: "Upper cervical dorsal rami (C2).",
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
