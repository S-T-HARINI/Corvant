/**
 * Custom GLSL Fresnel rim-glow shader for translucent scientific outer shells
 * (e.g., External Anatomy Layer 01, articular cartilage, holographic silhouettes).
 */
export const SCIENTIFIC_FRESNEL_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const SCIENTIFIC_FRESNEL_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, uPower);
    vec3 color = uColor * (0.25 + fresnel * uIntensity);
    float alpha = clamp((0.12 + fresnel * 0.88) * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

export interface FresnelUniformConfig {
  color?: string;
  intensity?: number;
  power?: number;
  opacity?: number;
}

export function getDefaultFresnelConfig(overrides: FresnelUniformConfig = {}) {
  return {
    color: overrides.color ?? "#22d3ee",
    intensity: overrides.intensity ?? 1.4,
    power: overrides.power ?? 2.4,
    opacity: overrides.opacity ?? 0.55,
  };
}
