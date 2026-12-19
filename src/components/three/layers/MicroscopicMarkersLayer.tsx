"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { AtlasLayerProps } from "./ExternalAnatomyLayer";
import { ANATOMICAL_OFFSETS_X } from "@/lib/assets/coordinate-system";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

const MICRO_ANCHORS: Array<{ id: string; label: string; pos: [number, number, number] }> = [
  { id: "osteon", label: "Osteon (Bone)", pos: [ANATOMICAL_OFFSETS_X.hipHalfWidth + 0.048, 0.68, 0.03] },
  { id: "sarcomere", label: "Sarcomere (Muscle)", pos: [-ANATOMICAL_OFFSETS_X.shoulderHalfWidth - 0.055, 1.24, 0.035] },
  { id: "neuron", label: "Neuron (Brain/Nerve)", pos: [0.068, 1.63, 0.045] },
  { id: "alveolus", label: "Alveolus (Lung)", pos: [-ANATOMICAL_OFFSETS_X.lungHalfWidth - 0.055, 1.29, 0.055] },
  { id: "nephron", label: "Nephron (Kidney)", pos: [ANATOMICAL_OFFSETS_X.kidneyHalfWidth + 0.05, 1.075, -0.055] },
];

export const MicroscopicMarkersLayer = React.memo(function MicroscopicMarkersLayer({
  visible,
  opacity,
  selectedId,
  isolatedId,
  explodeOffset,
  onSelect,
  onHover,
}: AtlasLayerProps) {
  const groupRef = useRef<Group | null>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current || prefersReducedMotion()) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.6) * 0.09;
    groupRef.current.children.forEach((child) => {
      child.scale.setScalar(pulse);
    });
  });

  if (!visible) return null;

  const filtered = isolatedId
    ? MICRO_ANCHORS.filter((m) => m.id === isolatedId)
    : MICRO_ANCHORS;

  if (filtered.length === 0) return null;

  return (
    <group ref={groupRef} position={explodeOffset} name="layer-10-microscopic-markers">
      {filtered.map((anchor) => {
        const active = selectedId === anchor.id;
        return (
          <group
            key={anchor.id}
            position={anchor.pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(anchor.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHover(anchor.id);
            }}
            onPointerOut={() => onHover(null)}
          >
            <mesh>
              <octahedronGeometry args={[active ? 0.017 : 0.012, 0]} />
              <meshStandardMaterial
                color={active ? "#67e8f9" : "#22d3ee"}
                emissive="#22d3ee"
                emissiveIntensity={active ? 1.2 : 0.7}
                transparent
                opacity={opacity}
              />
            </mesh>
            <mesh>
              <ringGeometry args={[0.018, 0.022, 18]} />
              <meshBasicMaterial color="#14b8a6" transparent opacity={0.65 * opacity} side={2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
});
