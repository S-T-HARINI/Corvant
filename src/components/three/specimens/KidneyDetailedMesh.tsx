"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function KidneyDetailedMesh({
  crossSection = false,
  highlightedSubdivision,
}: {
  crossSection?: boolean;
  highlightedSubdivision?: string | null;
}) {
  const ref = useRef<Group | null>(null);
  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += delta * 0.12;
  });
  const isHi = (id: string) => highlightedSubdivision === id;

  return (
    <group ref={ref} name="kidney-detailed">
      {/* Bean-shaped renal cortex */}
      <mesh scale={[0.95, 1.48, 0.72]}>
        <sphereGeometry args={[0.145, 28, 22]} />
        <meshStandardMaterial
          color={isHi("renal-cortex") ? "#67e8f9" : "#9d5a76"}
          roughness={0.48}
          transparent={crossSection}
          opacity={crossSection ? 0.35 : 1}
        />
      </mesh>
      {/* Internal Medullary Pyramids */}
      {crossSection &&
        [-0.08, 0, 0.08].map((y, i) => (
          <mesh key={`pyr-${i}`} position={[0.04, y, 0.02]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.036, 0.085, 12]} />
            <meshStandardMaterial color={isHi("renal-medulla") ? "#67e8f9" : "#be123c"} />
          </mesh>
        ))}
      {/* Renal Pelvis & Ureter */}
      <mesh position={[-0.12, -0.02, 0]} scale={[0.9, 1.0, 0.7]}>
        <sphereGeometry args={[0.055, 16, 14]} />
        <meshStandardMaterial color={isHi("renal-pelvis") ? "#67e8f9" : "#fde68a"} />
      </mesh>
      <mesh position={[-0.15, -0.22, 0]}>
        <cylinderGeometry args={[0.015, 0.014, 0.3, 12]} />
        <meshStandardMaterial color="#f5d07a" />
      </mesh>
      {/* Renal Artery & Vein */}
      <mesh position={[-0.17, 0.04, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.14, 12]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      <mesh position={[-0.17, 0.0, -0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 0.14, 12]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
    </group>
  );
}
