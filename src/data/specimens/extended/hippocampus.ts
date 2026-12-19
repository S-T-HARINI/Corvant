import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HIPPOCAMPUS_SPECIMEN: AnatomicalEntity = {
  id: "hippocampus",
  canonicalName: "Hippocampus",
  latinName: "Hippocampus",
  synonyms: ["memory center"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Archicortical limbic structure",
  location: "Medial temporal lobe curving into floor of lateral ventricle.",
  description: "Critical for encoding episodic and spatial memories and consolidating them into long-term neocortical networks.",
  structuralComposition: "CA1\u2013CA4 pyramidal fields and dentate gyrus (trisynaptic circuit).",
  biologicalFunction: "Memory consolidation and spatial navigation.",
  internalAnatomy: "Communicates via fornix to mammillary bodies.",
  relevantTissues: ["Archicortical pyramidal neurons"],
  bloodSupply: "Anterior choroidal and posterior cerebral arteries.",
  innervation: "Entorhinal-perforant pathway.",
  modelAssetRef: { proceduralKey: "brain-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
