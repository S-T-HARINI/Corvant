"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Pause, Play, RotateCcw } from "lucide-react";
import { PHYSIOLOGY_SIMULATIONS } from "@/data/physiology-sims";
import { Button } from "@/components/ui/Button";
import { Slider } from "@/components/ui/Slider";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { WaveformMonitor } from "./WaveformMonitor";
import { cn } from "@/lib/cn";

const PhysiologySimCanvas = dynamic(
  () => import("./PhysiologySimCanvas").then((m) => m.PhysiologySimCanvas),
  { ssr: false, loading: () => <ViewerSkeleton label="Loading simulation viewport..." /> }
);

export function PhysiologyLabClient() {
  const [activeId, setActiveId] = useState(PHYSIOLOGY_SIMULATIONS[0].id);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [progress, setProgress] = useState(0);

  const sim =
    PHYSIOLOGY_SIMULATIONS.find((s) => s.id === activeId) ?? PHYSIOLOGY_SIMULATIONS[0];

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      setProgress((prev) => (prev + (dt * speed) / sim.cycleDurationSeconds) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, sim.cycleDurationSeconds]);

  const currentPhase =
    sim.phases.find(
      (p) => progress >= p.startNormalized && progress <= p.endNormalized
    ) ?? sim.phases[0];

  return (
    <div className="space-y-6">
      <DisclaimerBanner title="Qualitative Educational Demonstrations">
        {sim.educationalDisclaimer}
      </DisclaimerBanner>

      {/* Simulation Selector */}
      <div className="flex flex-wrap gap-2">
        {PHYSIOLOGY_SIMULATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveId(item.id);
              setProgress(0);
            }}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
              item.id === activeId
                ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-corvant-border bg-corvant-bg">
            <PhysiologySimCanvas sceneKey={sim.sceneKey} progress={progress} />
            <div className="pointer-events-none absolute left-3 top-3 rounded-full border border-corvant-border bg-corvant-bg/85 px-3 py-1 text-[11px] font-medium text-corvant-text backdrop-blur">
              Phase: <span style={{ color: currentPhase.colorHex }}>{currentPhase.name}</span>
            </div>
          </div>

          {/* Playback controls */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-corvant-border bg-corvant-surface/85 p-3.5">
            <Button
              size="sm"
              variant="primary"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause simulation" : "Play simulation"}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setProgress(0)}
              aria-label="Restart simulation"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </Button>

            <div className="flex items-center gap-2 ml-2">
              <span className="text-[11px] text-corvant-muted">Speed</span>
              {[0.5, 1, 1.5, 2].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeed(sp)}
                  className={cn(
                    "rounded border px-2 py-0.5 font-mono text-[10px]",
                    speed === sp
                      ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                      : "border-corvant-border text-corvant-muted hover:text-corvant-text"
                  )}
                >
                  {sp}x
                </button>
              ))}
            </div>

            <div className="flex min-w-[140px] flex-1 items-center gap-2">
              <span className="text-[10px] text-corvant-muted shrink-0">Scrub</span>
              <Slider
                value={progress}
                min={0}
                max={0.999}
                step={0.01}
                onChange={(v) => {
                  setPlaying(false);
                  setProgress(v);
                }}
                ariaLabel="Simulation cycle timeline scrubber"
              />
            </div>
          </div>

          <WaveformMonitor
            sceneKey={sim.sceneKey}
            progress={progress}
            label={sim.waveformLabel}
          />
        </div>

        {/* Explanation Sidebar */}
        <aside className="space-y-4 rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5">
          <div>
            <h2 className="text-lg font-bold text-corvant-text">{sim.title}</h2>
            <p className="text-xs text-corvant-teal">{sim.subtitle}</p>
            <p className="mt-2.5 text-xs leading-relaxed text-corvant-muted">{sim.summary}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Cycle Phases
            </h3>
            {sim.phases.map((p) => {
              const active = p.id === currentPhase.id;
              return (
                <div
                  key={p.id}
                  className={cn(
                    "rounded-lg border p-3 text-xs transition-colors",
                    active
                      ? "border-corvant-cyan/55 bg-corvant-cyan/10"
                      : "border-corvant-border bg-corvant-bg/60 opacity-75"
                  )}
                >
                  <div className="flex items-center gap-2 font-semibold text-corvant-text">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: p.colorHex }}
                    />
                    {p.name}
                  </div>
                  <p className="mt-1 text-[11px] text-corvant-muted">{p.description}</p>
                  <p className="mt-1 text-[10px] text-corvant-cyan">{p.keyMechanism}</p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-corvant-border pt-3">
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-corvant-muted">
              Related Specimens
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sim.linkedSpecimenIds.map((id) => (
                <Link
                  key={id}
                  href={`/specimens/${id}`}
                  className="rounded-full border border-corvant-border bg-corvant-bg px-2.5 py-1 text-[11px] capitalize text-corvant-cyan hover:border-corvant-cyan/50"
                >
                  {id.replace("-", " ")}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
