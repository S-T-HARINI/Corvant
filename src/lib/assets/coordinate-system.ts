/**
 * CORVANT Shared Metric Anatomical Coordinate System
 *
 * Units: Meters (1.0 Three.js unit = 1.0 m)
 * Up Axis: +Y (Superior)
 * Forward Axis: +Z (Anterior)
 * Lateral Axis: -X = Subject Right, +X = Subject Left
 * Origin: Ground plane midpoint between medial plantar heels (y = 0)
 * Reference Adult Height: 1.72 m
 */

export const HUMAN_HEIGHT_M = 1.72;

export const ANATOMICAL_LANDMARKS_Y = {
  ground: 0.0,
  ankle: 0.08,
  knee: 0.46,
  pubicSymphysis: 0.85,
  hipJoint: 0.88,
  iliacCrest: 1.02,
  umbilicus: 1.05,
  xiphoid: 1.24,
  nippleLine: 1.29,
  shoulderJoint: 1.43,
  clavicle: 1.46,
  c7Vertebra: 1.48,
  chin: 1.5,
  eyeLine: 1.61,
  crown: 1.72,
} as const;

export const ANATOMICAL_OFFSETS_X = {
  hipHalfWidth: 0.1,
  shoulderHalfWidth: 0.21,
  elbowX: 0.25,
  wristX: 0.28,
  kneeX: 0.095,
  ankleX: 0.085,
  eyeHalfWidth: 0.032,
  lungHalfWidth: 0.082,
  kidneyHalfWidth: 0.056,
} as const;

export const CAMERA_PRESETS = {
  anterior: {
    position: [0, 0.92, 2.75] as [number, number, number],
    target: [0, 0.86, 0] as [number, number, number],
  },
  posterior: {
    position: [0, 0.92, -2.75] as [number, number, number],
    target: [0, 0.86, 0] as [number, number, number],
  },
  left_lateral: {
    position: [2.75, 0.92, 0] as [number, number, number],
    target: [0, 0.86, 0] as [number, number, number],
  },
  right_lateral: {
    position: [-2.75, 0.92, 0] as [number, number, number],
    target: [0, 0.86, 0] as [number, number, number],
  },
  superior: {
    position: [0, 3.15, 0.25] as [number, number, number],
    target: [0, 0.86, 0] as [number, number, number],
  },
  inferior: {
    position: [0, -1.2, 1.3] as [number, number, number],
    target: [0, 0.72, 0] as [number, number, number],
  },
} as const;

export const MODEL_CENTER: [number, number, number] = [0, 0.86, 0];

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
