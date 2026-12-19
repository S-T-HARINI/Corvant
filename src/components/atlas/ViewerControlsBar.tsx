"use client";

import React from "react";
import { Maximize2, Minimize2, RotateCcw, Tag, Scan } from "lucide-react";
import { useAtlas } from "@/store/atlas-store";
import type { CameraPresetId } from "@/types/atlas";
import { cn } from "@/lib/cn";

const VIEWPOINTS: Array<{ id: CameraPresetId; label: string; short: string }> = [
  { id: "anterior", label: "Anterior view", short: "Ant" },
  { id: "posterior", label: "Posterior view", short: "Post" },
  { id: "left_lateral", label: "Left lateral view", short: "L Lat" },
  { id: "right_lateral", label: "Right lateral view", short: "R Lat" },
  { id: "superior", label: "Superior view", short: "Sup" },
  { id: "inferior", label: "Inferior view", short: "Inf" },
];

export function ViewerControlsBar({ onToggleFullscreen }: { onToggleFullscreen: () => void }) {
  const { state, setCameraPreset, resetCamera, toggleLabels } = useAtlas();

  return (
    <div className="corvant-panel flex flex-wrap items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 shadow-lg">
      <div className="flex items-center gap-1" role="group" aria-label="Anatomical camera viewpoints">
        {VIEWPOINTS.map((vp) => {
          const active = state.camera.preset === vp.id;
          return (
            <button
              key={vp.id}
              type="button"
              onClick={() => setCameraPreset(vp.id)}
              title={vp.label}
              aria-label={vp.label}
              className={cn(
                "rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
                active
                  ? "bg-corvant-cyan/20 text-corvant-cyan border border-corvant-cyan/40"
                  : "text-corvant-muted border border-transparent hover:bg-corvant-panel hover:text-corvant-text"
              )}
            >
              {vp.short}
            </button>
          );
        })}
      </div>

      <span className="h-4 w-px bg-corvant-border" aria-hidden="true" />

      <button
        type="button"
        onClick={resetCamera}
        title="Fit model to viewport / Reset camera"
        aria-label="Reset camera and fit model to viewport"
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
      >
        <Scan className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Fit</span>
      </button>

      <button
        type="button"
        onClick={resetCamera}
        title="Reset camera"
        aria-label="Reset camera position"
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Reset</span>
      </button>

      <button
        type="button"
        onClick={toggleLabels}
        aria-pressed={state.showLabels}
        title="Toggle 3D anatomical labels"
        className={cn(
          "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
          state.showLabels
            ? "border-corvant-cyan/45 bg-corvant-cyan/15 text-corvant-cyan"
            : "border-transparent text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
        )}
      >
        <Tag className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Labels</span>
      </button>

      <button
        type="button"
        onClick={onToggleFullscreen}
        aria-label={state.isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        title={state.isFullscreen ? "Exit fullscreen" : "Fullscreen viewport"}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
      >
        {state.isFullscreen ? (
          <Minimize2 className="h-3.5 w-3.5" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
