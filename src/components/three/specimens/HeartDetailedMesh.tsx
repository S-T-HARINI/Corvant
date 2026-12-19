"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function HeartDetailedMesh({ highlightedSubdivision }: { highlightedSubdivision?: string | null }) {
  const ref = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    const beat = 1 + Math.pow(Math.max(0, Math.sin(clock.elapsedTime * 3.6)), 6) * 0.045;
    ref.current.scale.setScalar(beat);
  });

  const isHi = (id: string) => highlightedSubdivision === id;

  return (
    <group ref={ref} name="heart-detailed">
      {/* Left Ventricle */}
      <mesh position={[0.06, -0.05, 0.01]} scale={[0.92, 1.32, 0.92]} rotation={[0, 0, -0.22]}>
        <sphereGeometry args={[0.14, 28, 24]} />
        <meshStandardMaterial color={isHi("left-ventricle") ? "#67e8f9" : "#b91c1c"} roughness={0.38} />
      </mesh>
      {/* Right Ventricle */}
      <mesh position={[-0.075, -0.04, 0.04]} scale={[0.88, 1.18, 0.85]} rotation={[0, 0, -0.15]}>
        <sphereGeometry args={[0.125, 24, 20]} />
        <meshStandardMaterial color={isHi("right-ventricle") ? "#67e8f9" : "#dc2626"} roughness={0.4} />
      </mesh>
      {/* Right Atrium */}
      <mesh position={[-0.12, 0.11, 0.02]}>
        <sphereGeometry args={[0.078, 18, 16]} />
        <meshStandardMaterial color="#991b1b" roughness={0.42} />
      </mesh>
      {/* Left Atrium */}
      <mesh position={[0.09, 0.11, -0.02]}>
        <sphereGeometry args={[0.075, 18, 16]} />
        <meshStandardMaterial color="#a32020" roughness={0.42} />
      </mesh>
      {/* Aortic Arch */}
      <mesh position={[0.02, 0.21, 0]} rotation={[0, 0.2, 0]}>
        <torusGeometry args={[0.085, 0.028, 14, 24, Math.PI]} />
        <meshStandardMaterial color={isHi("aortic-arch") ? "#67e8f9" : "#ef4444"} roughness={0.32} />
      </mesh>
      {/* Superior Vena Cava */}
      <mesh position={[-0.12, 0.24, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.2, 16]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.38} />
      </mesh>
      {/* Pulmonary Trunk */}
      <mesh position={[-0.02, 0.17, 0.06]} rotation={[0.4, 0, 0.3]}>
        <cylinderGeometry args={[0.028, 0.03, 0.16, 16]} />
        <meshStandardMaterial color="#2563eb" roughness={0.38} />
      </mesh>
    </group>
  );
}
