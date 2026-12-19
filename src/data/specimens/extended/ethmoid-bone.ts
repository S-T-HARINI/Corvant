import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ETHMOID_BONE_SPECIMEN: AnatomicalEntity = {
  id: "ethmoid-bone",
  canonicalName: "Ethmoid Bone",
  latinName: "Os ethmoidale",
  synonyms: ["nasal roof bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Delicate pneumatized cranial bone",
  location: "Between the orbits at the roof of the nasal cavity.",
  description: "Supports olfactory bulb fibers through the perforated cribriform plate and forms the upper nasal septum.",
  structuralComposition: "Honeycombed ethmoidal air cells flanking the crista galli.",
  biologicalFunction: "Olfaction pathway, nasal humidification, orbital medial wall.",
  internalAnatomy: "Cribriform plate, crista galli, perpendicular plate, superior/middle conchae.",
  relevantTissues: ["Thin cortical plates", "Respiratory sinus mucosa"],
  bloodSupply: "Anterior and posterior ethmoidal arteries.",
  innervation: "Olfactory (CN I) and CN V1.",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
