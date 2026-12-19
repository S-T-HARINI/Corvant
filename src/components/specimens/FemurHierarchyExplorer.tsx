"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Microscope } from "lucide-react";
import { FEMUR_HIERARCHY } from "@/data/femur-hierarchy";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function FemurHierarchyExplorer({
  onSelectViewMode,
}: {
  onSelectViewMode?: (mode: "macro" | "cross_section" | "osteon" | "cells" | "matrix") => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FEMUR_HIERARCHY[activeIndex];

  const selectLevel = (idx: number) => {
    setActiveIndex(idx);
    onSelectViewMode?.(FEMUR_HIERARCHY[idx].viewMode);
  };

  return (
    <div className="rounded-2xl border border-corvant-cyan/30 bg-corvant-surface/90 p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-corvant-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-corvant-cyan">
            <Microscope className="h-4 w-4" />
            Deep Reference Implementation · 8 Anatomical Scales
          </div>
          <h2 className="mt-1 text-lg font-semibold text-corvant-text">
            Femur: Complete Multi-Scale Hierarchy
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            disabled={activeIndex === 0}
            onClick={() => selectLevel(activeIndex - 1)}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous Scale
          </Button>
          <Button
            size="sm"
            variant="primary"
            disabled={activeIndex === FEMUR_HIERARCHY.length - 1}
            onClick={() => selectLevel(activeIndex + 1)}
          >
            Next Scale
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Interactive 8-level stepper */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {FEMUR_HIERARCHY.map((lvl, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={cn(
                "rounded-lg border px-2.5 py-2 text-left transition-all",
                active
                  ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan shadow-cyan-glow"
                  : "border-corvant-border bg-corvant-bg/65 text-corvant-muted hover:border-corvant-cyan/40 hover:text-corvant-text"
              )}
            >
              <div className="font-mono text-[10px]">L{lvl.level}</div>
              <div className="mt-0.5 truncate text-[11px] font-medium">
                {lvl.title.split(" ")[0]}
              </div>
              <div className="mt-0.5 truncate text-[9px] opacity-75">{lvl.scaleLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Active Level Detail */}
      <div className="mt-5 rounded-xl border border-corvant-border bg-corvant-bg/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-corvant-cyan/20 font-mono text-xs font-semibold text-corvant-cyan">
              {current.level}
            </span>
            <h3 className="text-base font-semibold text-corvant-text">{current.title}</h3>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-corvant-border px-2.5 py-0.5 font-mono text-[11px] text-corvant-teal">
            <Layers className="h-3 w-3" /> Scale: {current.scaleLabel}
          </span>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-corvant-text/90">
          {current.summary}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {current.structures.map((st) => (
            <div
              key={st.name}
              className="rounded-lg border border-corvant-border/80 bg-corvant-surface/80 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-corvant-text">{st.name}</span>
                <span className="rounded bg-corvant-panel px-1.5 py-0.5 text-[10px] text-corvant-cyan">
                  {st.role}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-corvant-muted">
                {st.detail}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 rounded-lg border border-teal-500/25 bg-teal-500/10 px-3 py-2 text-[11px] text-teal-200">
          <strong>Exploration Note:</strong> {current.clinicalNote}
        </p>
      </div>
    </div>
  );
}
