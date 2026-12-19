"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function BrainDetailedMesh({ highlightedSubdivision }: { highlightedSubdivision?: string | null }) {
  const ref = useRef<Group | null>(null);
  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += delta * 0.12;
  });
  const isHi = (id: string) => highlightedSubdivision === id;

  return (
    <group ref={ref} name="brain-detailed">
      {/* Left Hemisphere */}
      <mesh position={[-0.095, 0.06, 0.01]} scale={[0.82, 1.0, 1.32]}>
        <sphereGeometry args={[0.145, 28, 22]} />
        <meshStandardMaterial
          color={isHi("cerebral-hemispheres") ? "#67e8f9" : "#e5c89b"}
          roughness={0.55}
        />
      </mesh>
      {/* Right Hemisphere */}
      <mesh position={[0.095, 0.06, 0.01]} scale={[0.82, 1.0, 1.32]}>
        <sphereGeometry args={[0.145, 28, 22]} />
        <meshStandardMaterial
          color={isHi("cerebral-hemispheres") ? "#67e8f9" : "#e5c89b"}
          roughness={0.55}
        />
      </mesh>
      {/* Cerebellum */}
      <mesh position={[0, -0.09, -0.11]} scale={[1.35, 0.72, 0.85]}>
        <sphereGeometry args={[0.092, 22, 16]} />
        <meshStandardMaterial
          color={isHi("cerebellum") ? "#67e8f9" : "#d4a875"}
          roughness={0.62}
        />
      </mesh>
      {/* Brainstem (Pons + Medulla) */}
      <mesh position={[0, -0.15, -0.025]} rotation={[0.18, 0, 0]}>
        <cylinderGeometry args={[0.044, 0.032, 0.17, 16]} />
        <meshStandardMaterial
          color={isHi("brainstem") ? "#67e8f9" : "#f0dfb6"}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}
