"use client";

import React from "react";
import { Environment, Lightformer } from "@react-three/drei";

export function LightingRig({ showFloor = true }: { showFloor?: boolean }) {
  return (
    <>
      <color attach="background" args={["#06090f"]} />
      <ambientLight intensity={0.42} color="#dce8f8" />
      <hemisphereLight args={["#c8dff5", "#101828", 0.62]} />

      {/* Studio key light */}
      <directionalLight
        position={[3.2, 4.8, 4.2]}
        intensity={1.55}
        color="#fff8ee"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0002}
      />
      {/* Cool scientific rim light for crisp silhouette depth */}
      <directionalLight position={[-3.4, 2.8, -2.8]} intensity={0.85} color="#7dd3fc" />
      {/* Subtle posterior fill so spinal nerves and back muscles stay crisp */}
      <directionalLight position={[0.4, 1.5, -3.5]} intensity={0.58} color="#dbeafe" />
      {/* Ground bounce fill */}
      <directionalLight position={[0, -2.0, 2.0]} intensity={0.28} color="#14b8a6" />

      {/* Procedural studio softbox environment (zero external HDRI requests) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.45}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#f8fafc"
          position={[0, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#bae6fd"
          position={[-5, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#fef3c7"
          position={[5, 2.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#14b8a6"
          position={[0, -3, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
        />
      </Environment>

      {showFloor && (
        <group position={[0, 0, 0]}>
          <gridHelper args={[4.4, 22, "#1e3a5f", "#0f1c2e"]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
            <circleGeometry args={[1.6, 48]} />
            <meshStandardMaterial
              color="#08101c"
              roughness={0.92}
              metalness={0.08}
              transparent
              opacity={0.78}
            />
          </mesh>
        </group>
      )}
    </>
  );
}
