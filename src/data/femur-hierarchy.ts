export interface FemurHierarchyLevel {
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  id: string;
  title: string;
  scaleLabel: string;
  viewMode: "macro" | "cross_section" | "osteon" | "cells" | "matrix";
  summary: string;
  structures: Array<{
    name: string;
    role: string;
    detail: string;
  }>;
  clinicalNote: string;
}

export const FEMUR_HIERARCHY: FemurHierarchyLevel[] = [
  {
    level: 1,
    id: "complete-skeleton",
    title: "Complete Skeleton",
    scaleLabel: "~1.72 m",
    viewMode: "macro",
    summary:
      "Within the 206-bone adult skeleton, the paired femora belong to the appendicular lower-limb skeleton and support axial load from the pelvic girdle down to the tibiae.",
    structures: [
      {
        name: "Axial-Appendicular Junction",
        role: "Load transfer",
        detail: "Body weight transfers through the sacrum and sacroiliac joints to the iliac blades and femoral heads.",
      },
      {
        name: "Biomechanical Lever Axis",
        role: "Locomotion",
        detail: "Slight medial inclination (bicondylar angle) positions the knee joint directly beneath the body's center of mass.",
      },
    ],
    clinicalNote: "Inspect the full skeleton interactively inside the 3D Human Atlas by isolating Layer 08.",
  },
  {
    level: 2,
    id: "whole-femur",
    title: "Femur (Os femoris)",
    scaleLabel: "~42–48 cm",
    viewMode: "macro",
    summary:
      "The longest and strongest bone in the human body, engineered to resist high axial compression, bending, and torsional moments during walking, running, and jumping.",
    structures: [
      { name: "Proximal Epiphysis", role: "Hip articulation", detail: "Head, neck, and greater/lesser trochanters." },
      { name: "Diaphysis (Shaft)", role: "Primary load column", detail: "Slightly anteriorly bowed tubular shaft with posterior linea aspera." },
      { name: "Distal Epiphysis", role: "Knee articulation", detail: "Broad medial and lateral condyles plus patellar groove." },
    ],
    clinicalNote: "The shaft carries dense cortical bone up to 6–8 mm thick around its mid-section.",
  },
  {
    level: 3,
    id: "landmarks",
    title: "Proximal & Distal Landmarks",
    scaleLabel: "1–8 cm features",
    viewMode: "macro",
    summary:
      "Key osteological landmarks define articular contact surfaces and major tendon insertions that generate hip and knee torque.",
    structures: [
      { name: "Femoral Head", role: "Hip joint ball", detail: "Spherical articular surface coated in smooth hyaline cartilage; fovea capitis anchors ligamentum teres." },
      { name: "Femoral Neck", role: "Lever offset", detail: "Angled ~125°–135° from shaft, keeping the thigh clear of the pelvis while increasing abductor leverage." },
      { name: "Greater Trochanter", role: "Abductor insertion", detail: "Primary attachment for gluteus medius, gluteus minimus, and deep external rotators." },
      { name: "Lesser Trochanter", role: "Hip flexor insertion", detail: "Posteromedial conical site for the iliopsoas tendon." },
      { name: "Medial & Lateral Condyles", role: "Tibial articulation", detail: "Rounded rollers matching tibial plateaus and fibrocartilaginous menisci." },
      { name: "Articular Surfaces", role: "Low-friction gliding", detail: "Avascular hyaline cartilage reducing joint friction under peak loads." },
    ],
    clinicalNote: "Click any landmark in the Femur Explorer list to focus the 3D camera directly on that region.",
  },
  {
    level: 4,
    id: "bone-cross-section",
    title: "Bone Cross-Section",
    scaleLabel: "1–4 cm cutaway",
    viewMode: "cross_section",
    summary:
      "A longitudinal cutaway exposes how mass is minimized without sacrificing strength: a hollow cortical cylinder in the shaft and internal trabecular bracing at both ends.",
    structures: [
      { name: "Periosteum", role: "Outer vascular sheath", detail: "Supplies blood vessels and osteoprogenitor cells for radial growth and fracture healing." },
      { name: "Medullary Cavity", role: "Central marrow space", detail: "Hollow cylindrical core reducing bone weight while preserving bending rigidity." },
      { name: "Bone Marrow", role: "Hematopoiesis & lipid storage", detail: "Red marrow persists in the proximal femur in adults; yellow adipose marrow fills the adult shaft." },
    ],
    clinicalNote: "Toggle Cross-Section Cutaway in the 3D viewport to inspect the interior layers directly.",
  },
  {
    level: 5,
    id: "compact-and-cancellous",
    title: "Compact & Cancellous Bone",
    scaleLabel: "0.5–10 mm",
    viewMode: "cross_section",
    summary:
      "Macroscopic osseous architecture combines two distinct tissue arrangements tuned for different stress regimes.",
    structures: [
      { name: "Compact (Cortical) Bone", role: "Dense outer shell", detail: "Accounts for ~80% of adult skeletal mass; low porosity (~5–10%), optimal for compression and torsion." },
      { name: "Cancellous (Trabecular) Bone", role: "Spongy lattice", detail: "Porous 3D strut network (~50–90% porosity) absorbing shock and housing metabolically active marrow." },
    ],
    clinicalNote: "Femoral neck trabeculae form curving compression and tension arcs described by Wolff's law.",
  },
  {
    level: 6,
    id: "osteons-trabeculae",
    title: "Osteons & Trabeculae",
    scaleLabel: "100–400 µm",
    viewMode: "osteon",
    summary:
      "At microscopic resolution, compact bone resolves into packed cylindrical osteons (Haversian systems) and branching stress-aligned trabeculae.",
    structures: [
      { name: "Osteon (Haversian System)", role: "Functional bone unit", detail: "Concentric cylindrical lamellae stacked around a central vascular canal." },
      { name: "Haversian Canal", role: "Neurovascular core", detail: "Central longitudinal channel containing capillary, venule, and fine nerve fibers." },
      { name: "Concentric Lamellae", role: "Directional reinforcement", detail: "Alternating collagen fibril angles resist multidirectional shear and bending." },
      { name: "Trabecular Struts", role: "Stress redirection", detail: "Plate- and rod-like arches reinforced continuously by remodeling units." },
    ],
    clinicalNote: "Transverse Volkmann's canals interconnect neighboring Haversian canals horizontally.",
  },
  {
    level: 7,
    id: "bone-cells",
    title: "Osteocytes & Bone Cells",
    scaleLabel: "10–100 µm",
    viewMode: "cells",
    summary:
      "Bone is a living dynamic organ maintained continuously by three specialized cell populations coordinating remodeling.",
    structures: [
      { name: "Osteoblasts", role: "Bone formation", detail: "Cuboidal surface cells synthesizing unmineralized osteoid (Type I collagen) and promoting calcification." },
      { name: "Osteocytes", role: "Mechanosensors", detail: "Star-shaped mature cells housed inside lacunae, communicating via dendritic processes inside canaliculi." },
      { name: "Osteoclasts", role: "Bone resorption", detail: "Large multinucleated cells secreting H+ ions and proteases (cathepsin K) to dissolve mineralized matrix." },
    ],
    clinicalNote: "Osteocytes sense fluid shear stress during exercise, signaling osteoblasts and osteoclasts to adapt bone density.",
  },
  {
    level: 8,
    id: "cellular-matrix-components",
    title: "Hydroxyapatite & Collagen Matrix",
    scaleLabel: "10–500 nm",
    viewMode: "matrix",
    summary:
      "Bone derives its remarkable composite performance—stiff yet fracture-tough—from nanoscale coupling of brittle inorganic mineral and tough organic collagen.",
    structures: [
      { name: "Hydroxyapatite Crystals", role: "Compressive stiffness", detail: "Calcium-phosphate mineral plates [Ca10(PO4)6(OH)2] embedded within and between collagen fibrils (~65% dry weight)." },
      { name: "Type I Collagen Matrix", role: "Tensile toughness", detail: "Triple-helical protein fibrils arranged in quarter-staggered arrays preventing brittle crack propagation (~35% organic phase)." },
    ],
    clinicalNote: "Without mineral, bone becomes rubbery; without collagen, bone shatters like chalk.",
  },
];
