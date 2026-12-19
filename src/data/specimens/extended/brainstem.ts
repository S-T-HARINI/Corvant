import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BRAINSTEM_SPECIMEN: AnatomicalEntity = {
  id: "brainstem",
  canonicalName: "Brainstem",
  latinName: "Truncus encephali",
  synonyms: ["pons and medulla", "midbrain"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Vital autonomic & relay stalk",
  location: "Ventral cranial base linking cerebral hemispheres and diencephalon to spinal cord.",
  description: "Contains ascending/descending tracts, cranial nerve nuclei (III\u2013XII), and respiratory/cardiovascular rhythm centers.",
  structuralComposition: "Midbrain, pons, and medulla oblongata.",
  biologicalFunction: "Autonomous life-sustaining reflexes and sensorimotor relay.",
  internalAnatomy: "Cerebral peduncles, basilar pons, medullary pyramids, reticular formation.",
  relevantTissues: ["CNS gray nuclei", "Myelinated white matter tracts"],
  bloodSupply: "Vertebrobasilar system and perforators.",
  innervation: "Cranial nerve nuclei III\u2013XII.",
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
