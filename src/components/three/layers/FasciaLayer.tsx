"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const FasciaLayer = React.memo(function FasciaLayer({
  visible,
  opacity,
  highlighted,
  isolatedId,
  clippingPlanes,
  explodeOffset,
}: AtlasLayerProps) {
  if (!visible || isolatedId) return null;

  const mat = getEffectiveMaterialProps({
    baseColor: "#8ecae6",
    opacity,
    layerHighlighted: highlighted,
    clippingPlanes,
    roughness: 0.45,
    metalness: 0.12,
  });

  return (
    <group position={explodeOffset} name="layer-03-fascia">
      {/* Abdominal aponeurosis / linea alba sheet */}
      <mesh position={[0, 1.07, 0.072]} scale={[1, 1, 0.18]} raycast={() => null}>
        <boxGeometry args={[0.19, 0.26, 0.08]} />
        <meshStandardMaterial {...mat} wireframe={opacity < 0.35} />
      </mesh>
      {/* Thoracolumbar fascia posteriorly */}
      <mesh position={[0, 1.06, -0.072]} scale={[1, 1, 0.18]} raycast={() => null}>
        <boxGeometry args={[0.2, 0.24, 0.08]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* Bilateral iliotibial tracts */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={`it-band-${side}`}
          position={[side * (ANATOMICAL_OFFSETS_X.hipHalfWidth + 0.056), 0.67, 0]}
          raycast={() => null}
        >
          <boxGeometry args={[0.014, 0.42, 0.036]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
    </group>
  );
});
