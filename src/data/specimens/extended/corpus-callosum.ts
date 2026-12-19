import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CORPUS_CALLOSUM_SPECIMEN: AnatomicalEntity = {
  id: "corpus-callosum",
  canonicalName: "Corpus Callosum",
  latinName: "Corpus callosum",
  synonyms: ["interhemispheric bridge"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Largest white matter commissure",
  location: "Midline arch spanning between left and right cerebral hemispheres.",
  description: "Roughly 200\u2013250 million myelinated axons synchronizing cognitive, sensory, and motor information across hemispheres.",
  structuralComposition: "Rostrum, genu, body, and splenium.",
  biologicalFunction: "Interhemispheric integration.",
  internalAnatomy: "Radiating commissural fibers.",
  relevantTissues: ["Myelinated CNS axons", "Oligodendrocytes"],
  bloodSupply: "Anterior and posterior cerebral arteries.",
  innervation: "Interhemispheric cortical axons.",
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
