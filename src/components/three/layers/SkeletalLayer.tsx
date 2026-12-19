"use client";

import React from "react";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";

export const SkeletalLayer = React.memo(function SkeletalLayer({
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

  const boneIds = new Set([
    "skull",
    "thoracic-vertebra",
    "rib-cage",
    "clavicle",
    "scapula",
    "humerus",
    "pelvis",
    "femur",
    "patella",
    "tibia",
  ]);
  if (isolatedId && !boneIds.has(isolatedId)) return null;

  const propsFor = (id: string, color = "#e2ddd0") =>
    getEffectiveMaterialProps({
      baseColor: color,
      opacity: isolatedId === id ? 1.0 : opacity,
      selected: selectedId === id,
      hovered: hoveredId === id,
      layerHighlighted: highlighted,
      clippingPlanes,
      roughness: 0.62,
      metalness: 0.04,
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
    <group position={explodeOffset} name="layer-08-skeletal">
      {/* Skull */}
      {(!isolatedId || isolatedId === "skull") && (
        <group position={[0, 1.6, 0.005]} {...bind("skull")}>
          <mesh scale={[0.9, 1.08, 1.0]}>
            <sphereGeometry args={[0.078, 22, 18]} />
            <meshStandardMaterial {...propsFor("skull")} />
          </mesh>
          <mesh position={[0, -0.068, 0.032]} scale={[0.95, 0.55, 0.85]}>
            <boxGeometry args={[0.072, 0.052, 0.068]} />
            <meshStandardMaterial {...propsFor("skull", "#d6d0c0")} />
          </mesh>
        </group>
      )}

      {/* Vertebral column */}
      {(!isolatedId || isolatedId === "thoracic-vertebra") && (
        <group {...bind("thoracic-vertebra")}>
          {Array.from({ length: 14 }).map((_, i) => (
            <mesh key={`vert-${i}`} position={[0, 0.96 + i * 0.038, -0.055]}>
              <cylinderGeometry args={[0.019, 0.02, 0.024, 12]} />
              <meshStandardMaterial {...propsFor("thoracic-vertebra")} />
            </mesh>
          ))}
        </group>
      )}

      {/* Rib cage & sternum */}
      {(!isolatedId || isolatedId === "rib-cage") && (
        <group {...bind("rib-cage")}>
          {/* Sternum */}
          <mesh position={[0, 1.31, 0.088]}>
            <boxGeometry args={[0.028, 0.16, 0.012]} />
            <meshStandardMaterial {...propsFor("rib-cage")} />
          </mesh>
          {/* Rib rings */}
          {Array.from({ length: 7 }).map((_, i) => {
            const y = 1.4 - i * 0.035;
            const radius = 0.105 + Math.sin((i / 6) * Math.PI) * 0.03;
            return (
              <mesh key={`rib-${i}`} position={[0, y, 0.008]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.72, 1]}>
                <torusGeometry args={[radius, 0.0065, 8, 28]} />
                <meshStandardMaterial {...propsFor("rib-cage")} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Clavicles */}
      {(!isolatedId || isolatedId === "clavicle") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`clav-${side}`}
            position={[side * 0.105, 1.445, 0.058]}
            rotation={[0, -side * 0.18, Math.PI / 2]}
            {...bind("clavicle")}
          >
            <cylinderGeometry args={[0.007, 0.008, 0.17, 10]} />
            <meshStandardMaterial {...propsFor("clavicle")} />
          </mesh>
        ))}

      {/* Scapulae */}
      {(!isolatedId || isolatedId === "scapula") &&
        ([-1, 1] as const).map((side) => (
          <mesh
            key={`scap-${side}`}
            position={[side * 0.125, 1.36, -0.072]}
            rotation={[0, side * 0.16, -side * 0.15]}
            {...bind("scapula")}
          >
            <boxGeometry args={[0.095, 0.12, 0.012]} />
            <meshStandardMaterial {...propsFor("scapula", "#d9d3c3")} />
          </mesh>
        ))}

      {/* Humeri & forearms */}
      {(!isolatedId || isolatedId === "humerus") &&
        ([-1, 1] as const).map((side) => (
          <group key={`arm-bone-${side}`} {...bind("humerus")}>
            <mesh position={[side * ANATOMICAL_OFFSETS_X.shoulderHalfWidth * 1.05, 1.26, 0]} rotation={[0, 0, side * 0.08]}>
              <cylinderGeometry args={[0.014, 0.016, 0.28, 12]} />
              <meshStandardMaterial {...propsFor("humerus")} />
            </mesh>
            <mesh position={[side * ANATOMICAL_OFFSETS_X.elbowX, 0.99, 0.01]} rotation={[0, 0, side * 0.05]}>
              <cylinderGeometry args={[0.011, 0.01, 0.24, 10]} />
              <meshStandardMaterial {...propsFor("humerus", "#d5cebc")} />
            </mesh>
          </group>
        ))}

      {/* Pelvis */}
      {(!isolatedId || isolatedId === "pelvis") && (
        <group position={[0, 0.92, 0]} {...bind("pelvis")}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.28, 0.68, 1]}>
            <torusGeometry args={[0.095, 0.022, 12, 24]} />
            <meshStandardMaterial {...propsFor("pelvis")} />
          </mesh>
          {([-1, 1] as const).map((side) => (
            <mesh key={`ilium-${side}`} position={[side * 0.11, 0.05, -0.015]} rotation={[0, side * 0.35, -side * 0.2]}>
              <boxGeometry args={[0.085, 0.11, 0.02]} />
              <meshStandardMaterial {...propsFor("pelvis")} />
            </mesh>
          ))}
        </group>
      )}

      {/* Femora */}
      {(!isolatedId || isolatedId === "femur") &&
        ([-1, 1] as const).map((side) => (
          <group key={`femur-${side}`} {...bind("femur")}>
            {/* Shaft */}
            <mesh position={[side * ANATOMICAL_OFFSETS_X.hipHalfWidth, 0.67, 0]} rotation={[0, 0, -side * 0.04]}>
              <cylinderGeometry args={[0.018, 0.02, 0.4, 14]} />
              <meshStandardMaterial {...propsFor("femur")} />
            </mesh>
            {/* Femoral head */}
            <mesh position={[side * (ANATOMICAL_OFFSETS_X.hipHalfWidth - 0.024), 0.885, 0]}>
              <sphereGeometry args={[0.024, 14, 14]} />
              <meshStandardMaterial {...propsFor("femur", "#ede8da")} />
            </mesh>
            {/* Distal condyles */}
            <mesh position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.47, 0]} scale={[1.3, 0.85, 1.0]}>
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshStandardMaterial {...propsFor("femur", "#ede8da")} />
            </mesh>
          </group>
        ))}

      {/* Patellae */}
      {(!isolatedId || isolatedId === "patella") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`pat-${side}`} position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.47, 0.032]} scale={[0.9, 1.0, 0.5]} {...bind("patella")}>
            <sphereGeometry args={[0.018, 12, 10]} />
            <meshStandardMaterial {...propsFor("patella", "#f0ece1")} />
          </mesh>
        ))}

      {/* Tibiae */}
      {(!isolatedId || isolatedId === "tibia") &&
        ([-1, 1] as const).map((side) => (
          <mesh key={`tibia-${side}`} position={[side * ANATOMICAL_OFFSETS_X.kneeX, 0.27, 0]} {...bind("tibia")}>
            <cylinderGeometry args={[0.016, 0.013, 0.36, 12]} />
            <meshStandardMaterial {...propsFor("tibia")} />
          </mesh>
        ))}
    </group>
  );
});
