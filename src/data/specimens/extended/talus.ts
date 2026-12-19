import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TALUS_SPECIMEN: AnatomicalEntity = {
  id: "talus",
  canonicalName: "Talus",
  latinName: "Talus",
  synonyms: ["ankle bone"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Irregular tarsal bone",
  location: "Ankle mortise between the tibia/fibula superiorly and calcaneus inferiorly.",
  description: "Unique weight-distributing bone with ~60\u201370% cartilage coverage and zero muscular attachments.",
  structuralComposition: "Dense cancellous core vulnerable to watershed vascular injury.",
  biologicalFunction: "Transfers entire body weight from leg to foot arches.",
  internalAnatomy: "Trochlea (dome), neck, head, posterior process.",
  relevantTissues: ["Trabecular bone", "Extensive hyaline cartilage"],
  bloodSupply: "Anastomosis of tibial, dorsalis pedis, and fibular arteries.",
  innervation: "Deep fibular and tibial nerves.",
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
