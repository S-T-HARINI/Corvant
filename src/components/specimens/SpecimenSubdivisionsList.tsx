"use client";

import React from "react";
import { Crosshair } from "lucide-react";
import type { SpecimenSubdivision } from "@/types/anatomy";
import { cn } from "@/lib/cn";

export function SpecimenSubdivisionsList({
  subdivisions,
  activeId,
  onSelect,
}: {
  subdivisions: SpecimenSubdivision[];
  activeId: string | null;
  onSelect: (sub: SpecimenSubdivision | null) => void;
}) {
  if (subdivisions.length === 0) return null;

  return (
    <div className="rounded-xl border border-corvant-border bg-corvant-surface/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
          Interactive Subdivisions & Landmarks
        </h3>
        {activeId && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-[11px] text-corvant-muted hover:text-corvant-text"
          >
            Clear focus
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {subdivisions.map((sub) => {
          const active = activeId === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelect(active ? null : sub)}
              className={cn(
                "rounded-lg border p-3 text-left transition-colors",
                active
                  ? "border-corvant-cyan/60 bg-corvant-cyan/12"
                  : "border-corvant-border bg-corvant-bg/70 hover:border-corvant-cyan/40"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-corvant-text">{sub.name}</span>
                <Crosshair
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    active ? "text-corvant-cyan" : "text-corvant-muted"
                  )}
                />
              </div>
              {sub.latinName && (
                <div className="text-[10px] italic text-corvant-muted">{sub.latinName}</div>
              )}
              <p className="mt-1 text-[11px] leading-relaxed text-corvant-muted">
                {sub.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
