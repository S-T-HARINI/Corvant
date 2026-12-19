"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const JointsLigamentsLayer = React.memo(function JointsLigamentsLayer({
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
  const ids = new Set(["knee-joint", "hip-joint", "elbow-joint", "shoulder-joint"]);
  if (isolatedId && !ids.has(isolatedId)) return null;

  const propsFor = (id: string) =>
    getEffectiveMaterialProps({
      baseColor: "#7dd3fc",
      opacity: isolatedId === id ? 0.98 : opacity * 0.75,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.3,
      metalness: 0.15,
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
    <group position={explodeOffset} name="layer-09-joints-ligaments">
      {(!isolatedId || isolatedId === "shoulder-joint") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`sh-${side}`} position={[side * ANATOMICAL_OFFSETS_X.shoulderHalfWidth, 1.425, 0]} {...bind("shoulder-joint")}>
            <sphereGeometry args={[0.032, 14, 14]} />
            <meshStandardMaterial {...propsFor("shoulder-joint")} />
          </mesh>
        ))}

      {(!isolatedId || isolatedId === "elbow-joint") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`el-${side}`} position={[side * ANATOMICAL_OFFSETS_X.elbowX * 0.95, 1.12, 0]} {...bind("elbow-joint")}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial {...propsFor("elbow-joint")} />
          </mesh>
        ))}

      {(!isolatedId || isolatedId === "hip-joint") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`hip-${side}`} position={[side * (ANATOMICAL_OFFSETS_X.hipHalfWidth - 0.022), 0.885, 0]} {...bind("hip-joint")}>
            <torusGeometry args={[0.03, 0.008, 10, 18]} />
            <meshStandardMaterial {...propsFor("hip-joint")} />
          </mesh>
        ))}

      {(!isolatedId || isolatedId === "knee-joint") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`knee-${side}`} position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]} {...bind("knee-joint")}>
            <torusGeometry args={[0.031, 0.008, 10, 18]} />
            <meshStandardMaterial {...propsFor("knee-joint")} />
          </mesh>
        ))}
    </group>
  );
});
