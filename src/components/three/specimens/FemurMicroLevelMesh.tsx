"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function FemurMicroLevelMesh({
  mode,
}: {
  mode: "osteon" | "cells" | "matrix";
}) {
  const ref = useRef<Group | null>(null);
  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += delta * 0.16;
  });

  if (mode === "osteon") {
    return (
      <group ref={ref} rotation={[0.25, 0, 0]} name="osteon-specimen">
        {/* Central Haversian Canal + vessels */}
        <mesh>
          <cylinderGeometry args={[0.042, 0.042, 0.58, 20]} />
          <meshStandardMaterial color="#dc4a4a" emissive="#7f1d1d" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0.015, 0, 0.015]}>
          <cylinderGeometry args={[0.012, 0.012, 0.6, 12]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
        {/* Concentric stepped lamellae */}
        {[0.085, 0.13, 0.175, 0.22, 0.265].map((r, i) => (
          <mesh key={`lam-${i}`} position={[0, -0.05 + i * 0.025, 0]}>
            <cylinderGeometry args={[r, r, 0.44 - i * 0.04, 32, 1, true]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#e6dfd0" : "#cfc4ac"}
              transparent
              opacity={0.78 - i * 0.06}
              roughness={0.5}
              side={2}
            />
          </mesh>
        ))}
        {/* Volkmann's transverse canal */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.14, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.3, 12]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      </group>
    );
  }

  if (mode === "cells") {
    return (
      <group ref={ref} name="bone-cells-specimen">
        {/* Osteocyte (central stellate cell inside lacuna) */}
        <group position={[0, 0.04, 0]}>
          <mesh scale={[1.2, 0.72, 0.9]}>
            <sphereGeometry args={[0.095, 22, 18]} />
            <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.35} roughness={0.35} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <mesh
              key={`dend-${idx}`}
              rotation={[idx * 0.5, idx * 1.05, Math.PI / 2]}
              position={[Math.cos(idx * 1.05) * 0.14, Math.sin(idx) * 0.04, Math.sin(idx * 1.05) * 0.14]}
            >
              <cylinderGeometry args={[0.009, 0.005, 0.18, 8]} />
              <meshStandardMaterial color="#67e8f9" />
            </mesh>
          ))}
        </group>

        {/* Osteoblast */}
        <mesh position={[-0.3, -0.05, 0.08]}>
          <boxGeometry args={[0.13, 0.12, 0.12]} />
          <meshStandardMaterial color="#14b8a6" roughness={0.42} />
        </mesh>

        {/* Osteoclast (large multinucleated) */}
        <group position={[0.3, -0.06, 0.04]}>
          <mesh scale={[1.3, 0.95, 1.0]}>
            <sphereGeometry args={[0.11, 20, 16]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.48} />
          </mesh>
          {[-0.04, 0.0, 0.04].map((x, i) => (
            <mesh key={`nuc-${i}`} position={[x, 0.02, 0.06]}>
              <sphereGeometry args={[0.026, 12, 12]} />
              <meshStandardMaterial color="#78350f" />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  // Hydroxyapatite + Type I Collagen Matrix
  return (
    <group ref={ref} name="bone-matrix-specimen">
      {/* Triple-helical Type I Collagen fibril strands */}
      {[0, 1, 2].map((s) => (
        <mesh key={`col-${s}`} position={[(s - 1) * 0.075, 0, Math.sin(s * 2) * 0.04]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 0.72, 16]} />
          <meshStandardMaterial color="#e6dfd0" roughness={0.48} />
        </mesh>
      ))}
      {/* Hydroxyapatite crystalline mineral plates */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh
          key={`ha-${i}`}
          position={[
            -0.28 + (i % 6) * 0.11,
            i < 6 ? 0.07 : -0.07,
            ((i % 3) - 1) * 0.06,
          ]}
          rotation={[0.2, i * 0.4, 0.15]}
        >
          <boxGeometry args={[0.07, 0.025, 0.05]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.28}
            metalness={0.35}
            roughness={0.22}
          />
        </mesh>
      ))}
    </group>
  );
}
