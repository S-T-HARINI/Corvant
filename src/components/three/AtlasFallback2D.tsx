"use client";

import React from "react";
import { Info } from "lucide-react";

const FALLBACK_HOTSPOTS = [
  { id: "brain", label: "Brain", cx: 150, cy: 42, r: 16, color: "#e6c656" },
  { id: "thyroid-gland", label: "Thyroid", cx: 150, cy: 84, r: 8, color: "#8b72be" },
  { id: "lungs", label: "Lungs", cx: 124, cy: 135, r: 18, color: "#6ba4d4" },
  { id: "heart", label: "Heart", cx: 160, cy: 145, r: 13, color: "#dc4a4a" },
  { id: "liver", label: "Liver", cx: 132, cy: 188, r: 16, color: "#c98b5b" },
  { id: "stomach", label: "Stomach", cx: 166, cy: 196, r: 12, color: "#d99b66" },
  { id: "kidney", label: "Kidneys", cx: 150, cy: 224, r: 10, color: "#a8708c" },
  { id: "biceps-brachii", label: "Biceps", cx: 88, cy: 155, r: 11, color: "#c45c5c" },
  { id: "pelvis", label: "Pelvis", cx: 150, cy: 266, r: 18, color: "#e2ddd0" },
  { id: "femur", label: "Femur", cx: 128, cy: 334, r: 14, color: "#e2ddd0" },
  { id: "knee-joint", label: "Knee Joint", cx: 172, cy: 392, r: 11, color: "#7dd3fc" },
  { id: "tibia", label: "Tibia", cx: 130, cy: 446, r: 12, color: "#e2ddd0" },
];

export interface AtlasFallback2DProps {
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  title?: string;
}

export function AtlasFallback2D({
  selectedId,
  onSelect,
  title = "Interactive 2D Anatomical Diagram (Non-WebGL Fallback)",
}: AtlasFallback2DProps) {
  return (
    <div className="flex h-full min-h-[420px] w-full flex-col items-center justify-center rounded-xl border border-corvant-border bg-corvant-bg p-4">
      <div className="mb-3 flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] text-amber-200">
        <Info className="h-3.5 w-3.5 shrink-0" />
        <span>{title}</span>
      </div>

      <svg
        viewBox="0 0 300 520"
        className="h-full max-h-[460px] w-auto"
        role="img"
        aria-label="Simplified anatomical body diagram with selectable structures"
      >
        {/* Silhouette */}
        <path
          d="M150 18 C172 18 182 36 180 56 C178 72 166 78 164 88 L206 104 C222 112 228 130 226 155 L218 232 L202 232 L198 158 L190 144 L188 260 L194 388 L190 492 L166 492 L160 326 L150 304 L140 326 L134 492 L110 492 L106 388 L112 260 L110 144 L102 158 L98 232 L82 232 L74 155 C72 130 78 112 94 104 L136 88 C134 78 122 72 120 56 C118 36 128 18 150 18 Z"
          fill="#0b1322"
          stroke="#1e2e47"
          strokeWidth="2"
        />

        {/* Central axis line */}
        <line x1="150" y1="20" x2="150" y2="300" stroke="#1e2e47" strokeDasharray="3 4" />

        {FALLBACK_HOTSPOTS.map((spot) => {
          const active = selectedId === spot.id;
          return (
            <g
              key={spot.id}
              onClick={() => onSelect?.(spot.id)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${spot.label}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect?.(spot.id);
                }
              }}
              className="cursor-pointer outline-none"
            >
              <circle
                cx={spot.cx}
                cy={spot.cy}
                r={active ? spot.r + 4 : spot.r}
                fill={spot.color}
                fillOpacity={active ? 0.85 : 0.45}
                stroke={active ? "#22d3ee" : spot.color}
                strokeWidth={active ? 2.5 : 1.2}
              />
              <text
                x={spot.cx}
                y={spot.cy + 3}
                textAnchor="middle"
                fontSize="8.5"
                fill="#e6edf6"
                className="pointer-events-none select-none font-medium"
              >
                {spot.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-2 text-[11px] text-corvant-muted">
        Select any anatomical region to inspect its metadata and related specimen page.
      </p>
    </div>
  );
}
