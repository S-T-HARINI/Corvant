import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BRACHIAL_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "brachial-artery",
  canonicalName: "Brachial Artery",
  latinName: "Arteria brachialis",
  synonyms: ["upper arm artery"],
  system: "cardiovascular",
  bodyRegion: "upper_limb",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Medium muscular artery",
  location: "Medial anterior arm accompanying median nerve to cubital fossa.",
  description: "Main arterial trunk of the arm; standard site for auscultatory blood pressure measurement.",
  structuralComposition: "Gives off profunda brachii before splitting into radial and ulnar arteries.",
  biologicalFunction: "Forearm and hand arterial delivery.",
  internalAnatomy: "Bifurcates at neck of radius.",
  relevantTissues: ["Endothelium", "Muscular tunica media"],
  bloodSupply: "Continuation of axillary artery.",
  innervation: "Autonomic periarterial plexus.",
  modelAssetRef: { proceduralKey: "heart-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
