"use client";

import React, { Component, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { detectWebGLSupport } from "@/lib/assets/webgl-support";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error?.message || "3D rendering error" };
  }

  componentDidCatch() {
    // Error captured cleanly by boundary fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-corvant-border bg-corvant-bg p-6 text-center">
          {this.props.fallback}
          <p className="mt-2 text-[11px] text-corvant-muted">
            {this.state.errorMessage}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface WebGLCanvasWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  localClippingEnabled?: boolean;
  onPointerMissed?: () => void;
  ariaLabel?: string;
}

export function WebGLCanvasWrapper({
  children,
  fallback,
  cameraPosition = [0, 0.92, 2.75],
  fov = 40,
  className = "h-full w-full",
  localClippingEnabled = true,
  onPointerMissed,
  ariaLabel = "Interactive 3D anatomical viewport",
}: WebGLCanvasWrapperProps) {
  const [webglStatus, setWebglStatus] = useState<"checking" | "supported" | "unsupported">(
    "checking"
  );
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const info = detectWebGLSupport();
    setWebglStatus(info.supported ? "supported" : "unsupported");
  }, []);

  if (webglStatus === "checking") {
    return (
      <div className="flex h-full min-h-[320px] w-full items-center justify-center bg-corvant-bg/90 text-xs text-corvant-muted">
        Initializing 3D anatomical engine...
      </div>
    );
  }

  if (webglStatus === "unsupported") {
    return (
      <div className="h-full w-full">
        {fallback ?? (
          <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-corvant-border bg-corvant-surface p-6 text-center">
            <AlertTriangle className="h-7 w-7 text-amber-400" />
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">
              WebGL Not Available
            </h3>
            <p className="mt-1 max-w-sm text-xs text-corvant-muted">
              Your browser or device does not support WebGL 3D rendering. All educational
              descriptions, anatomical catalogues, and quizzes remain fully accessible.
            </p>
          </div>
        )}
      </div>
    );
  }

  if (contextLost) {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-corvant-border bg-corvant-surface p-6 text-center">
        <AlertTriangle className="h-7 w-7 text-amber-400" />
        <h3 className="mt-3 text-sm font-semibold text-corvant-text">
          WebGL Context Lost
        </h3>
        <p className="mt-1 max-w-sm text-xs text-corvant-muted">
          The graphics context was interrupted by the browser or GPU driver.
        </p>
        <button
          type="button"
          onClick={() => setContextLost(false)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/15 px-3 py-1.5 text-xs font-medium text-corvant-cyan hover:bg-corvant-cyan/25"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restore Viewport
        </button>
      </div>
    );
  }

  return (
    <CanvasErrorBoundary fallback={fallback ?? null}>
      <div className={className} role="region" aria-label={ariaLabel}>
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          camera={{ position: cameraPosition, fov, near: 0.02, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            localClippingEnabled,
          }}
          onPointerMissed={onPointerMissed}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => setContextLost(false);
            canvas.addEventListener("webglcontextlost", handleLost, false);
            canvas.addEventListener("webglcontextrestored", handleRestored, false);
          }}
        >
          {children}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
