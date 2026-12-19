"use client";

import React from "react";

export function LightingRig({ showFloor = true }: { showFloor?: boolean }) {
  return (
    <>
      <color attach="background" args={["#06090f"]} />
      <ambientLight intensity={0.48} color="#dce8f8" />
      <hemisphereLight args={["#b6d4f2", "#0f172a", 0.55]} />
      <directionalLight
        position={[3.5, 4.5, 4.0]}
        intensity={1.35}
        color="#f5f8fc"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.2, 2.5, -2.5]} intensity={0.62} color="#38bdf8" />
      <directionalLight position={[0, -1.8, 2.2]} intensity={0.28} color="#14b8a6" />

      {showFloor && (
        <group position={[0, 0, 0]}>
          <gridHelper args={[4.4, 22, "#1e3a5f", "#0f1c2e"]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
            <circleGeometry args={[1.6, 48]} />
            <meshStandardMaterial
              color="#0a1220"
              roughness={0.95}
              metalness={0.05}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      )}
    </>
  );
}
