import { describe, expect, it } from "vitest";
import {
  getDefaultFresnelConfig,
  SCIENTIFIC_FRESNEL_FRAGMENT_SHADER,
  SCIENTIFIC_FRESNEL_VERTEX_SHADER,
} from "@/components/three/shaders/ScientificFresnelShader";

describe("ScientificFresnelShader", () => {
  it("exports valid GLSL vertex and fragment shader source with uniforms", () => {
    expect(SCIENTIFIC_FRESNEL_VERTEX_SHADER).toContain("gl_Position");
    expect(SCIENTIFIC_FRESNEL_FRAGMENT_SHADER).toContain("gl_FragColor");
    expect(SCIENTIFIC_FRESNEL_FRAGMENT_SHADER).toContain("uColor");
    expect(SCIENTIFIC_FRESNEL_FRAGMENT_SHADER).toContain("uOpacity");
  });

  it("merges default Fresnel uniform overrides safely", () => {
    const cfg = getDefaultFresnelConfig({ opacity: 0.35 });
    expect(cfg.color).toBe("#22d3ee");
    expect(cfg.opacity).toBe(0.35);
    expect(cfg.power).toBeGreaterThan(0);
  });
});
