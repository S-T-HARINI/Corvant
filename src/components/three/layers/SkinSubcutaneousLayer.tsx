"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const SkinSubcutaneousLayer = React.memo(function SkinSubcutaneousLayer({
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
  if (isolatedId && isolatedId !== "skin") return null;

  const mat = getEffectiveMaterialProps({
    baseColor: "#c9a581",
    opacity,
    selected: selectedId === "skin",
    hovered: hoveredId === "skin",
    layerHighlighted: highlighted,
    clippingPlanes,
    roughness: 0.68,
  });

  return (
    <group
      position={explodeOffset}
      name="layer-02-skin-subcutaneous"
      onClick={(e) => {
        e.stopPropagation();
        onSelect("skin");
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover("skin");
      }}
      onPointerOut={() => onHover(null)}
    >
      <mesh position={[0, 1.24, 0.008]} scale={[1.14, 0.98, 0.64]}>
        <capsuleGeometry args={[0.138, 0.23, 14, 22]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0, 0.92, 0.008]} scale={[1.16, 0.72, 0.68]}>
        <sphereGeometry args={[0.132, 20, 16]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={`skin-thigh-${side}`} position={[side * ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.67, 0]}>
          <capsuleGeometry args={[0.068, 0.29, 10, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
    </group>
  );
});
