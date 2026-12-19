import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RECTUS_ABDOMINIS_SPECIMEN: AnatomicalEntity = {
  id: "rectus-abdominis",
  canonicalName: "Rectus Abdominis",
  latinName: "Musculus rectus abdominis",
  synonyms: ["abs", "abdominal muscle"],
  system: "muscular",
  bodyRegion: "abdomen",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired strap-like abdominal muscle",
  location: "Vertical midline anterior abdominal wall inside the rectus sheath.",
  description: "Segmented by fibrous tendinous intersections, flexing the lumbar spine and generating intra-abdominal pressure.",
  structuralComposition: "Paired longitudinal bellies separated by the linea alba.",
  biologicalFunction: "Trunk flexion, forced expiration, visceral protection.",
  internalAnatomy: "Tendinous intersections and enclosing aponeurotic sheath.",
  relevantTissues: ["Skeletal muscle", "Dense fibrous sheath"],
  bloodSupply: "Superior and inferior epigastric arteries.",
  innervation: "Thoracoabdominal nerves (T7\u2013T11).",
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
