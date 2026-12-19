"use client";

import React from "react";
import { Html } from "@react-three/drei";

export interface AnatomicalLabelPinProps {
  label: string;
  position: [number, number, number];
  active?: boolean;
  colorHex?: string;
  onClick?: () => void;
}

export function AnatomicalLabelPin({
  label,
  position,
  active = false,
  colorHex = "#22d3ee",
  onClick,
}: AnatomicalLabelPinProps) {
  return (
    <Html
      position={position}
      center
      distanceFactor={2.6}
      zIndexRange={[10, 0]}
      style={{ pointerEvents: onClick ? "auto" : "none" }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-medium shadow-md backdrop-blur-md transition-all ${
          active
            ? "border-corvant-cyan bg-corvant-panel/95 text-corvant-cyan scale-105"
            : "border-corvant-border/80 bg-corvant-bg/85 text-corvant-text/90 hover:border-corvant-cyan/60 hover:text-corvant-cyan"
        }`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{ backgroundColor: colorHex }}
        />
        {label}
      </button>
    </Html>
  );
}
