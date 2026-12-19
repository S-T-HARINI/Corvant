import type { AnatomicalSystemId, AnatomicalSystemMeta } from "@/types/anatomy";

export const ANATOMICAL_SYSTEMS: AnatomicalSystemMeta[] = [
  {
    id: "skeletal",
    slug: "skeletal",
    name: "Skeletal System",
    shortName: "Skeletal",
    description:
      "The structural osseous and cartilaginous framework providing support, protection of vital organs, lever mechanics for movement, mineral homeostasis, and hematopoiesis.",
    primaryFunctions: [
      "Structural support and body posture",
      "Protection of brain, spinal cord, heart, and lungs",
      "Mechanical levers for muscular force transmission",
      "Calcium and phosphate mineral reservoir",
      "Red blood cell, leukocyte, and platelet production in bone marrow",
    ],
    majorStructures: [
      "Skull",
      "Vertebral column",
      "Rib cage & sternum",
      "Pelvis",
      "Femur",
      "Humerus",
      "Tibia",
      "Joints, cartilage & ligaments",
    ],
    colorHex: "#e2ddd0",
    accentClass: "text-system-skeletal",
    linkedLayerNumbers: [8, 9, 10],
    overviewClinicalNote:
      "Adult humans typically possess 206 named bones organized into the axial skeleton (80 bones) and appendicular skeleton (126 bones).",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "grays-42"],
  },
  {
    id: "muscular",
    slug: "muscular",
    name: "Muscular System",
    shortName: "Muscular",
    description:
      "Skeletal muscles, tendons, and fascial envelopes that generate contractile force via actin-myosin sliding filaments to produce voluntary movement, posture, and thermogenesis.",
    primaryFunctions: [
      "Voluntary locomotion and fine motor control",
      "Postural stabilization across joints",
      "Heat generation (thermogenesis)",
      "Venous return assistance via the skeletal muscle pump",
      "Protection of underlying abdominal viscera",
    ],
    majorStructures: [
      "Biceps brachii",
      "Quadriceps femoris",
      "Diaphragm",
      "Deltoid",
      "Pectoralis major",
      "Gastrocnemius",
      "Sarcomere",
    ],
    colorHex: "#c45c5c",
    accentClass: "text-system-muscular",
    linkedLayerNumbers: [3, 4, 10],
    overviewClinicalNote:
      "Over 600 skeletal muscles attach to bone via dense collagenous tendons or broad aponeuroses, operating across joint fulcrums.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "neumann-3"],
  },
  {
    id: "nervous",
    slug: "nervous",
    name: "Nervous System",
    shortName: "Nervous",
    description:
      "Central and peripheral neural networks transmitting rapid electrochemical signals to coordinate sensation, cognition, motor output, and autonomic homeostasis.",
    primaryFunctions: [
      "Sensory reception and multimodal integration",
      "Higher cognition, memory, and executive control",
      "Voluntary somatic motor commands",
      "Autonomic regulation of heart rate, respiration, and digestion",
      "Rapid reflex arcs via spinal cord interneurons",
    ],
    majorStructures: [
      "Brain",
      "Spinal cord",
      "Sciatic nerve",
      "Vagus nerve",
      "Brachial plexus",
      "Multipolar neuron",
    ],
    colorHex: "#e6c656",
    accentClass: "text-system-nervous",
    linkedLayerNumbers: [6, 10],
    overviewClinicalNote:
      "Divided structurally into the central nervous system (brain and spinal cord) and peripheral nervous system (cranial nerves, spinal nerves, plexuses, and ganglia).",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "grays-42"],
  },
  {
    id: "cardiovascular",
    slug: "cardiovascular",
    name: "Cardiovascular System",
    shortName: "Cardiovascular",
    description:
      "The muscular four-chambered heart and closed network of arteries, arterioles, capillaries, venules, and veins sustaining continuous systemic and pulmonary perfusion.",
    primaryFunctions: [
      "Delivery of oxygen and nutrients to tissues",
      "Removal of carbon dioxide and metabolic wastes",
      "Systemic distribution of hormones and immune cells",
      "Regulation of arterial blood pressure and thermoregulation",
    ],
    majorStructures: [
      "Heart",
      "Aorta",
      "Superior vena cava",
      "Capillary networks",
    ],
    colorHex: "#dc4a4a",
    accentClass: "text-system-cardiovascular",
    linkedLayerNumbers: [5, 7],
    overviewClinicalNote:
      "The right heart drives low-pressure pulmonary circulation through the lungs while the thick-walled left ventricle drives high-pressure systemic circulation.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "guyton-14"],
  },
  {
    id: "respiratory",
    slug: "respiratory",
    name: "Respiratory System",
    shortName: "Respiratory",
    description:
      "Conducting airways and millions of thin-walled pulmonary alveoli facilitating external gas exchange between atmospheric air and pulmonary capillary blood.",
    primaryFunctions: [
      "Pulmonary ventilation (inspiration and expiration)",
      "Oxygen uptake and carbon dioxide elimination",
      "Acid-base balance regulation via PaCO2 modulation",
      "Air warming, humidification, and mucociliary defense",
      "Phonation through laryngeal vocal folds",
    ],
    majorStructures: [
      "Trachea",
      "Bronchial tree",
      "Lungs",
      "Alveolus",
    ],
    colorHex: "#6ba4d4",
    accentClass: "text-system-respiratory",
    linkedLayerNumbers: [7, 10],
    overviewClinicalNote:
      "The right lung contains three lobes (superior, middle, inferior); the left lung contains two lobes and a cardiac notch accommodating the heart.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "guyton-14"],
  },
  {
    id: "digestive",
    slug: "digestive",
    name: "Digestive System",
    shortName: "Digestive",
    description:
      "The gastrointestinal tract and accessory organs responsible for mechanical and enzymatic breakdown, nutrient absorption, hepatic metabolism, and waste elimination.",
    primaryFunctions: [
      "Ingestion and peristaltic propulsion",
      "Mechanical and chemical digestion of macronutrients",
      "Intestinal absorption of nutrients, electrolytes, and water",
      "Bile synthesis, detoxification, and metabolic regulation",
    ],
    majorStructures: [
      "Esophagus",
      "Stomach",
      "Liver",
      "Gallbladder",
      "Pancreas",
      "Small intestine",
      "Large intestine",
    ],
    colorHex: "#c98b5b",
    accentClass: "text-system-digestive",
    linkedLayerNumbers: [7],
    overviewClinicalNote:
      "The small intestine's mucosal folds, villi, and microvilli enormously amplify absorptive surface area.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "grays-42"],
  },
  {
    id: "urinary",
    slug: "urinary",
    name: "Urinary System",
    shortName: "Urinary",
    description:
      "Retroperitoneal kidneys and collecting tract maintaining fluid volume, electrolyte composition, systemic acid-base balance, and metabolic waste clearance.",
    primaryFunctions: [
      "Glomerular filtration of blood plasma",
      "Tubular reabsorption and secretion in nephrons",
      "Fluid, electrolyte, and acid-base homeostasis",
      "Blood pressure regulation via renin-angiotensin system",
      "Erythropoietin secretion",
    ],
    majorStructures: [
      "Kidney",
      "Nephron",
      "Ureter",
      "Urinary bladder",
    ],
    colorHex: "#a8708c",
    accentClass: "text-system-urinary",
    linkedLayerNumbers: [7],
    overviewClinicalNote:
      "Each adult human kidney contains approximately one million functional nephrons filtering roughly 180 liters of plasma daily.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "guyton-14"],
  },
  {
    id: "endocrine",
    slug: "endocrine",
    name: "Endocrine System",
    shortName: "Endocrine",
    description:
      "Ductless glands secreting blood-borne hormones that regulate metabolism, growth, stress responses, mineral balance, circadian rhythms, and reproduction.",
    primaryFunctions: [
      "Long-range chemical signaling via bloodstream",
      "Metabolic rate and energy homeostasis",
      "Stress adaptation and fluid regulation",
      "Calcium and glucose feedback loops",
    ],
    majorStructures: [
      "Pituitary gland",
      "Thyroid gland",
      "Adrenal gland",
      "Pancreas (endocrine islets)",
    ],
    colorHex: "#8b72be",
    accentClass: "text-system-endocrine",
    linkedLayerNumbers: [7],
    overviewClinicalNote:
      "Endocrine signaling operates via negative feedback axes, notably the hypothalamic-pituitary-thyroid and hypothalamic-pituitary-adrenal axes.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "guyton-14"],
  },
  {
    id: "lymphatic",
    slug: "lymphatic",
    name: "Lymphatic & Immune System",
    shortName: "Lymphatic",
    description:
      "An open unidirectional vessel network and lymphoid organs returning interstitial fluid to venous circulation while mounting innate and adaptive immune defense.",
    primaryFunctions: [
      "Interstitial fluid drainage back to subclavian veins",
      "Dietary lipid absorption via intestinal lacteals",
      "Lymphocyte maturation and antigen presentation",
      "Blood filtration and erythrocyte recycling in the spleen",
    ],
    majorStructures: [
      "Spleen",
      "Thymus",
      "Lymph node",
    ],
    colorHex: "#59a87a",
    accentClass: "text-system-lymphatic",
    linkedLayerNumbers: [7],
    overviewClinicalNote:
      "Primary lymphoid organs (bone marrow and thymus) generate and mature lymphocytes; secondary lymphoid organs (lymph nodes and spleen) coordinate immune responses.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "grays-42"],
  },
  {
    id: "reproductive",
    slug: "reproductive",
    name: "Reproductive System",
    shortName: "Reproductive",
    description:
      "Primary gonads, accessory ducts, and supportive anatomical structures responsible for gametogenesis, sex steroid production, and human reproduction.",
    primaryFunctions: [
      "Gamete production (spermatogenesis and oogenesis)",
      "Endocrine secretion of sex steroids",
      "Support for fertilization and gestation",
    ],
    majorStructures: [
      "Male reproductive anatomy",
      "Female reproductive anatomy",
    ],
    colorHex: "#b86b8f",
    accentClass: "text-system-reproductive",
    linkedLayerNumbers: [7],
    overviewClinicalNote:
      "Presented at an educational overview level covering both male and female primary reproductive anatomy in the pelvic region.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "grays-42"],
  },
  {
    id: "integumentary",
    slug: "integumentary",
    name: "Integumentary System",
    shortName: "Integumentary",
    description:
      "The body's largest organ system comprising skin (epidermis, dermis, hypodermis), hair, nails, exocrine glands, and cutaneous sensory receptors.",
    primaryFunctions: [
      "Physical, chemical, and microbial barrier",
      "Thermoregulation via sweat glands and dermal vasculature",
      "Cutaneous sensation (touch, pressure, pain, temperature)",
      "Precursor synthesis for Vitamin D3",
    ],
    majorStructures: [
      "Skin (Epidermis, Dermis, Hypodermis)",
      "Sensory receptors",
    ],
    colorHex: "#c9a581",
    accentClass: "text-system-integumentary",
    linkedLayerNumbers: [1, 2, 10],
    overviewClinicalNote:
      "Epidermal keratinocytes continuously renew from the stratum basale toward the protective stratum corneum.",
    referenceIds: ["ta2-fipat", "openstax-ap2e", "ross-histology-8"],
  },
];

export const SYSTEM_MAP: Record<AnatomicalSystemId, AnatomicalSystemMeta> =
  ANATOMICAL_SYSTEMS.reduce(
    (acc, sys) => {
      acc[sys.id] = sys;
      return acc;
    },
    {} as Record<AnatomicalSystemId, AnatomicalSystemMeta>
  );

export function getSystemBySlug(slug: string): AnatomicalSystemMeta | undefined {
  return ANATOMICAL_SYSTEMS.find((s) => s.slug === slug);
}
