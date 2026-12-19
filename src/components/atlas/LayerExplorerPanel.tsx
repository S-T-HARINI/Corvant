"use client";

import React from "react";
import { Eye, EyeOff, Focus, Layers, RotateCcw, Sparkles } from "lucide-react";
import { ANATOMICAL_LAYERS, LAYER_PRESET_COMBOS } from "@/data/layers";
import { useAtlas } from "@/store/atlas-store";
import { Slider } from "@/components/ui/Slider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function LayerExplorerPanel() {
  const {
    state,
    toggleLayerVisibility,
    setLayerOpacity,
    isolateLayer,
    toggleLayerHighlight,
    applyLayerPreset,
    resetVisibility,
  } = useAtlas();

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-corvant-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-corvant-cyan" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-text">
            Layer Explorer
          </h2>
        </div>
        <Button variant="ghost" size="sm" onClick={resetVisibility} className="h-7 px-2 text-[11px]">
          <RotateCcw className="h-3 w-3" /> Reset
        </Button>
      </div>

      {/* Quick layer combo presets */}
      <div className="border-b border-corvant-border px-3 py-2.5">
        <p className="mb-1.5 px-1 text-[10px] font-medium uppercase tracking-wider text-corvant-muted">
          Quick Combinations
        </p>
        <div className="flex flex-wrap gap-1.5">
          {LAYER_PRESET_COMBOS.map((combo) => (
            <button
              key={combo.id}
              type="button"
              onClick={() => applyLayerPreset(combo.id)}
              title={combo.description}
              className="rounded-md border border-corvant-border bg-corvant-bg px-2 py-1 text-[10px] font-medium text-corvant-muted transition-colors hover:border-corvant-cyan/45 hover:text-corvant-cyan"
            >
              {combo.label}
            </button>
          ))}
        </div>
      </div>

      {/* 10 Anatomical Layers */}
      <div className="flex-1 space-y-2 overflow-y-auto p-3 corvant-scrollbar">
        {ANATOMICAL_LAYERS.map((meta) => {
          const ls = state.layers[meta.number];
          return (
            <div
              key={meta.id}
              className={cn(
                "rounded-xl border p-2.5 transition-colors",
                ls.isolated
                  ? "border-corvant-cyan/60 bg-corvant-cyan/10"
                  : ls.visible
                  ? "border-corvant-border bg-corvant-bg/75"
                  : "border-corvant-border/40 bg-corvant-bg/35 opacity-65"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: meta.colorHex }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-corvant-text">
                      <span className="mr-1.5 font-mono text-[10px] text-corvant-cyan">
                        {meta.code}
                      </span>
                      {meta.shortName}
                    </div>
                    <div className="truncate text-[10px] text-corvant-muted">
                      {meta.name}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => toggleLayerVisibility(meta.number)}
                    aria-label={`${ls.visible ? "Hide" : "Show"} ${meta.name}`}
                    title={ls.visible ? "Hide layer" : "Show layer"}
                    className={cn(
                      "rounded p-1 transition-colors",
                      ls.visible
                        ? "text-corvant-cyan hover:bg-corvant-panel"
                        : "text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
                    )}
                  >
                    {ls.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => isolateLayer(meta.number)}
                    aria-label={`${ls.isolated ? "Un-isolate" : "Isolate"} ${meta.name}`}
                    title={ls.isolated ? "Restore all layers" : "Isolate layer"}
                    className={cn(
                      "rounded p-1 transition-colors",
                      ls.isolated
                        ? "bg-corvant-cyan/20 text-corvant-cyan"
                        : "text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
                    )}
                  >
                    <Focus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleLayerHighlight(meta.number)}
                    aria-label={`${ls.highlighted ? "Unhighlight" : "Highlight"} ${meta.name}`}
                    title="Highlight layer"
                    className={cn(
                      "rounded p-1 transition-colors",
                      ls.highlighted
                        ? "bg-teal-500/20 text-teal-300"
                        : "text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
                    )}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {ls.visible && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-corvant-muted w-11 shrink-0">
                    Opacity
                  </span>
                  <Slider
                    value={ls.opacity}
                    min={0.05}
                    max={1}
                    step={0.01}
                    onChange={(v) => setLayerOpacity(meta.number, v)}
                    ariaLabel={`${meta.name} opacity`}
                  />
                  <span className="w-8 text-right font-mono text-[10px] text-corvant-muted">
                    {Math.round(ls.opacity * 100)}%
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
