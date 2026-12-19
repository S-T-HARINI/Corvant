# Biomechanics Laboratory & ROM Constraints

Joint rigs in `/labs/biomechanics` enforce physiological range-of-motion (ROM) clamping via `clampJointAngle(angle, min, max)` in `src/data/biomechanics-joints.ts`.

| Joint | Axis | Plane | Min° | Max° | Default° |
|---|---|---|---|---|---|
| Elbow | Flexion / Extension | Sagittal | 0° | 145° | 35° |
| Knee | Flexion / Extension | Sagittal | 0° | 135° | 25° |
| Shoulder | Flexion / Extension | Sagittal | -45° | 165° | 20° |
| Shoulder | Abduction / Adduction | Coronal | 0° | 150° | 30° |

Each joint lists agonist and antagonist muscles and explicitly notes kinematic simplifications (e.g., excluding full scapulothoracic rhythm or knee screw-home rotation).
