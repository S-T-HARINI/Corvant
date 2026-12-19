"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Network, Search } from "lucide-react";
import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_SYSTEMS, SYSTEM_MAP } from "@/data/systems";
import type { AnatomicalSystemId } from "@/types/anatomy";
import { KnowledgeGraphViewer } from "./KnowledgeGraphViewer";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { cn } from "@/lib/cn";

export function CatalogueClient({ initialNode = "femur" }: { initialNode?: string }) {
  const [selectedSystem, setSelectedSystem] = useState<AnatomicalSystemId | "all">("all");
  const [filterText, setFilterText] = useState("");
  const [graphNodeId, setGraphNodeId] = useState(
    ALL_SPECIMENS.some((s) => s.id === initialNode) ? initialNode : "femur"
  );

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return ALL_SPECIMENS.filter((s) => {
      if (selectedSystem !== "all" && s.system !== selectedSystem) return false;
      if (!q) return true;
      return (
        s.canonicalName.toLowerCase().includes(q) ||
        s.synonyms.some((syn) => syn.toLowerCase().includes(q)) ||
        s.classification.toLowerCase().includes(q)
      );
    });
  }, [selectedSystem, filterText]);

  return (
    <div className="space-y-8">
      {/* Knowledge Graph Preview */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <KnowledgeGraphViewer centerId={graphNodeId} onSelectNode={setGraphNodeId} />
        </div>
        <div className="rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
            <Network className="h-4 w-4" />
            Focused Node
          </div>
          <h3 className="mt-2 text-lg font-semibold text-corvant-text">
            {ALL_SPECIMENS.find((s) => s.id === graphNodeId)?.canonicalName ?? graphNodeId}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
            {ALL_SPECIMENS.find((s) => s.id === graphNodeId)?.description}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href={`/specimens/${graphNodeId}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-corvant-cyan px-4 py-2 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
            >
              Inspect Specimen <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <div className="pt-2">
              <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-corvant-muted">
                Jump to hub
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["femur", "heart", "brain", "lungs", "kidney", "biceps-brachii"].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setGraphNodeId(id)}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] capitalize",
                      graphNodeId === id
                        ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                        : "border-corvant-border bg-corvant-bg text-corvant-muted hover:text-corvant-text"
                    )}
                  >
                    {id.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-corvant-muted" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter catalogue by name or synonym..."
              className="h-10 w-full rounded-lg border border-corvant-border bg-corvant-surface pl-9 pr-3 text-xs text-corvant-text placeholder:text-corvant-muted focus:border-corvant-cyan focus:outline-none"
            />
          </div>
          <span className="text-xs text-corvant-muted">
            Showing <strong className="text-corvant-text">{filtered.length}</strong> of {ALL_SPECIMENS.length} verified records
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSystem("all")}
            className={cn(
              "rounded-full border px-3 py-1 text-[11px] font-medium",
              selectedSystem === "all"
                ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
            )}
          >
            All Systems ({ALL_SPECIMENS.length})
          </button>
          {ANATOMICAL_SYSTEMS.map((sys) => (
            <button
              key={sys.id}
              type="button"
              onClick={() => setSelectedSystem(sys.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                selectedSystem === sys.id
                  ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                  : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
              )}
            >
              {sys.shortName}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((spec) => {
            const sysMeta = SYSTEM_MAP[spec.system];
            return (
              <div
                key={spec.id}
                className="flex flex-col justify-between rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 transition-colors hover:border-corvant-cyan/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-corvant-muted">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: sysMeta?.colorHex }}
                      />
                      {sysMeta?.shortName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGraphNodeId(spec.id)}
                      className="text-[10px] text-corvant-cyan hover:underline"
                    >
                      Graph
                    </button>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-corvant-text">
                    {spec.canonicalName}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-corvant-muted">
                    {spec.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-corvant-border/70 pt-3">
                  <ProvenanceBadge kind={spec.provenance.kind} validated={spec.provenance.validated} />
                  <Link
                    href={`/specimens/${spec.id}`}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-corvant-cyan hover:underline"
                  >
                    Explore <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
