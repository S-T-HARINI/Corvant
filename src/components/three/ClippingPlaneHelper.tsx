"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { ClippingAxis } from "@/types/atlas";

export function useSectionalClippingPlane(
  enabled: boolean,
  axis: ClippingAxis,
  offsetNormalized: number,
  inverted: boolean
): THREE.Plane[] {
  return useMemo(() => {
    if (!enabled) return [];
    const sign = inverted ? -1 : 1;

    if (axis === "sagittal") {
      // Slice left-to-right across X axis (-0.42m to +0.42m)
      const normal = new THREE.Vector3(-sign, 0, 0);
      const constant = sign * offsetNormalized * 0.42;
      return [new THREE.Plane(normal, constant)];
    }

    if (axis === "coronal") {
      // Slice anterior-to-posterior across Z axis (-0.28m to +0.28m)
      const normal = new THREE.Vector3(0, 0, -sign);
      const constant = sign * offsetNormalized * 0.28;
      return [new THREE.Plane(normal, constant)];
    }

    // Transverse (horizontal) slice across Y axis (0m to 1.72m)
    const yWorld = 0.86 + offsetNormalized * 0.88;
    const normal = new THREE.Vector3(0, -sign, 0);
    const constant = sign * yWorld;
    return [new THREE.Plane(normal, constant)];
  }, [enabled, axis, offsetNormalized, inverted]);
}

export function ClippingPlaneGuide({
  enabled,
  axis,
  offsetNormalized,
}: {
  enabled: boolean;
  axis: ClippingAxis;
  offsetNormalized: number;
}) {
  if (!enabled) return null;

  let position: [number, number, number] = [0, 0.86, 0];
  let rotation: [number, number, number] = [0, 0, 0];
  let args: [number, number] = [1.0, 1.9];

  if (axis === "sagittal") {
    position = [offsetNormalized * 0.42, 0.88, 0];
    rotation = [0, Math.PI / 2, 0];
    args = [0.75, 1.85];
  } else if (axis === "coronal") {
    position = [0, 0.88, offsetNormalized * 0.28];
    rotation = [0, 0, 0];
    args = [0.95, 1.85];
  } else {
    position = [0, 0.86 + offsetNormalized * 0.88, 0];
    rotation = [Math.PI / 2, 0, 0];
    args = [0.95, 0.72];
  }

  return (
    <mesh position={position} rotation={rotation} raycast={() => null}>
      <planeGeometry args={args} />
      <meshBasicMaterial
        color="#22d3ee"
        transparent
        opacity={0.08}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
