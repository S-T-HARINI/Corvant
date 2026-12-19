"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Pause, Play, RotateCcw } from "lucide-react";
import { BIOMECHANICS_JOINTS, clampJointAngle } from "@/data/biomechanics-joints";
import type { MovementPlane } from "@/types/simulation";
import { Button } from "@/components/ui/Button";
import { Slider } from "@/components/ui/Slider";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";

const BiomechanicsCanvas = dynamic(
  () => import("./BiomechanicsCanvas").then((m) => m.BiomechanicsCanvas),
  { ssr: false, loading: () => <ViewerSkeleton label="Loading biomechanics rig..." /> }
);

export function BiomechanicsLabClient() {
  const [jointId, setJointId] = useState(BIOMECHANICS_JOINTS[0].id);
  const [angles, setAngles] = useState<Record<string, number>>({
    flexion: 35,
    abduction: 30,
  });
  const [playing, setPlaying] = useState(false);
  const [showPlanes, setShowPlanes] = useState<Record<MovementPlane, boolean>>({
    sagittal: true,
    coronal: false,
    transverse: false,
  });

  const joint =
    BIOMECHANICS_JOINTS.find((j) => j.id === jointId) ?? BIOMECHANICS_JOINTS[0];

  const handleSelectJoint = (id: string) => {
    setJointId(id);
    setPlaying(false);
    const j = BIOMECHANICS_JOINTS.find((x) => x.id === id);
    if (j) {
      const next: Record<string, number> = {};
      j.axes.forEach((ax) => (next[ax.id] = ax.defaultDegrees));
      setAngles(next);
    }
  };

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    const primaryAxis = joint.axes[0];
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const mid = (primaryAxis.maxDegrees + primaryAxis.minDegrees) / 2;
      const amp = (primaryAxis.maxDegrees - primaryAxis.minDegrees) / 2;
      const val = clampJointAngle(
        Math.round(mid + Math.sin(t * 1.4) * amp),
        primaryAxis.minDegrees,
        primaryAxis.maxDegrees
      );
      setAngles((prev) => ({ ...prev, [primaryAxis.id]: val }));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, joint]);

  return (
    <div className="space-y-6">
      <DisclaimerBanner title="Simplified Kinematic Model">
        {joint.simplifiedModelNote}
      </DisclaimerBanner>

      <div className="flex flex-wrap gap-2">
        {BIOMECHANICS_JOINTS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => handleSelectJoint(j.id)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
              j.id === jointId
                ? "border-corvant-cyan bg-corvant-cyan/15 text-corvant-cyan"
                : "border-corvant-border bg-corvant-surface text-corvant-muted hover:text-corvant-text"
            )}
          >
            {j.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-corvant-border bg-corvant-bg">
            <BiomechanicsCanvas
              jointId={joint.id}
              flexionDeg={angles.flexion ?? 0}
              abductionDeg={angles.abduction ?? 0}
              showPlanes={showPlanes}
            />
            <div className="pointer-events-none absolute left-3 top-3 flex gap-2">
              {joint.axes.map((ax) => (
                <span
                  key={ax.id}
                  className="rounded-full border border-corvant-cyan/40 bg-corvant-bg/85 px-3 py-1 font-mono text-[11px] text-corvant-cyan backdrop-blur"
                >
                  {ax.label}: {angles[ax.id] ?? ax.defaultDegrees}°
                </span>
              ))}
            </div>
          </div>

          {/* Plane toggles & playback */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-corvant-border bg-corvant-surface/85 p-3.5">
            <div className="flex items-center gap-2">
              <Button size="sm" variant="primary" onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? "Pause Motion" : "Play Motion"}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleSelectJoint(joint.id)}
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-corvant-muted mr-1">
                Planes:
              </span>
              {(["sagittal", "coronal", "transverse"] as MovementPlane[]).map((pl) => (
                <button
                  key={pl}
                  type="button"
                  onClick={() => setShowPlanes((prev) => ({ ...prev, [pl]: !prev[pl] }))}
                  className={cn(
                    "rounded border px-2 py-1 text-[10px] capitalize",
                    showPlanes[pl]
                      ? "border-corvant-cyan/45 bg-corvant-cyan/15 text-corvant-cyan"
                      : "border-corvant-border text-corvant-muted"
                  )}
                >
                  {pl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5">
          <div>
            <h2 className="text-lg font-bold text-corvant-text">{joint.name}</h2>
            <p className="text-xs text-corvant-teal">{joint.jointType}</p>
            <p className="mt-2 text-xs leading-relaxed text-corvant-muted">{joint.summary}</p>
          </div>

          <div className="space-y-4">
            {joint.axes.map((ax) => {
              const currentVal = angles[ax.id] ?? ax.defaultDegrees;
              return (
                <div key={ax.id} className="rounded-lg border border-corvant-border bg-corvant-bg/70 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-corvant-text">{ax.label}</span>
                    <span className="font-mono text-corvant-cyan">{currentVal}°</span>
                  </div>
                  <Slider
                    value={currentVal}
                    min={ax.minDegrees}
                    max={ax.maxDegrees}
                    step={1}
                    onChange={(v) => {
                      setPlaying(false);
                      setAngles((prev) => ({
                        ...prev,
                        [ax.id]: clampJointAngle(v, ax.minDegrees, ax.maxDegrees),
                      }));
                    }}
                    ariaLabel={`${joint.name} ${ax.label} angle in degrees`}
                  />
                  <div className="flex justify-between text-[10px] text-corvant-muted">
                    <span>{ax.minDegrees}° ({ax.negativeLabel})</span>
                    <span>{ax.maxDegrees}° ({ax.positiveLabel})</span>
                  </div>
                  <div className="pt-1 text-[10px] text-corvant-muted">
                    <strong className="text-corvant-text">Agonists:</strong>{" "}
                    {ax.agonistMuscles.join(", ")}
                  </div>
                  <div className="text-[10px] text-corvant-muted">
                    <strong className="text-corvant-text">Antagonists:</strong>{" "}
                    {ax.antagonistMuscles.join(", ")}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
