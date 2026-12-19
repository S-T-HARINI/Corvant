"use client";

import React, { useMemo } from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { createSmoothTubeGeometry, getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const CirculatoryLayer = React.memo(function CirculatoryLayer({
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
  const vessels = useMemo(() => {
    const aortaGeo = createSmoothTubeGeometry(
      [
        [0.015, 1.31, 0.02],
        [0.02, 1.375, 0.015],
        [-0.008, 1.385, -0.015],
        [-0.008, 1.25, -0.026],
        [-0.008, 1.0, -0.022],
        [-0.008, 0.9, -0.016],
      ],
      0.011,
      28,
      10
    );
    const svcGeo = createSmoothTubeGeometry(
      [
        [-0.032, 1.44, 0.014],
        [-0.028, 1.36, 0.018],
        [-0.022, 1.29, 0.022],
      ],
      0.009,
      14,
      8
    );
    const femoralL = createSmoothTubeGeometry(
      [
        [0.01, 0.9, -0.01],
        [ANATOMICAL_OFFSETS_X.hipHalfWidth * 0.85, 0.82, 0.01],
        [ANATOMICAL_OFFSETS_X.kneeX * 0.92, 0.46, -0.005],
        [ANATOMICAL_OFFSETS_X.ankleX, 0.12, 0],
      ],
      0.006,
      22,
      8
    );
    const femoralR = createSmoothTubeGeometry(
      [
        [-0.01, 0.9, -0.01],
        [-ANATOMICAL_OFFSETS_X.hipHalfWidth * 0.85, 0.82, 0.01],
        [-ANATOMICAL_OFFSETS_X.kneeX * 0.92, 0.46, -0.005],
        [-ANATOMICAL_OFFSETS_X.ankleX, 0.12, 0],
      ],
      0.006,
      22,
      8
    );
    return { aortaGeo, svcGeo, femoralL, femoralR };
  }, []);

  if (!visible) return null;
  const ids = new Set(["heart", "aorta", "superior-vena-cava"]);
  if (isolatedId && !ids.has(isolatedId)) return null;

  const propsFor = (id: string, color: string) =>
    getEffectiveMaterialProps({
      baseColor: color,
      opacity: isolatedId === id ? 1.0 : opacity,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.35,
      metalness: 0.1,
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
    <group position={explodeOffset} name="layer-05-circulatory">
      {/* Heart */}
      {(!isolatedId || isolatedId === "heart") && (
        <group position={[0.022, 1.285, 0.026]} rotation={[0.1, 0.15, -0.3]} {...bind("heart")}>
          <mesh scale={[0.92, 1.15, 0.88]}>
            <sphereGeometry args={[0.044, 20, 18]} />
            <meshStandardMaterial {...propsFor("heart", "#dc3838")} />
          </mesh>
          <mesh position={[-0.018, 0.036, 0.004]}>
            <sphereGeometry args={[0.021, 12, 12]} />
            <meshStandardMaterial {...propsFor("heart", "#b91c1c")} />
          </mesh>
        </group>
      )}

      {/* Aorta + Femoral arteries */}
      {(!isolatedId || isolatedId === "aorta") && (
        <group {...bind("aorta")}>
          <mesh geometry={vessels.aortaGeo}>
            <meshStandardMaterial {...propsFor("aorta", "#ef4444")} />
          </mesh>
          <mesh geometry={vessels.femoralL}>
            <meshStandardMaterial {...propsFor("aorta", "#ef4444")} />
          </mesh>
          <mesh geometry={vessels.femoralR}>
            <meshStandardMaterial {...propsFor("aorta", "#ef4444")} />
          </mesh>
        </group>
      )}

      {/* Superior Vena Cava */}
      {(!isolatedId || isolatedId === "superior-vena-cava") && (
        <mesh geometry={vessels.svcGeo} {...bind("superior-vena-cava")}>
          <meshStandardMaterial {...propsFor("superior-vena-cava", "#3b82f6")} />
        </mesh>
      )}
    </group>
  );
});
