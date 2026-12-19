"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const MuscularLayer = React.memo(function MuscularLayer({
  visible,
  opacity,
  highlighted,
  selectedId,
  hoveredId,
  isolatedId,
  clippingPlanes,
  explodeOffset,
  onSelect,
  onHover,
}: AtlasLayerProps) {
  if (!visible) return null;

  const muscleIds = new Set([
    "pectoralis-major",
    "deltoid",
    "biceps-brachii",
    "quadriceps-femoris",
    "gastrocnemius",
    "diaphragm",
  ]);
  if (isolatedId && !muscleIds.has(isolatedId)) return null;

  const propsFor = (id: string, color = "#c45c5c") =>
    getEffectiveMaterialProps({
      baseColor: color,
      opacity: isolatedId === id ? 1.0 : opacity,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.48,
    });

  const bind = (id: string) => ({
    onClick: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelect(id);
    },
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onHover(id);
    },
    onPointerOut: () => onHover(null),
  });

  return (
    <group position={explodeOffset} name="layer-04-muscular">
      {/* Pectoralis major */}
      {(!isolatedId || isolatedId === "pectoralis-major") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`pec-${side}`}
            position={[side * 0.08, 1.32, 0.072]}
            scale={[1.1, 0.72, 0.42]}
            {...bind("pectoralis-major")}
          >
            <sphereGeometry args={[0.075, 16, 14]} />
            <meshStandardMaterial {...propsFor("pectoralis-major")} />
          </mesh>
        ))}

      {/* Deltoids */}
      {(!isolatedId || isolatedId === "deltoid") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`delt-${side}`}
            position={[side * ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.04, 1.4, 0]}
            scale={[0.8, 1.08, 0.85]}
            {...bind("deltoid")}
          >
            <sphereGeometry args={[0.052, 14, 14]} />
            <meshStandardMaterial {...propsFor("deltoid", "#b84f4f")} />
          </mesh>
        ))}

      {/* Biceps brachii */}
      {(!isolatedId || isolatedId === "biceps-brachii") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`biceps-${side}`}
            position={[side * ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.07, 1.24, 0.022]}
            rotation={[0, 0, side * 0.08]}
            {...bind("biceps-brachii")}
          >
            <capsuleGeometry args={[0.026, 0.14, 10, 14]} />
            <meshStandardMaterial {...propsFor("biceps-brachii", "#cc5e5e")} />
          </mesh>
        ))}

      {/* Quadriceps femoris */}
      {(!isolatedId || isolatedId === "quadriceps-femoris") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`quads-${side}`}
            position={[side * ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.67, 0.022]}
            {...bind("quadriceps-femoris")}
          >
            <capsuleGeometry args={[0.048, 0.25, 12, 16]} />
            <meshStandardMaterial {...propsFor("quadriceps-femoris", "#be5555")} />
          </mesh>
        ))}

      {/* Gastrocnemius */}
      {(!isolatedId || isolatedId === "gastrocnemius") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`gastroc-${side}`}
            position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.31, -0.024]}
            {...bind("gastrocnemius")}
          >
            <capsuleGeometry args={[0.032, 0.14, 10, 14]} />
            <meshStandardMaterial {...propsFor("gastrocnemius", "#b54c4c")} />
          </mesh>
        ))}

      {/* Diaphragm dome */}
      {(!isolatedId || isolatedId === "diaphragm") && (
        <mesh position={[0, 1.175, 0]} scale={[1.25, 0.42, 0.85]} {...bind("diaphragm")}>
          <sphereGeometry args={[0.095, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial {...propsFor("diaphragm", "#d97777")} />
        </mesh>
      )}
    </group>
  );
});
