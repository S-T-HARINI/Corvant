import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const NAIL_UNIT_SPECIMEN: AnatomicalEntity = {
  id: "nail-unit",
  canonicalName: "Nail Unit",
  latinName: "Unguis",
  synonyms: ["fingernail", "toenail"],
  system: "integumentary",
  bodyRegion: "upper_limb",
  layerNumbers: [1, 2],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Keratinized dorsal digital appendage",
  location: "Dorsal surface of distal phalanges.",
  description: "Hard compacted alpha-keratin plate shielding delicate distal fingertip pulp and providing counter-pressure for precision touch.",
  structuralComposition: "Nail matrix, lunula, nail plate, nail bed, cuticle (eponychium).",
  biologicalFunction: "Distal protection and fine mechanical leverage.",
  internalAnatomy: "Grows continuously from germinal nail matrix.",
  relevantTissues: ["Hard alpha-keratin", "Stratified epithelium"],
  bloodSupply: "Digital arterial arcades.",
  innervation: "Digital cutaneous nerves.",
  modelAssetRef: { proceduralKey: "skin-block", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
