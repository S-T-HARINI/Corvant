import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OPTIC_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "optic-nerve",
  canonicalName: "Optic Nerve (CN II)",
  latinName: "Nervus opticus",
  synonyms: ["cranial nerve ii"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Central sensory CNS tract",
  location: "Posterior globe of eye through optic canal to optic chiasm.",
  description: "Transmits visual information from ~1.2 million retinal ganglion cell axons; technically a myelinated CNS extension wrapped in meninges.",
  structuralComposition: "Oligodendrocyte-myelinated axons with central retinal vessels.",
  biologicalFunction: "Visual acuity and pupillary light reflex afferent limb.",
  internalAnatomy: "Crosses nasal fibers at optic chiasm.",
  relevantTissues: ["Myelinated CNS axons", "Meningeal sheaths"],
  bloodSupply: "Ophthalmic and central retinal arteries.",
  innervation: "Retinal ganglion cells.",
  modelAssetRef: { proceduralKey: "spinal-cord", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
