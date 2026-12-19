import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const HYPOGLOSSAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "hypoglossal-nerve",
  canonicalName: "Hypoglossal Nerve (CN XII)",
  latinName: "Nervus hypoglossus",
  synonyms: ["cranial nerve xii"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pure motor cranial nerve",
  location: "Medulla through hypoglossal canal to tongue.",
  description: "Innervates all intrinsic and most extrinsic muscles of the tongue (except palatoglossus).",
  structuralComposition: "Curves inferior to submandibular gland into tongue.",
  biologicalFunction: "Articulation, chewing, and swallowing bolus control.",
  internalAnatomy: "Unilateral palsy deviates tongue toward lesion side.",
  relevantTissues: ["Myelinated somatic motor axons"],
  bloodSupply: "Ascending pharyngeal and lingual branches.",
  innervation: "Hypoglossal nucleus.",
  modelAssetRef: { proceduralKey: "neuron", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
