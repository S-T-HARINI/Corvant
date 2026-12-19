"use client";

import React from "react";
import * as THREE from "three";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";

export interface AtlasLayerProps {
  visible: boolean;
  opacity: number;
  highlighted: boolean;
  selectedId: string | null;
  hoveredId: string | null;
  isolatedId: string | null;
  clippingPlanes: THREE.Plane[];
  explodeOffset: [number, number, number];
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export const ExternalAnatomyLayer = React.memo(function ExternalAnatomyLayer({
  visible,
  opacity,
  highlighted,
  clippingPlanes,
  explodeOffset,
}: AtlasLayerProps) {
  if (!visible) return null;
  const matProps = getEffectiveMaterialProps({
    baseColor: "#64748b",
    opacity,
    layerHighlighted: highlighted,
    clippingPlanes,
    roughness: 0.75,
    metalness: 0.1,
  });

  return (
    <group position={explodeOffset} name="layer-01-external-anatomy">
      {/* Head */}
      <mesh position={[0, 1.59, 0.01]} scale={[0.92, 1.12, 1.0]} raycast={() => null}>
        <sphereGeometry args={[0.095, 24, 24]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.46, 0]} raycast={() => null}>
        <cylinderGeometry args={[0.052, 0.062, 0.11, 20]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.24, 0]} scale={[1.18, 1.0, 0.68]} raycast={() => null}>
        <capsuleGeometry args={[0.145, 0.24, 16, 24]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Pelvis / hips */}
      <mesh position={[0, 0.92, 0]} scale={[1.22, 0.75, 0.72]} raycast={() => null}>
        <sphereGeometry args={[0.14, 24, 18]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Bilateral Arms */}
      {([-1, 1] as const).map((side) => (
        <group key={`ext-arm-${side}`}>
          <mesh
            position={[side * ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.08, 1.27, 0]}
            rotation={[0, 0, side * 0.1]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.044, 0.23, 12, 16]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh
            position={[side * ANATOMICAL_OFFSETS_X.elbowX * 1.04, 1.0, 0.01]}
            rotation={[0, 0, side * 0.06]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.036, 0.21, 12, 16]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
        </group>
      ))}
      {/* Bilateral Legs */}
      {([-1, 1] as const).map((side) => (
        <group key={`ext-leg-${side}`}>
          <mesh position={[side * ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.67, 0]} raycast={() => null}>
            <capsuleGeometry args={[0.072, 0.3, 12, 20]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.28, 0]} raycast={() => null}>
            <capsuleGeometry args={[0.052, 0.28, 12, 20]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[side * ANATOMICAL_OFFSETS_X.ankleX, 0.035, 0.05]} scale={[0.8, 0.5, 1.6]} raycast={() => null}>
            <sphereGeometry args={[0.05, 14, 14]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
        </group>
      ))}
    </group>
  );
});
