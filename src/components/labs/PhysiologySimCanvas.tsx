"use client";

import React from "react";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { CameraController } from "@/components/three/CameraController";
import {
  BloodCirculationSimScene,
  BreathingMechanicsSimScene,
  CardiacCycleSimScene,
  KidneyFiltrationSimScene,
  MuscleContractionSimScene,
  NeuralImpulseSimScene,
} from "@/components/three/simulations/PhysiologyScenes";
import type { PhysiologySimulation } from "@/types/simulation";

export function PhysiologySimCanvas({
  sceneKey,
  progress,
}: {
  sceneKey: PhysiologySimulation["sceneKey"];
  progress: number;
}) {
  return (
    <WebGLCanvasWrapper
      cameraPosition={[0, 0.16, 1.05]}
      fov={42}
      localClippingEnabled={false}
      ariaLabel={`3D physiology simulation: ${sceneKey}`}
    >
      <LightingRig showFloor={false} />
      <CameraController
        desiredPosition={[0, 0.16, 1.05]}
        desiredTarget={[0, 0, 0]}
        revision={sceneKey.length}
        minDistance={0.4}
        maxDistance={2.8}
      />
      {sceneKey === "cardiac_cycle" && <CardiacCycleSimScene progress={progress} />}
      {sceneKey === "breathing_mechanics" && <BreathingMechanicsSimScene progress={progress} />}
      {sceneKey === "muscle_contraction" && <MuscleContractionSimScene progress={progress} />}
      {sceneKey === "neural_impulse" && <NeuralImpulseSimScene progress={progress} />}
      {sceneKey === "blood_circulation" && <BloodCirculationSimScene progress={progress} />}
      {sceneKey === "kidney_filtration" && <KidneyFiltrationSimScene progress={progress} />}
    </WebGLCanvasWrapper>
  );
}
