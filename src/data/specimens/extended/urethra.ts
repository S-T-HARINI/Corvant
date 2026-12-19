import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const URETHRA_SPECIMEN: AnatomicalEntity = {
  id: "urethra",
  canonicalName: "Urethra",
  latinName: "Urethra",
  synonyms: ["urinary exit duct"],
  system: "urinary",
  bodyRegion: "pelvis",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Fibromuscular urinary exit conduit",
  location: "Bladder neck through pelvic floor to external urethral orifice.",
  description: "Conveys stored urine externally; guarded by involuntary internal smooth-muscle sphincter and voluntary external skeletal sphincter.",
  structuralComposition: "Transitional transitioning to stratified squamous epithelium.",
  biologicalFunction: "Controlled voluntary micturition.",
  internalAnatomy: "Sexually dimorphic length (~4 cm female vs. ~20 cm male).",
  relevantTissues: ["Urothelium / stratified squamous", "Smooth & skeletal muscle"],
  bloodSupply: "Internal pudendal and vesical arteries.",
  innervation: "Pudendal nerve (external sphincter) & pelvic plexus.",
  modelAssetRef: { proceduralKey: "bladder", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
