"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ChevronLeft, ChevronRight, Layers, Tag } from "lucide-react";
import { MICROSCOPIC_CHAINS } from "@/data/microscopic-chains";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { Button } from "@/components/ui/Button";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { cn } from "@/lib/cn";

const MicroscopicCanvasView = dynamic(
  () => import("./MicroscopicCanvasView").then((m) => m.MicroscopicCanvasView),
  { ssr: false, loading: () => <ViewerSkeleton label="Loading microscopic scale scene..." /> }
);

export function MicroscopicExplorerClient({ initialChainId }: { initialChainId?: string }) {
  const startChain =
    MICROSCOPIC_CHAINS.find((c) => c.id === initialChainId)?.id ?? MICROSCOPIC_CHAINS[0].id;

  const [chainId, setChainId] = useState(startChain);
  const [levelIdx, setLevelIdx] = useState(0);
  const [showLabels, setShowLabels] = useState(true);

  const chain = MICROSCOPIC_CHAINS.find((c) => c.id === chainId) ?? MICROSCOPIC_CHAINS[0];
  const level = chain.levels[Math.min(levelIdx, chain.levels.length - 1)];

  const handleSelectChain = (id: string) => {
    setChainId(id);
    setLevelIdx(0);
  };

  return (
    <div className="space-y-6">
      <DisclaimerBanner title="Explicit Multi-Scale Transitions" variant="cyan">
        Each anatomical scale is rendered as an independent 3D scene rather than a faked
        continuous physical zoom. All microscopic geometry is illustrative procedural data.
      </DisclaimerBanner>

      {/* Chain Selector */}
      <div className="flex flex-wrap gap-2">
        {MICROSCOPIC_CHAINS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleSelectChain(c.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
              c.id === chainId
                ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
            )}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.colorHex }} />
            {c.name}
          </button>
        ))}
      </div>

      {/* Breadcrumbs */}
      <nav aria-label="Scale hierarchy breadcrumbs" className="flex flex-wrap items-center gap-1.5 text-xs">
        {chain.levels.map((lvl, idx) => (
          <React.Fragment key={lvl.id}>
            <button
              type="button"
              onClick={() => setLevelIdx(idx)}
              className={cn(
                "rounded-md px-2.5 py-1 transition-colors",
                idx === levelIdx
                  ? "bg-corvant-cyan/15 font-semibold text-corvant-cyan border border-corvant-cyan/35"
                  : "text-corvant-muted hover:text-corvant-text"
              )}
            >
              {lvl.title}
            </button>
            {idx < chain.levels.length - 1 && (
              <ChevronRight className="h-3.5 w-3.5 text-corvant-muted" />
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Main Viewer + Detail */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-corvant-border bg-corvant-bg">
            <Suspense fallback={<ViewerSkeleton label="Loading microscopic scene..." />}>
              <MicroscopicCanvasView
                chainId={chain.id}
                level={level}
                showLabels={showLabels}
              />
            </Suspense>

            <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
              <div className="pointer-events-auto">
                <ProvenanceBadge kind={level.provenance.kind} validated={level.provenance.validated} />
              </div>
              <span className="rounded-full border border-corvant-cyan/40 bg-corvant-bg/85 px-2.5 py-0.5 font-mono text-[11px] text-corvant-cyan backdrop-blur">
                Scale: {level.approximateSize} ({level.scaleLabel})
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
              <div className="pointer-events-auto flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={levelIdx === 0}
                  onClick={() => setLevelIdx((v) => Math.max(0, v - 1))}
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Zoom Out
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  disabled={levelIdx >= chain.levels.length - 1}
                  onClick={() => setLevelIdx((v) => Math.min(chain.levels.length - 1, v + 1))}
                >
                  Zoom In <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="pointer-events-auto">
                <Button
                  size="sm"
                  variant={showLabels ? "outline" : "secondary"}
                  onClick={() => setShowLabels((v) => !v)}
                >
                  <Tag className="h-3.5 w-3.5" />
                  Labels
                </Button>
              </div>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
              <Layers className="h-3.5 w-3.5" />
              Level {level.levelIndex + 1} of {chain.levels.length}
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-corvant-text">{level.title}</h2>
            <p className="text-xs text-corvant-teal">{level.subtitle}</p>
          </div>

          <p className="text-xs leading-relaxed text-corvant-text/90">
            {level.description}
          </p>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-muted">
              Key Features
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-corvant-text/90">
              {level.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-corvant-cyan" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-corvant-border bg-corvant-bg/70 p-3 text-[11px]">
            <div className="font-semibold text-corvant-text">Scale Bar Indicator</div>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-corvant-panel overflow-hidden">
                <div
                  className="h-full bg-corvant-cyan transition-all duration-300"
                  style={{ width: `${((level.levelIndex + 1) / chain.levels.length) * 100}%` }}
                />
              </div>
              <span className="font-mono text-corvant-cyan">{level.approximateSize}</span>
            </div>
          </div>

          {level.linkedSpecimenId && (
            <Link
              href={`/specimens/${level.linkedSpecimenId}`}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-corvant-cyan px-4 py-2 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
            >
              Inspect {level.linkedSpecimenId} Specimen
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
