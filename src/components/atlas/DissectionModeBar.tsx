"use client";

import React from "react";
import { useAtlas } from "@/store/atlas-store";
import type { ClippingAxis, DissectionMode } from "@/types/atlas";
import { Slider } from "@/components/ui/Slider";
import { cn } from "@/lib/cn";

const MODES: Array<{ id: DissectionMode; label: string }> = [
  { id: "normal", label: "Normal" },
  { id: "transparency", label: "Transparency" },
  { id: "exploded", label: "Exploded" },
  { id: "sectional", label: "Sectional" },
  { id: "layer_transition", label: "Layer Sweep" },
];

const AXES: Array<{ id: ClippingAxis; label: string }> = [
  { id: "sagittal", label: "Sagittal" },
  { id: "coronal", label: "Coronal" },
  { id: "transverse", label: "Transverse" },
];

export function DissectionModeBar() {
  const {
    state,
    setDissectionMode,
    setExplodeFactor,
    setClippingAxis,
    setClippingOffset,
    toggleClippingInverted,
    setLayerTransitionValue,
    isolateStructure,
  } = useAtlas();

  return (
    <div className="corvant-panel flex flex-col gap-2 rounded-xl px-3 py-2.5 shadow-lg">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Dissection viewing modes">
        {MODES.map((m) => {
          const active = state.dissectionMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setDissectionMode(m.id)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors",
                active
                  ? "border-corvant-cyan/50 bg-corvant-cyan/18 text-corvant-cyan"
                  : "border-corvant-border bg-corvant-bg/60 text-corvant-muted hover:text-corvant-text"
              )}
            >
              {m.label}
            </button>
          );
        })}

        {(state.isolatedStructureId || state.isolatedMeshName) && (
          <button
            type="button"
            onClick={() => isolateStructure(null, null)}
            className="ml-auto rounded-md border border-teal-500/45 bg-teal-500/15 px-2.5 py-1 text-[11px] font-medium text-teal-300 hover:bg-teal-500/25"
          >
            Exit Isolation ({state.isolatedMeshName ?? state.isolatedStructureId})
          </button>
        )}
      </div>

      {state.dissectionMode === "exploded" && (
        <div className="flex items-center gap-3 pt-1">
          <span className="text-[10px] font-medium uppercase tracking-wider text-corvant-muted shrink-0">
            Separation
          </span>
          <Slider
            value={state.explodeFactor}
            min={0}
            max={1}
            step={0.01}
            onChange={setExplodeFactor}
            ariaLabel="Exploded anatomy separation factor"
          />
          <span className="w-9 text-right font-mono text-[10px] text-corvant-cyan">
            {Math.round(state.explodeFactor * 100)}%
          </span>
        </div>
      )}

      {state.dissectionMode === "sectional" && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex items-center gap-1">
            {AXES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setClippingAxis(a.id)}
                className={cn(
                  "rounded border px-2 py-0.5 text-[10px] font-medium",
                  state.clippingAxis === a.id
                    ? "border-corvant-cyan/45 bg-corvant-cyan/15 text-corvant-cyan"
                    : "border-corvant-border text-corvant-muted hover:text-corvant-text"
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
          <div className="flex min-w-[140px] flex-1 items-center gap-2">
            <Slider
              value={state.clippingOffset}
              min={-0.95}
              max={0.95}
              step={0.02}
              onChange={setClippingOffset}
              ariaLabel="Sectional cutaway plane offset"
            />
            <button
              type="button"
              onClick={toggleClippingInverted}
              className="rounded border border-corvant-border px-2 py-0.5 text-[10px] text-corvant-muted hover:text-corvant-text"
            >
              Flip
            </button>
          </div>
        </div>
      )}

      {state.dissectionMode === "layer_transition" && (
        <div className="flex items-center gap-3 pt-1">
          <span className="text-[10px] font-medium uppercase tracking-wider text-corvant-muted shrink-0">
            Depth Sweep
          </span>
          <Slider
            value={state.layerTransitionValue}
            min={0}
            max={1}
            step={0.01}
            onChange={setLayerTransitionValue}
            ariaLabel="Layer depth transition sweep"
          />
          <span className="w-10 text-right font-mono text-[10px] text-corvant-cyan">
            {Math.round(state.layerTransitionValue * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
