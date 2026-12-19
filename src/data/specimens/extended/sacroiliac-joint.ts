import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SACROILIAC_JOINT_SPECIMEN: AnatomicalEntity = {
  id: "sacroiliac-joint",
  canonicalName: "Sacroiliac Joint",
  latinName: "Articulatio sacroiliaca",
  synonyms: ["si joint"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [9],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Synovial-syndesmotic compound joint",
  location: "Paired ear-shaped junctions between sacrum and iliac bones.",
  description: "Extremely low mobility engineered to absorb shear and transmit spine loads cleanly into the pelvis.",
  structuralComposition: "Interdigitating ridged surfaces locked by massive interosseous ligaments.",
  biologicalFunction: "Shock attenuation and pelvic stability.",
  internalAnatomy: "Anterior synovial zone and posterior fibrous syndesmosis.",
  relevantTissues: ["Hyaline and fibrocartilage", "Interosseous ligaments"],
  bloodSupply: "Iliolumbar and superior gluteal arteries.",
  innervation: "L4\u2013S2 dorsal rami branches.",
  modelAssetRef: { proceduralKey: "pelvis", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "neumann-3"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
