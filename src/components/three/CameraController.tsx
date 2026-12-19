"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export interface CameraControllerProps {
  desiredPosition: [number, number, number];
  desiredTarget: [number, number, number];
  revision: number;
  minDistance?: number;
  maxDistance?: number;
  enablePan?: boolean;
  autoRotate?: boolean;
}

export function CameraController({
  desiredPosition,
  desiredTarget,
  revision,
  minDistance = 0.25,
  maxDistance = 6.5,
  enablePan = true,
  autoRotate = false,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const animatingRef = useRef(false);
  const targetPosVec = useRef(new THREE.Vector3(...desiredPosition));
  const targetLookVec = useRef(new THREE.Vector3(...desiredTarget));

  useEffect(() => {
    targetPosVec.current.set(...desiredPosition);
    targetLookVec.current.set(...desiredTarget);

    if (prefersReducedMotion()) {
      camera.position.copy(targetPosVec.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(targetLookVec.current);
        controlsRef.current.update();
      }
      animatingRef.current = false;
    } else {
      animatingRef.current = true;
    }
  }, [desiredPosition, desiredTarget, revision, camera]);

  useFrame((_, delta) => {
    if (!animatingRef.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-Math.min(delta, 0.05) * 7.5);
    camera.position.lerp(targetPosVec.current, step);
    controlsRef.current.target.lerp(targetLookVec.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPosVec.current) < 0.008 &&
      controlsRef.current.target.distanceTo(targetLookVec.current) < 0.008
    ) {
      camera.position.copy(targetPosVec.current);
      controlsRef.current.target.copy(targetLookVec.current);
      controlsRef.current.update();
      animatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={enablePan}
      enableZoom
      enableRotate
      autoRotate={autoRotate && !prefersReducedMotion()}
      autoRotateSpeed={0.55}
      minDistance={minDistance}
      maxDistance={maxDistance}
      minPolarAngle={0.06}
      maxPolarAngle={Math.PI - 0.06}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}
