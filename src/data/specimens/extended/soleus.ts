import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SOLEUS_SPECIMEN: AnatomicalEntity = {
  id: "soleus",
  canonicalName: "Soleus",
  latinName: "Musculus soleus",
  synonyms: ["deep calf muscle"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Multipennate postural calf muscle",
  location: "Posterior leg deep to gastrocnemius.",
  description: "Slow-twitch Type I fatigue-resistant powerhouse driving standing posture and venous return pump.",
  structuralComposition: "Broad bipennate muscle merging with gastrocnemius into Achilles tendon.",
  biologicalFunction: "Sustained ankle plantarflexion and posture.",
  internalAnatomy: "Soleal venous sinuses drive leg muscle pump.",
  relevantTissues: ["Type I oxidative skeletal muscle", "Achilles tendon"],
  bloodSupply: "Posterior tibial and fibular arteries.",
  innervation: "Tibial nerve (S1\u2013S2).",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
