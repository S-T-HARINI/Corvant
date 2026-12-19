import { describe, expect, it } from "vitest";
import { detectWebGLSupport, prefersReducedMotion } from "@/lib/assets/webgl-support";

describe("webgl-support detection", () => {
  it("reports gracefully in non-WebGL jsdom environment without throwing", () => {
    const info = detectWebGLSupport();
    expect(typeof info.supported).toBe("boolean");
    expect([0, 1, 2]).toContain(info.version);
  });

  it("returns boolean for reduced motion query", () => {
    expect(typeof prefersReducedMotion()).toBe("boolean");
  });
});
