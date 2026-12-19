import type { AnatomicalRelationship, RelationshipType } from "@/types/knowledge-graph";

export const ANATOMICAL_RELATIONSHIPS: AnatomicalRelationship[] = [
  // Femur deep reference hub
  { id: "r-femur-hip", sourceId: "femur", targetId: "hip-joint", type: "articulates_with", label: "Articulates proximally with" },
  { id: "r-hip-pelvis", sourceId: "hip-joint", targetId: "pelvis", type: "connected_to", label: "Anchored within" },
  { id: "r-femur-pelvis", sourceId: "femur", targetId: "pelvis", type: "articulates_with", label: "Articulates with acetabulum of" },
  { id: "r-femur-quads", sourceId: "quadriceps-femoris", targetId: "femur", type: "attaches_to", label: "Envelops and attaches along" },
  { id: "r-femur-knee", sourceId: "femur", targetId: "knee-joint", type: "articulates_with", label: "Forms superior surface of" },
  { id: "r-knee-tibia", sourceId: "knee-joint", targetId: "tibia", type: "articulates_with", label: "Articulates distally with" },
  { id: "r-knee-patella", sourceId: "patella", targetId: "knee-joint", type: "part_of", label: "Protects anterior aspect of" },
  { id: "r-quads-patella", sourceId: "quadriceps-femoris", targetId: "patella", type: "attaches_to", label: "Inserts via tendon onto" },
  { id: "r-femur-osteon", sourceId: "femur", targetId: "osteon", type: "composed_of", label: "Cortical wall composed of" },
  { id: "r-gastroc-femur", sourceId: "gastrocnemius", targetId: "femur", type: "attaches_to", label: "Originates on condyles of" },

  // Axial skeleton & nervous
  { id: "r-skull-brain", sourceId: "skull", targetId: "brain", type: "contains", label: "Encloses and protects" },
  { id: "r-brain-spinal", sourceId: "brain", targetId: "spinal-cord", type: "connected_to", label: "Continuous via foramen magnum with" },
  { id: "r-brain-neuron", sourceId: "brain", targetId: "neuron", type: "composed_of", label: "Built from networks of" },
  { id: "r-vertebra-spinal", sourceId: "thoracic-vertebra", targetId: "spinal-cord", type: "contains", label: "Encircles and protects" },
  { id: "r-spinal-sciatic", sourceId: "spinal-cord", targetId: "sciatic-nerve", type: "connected_to", label: "Gives rise (L4–S3) to" },
  { id: "r-spinal-brachial", sourceId: "spinal-cord", targetId: "brachial-plexus", type: "connected_to", label: "Gives rise (C5–T1) to" },
  { id: "r-brain-vagus", sourceId: "brain", targetId: "vagus-nerve", type: "connected_to", label: "Issues cranial nerve" },
  { id: "r-vagus-heart", sourceId: "heart", targetId: "vagus-nerve", type: "innervated_by", label: "Parasympathetically slowed by" },
  { id: "r-vagus-stomach", sourceId: "stomach", targetId: "vagus-nerve", type: "innervated_by", label: "Parasympathetically regulated by" },
  { id: "r-sciatic-gastroc", sourceId: "gastrocnemius", targetId: "sciatic-nerve", type: "innervated_by", label: "Innervated (via tibial branch) by" },
  { id: "r-brachial-biceps", sourceId: "biceps-brachii", targetId: "brachial-plexus", type: "innervated_by", label: "Innervated (musculocutaneous) by" },
  { id: "r-brachial-deltoid", sourceId: "deltoid", targetId: "brachial-plexus", type: "innervated_by", label: "Innervated (axillary) by" },
  { id: "r-brain-pituitary", sourceId: "brain", targetId: "pituitary-gland", type: "connected_to", label: "Controls via hypothalamus" },

  // Upper limb
  { id: "r-clavicle-scapula", sourceId: "clavicle", targetId: "scapula", type: "articulates_with", label: "Articulates at AC joint with" },
  { id: "r-scapula-shoulder", sourceId: "scapula", targetId: "shoulder-joint", type: "articulates_with", label: "Forms glenoid socket of" },
  { id: "r-humerus-shoulder", sourceId: "humerus", targetId: "shoulder-joint", type: "articulates_with", label: "Articulates proximally at" },
  { id: "r-humerus-elbow", sourceId: "humerus", targetId: "elbow-joint", type: "articulates_with", label: "Forms hinge component of" },
  { id: "r-biceps-humerus", sourceId: "biceps-brachii", targetId: "humerus", type: "adjacent_to", label: "Spans anterior aspect of" },
  { id: "r-biceps-elbow", sourceId: "biceps-brachii", targetId: "elbow-joint", type: "attaches_to", label: "Flexes and supinates" },
  { id: "r-biceps-sarcomere", sourceId: "biceps-brachii", targetId: "sarcomere", type: "composed_of", label: "Contractile unit is" },
  { id: "r-deltoid-humerus", sourceId: "deltoid", targetId: "humerus", type: "attaches_to", label: "Inserts on deltoid tuberosity of" },
  { id: "r-pec-humerus", sourceId: "pectoralis-major", targetId: "humerus", type: "attaches_to", label: "Adducts and rotates" },
  { id: "r-pec-ribcage", sourceId: "pectoralis-major", targetId: "rib-cage", type: "attaches_to", label: "Originates broadly across" },

  // Cardiopulmonary
  { id: "r-ribcage-lungs", sourceId: "rib-cage", targetId: "lungs", type: "contains", label: "Protects" },
  { id: "r-ribcage-heart", sourceId: "rib-cage", targetId: "heart", type: "contains", label: "Shields anterior" },
  { id: "r-heart-aorta", sourceId: "heart", targetId: "aorta", type: "connected_to", label: "Ejects systemic blood into" },
  { id: "r-svc-heart", sourceId: "superior-vena-cava", targetId: "heart", type: "connected_to", label: "Returns upper venous blood to" },
  { id: "r-heart-lungs", sourceId: "heart", targetId: "lungs", type: "connected_to", label: "Circulates pulmonary blood through" },
  { id: "r-aorta-capillary", sourceId: "aorta", targetId: "capillary-network", type: "connected_to", label: "Branches down into" },
  { id: "r-trachea-bronchi", sourceId: "trachea", targetId: "bronchial-tree", type: "connected_to", label: "Bifurcates at carina into" },
  { id: "r-bronchi-lungs", sourceId: "bronchial-tree", targetId: "lungs", type: "part_of", label: "Conducts air throughout" },
  { id: "r-lungs-alveolus", sourceId: "lungs", targetId: "alveolus", type: "contains", label: "Gas exchange occurs in" },
  { id: "r-diaphragm-lungs", sourceId: "diaphragm", targetId: "lungs", type: "adjacent_to", label: "Drives inspiration beneath" },
  { id: "r-thyroid-trachea", sourceId: "thyroid-gland", targetId: "trachea", type: "adjacent_to", label: "Wraps anteriorly around" },
  { id: "r-thymus-heart", sourceId: "thymus", targetId: "heart", type: "adjacent_to", label: "Sits anterior-superior to" },

  // Digestive, Urinary, Endocrine, Lymphatic
  { id: "r-esophagus-stomach", sourceId: "esophagus", targetId: "stomach", type: "connected_to", label: "Delivers food boluses to" },
  { id: "r-stomach-small", sourceId: "stomach", targetId: "small-intestine", type: "connected_to", label: "Empties chyme into" },
  { id: "r-small-large", sourceId: "small-intestine", targetId: "large-intestine", type: "connected_to", label: "Joins at ileocecal valve to" },
  { id: "r-liver-gallbladder", sourceId: "liver", targetId: "gallbladder", type: "connected_to", label: "Stores bile inside" },
  { id: "r-liver-diaphragm", sourceId: "liver", targetId: "diaphragm", type: "adjacent_to", label: "Rests directly beneath" },
  { id: "r-pancreas-small", sourceId: "pancreas", targetId: "small-intestine", type: "connected_to", label: "Secretes digestive enzymes into" },
  { id: "r-spleen-stomach", sourceId: "spleen", targetId: "stomach", type: "adjacent_to", label: "Lies posterolateral to" },
  { id: "r-kidney-aorta", sourceId: "kidney", targetId: "aorta", type: "supplied_by", label: "Receives renal arteries from" },
  { id: "r-kidney-nephron", sourceId: "kidney", targetId: "nephron", type: "contains", label: "Filters plasma via ~1M" },
  { id: "r-kidney-ureter", sourceId: "kidney", targetId: "ureter", type: "connected_to", label: "Drains urine into" },
  { id: "r-ureter-bladder", sourceId: "ureter", targetId: "urinary-bladder", type: "connected_to", label: "Carries urine to" },
  { id: "r-adrenal-kidney", sourceId: "adrenal-gland", targetId: "kidney", type: "adjacent_to", label: "Sits atop superior pole of" },
  { id: "r-lymph-spleen", sourceId: "lymph-node", targetId: "spleen", type: "adjacent_to", label: "Collaborates in immunity with" },
  { id: "r-bladder-female", sourceId: "urinary-bladder", targetId: "female-reproductive", type: "adjacent_to", label: "Lies anterior to" },
  { id: "r-bladder-male", sourceId: "urinary-bladder", targetId: "male-reproductive", type: "adjacent_to", label: "Lies superior to prostate in" },

  // Integumentary
  { id: "r-skin-receptors", sourceId: "skin", targetId: "sensory-receptors", type: "contains", label: "Houses cutaneous" },
];

export const RELATIONSHIP_TYPE_LABELS: Record<RelationshipType, string> = {
  part_of: "Part of",
  contains: "Contains",
  adjacent_to: "Adjacent to",
  connected_to: "Connected to",
  supplied_by: "Supplied by",
  innervated_by: "Innervated by",
  attaches_to: "Attaches to",
  articulates_with: "Articulates with",
  composed_of: "Composed of",
};
