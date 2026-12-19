"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Upload, ShieldCheck, ZoomIn, ZoomOut } from "lucide-react";
import {
  EXAMPLE_EXTERNAL_DATASETS,
  SCHEMATIC_IMAGING_PLATES,
} from "@/data/imaging-plates";
import type { ImagingPlane, SliceStructureRegion } from "@/types/imaging";
import { SYSTEM_MAP } from "@/data/systems";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { Slider } from "@/components/ui/Slider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function ImagingStudioClient() {
  const [plane, setPlane] = useState<ImagingPlane>("axial");
  const [sliceIdx, setSliceIdx] = useState(1);
  const [brightness, setBrightness] = useState(1.0);
  const [contrast, setContrast] = useState(1.1);
  const [zoom, setZoom] = useState(1.0);
  const [showOverlays, setShowOverlays] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<SliceStructureRegion | null>(null);
  const [localFileName, setLocalFileName] = useState<string | null>(null);

  const platesForPlane = SCHEMATIC_IMAGING_PLATES.filter((p) => p.plane === plane);
  const activePlate =
    platesForPlane[Math.min(sliceIdx, Math.max(0, platesForPlane.length - 1))] ??
    SCHEMATIC_IMAGING_PLATES[0];

  const handlePlaneChange = (next: ImagingPlane) => {
    setPlane(next);
    setSliceIdx(0);
    setSelectedRegion(null);
  };

  return (
    <div className="space-y-6">
      <DisclaimerBanner title="Illustrative Schematic Anatomical Plates — Not Patient CT/MRI Scans">
        Built-in cross-sections are educational vector diagrams showing relative organ
        positions. They are NOT authentic patient medical imaging scans. No personal
        medical information (PHI) is collected or uploaded.
      </DisclaimerBanner>

      {/* Plane Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["axial", "coronal", "sagittal"] as ImagingPlane[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handlePlaneChange(p)}
              className={cn(
                "rounded-xl border px-4 py-2 text-xs font-medium capitalize transition-colors",
                plane === p
                  ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                  : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
              )}
            >
              {p} View
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={showOverlays ? "outline" : "secondary"}
            onClick={() => setShowOverlays((v) => !v)}
          >
            {showOverlays ? "Hide Labels" : "Show Labels"}
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.15).toFixed(2)))} aria-label="Zoom out">
            <ZoomOut className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))} aria-label="Zoom in">
            <ZoomIn className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Slice Viewer */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-corvant-border bg-black p-4">
            <div className="absolute left-3 top-3 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-0.5 text-[10px] font-semibold text-amber-300">
              ILLUSTRATIVE SCHEMATIC · {activePlate.modalityStyle === "schematic_ct" ? "CT-Style Contrast" : "MRI-Style Contrast"}
            </div>
            <div className="absolute right-3 top-3 rounded bg-corvant-panel/90 px-2.5 py-1 font-mono text-[10px] text-corvant-cyan">
              {activePlate.anatomicalLevel}
            </div>

            <svg
              viewBox="0 0 400 400"
              className="h-[360px] w-[360px] max-w-full transition-transform duration-200"
              style={{
                transform: `scale(${zoom})`,
                filter: `brightness(${brightness}) contrast(${contrast})`,
              }}
              role="img"
              aria-label={activePlate.title}
            >
              <path d={activePlate.outerContourPath} fill="#182230" stroke="#64748b" strokeWidth="2.5" />
              {activePlate.secondaryContours.map((c, idx) => (
                <path key={`sc-${idx}`} d={c.d} fill={c.fill} stroke={c.stroke} opacity={c.opacity ?? 1} />
              ))}

              {activePlate.structures.map((st) => {
                const isSelected = selectedRegion?.id === st.id;
                const fill = isSelected ? "#22d3ee" : st.fillTone;
                const stroke = isSelected ? "#e0f2fe" : "#334155";
                return (
                  <g
                    key={st.id}
                    onClick={() => setSelectedRegion(st)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${st.label}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedRegion(st);
                      }
                    }}
                  >
                    {st.shape === "ellipse" && (
                      <ellipse
                        cx={st.coords.cx}
                        cy={st.coords.cy}
                        rx={st.coords.rx}
                        ry={st.coords.ry}
                        fill={fill}
                        fillOpacity={isSelected ? 0.85 : 0.9}
                        stroke={stroke}
                        strokeWidth={isSelected ? 2.5 : 1}
                      />
                    )}
                    {st.shape === "circle" && (
                      <circle
                        cx={st.coords.cx}
                        cy={st.coords.cy}
                        r={st.coords.r}
                        fill={fill}
                        fillOpacity={isSelected ? 0.85 : 0.9}
                        stroke={stroke}
                        strokeWidth={isSelected ? 2.5 : 1}
                      />
                    )}
                    {showOverlays && (
                      <text
                        x={st.labelX}
                        y={st.labelY}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill={isSelected ? "#06090f" : "#e6edf6"}
                        className="pointer-events-none select-none"
                      >
                        {st.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 sm:grid-cols-3">
            <div>
              <div className="mb-1.5 flex justify-between text-[11px]">
                <span className="text-corvant-muted">Slice Level</span>
                <span className="font-mono text-corvant-cyan">
                  {Math.min(sliceIdx + 1, platesForPlane.length)} / {platesForPlane.length}
                </span>
              </div>
              <Slider
                value={sliceIdx}
                min={0}
                max={Math.max(0, platesForPlane.length - 1)}
                step={1}
                disabled={platesForPlane.length <= 1}
                onChange={(v) => {
                  setSliceIdx(v);
                  setSelectedRegion(null);
                }}
                ariaLabel="Slice navigation slider"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-[11px]">
                <span className="text-corvant-muted">Brightness</span>
                <span className="font-mono text-corvant-cyan">{Math.round(brightness * 100)}%</span>
              </div>
              <Slider value={brightness} min={0.6} max={1.5} step={0.05} onChange={setBrightness} ariaLabel="Slice brightness" />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-[11px]">
                <span className="text-corvant-muted">Contrast</span>
                <span className="font-mono text-corvant-cyan">{Math.round(contrast * 100)}%</span>
              </div>
              <Slider value={contrast} min={0.7} max={1.8} step={0.05} onChange={setContrast} ariaLabel="Slice contrast" />
            </div>
          </div>
        </div>

        {/* Right Info + Body Position Reference + External Dataset Loader */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Slice orientation mini-map */}
          <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Active Slice Plane Locator
            </h3>
            <div className="mt-3 flex items-center gap-4">
              <svg viewBox="0 0 80 150" className="h-36 w-auto shrink-0 rounded bg-corvant-bg p-1">
                <path
                  d="M40 8 C50 8 54 16 53 26 L68 38 L66 78 L58 78 L56 54 L54 90 L58 140 L46 140 L42 100 L38 100 L34 140 L22 140 L26 90 L24 54 L22 78 L14 78 L12 38 L27 26 C26 16 30 8 40 8 Z"
                  fill="#111a2a"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                {plane === "axial" && (
                  <line
                    x1="8"
                    y1={140 - activePlate.bodyPositionNormalized * 128}
                    x2="72"
                    y2={140 - activePlate.bodyPositionNormalized * 128}
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                  />
                )}
                {plane === "sagittal" && (
                  <line x1="40" y1="6" x2="40" y2="144" stroke="#22d3ee" strokeWidth="2.5" />
                )}
                {plane === "coronal" && (
                  <rect x="20" y="24" width="40" height="72" fill="#22d3ee" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="1.5" />
                )}
              </svg>
              <div className="text-xs space-y-1.5">
                <div className="font-semibold text-corvant-text">{activePlate.title}</div>
                <p className="text-[11px] leading-relaxed text-corvant-muted">
                  {activePlate.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Selected anatomical overlay detail */}
          <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 text-xs">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Region Inspector
            </h3>
            {selectedRegion ? (
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: SYSTEM_MAP[selectedRegion.system]?.colorHex }}
                  />
                  <span className="text-sm font-semibold text-corvant-text">
                    {selectedRegion.label}
                  </span>
                </div>
                <p className="text-corvant-muted">{selectedRegion.description}</p>
                {selectedRegion.specimenId && (
                  <Link
                    href={`/specimens/${selectedRegion.specimenId}`}
                    className="inline-block pt-1 text-xs font-medium text-corvant-cyan hover:underline"
                  >
                    Open {selectedRegion.specimenId} Specimen →
                  </Link>
                )}
              </div>
            ) : (
              <p className="mt-2 text-corvant-muted">
                Click any labeled anatomical structure inside the schematic slice to inspect it.
              </p>
            )}
          </div>

          {/* Extensible local dataset loader */}
          <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 text-xs space-y-3">
            <div className="flex items-center gap-2 font-semibold text-corvant-text">
              <Upload className="h-4 w-4 text-corvant-teal" />
              Local Licensed Dataset Loader
            </div>
            <p className="text-[11px] text-corvant-muted leading-relaxed">
              Preview your own de-identified educational PNG/JPEG slice manifest locally.
              Files remain strictly in your browser — never uploaded.
            </p>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-corvant-border bg-corvant-bg px-3 py-2 text-[11px] text-corvant-cyan hover:border-corvant-cyan/50">
              <span>{localFileName ? `Selected: ${localFileName}` : "Select local slice file (optional)"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,application/json"
                className="hidden"
                onChange={(e) => setLocalFileName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
            <div className="space-y-1.5 border-t border-corvant-border pt-2.5">
              {EXAMPLE_EXTERNAL_DATASETS.map((ds) => (
                <div key={ds.id} className="text-[10px] text-corvant-muted">
                  <span className="inline-flex items-center gap-1 font-medium text-corvant-text">
                    <ShieldCheck className="h-3 w-3 text-teal-400" /> {ds.name}
                  </span>
                  <div className="pl-4">{ds.source} · {ds.license}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
