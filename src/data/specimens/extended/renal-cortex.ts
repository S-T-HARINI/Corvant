import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RENAL_CORTEX_SPECIMEN: AnatomicalEntity = {
  id: "renal-cortex",
  canonicalName: "Renal Cortex",
  latinName: "Cortex renalis",
  synonyms: ["kidney outer zone"],
  system: "urinary",
  bodyRegion: "abdomen",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Macroscopic renal tissue region",
  location: "Outer perimeter of each kidney extending inward as renal columns.",
  description: "Houses virtually all renal corpuscles (glomeruli + Bowman's capsules), PCT, and DCT segments where ultrafiltration begins.",
  structuralComposition: "Granular appearance due to tightly packed glomeruli.",
  biologicalFunction: "Primary plasma ultrafiltration and iso-osmotic reabsorption.",
  internalAnatomy: "Cortical labyrinth and medullary rays.",
  relevantTissues: ["Glomeruli", "Cuboidal renal tubules"],
  bloodSupply: "Interlobular arteries (afferent arterioles).",
  innervation: "Sympathetic renal plexus.",
  modelAssetRef: { proceduralKey: "kidney-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "guyton-14"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
