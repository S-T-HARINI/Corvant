import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const AMYGDALA_SPECIMEN: AnatomicalEntity = {
  id: "amygdala",
  canonicalName: "Amygdala",
  latinName: "Corpus amygdaloideum",
  synonyms: ["almond nucleus"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Subcortical limbic nuclear complex",
  location: "Anterior medial temporal lobe just rostral to hippocampus.",
  description: "Processes emotional salience, threat detection, fear conditioning, and autonomic arousal responses.",
  structuralComposition: "Basolateral, central, and corticomedial nuclear groups.",
  biologicalFunction: "Emotional learning and defensive autonomic output.",
  internalAnatomy: "Interconnects via stria terminalis and ventral amygdalofugal tract.",
  relevantTissues: ["Limbic gray matter nuclei"],
  bloodSupply: "Anterior choroidal artery.",
  innervation: "Prefrontal and hypothalamic projections.",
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
