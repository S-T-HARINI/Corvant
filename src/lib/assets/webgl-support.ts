export interface WebGLSupportInfo {
  supported: boolean;
  version: 2 | 1 | 0;
  reason?: string;
}

export function detectWebGLSupport(): WebGLSupportInfo {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { supported: false, version: 0, reason: "Non-browser environment" };
  }

  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2");
    if (gl2) {
      return { supported: true, version: 2 };
    }
    const gl1 =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (gl1) {
      return { supported: true, version: 1 };
    }
    return {
      supported: false,
      version: 0,
      reason: "WebGL is unavailable or disabled in this browser.",
    };
  } catch {
    return {
      supported: false,
      version: 0,
      reason: "WebGL context initialization threw an error.",
    };
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
