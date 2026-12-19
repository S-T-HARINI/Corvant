import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ERECTOR_SPINAE_SPECIMEN: AnatomicalEntity = {
  id: "erector-spinae",
  canonicalName: "Erector Spinae",
  latinName: "Musculus erector spinae",
  synonyms: ["spinal extensors"],
  system: "muscular",
  bodyRegion: "back",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Composite longitudinal paraspinal group",
  location: "Posterior grooves flanking vertebral column from sacrum to skull.",
  description: "Iliocostalis, longissimus, and spinalis columns power upright spinal extension and anti-flexion control.",
  structuralComposition: "Thick lumbar origin splitting into three parallel columns.",
  biologicalFunction: "Bipedal spine extension and postural endurance.",
  internalAnatomy: "Rich in slow-twitch Type I fibers.",
  relevantTissues: ["Skeletal muscle", "Thoracolumbar fascia"],
  bloodSupply: "Segmental posterior intercostal & lumbar arteries.",
  innervation: "Dorsal rami of spinal nerves.",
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
