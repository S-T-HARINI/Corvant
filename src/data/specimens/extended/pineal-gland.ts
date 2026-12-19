import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const PINEAL_GLAND_SPECIMEN: AnatomicalEntity = {
  id: "pineal-gland",
  canonicalName: "Pineal Gland",
  latinName: "Glandula pinealis",
  synonyms: ["epiphysis cerebri"],
  system: "endocrine",
  bodyRegion: "head_neck",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Midline neuroendocrine gland",
  location: "Epithalamus posterior to third ventricle.",
  description: "Secretes melatonin synchronized by the suprachiasmatic nucleus to regulate circadian sleep-wake rhythms.",
  structuralComposition: "Pinealocytes and glial cells; frequently calcifies harmlessly with age ('brain sand').",
  biologicalFunction: "Circadian rhythm photoperiod signaling.",
  internalAnatomy: "Stalked endocrine pine cone structure.",
  relevantTissues: ["Pinealocytes"],
  bloodSupply: "Posterior choroidal arteries.",
  innervation: "Superior cervical ganglion sympathetic fibers.",
  modelAssetRef: { proceduralKey: "thyroid", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
