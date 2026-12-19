import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const COMMON_CAROTID_ARTERY_SPECIMEN: AnatomicalEntity = {
  id: "common-carotid-artery",
  canonicalName: "Common Carotid Artery",
  latinName: "Arteria carotis communis",
  synonyms: ["carotid artery"],
  system: "cardiovascular",
  bodyRegion: "head_neck",
  layerNumbers: [5],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Large elastic neck artery",
  location: "Ascends inside carotid sheath flanking trachea and internal jugular vein.",
  description: "Splits at ~C4 into external carotid (face/scalp) and internal carotid (brain perfusion); bifurcation houses baroreceptor carotid sinus.",
  structuralComposition: "Thick elastic media buffering cerebral pulsatility.",
  biologicalFunction: "Primary anterior blood supply to head and brain.",
  internalAnatomy: "Carotid sinus (pressure) and carotid body (O2/CO2 chemoreceptor).",
  relevantTissues: ["Endothelium", "Elastic lamellae", "Smooth muscle"],
  bloodSupply: "Aortic arch (left) & brachiocephalic trunk (right).",
  innervation: "Glossopharyngeal (CN IX) sinus nerve.",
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
