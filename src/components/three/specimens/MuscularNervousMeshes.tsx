"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function BicepsBrachiiMesh() {
  return (
    <group name="biceps-brachii-specimen">
      {/* Long & short tendons */}
      <mesh position={[0.032, 0.22, 0]}>
        <cylinderGeometry args={[0.012, 0.016, 0.14, 12]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.45} />
      </mesh>
      <mesh position={[-0.032, 0.21, 0]}>
        <cylinderGeometry args={[0.012, 0.016, 0.13, 12]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.45} />
      </mesh>
      {/* Muscle bellies */}
      <mesh position={[0.022, 0.02, 0]} scale={[0.72, 1.85, 0.72]}>
        <sphereGeometry args={[0.088, 22, 18]} />
        <meshStandardMaterial color="#b94848" roughness={0.48} />
      </mesh>
      <mesh position={[-0.024, 0.01, 0]} scale={[0.68, 1.78, 0.68]}>
        <sphereGeometry args={[0.084, 22, 18]} />
        <meshStandardMaterial color="#c95454" roughness={0.48} />
      </mesh>
      {/* Distal biceps tendon */}
      <mesh position={[0, -0.2, 0.01]}>
        <cylinderGeometry args={[0.02, 0.012, 0.14, 12]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function QuadricepsMesh() {
  return (
    <group name="quadriceps-specimen">
      {[-0.07, 0, 0.07].map((x, i) => (
        <mesh key={`qd-${i}`} position={[x, 0.02, i === 1 ? 0.028 : 0]} scale={[0.72, 2.0, 0.7]}>
          <sphereGeometry args={[0.08, 18, 16]} />
          <meshStandardMaterial color={i === 1 ? "#cc5858" : "#b54848"} roughness={0.48} />
        </mesh>
      ))}
      <mesh position={[0, -0.22, 0.02]}>
        <boxGeometry args={[0.075, 0.12, 0.028]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function DiaphragmMesh() {
  const ref = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.035;
  });

  return (
    <group ref={ref} name="diaphragm-specimen">
      <mesh scale={[1.35, 0.56, 0.92]}>
        <sphereGeometry args={[0.18, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c96565" side={2} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.095, 0]} scale={[1.1, 0.25, 0.75]}>
        <sphereGeometry args={[0.08, 18, 12]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function NeuronMesh() {
  const pulseRef = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!pulseRef.current || prefersReducedMotion()) return;
    const t = (clock.elapsedTime * 0.7) % 1;
    pulseRef.current.position.x = -0.14 + t * 0.42;
  });

  return (
    <group name="neuron-specimen">
      {/* Soma */}
      <mesh position={[-0.24, 0, 0]}>
        <sphereGeometry args={[0.088, 22, 18]} />
        <meshStandardMaterial color="#e6c656" roughness={0.38} />
      </mesh>
      <mesh position={[-0.24, 0, 0.02]}>
        <sphereGeometry args={[0.038, 14, 14]} />
        <meshStandardMaterial color="#854d0e" />
      </mesh>
      {/* Dendrites */}
      {[0.6, 1.3, 2.2, 3.0, 3.8, 4.7, 5.4].map((ang, i) => (
        <mesh
          key={`den-${i}`}
          position={[-0.24 + Math.cos(ang) * 0.13, Math.sin(ang) * 0.13, 0]}
          rotation={[0, 0, ang - Math.PI / 2]}
        >
          <cylinderGeometry args={[0.006, 0.014, 0.12, 8]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}
      {/* Axon core */}
      <mesh position={[0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.56, 12]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>
      {/* Myelin sheaths with Nodes of Ranvier */}
      {[-0.08, 0.06, 0.2].map((x, i) => (
        <mesh key={`my-${i}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.034, 0.075, 10, 14]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.85} roughness={0.28} />
        </mesh>
      ))}
      {/* Traveling action potential pulse */}
      <group ref={pulseRef} position={[-0.14, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.042, 14, 14]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
        </mesh>
      </group>
      {/* Axon terminals */}
      {[-0.06, 0, 0.06].map((y, i) => (
        <mesh key={`term-${i}`} position={[0.34, y, 0]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

export function SpinalCordMesh() {
  return (
    <group name="spinal-cord-specimen">
      <mesh>
        <cylinderGeometry args={[0.085, 0.085, 0.44, 24]} />
        <meshStandardMaterial color="#f5e6b3" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.222, 0]} scale={[1.3, 0.1, 0.72]}>
        <boxGeometry args={[0.085, 0.08, 0.08]} />
        <meshStandardMaterial color="#b48a4e" />
      </mesh>
    </group>
  );
}
