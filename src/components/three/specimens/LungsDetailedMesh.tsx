"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function LungsDetailedMesh({ highlightedSubdivision }: { highlightedSubdivision?: string | null }) {
  const ref = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    const breath = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.03;
    ref.current.scale.set(breath, 1 + Math.sin(clock.elapsedTime * 1.5) * 0.018, breath);
  });
  const isHi = (id: string) => highlightedSubdivision === id;

  return (
    <group ref={ref} name="lungs-detailed">
      {/* Trachea */}
      <group>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.028, 0.03, 0.24, 16]} />
          <meshStandardMaterial
            color={isHi("trachea-carina") ? "#67e8f9" : "#93c5fd"}
            roughness={0.42}
          />
        </mesh>
        {/* Cartilage rings */}
        {[-0.08, -0.04, 0, 0.04, 0.08].map((y, i) => (
          <mesh key={`ring-${i}`} position={[0, 0.22 + y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.031, 0.005, 8, 18]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
        ))}
        {/* Primary bronchi */}
        <mesh position={[-0.06, 0.08, 0]} rotation={[0, 0, -0.85]}>
          <cylinderGeometry args={[0.018, 0.02, 0.12, 12]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>
        <mesh position={[0.06, 0.08, 0]} rotation={[0, 0, 0.85]}>
          <cylinderGeometry args={[0.018, 0.02, 0.12, 12]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>
      </group>

      {/* Right Lung (3 Lobes) */}
      <group position={[-0.145, -0.04, 0]}>
        <mesh position={[0, 0.08, 0]} scale={[0.92, 0.92, 0.86]}>
          <sphereGeometry args={[0.108, 22, 18]} />
          <meshStandardMaterial color={isHi("right-lung") ? "#67e8f9" : "#6ba4d4"} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.035, 0.01]} scale={[0.96, 0.72, 0.88]}>
          <sphereGeometry args={[0.11, 22, 16]} />
          <meshStandardMaterial color={isHi("right-lung") ? "#67e8f9" : "#5a93c4"} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.14, -0.01]} scale={[1.0, 0.75, 0.9]}>
          <sphereGeometry args={[0.112, 22, 16]} />
          <meshStandardMaterial color={isHi("right-lung") ? "#67e8f9" : "#4b82b2"} roughness={0.55} />
        </mesh>
      </group>

      {/* Left Lung (2 Lobes) */}
      <group position={[0.145, -0.04, 0]}>
        <mesh position={[0, 0.06, 0]} scale={[0.88, 1.08, 0.84]}>
          <sphereGeometry args={[0.106, 22, 18]} />
          <meshStandardMaterial color={isHi("left-lung") ? "#67e8f9" : "#6ba4d4"} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.12, -0.01]} scale={[0.95, 0.92, 0.88]}>
          <sphereGeometry args={[0.108, 22, 18]} />
          <meshStandardMaterial color={isHi("left-lung") ? "#67e8f9" : "#4b82b2"} roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}
