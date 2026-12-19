import React from "react";
import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";
import { ANATOMICAL_LAYERS } from "@/data/layers";
import { ANATOMICAL_RELATIONSHIPS } from "@/data/relationships";

export function QuickStatsStrip() {
  const stats = [
    { label: "Atlas Layers", value: ANATOMICAL_LAYERS.length },
    { label: "Organ Systems", value: ANATOMICAL_SYSTEMS.length },
    { label: "Catalogue Specimens", value: ALL_SPECIMENS.length },
    { label: "Graph Relationships", value: ANATOMICAL_RELATIONSHIPS.length },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-corvant-border bg-corvant-surface/80 p-4 text-center"
        >
          <div className="font-mono text-2xl font-bold text-corvant-cyan">{item.value}</div>
          <div className="mt-1 text-[11px] uppercase tracking-wider text-corvant-muted">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
