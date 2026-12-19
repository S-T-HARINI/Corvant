"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const InternalOrgansLayer = React.memo(function InternalOrgansLayer({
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

  const organIds = new Set([
    "lungs",
    "trachea",
    "liver",
    "stomach",
    "pancreas",
    "spleen",
    "kidney",
    "small-intestine",
    "large-intestine",
    "urinary-bladder",
    "thyroid-gland",
    "thymus",
  ]);
  if (isolatedId && !organIds.has(isolatedId)) return null;

  const propsFor = (id: string, color: string) =>
    getEffectiveMaterialProps({
      baseColor: color,
      opacity: isolatedId === id ? 1.0 : opacity,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.45,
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
    <group position={explodeOffset} name="layer-07-internal-organs">
      {/* Thyroid Gland */}
      {(!isolatedId || isolatedId === "thyroid-gland") && (
        <mesh position={[0, 1.445, 0.028]} scale={[1.4, 0.72, 0.6]} {...bind("thyroid-gland")}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshStandardMaterial {...propsFor("thyroid-gland", "#8b72be")} />
        </mesh>
      )}

      {/* Trachea */}
      {(!isolatedId || isolatedId === "trachea") && (
        <mesh position={[0, 1.41, 0.014]} {...bind("trachea")}>
          <cylinderGeometry args={[0.011, 0.012, 0.12, 12]} />
          <meshStandardMaterial {...propsFor("trachea", "#93c5fd")} />
        </mesh>
      )}

      {/* Thymus */}
      {(!isolatedId || isolatedId === "thymus") && (
        <mesh position={[0, 1.37, 0.04]} scale={[1.2, 0.9, 0.5]} {...bind("thymus")}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial {...propsFor("thymus", "#59a87a")} />
        </mesh>
      )}

      {/* Lungs */}
      {(!isolatedId || isolatedId === "lungs") && (
        <group {...bind("lungs")}>
          <mesh position={[-ANATOMICAL_OFFSETS_X.lungHalfWidth, 1.29, 0.006]} scale={[0.92, 1.38, 0.85]}>
            <sphereGeometry args={[0.068, 20, 16]} />
            <meshStandardMaterial {...propsFor("lungs", "#6ba4d4")} />
          </mesh>
          <mesh position={[ANATOMICAL_OFFSETS_X.lungHalfWidth, 1.29, 0.006]} scale={[0.84, 1.32, 0.82]}>
            <sphereGeometry args={[0.065, 20, 16]} />
            <meshStandardMaterial {...propsFor("lungs", "#6ba4d4")} />
          </mesh>
        </group>
      )}

      {/* Liver */}
      {(!isolatedId || isolatedId === "liver") && (
        <mesh position={[-0.056, 1.135, 0.028]} scale={[1.38, 0.68, 0.85]} rotation={[0, 0, 0.12]} {...bind("liver")}>
          <sphereGeometry args={[0.064, 18, 14]} />
          <meshStandardMaterial {...propsFor("liver", "#9a5b3c")} />
        </mesh>
      )}

      {/* Stomach */}
      {(!isolatedId || isolatedId === "stomach") && (
        <mesh position={[0.052, 1.115, 0.032]} scale={[0.95, 1.1, 0.72]} rotation={[0, 0, -0.35]} {...bind("stomach")}>
          <sphereGeometry args={[0.045, 16, 14]} />
          <meshStandardMaterial {...propsFor("stomach", "#d99b66")} />
        </mesh>
      )}

      {/* Spleen */}
      {(!isolatedId || isolatedId === "spleen") && (
        <mesh position={[0.108, 1.13, -0.015]} scale={[0.68, 1.1, 0.7]} {...bind("spleen")}>
          <sphereGeometry args={[0.032, 14, 12]} />
          <meshStandardMaterial {...propsFor("spleen", "#4f9a6f")} />
        </mesh>
      )}

      {/* Pancreas */}
      {(!isolatedId || isolatedId === "pancreas") && (
        <mesh position={[0.01, 1.08, -0.008]} scale={[2.2, 0.48, 0.52]} {...bind("pancreas")}>
          <sphereGeometry args={[0.032, 14, 12]} />
          <meshStandardMaterial {...propsFor("pancreas", "#eab36f")} />
        </mesh>
      )}

      {/* Kidneys */}
      {(!isolatedId || isolatedId === "kidney") && (
        <group {...bind("kidney")}>
          <mesh position={[-ANATOMICAL_OFFSETS_X.kidneyHalfWidth, 1.07, -0.032]} scale={[0.72, 1.25, 0.65]}>
            <sphereGeometry args={[0.028, 14, 12]} />
            <meshStandardMaterial {...propsFor("kidney", "#a8708c")} />
          </mesh>
          <mesh position={[ANATOMICAL_OFFSETS_X.kidneyHalfWidth, 1.082, -0.032]} scale={[0.72, 1.25, 0.65]}>
            <sphereGeometry args={[0.028, 14, 12]} />
            <meshStandardMaterial {...propsFor("kidney", "#a8708c")} />
          </mesh>
        </group>
      )}

      {/* Small Intestine */}
      {(!isolatedId || isolatedId === "small-intestine") && (
        <mesh position={[0, 1.0, 0.022]} scale={[1.25, 0.92, 0.65]} {...bind("small-intestine")}>
          <sphereGeometry args={[0.056, 16, 14]} />
          <meshStandardMaterial {...propsFor("small-intestine", "#c98b5b")} />
        </mesh>
      )}

      {/* Large Intestine Frame */}
      {(!isolatedId || isolatedId === "large-intestine") && (
        <mesh position={[0, 1.0, 0.025]} rotation={[0.1, 0, 0]} {...bind("large-intestine")}>
          <torusGeometry args={[0.082, 0.017, 10, 24]} />
          <meshStandardMaterial {...propsFor("large-intestine", "#a36f45")} />
        </mesh>
      )}

      {/* Urinary Bladder */}
      {(!isolatedId || isolatedId === "urinary-bladder") && (
        <mesh position={[0, 0.875, 0.038]} scale={[1.05, 0.85, 0.9]} {...bind("urinary-bladder")}>
          <sphereGeometry args={[0.03, 14, 12]} />
          <meshStandardMaterial {...propsFor("urinary-bladder", "#b57c98")} />
        </mesh>
      )}
    </group>
  );
});
