import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CIRCLE_OF_WILLIS_SPECIMEN: AnatomicalEntity = {
  id: "circle-of-willis",
  canonicalName: "Circle of Willis",
  latinName: "Circulus arteriosus cerebri",
  synonyms: ["cerebral arterial circle"],
  system: "cardiovascular",
  bodyRegion: "head_neck",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anastomotic arterial polygon",
  location: "Ventral base of brain surrounding optic chiasm and pituitary stalk.",
  description: "Links anterior (internal carotid) and posterior (vertebrobasilar) circulations to safeguard cerebral perfusion.",
  structuralComposition: "ACA, ACom, ICA, PCom, and PCA segments.",
  biologicalFunction: "Collateral cerebral blood flow redundancy.",
  internalAnatomy: "Forms polygonal safety loop.",
  relevantTissues: ["Endothelium", "Elastic muscular arterial wall"],
  bloodSupply: "Internal carotid & basilar arteries.",
  innervation: "Autonomic perivascular plexus.",
  modelAssetRef: { proceduralKey: "brain-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "grays-42"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
