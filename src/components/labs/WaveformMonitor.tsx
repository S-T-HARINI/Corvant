"use client";

import React from "react";

export function WaveformMonitor({
  sceneKey,
  progress,
  label,
}: {
  sceneKey: string;
  progress: number;
  label: string;
}) {
  const width = 420;
  const height = 88;
  const points: string[] = [];

  for (let i = 0; i <= 84; i++) {
    const t = i / 84;
    let yNorm = 0.5;
    if (sceneKey === "cardiac_cycle") {
      // Qualitative ECG-like trace
      yNorm = 0.62;
      if (t > 0.08 && t < 0.16) yNorm -= Math.sin(((t - 0.08) / 0.08) * Math.PI) * 0.14;
      if (t > 0.24 && t < 0.27) yNorm += 0.12;
      if (t >= 0.27 && t < 0.31) yNorm -= 0.5;
      if (t >= 0.31 && t < 0.35) yNorm += 0.18;
      if (t > 0.55 && t < 0.72) yNorm -= Math.sin(((t - 0.55) / 0.17) * Math.PI) * 0.22;
    } else if (sceneKey === "breathing_mechanics") {
      yNorm = 0.78 - Math.sin(t * Math.PI) * 0.58;
    } else if (sceneKey === "neural_impulse") {
      yNorm = 0.72;
      if (t > 0.18 && t < 0.36) yNorm -= Math.sin(((t - 0.18) / 0.18) * Math.PI) * 0.58;
      if (t >= 0.36 && t < 0.52) yNorm += Math.sin(((t - 0.36) / 0.16) * Math.PI) * 0.14;
    } else {
      yNorm = 0.68 - Math.sin(t * Math.PI) * 0.45;
    }
    points.push(`${(t * width).toFixed(1)},${(yNorm * height).toFixed(1)}`);
  }

  const cursorX = progress * width;

  return (
    <div className="rounded-xl border border-corvant-border bg-corvant-bg p-3">
      <div className="mb-1.5 flex items-center justify-between text-[10px] text-corvant-muted">
        <span>{label}</span>
        <span className="font-mono text-corvant-cyan">{Math.round(progress * 100)}% cycle</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-20 w-full rounded bg-corvant-surface/80">
        <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="#1e2e47" strokeDasharray="3 3" />
        <polyline
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2"
          points={points.join(" ")}
        />
        <line x1={cursorX} y1="0" x2={cursorX} y2={height} stroke="#f59e0b" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
