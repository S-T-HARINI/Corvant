"use client";

import React, { useMemo } from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { createSmoothTubeGeometry, getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const NervousLayer = React.memo(function NervousLayer({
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
  const nerves = useMemo(() => {
    const sciaticL = createSmoothTubeGeometry(
      [
        [0.025, 0.94, -0.02],
        [ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.85, -0.032],
        [ANATOMICAL_OFFSETS_X.kneeX, 0.48, -0.025],
        [ANATOMICAL_OFFSETS_X.ankleX, 0.14, -0.012],
      ],
      0.0045,
      20,
      8
    );
    const sciaticR = createSmoothTubeGeometry(
      [
        [-0.025, 0.94, -0.02],
        [-ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.85, -0.032],
        [-ANATOMICAL_OFFSETS_X.kneeX, 0.48, -0.025],
        [-ANATOMICAL_OFFSETS_X.ankleX, 0.14, -0.012],
      ],
      0.0045,
      20,
      8
    );
    const brachialL = createSmoothTubeGeometry(
      [
        [0.012, 1.44, -0.01],
        [0.14, 1.43, -0.005],
        [ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.02, 1.38, 0],
        [ANATOMICAL_OFFSETS_X.elbowX, 1.02, 0.008],
      ],
      0.0035,
      16,
      8
    );
    const brachialR = createSmoothTubeGeometry(
      [
        [-0.012, 1.44, -0.01],
        [-0.14, 1.43, -0.005],
        [-ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.02, 1.38, 0],
        [-ANATOMICAL_OFFSETS_X.elbowX, 1.02, 0.008],
      ],
      0.0035,
      16,
      8
    );
    const vagusGeo = createSmoothTubeGeometry(
      [
        [0.018, 1.52, 0.005],
        [0.022, 1.42, 0.012],
        [0.018, 1.28, 0.01],
        [0.012, 1.12, 0.01],
      ],
      0.0028,
      14,
      8
    );
    return { sciaticL, sciaticR, brachialL, brachialR, vagusGeo };
  }, []);

  if (!visible) return null;
  const ids = new Set(["brain", "spinal-cord", "sciatic-nerve", "brachial-plexus", "vagus-nerve"]);
  if (isolatedId && !ids.has(isolatedId)) return null;

  const propsFor = (id: string, color = "#e6c656") =>
    getEffectiveMaterialProps({
      baseColor: color,
      opacity: isolatedId === id ? 1.0 : opacity,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.4,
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
    <group position={explodeOffset} name="layer-06-nervous">
      {/* Brain */}
      {(!isolatedId || isolatedId === "brain") && (
        <group position={[0, 1.615, 0.006]} {...bind("brain")}>
          <mesh position={[-0.026, 0.005, 0]} scale={[0.9, 1.0, 1.22]}>
            <sphereGeometry args={[0.044, 18, 16]} />
            <meshStandardMaterial {...propsFor("brain", "#e7c966")} />
          </mesh>
          <mesh position={[0.026, 0.005, 0]} scale={[0.9, 1.0, 1.22]}>
            <sphereGeometry args={[0.044, 18, 16]} />
            <meshStandardMaterial {...propsFor("brain", "#e7c966")} />
          </mesh>
          <mesh position={[0, -0.04, -0.036]} scale={[1.2, 0.72, 0.85]}>
            <sphereGeometry args={[0.028, 14, 12]} />
            <meshStandardMaterial {...propsFor("brain", "#d6b249")} />
          </mesh>
        </group>
      )}

      {/* Spinal cord */}
      {(!isolatedId || isolatedId === "spinal-cord") && (
        <mesh position={[0, 1.23, -0.046]} {...bind("spinal-cord")}>
          <cylinderGeometry args={[0.007, 0.006, 0.58, 12]} />
          <meshStandardMaterial {...propsFor("spinal-cord", "#facc15")} />
        </mesh>
      )}

      {/* Sciatic nerves */}
      {(!isolatedId || isolatedId === "sciatic-nerve") && (
        <group {...bind("sciatic-nerve")}>
          <mesh geometry={nerves.sciaticL}>
            <meshStandardMaterial {...propsFor("sciatic-nerve", "#eab308")} />
          </mesh>
          <mesh geometry={nerves.sciaticR}>
            <meshStandardMaterial {...propsFor("sciatic-nerve", "#eab308")} />
          </mesh>
        </group>
      )}

      {/* Brachial plexus & arm trunks */}
      {(!isolatedId || isolatedId === "brachial-plexus") && (
        <group {...bind("brachial-plexus")}>
          <mesh geometry={nerves.brachialL}>
            <meshStandardMaterial {...propsFor("brachial-plexus", "#f5d76e")} />
          </mesh>
          <mesh geometry={nerves.brachialR}>
            <meshStandardMaterial {...propsFor("brachial-plexus", "#f5d76e")} />
          </mesh>
        </group>
      )}

      {/* Vagus nerve */}
      {(!isolatedId || isolatedId === "vagus-nerve") && (
        <mesh geometry={nerves.vagusGeo} {...bind("vagus-nerve")}>
          <meshStandardMaterial {...propsFor("vagus-nerve", "#fde047")} />
        </mesh>
      )}
    </group>
  );
});
