import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TRIQUETRUM_SPECIMEN: AnatomicalEntity = {
  id: "triquetrum",
  canonicalName: "Triquetrum",
  latinName: "Os triquetrum",
  synonyms: ["pyramid wrist bone"],
  system: "skeletal",
  bodyRegion: "upper_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Short carpal bone",
  location: "Ulnar side of proximal carpal row.",
  description: "Pyramidal bone articulating with pisiform anteriorly and hamate distally.",
  structuralComposition: "Cancellous interior with thin cortex.",
  biologicalFunction: "Ulnar wrist stability.",
  internalAnatomy: "Anterior facet for pisiform sesamoid.",
  relevantTissues: ["Trabecular bone", "Hyaline cartilage"],
  bloodSupply: "Ulnar carpal branches.",
  innervation: "Ulnar nerve articular twigs.",
  modelAssetRef: { proceduralKey: "patella", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
