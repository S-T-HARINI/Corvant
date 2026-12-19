import type { DissectionExercise } from "@/types/learning";

export const DISSECTION_EXERCISES: DissectionExercise[] = [
  {
    id: "ex-neurovascular",
    title: "Expose the Neurovascular Scaffold",
    objective: "Configure the Human Atlas to simultaneously visualize blood vessels, peripheral nerves, and the underlying skeleton.",
    steps: [
      "Open the 3D Human Atlas (`/atlas`).",
      "Hide Layers 01 (External), 04 (Muscular), and 07 (Internal Organs).",
      "Keep Layers 05 (Circulatory), 06 (Nervous), and 08 (Skeletal) visible.",
      "Lower Skeletal opacity to ~65% so spinal cord and descending aorta remain clear.",
    ],
    targetLayers: [5, 6, 8],
    targetSpecimenId: "aorta",
    verificationHint: "You can verify this quickly using the 'Neurovascular + Skeleton' combo preset in the Layer Explorer.",
  },
  {
    id: "ex-femur-cutaway",
    title: "Longitudinal Femur Dissection",
    objective: "Inspect internal cortical thickness, trabecular lattice, and marrow cavity in the Femur reference specimen.",
    steps: [
      "Navigate to `/specimens/femur`.",
      "Select Level 4 (Bone Cross-Section) in the 8-level hierarchy.",
      "Enable the 3D Cross-Section Cutaway toggle.",
      "Zoom into the proximal femoral neck to observe load-bearing cancellous struts.",
    ],
    targetLayers: [8, 10],
    targetSpecimenId: "femur",
    verificationHint: "Then step forward to Level 6 (Osteons & Trabeculae) and Level 8 (Hydroxyapatite & Collagen).",
  },
  {
    id: "ex-cardiopulmonary-slice",
    title: "Thoracic Sectional Cutaway",
    objective: "Create a transverse cutaway plane across the thorax in the 3D Human Atlas to inspect heart-lung orientation.",
    steps: [
      "Open `/atlas` and apply the 'Cardiopulmonary' preset.",
      "Switch Dissection Mode to 'Sectional'.",
      "Choose the 'Transverse' plane and slide to mid-thorax level (~0.45).",
      "Compare your 3D view with the Axial Thoracic Schematic Plate in `/imaging`.",
    ],
    targetLayers: [5, 7, 8],
    targetSpecimenId: "heart",
    verificationHint: "Notice the left tilt of the cardiac apex nestled into the left lung's cardiac notch.",
  },
];
