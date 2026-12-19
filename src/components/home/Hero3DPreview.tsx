"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

function HeroSilhouetteScene() {
  const ref = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.55 + clock.elapsedTime * 0.14;
  });

  return (
    <>
      <LightingRig showFloor />
      <group ref={ref} position={[0, -0.02, 0]}>
        {/* Outer translucent holographic body contour */}
        <mesh position={[0, 1.59, 0]} scale={[0.92, 1.12, 1]}>
          <sphereGeometry args={[0.095, 20, 18]} />
          <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
        </mesh>
        <mesh position={[0, 1.24, 0]} scale={[1.18, 1, 0.68]}>
          <capsuleGeometry args={[0.145, 0.24, 12, 20]} />
          <meshStandardMaterial color="#14b8a6" wireframe transparent opacity={0.28} />
        </mesh>
        <mesh position={[0, 0.92, 0]} scale={[1.22, 0.75, 0.72]}>
          <sphereGeometry args={[0.14, 18, 14]} />
          <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.25} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={`hp-${side}`}>
            <mesh position={[side * 0.22, 1.25, 0]} rotation={[0, 0, side * 0.1]}>
              <capsuleGeometry args={[0.04, 0.28, 8, 12]} />
              <meshStandardMaterial color="#14b8a6" wireframe transparent opacity={0.25} />
            </mesh>
            <mesh position={[side * 0.1, 0.64, 0]}>
              <capsuleGeometry args={[0.062, 0.36, 8, 14]} />
              <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.24} />
            </mesh>
            <mesh position={[side * 0.095, 0.27, 0]}>
              <capsuleGeometry args={[0.046, 0.3, 8, 14]} />
              <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.22} />
            </mesh>
          </group>
        ))}

        {/* Luminous Internal Core Systems */}
        <mesh position={[0, 1.61, 0.01]}>
          <sphereGeometry args={[0.056, 16, 14]} />
          <meshStandardMaterial color="#e6c656" emissive="#ca8a04" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[0, 1.23, -0.04]}>
          <cylinderGeometry args={[0.008, 0.007, 0.56, 10]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.025, 1.28, 0.025]}>
          <sphereGeometry args={[0.042, 16, 14]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.65} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={`hl-${side}`} position={[side * 0.08, 1.29, 0.01]} scale={[0.85, 1.32, 0.8]}>
            <sphereGeometry args={[0.062, 16, 14]} />
            <meshStandardMaterial color="#6ba4d4" transparent opacity={0.55} />
          </mesh>
        ))}
        {/* Skeletal axis */}
        {[-1, 1].map((side) => (
          <mesh key={`hf-${side}`} position={[side * 0.1, 0.67, 0]}>
            <cylinderGeometry args={[0.016, 0.018, 0.4, 12]} />
            <meshStandardMaterial color="#e2ddd0" />
          </mesh>
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={`hr-${i}`} position={[0, 1.39 - i * 0.038, 0.01]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.72, 1]}>
            <torusGeometry args={[0.105 + Math.sin((i / 5) * Math.PI) * 0.025, 0.006, 8, 22]} />
            <meshStandardMaterial color="#e2ddd0" transparent opacity={0.78} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function Hero3DPreview() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-corvant-cyan/25 bg-corvant-bg/90 shadow-cyan-glow sm:h-[500px]">
      <WebGLCanvasWrapper
        cameraPosition={[0, 0.96, 2.55]}
        fov={36}
        localClippingEnabled={false}
        ariaLabel="Animated holographic preview of the human body"
        fallback={
          <div className="flex h-full items-center justify-center p-6 text-center text-xs text-corvant-muted">
            Interactive 3D preview requires WebGL. Enter the Human Atlas for the accessible 2D diagram fallback.
          </div>
        }
      >
        <HeroSilhouetteScene />
      </WebGLCanvasWrapper>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] text-corvant-muted">
        <span className="rounded-full border border-corvant-border bg-corvant-bg/85 px-2.5 py-1 backdrop-blur">
          10-Layer Metric Human Frame (1.72 m)
        </span>
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-300 backdrop-blur">
          Illustrative Procedural Preview
        </span>
      </div>
    </div>
  );
}
