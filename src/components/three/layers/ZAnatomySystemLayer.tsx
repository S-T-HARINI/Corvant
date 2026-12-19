"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { loadGLTFAsset } from "@/lib/assets/gltf-loader";
import {
  getSharedZAnatomyTransform,
  getZAnatomyObjectName,
  type ZAnatomyTransform,
} from "@/lib/assets/zanatomy-alignment";
import { matchZAnatomyToSpecimenId } from "@/lib/assets/zanatomy-mapper";

export type RealisticSystemStyle =
  | "skeletal"
  | "joints"
  | "muscular"
  | "nervous"
  | "cardiovascular"
  | "visceral"
  | "lymphatic";

interface ManagedMeshRecord {
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseEmissive: THREE.Color;
  baseRoughness: number;
  baseMetalness: number;
  zaName: string;
  specimenId: string | null;
}

export interface ZAnatomySystemLayerProps {
  url: string;
  styleKey: RealisticSystemStyle;
  visible: boolean;
  opacity: number;
  highlighted: boolean;
  selectedStructureId: string | null;
  selectedMeshName: string | null;
  hoveredMeshName: string | null;
  isolatedStructureId: string | null;
  isolatedMeshName: string | null;
  clippingPlanes: THREE.Plane[];
  explodeOffset: [number, number, number];
  onSelect: (specimenId: string | null, meshName: string) => void;
  onHover: (specimenId: string | null, meshName: string | null) => void;
  onLoadState?: (key: string, loaded: boolean) => void;
  fallback?: React.ReactNode;
}

function tuneMaterialForSystem(
  src: THREE.MeshStandardMaterial,
  styleKey: RealisticSystemStyle,
  zaName: string
): {
  color: THREE.Color;
  roughness: number;
  metalness: number;
} {
  const lower = zaName.toLowerCase();
  const base = src.color ? src.color.clone() : new THREE.Color("#cbd5e1");

  switch (styleKey) {
    case "skeletal":
      return {
        color: base.clone().lerp(new THREE.Color("#e8e0cc"), 0.55),
        roughness: 0.52,
        metalness: 0.04,
      };
    case "joints":
      return {
        color: base.clone().lerp(new THREE.Color("#9bd5ea"), 0.45),
        roughness: 0.34,
        metalness: 0.06,
      };
    case "muscular":
      return {
        color: lower.includes("fascia") || lower.includes("aponeurosis") || lower.includes("retinaculum")
          ? new THREE.Color("#b5bec8")
          : base.clone().lerp(new THREE.Color("#a8383b"), 0.52),
        roughness: 0.46,
        metalness: 0.05,
      };
    case "nervous":
      return {
        color:
          lower.includes("ventricle") || lower.includes("arachnoid") || lower.includes("dura")
            ? new THREE.Color("#d9c8a0")
            : lower.includes("brain") || lower.includes("gyrus") || lower.includes("cerebr") || lower.includes("cerebell") || lower.includes("cortex") || lower.includes("lobe")
            ? base.clone().lerp(new THREE.Color("#dfbf96"), 0.4)
            : new THREE.Color("#f0d365"),
        roughness: 0.38,
        metalness: 0.05,
      };
    case "cardiovascular": {
      const isVein =
        /\bvein\b|\bvena\b|\bvenous\b|\bsinus\b|\bjugular\b|\bsaphenous\b|\bcephalic\b|\bbasilic\b|\bhepatic portal\b/.test(
          lower
        );
      return {
        color: isVein ? new THREE.Color("#3b82f6") : new THREE.Color("#dc3545"),
        roughness: 0.28,
        metalness: 0.08,
      };
    }
    case "lymphatic":
      return {
        color: base.clone().lerp(new THREE.Color("#4ea876"), 0.6),
        roughness: 0.42,
        metalness: 0.04,
      };
    case "visceral":
    default: {
      if (lower.includes("lung") || lower.includes("pulmonary")) {
        return { color: new THREE.Color("#d28b8f"), roughness: 0.42, metalness: 0.03 };
      }
      if (lower.includes("liver")) {
        return { color: new THREE.Color("#7f3f2c"), roughness: 0.32, metalness: 0.06 };
      }
      if (lower.includes("kidney")) {
        return { color: new THREE.Color("#8b4a56"), roughness: 0.36, metalness: 0.05 };
      }
      if (lower.includes("trachea") || lower.includes("bronch") || lower.includes("larynx")) {
        return { color: new THREE.Color("#a8c8df"), roughness: 0.4, metalness: 0.04 };
      }
      return {
        color: base.clone().lerp(new THREE.Color("#c88462"), 0.28),
        roughness: 0.38,
        metalness: 0.04,
      };
    }
  }
}

export const ZAnatomySystemLayer = React.memo(function ZAnatomySystemLayer({
  url,
  styleKey,
  visible,
  opacity,
  highlighted,
  selectedStructureId,
  selectedMeshName,
  hoveredMeshName,
  isolatedStructureId,
  isolatedMeshName,
  clippingPlanes,
  explodeOffset,
  onSelect,
  onHover,
  onLoadState,
  fallback = null,
}: ZAnatomySystemLayerProps) {
  const [sceneRoot, setSceneRoot] = useState<THREE.Group | null>(null);
  const [transform, setTransform] = useState<ZAnatomyTransform | null>(null);
  const [failed, setFailed] = useState(false);
  const recordsRef = useRef<ManagedMeshRecord[]>([]);

  useEffect(() => {
    let active = true;
    onLoadState?.(styleKey, false);

    Promise.all([loadGLTFAsset(url), getSharedZAnatomyTransform()]).then(
      ([gltf, sharedTransform]) => {
        if (!active) return;
        if (!gltf) {
          setFailed(true);
          onLoadState?.(styleKey, true);
          return;
        }

        // Clone scene graph so each layer holds independent materials & visibility
        const cloned = gltf.scene.clone(true);
        const records: ManagedMeshRecord[] = [];

        cloned.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const zaName = getZAnatomyObjectName(obj);
          const specimenId = matchZAnatomyToSpecimenId(zaName);

          const srcMat = Array.isArray(obj.material)
            ? (obj.material[0] as THREE.MeshStandardMaterial)
            : (obj.material as THREE.MeshStandardMaterial);

          const tuned = tuneMaterialForSystem(srcMat, styleKey, zaName);
          const mat = new THREE.MeshStandardMaterial({
            color: tuned.color,
            roughness: tuned.roughness,
            metalness: tuned.metalness,
            transparent: false,
            opacity: 1,
            side: THREE.DoubleSide,
          });

          obj.material = mat;
          obj.castShadow = styleKey === "skeletal" || styleKey === "muscular";
          obj.receiveShadow = true;
          obj.userData = {
            ...obj.userData,
            za_name: zaName,
            specimen_id: specimenId,
          };

          records.push({
            mesh: obj,
            material: mat,
            baseColor: tuned.color.clone(),
            baseEmissive: new THREE.Color("#000000"),
            baseRoughness: tuned.roughness,
            baseMetalness: tuned.metalness,
            zaName,
            specimenId,
          });
        });

        recordsRef.current = records;
        setTransform(sharedTransform);
        setSceneRoot(cloned);
        onLoadState?.(styleKey, true);
      }
    );

    return () => {
      active = false;
      recordsRef.current.forEach((rec) => rec.material.dispose());
      recordsRef.current = [];
    };
  }, [url, styleKey, onLoadState]);

  // Apply reactive visibility, opacity, isolation, highlighting, and clipping planes
  useEffect(() => {
    const records = recordsRef.current;
    if (!records.length) return;

    const hasClipping = clippingPlanes.length > 0;
    const isIsolatedMode = Boolean(isolatedMeshName || isolatedStructureId);

    for (const rec of records) {
      const isMeshSelected =
        (selectedMeshName && rec.zaName === selectedMeshName) ||
        (!selectedMeshName && selectedStructureId && rec.specimenId === selectedStructureId);
      const isMeshHovered = hoveredMeshName !== null && rec.zaName === hoveredMeshName;

      let meshVisible = visible;
      if (isIsolatedMode) {
        if (isolatedMeshName) {
          meshVisible = rec.zaName === isolatedMeshName;
        } else if (isolatedStructureId) {
          meshVisible = rec.specimenId === isolatedStructureId;
        }
      }

      rec.mesh.visible = meshVisible;
      if (!meshVisible) continue;

      const effectiveOpacity = isIsolatedMode ? 1.0 : opacity;
      const mat = rec.material;
      mat.opacity = Math.max(0.04, Math.min(1, effectiveOpacity));
      mat.transparent = effectiveOpacity < 0.99;
      mat.depthWrite = effectiveOpacity >= 0.55;
      mat.clippingPlanes = hasClipping ? clippingPlanes : null;

      if (isMeshSelected) {
        mat.color.set("#67e8f9");
        mat.emissive.set("#22d3ee");
        mat.emissiveIntensity = 0.6;
      } else if (isMeshHovered) {
        mat.color.copy(rec.baseColor).lerp(new THREE.Color("#67e8f9"), 0.35);
        mat.emissive.set("#14b8a6");
        mat.emissiveIntensity = 0.38;
      } else if (highlighted) {
        mat.color.copy(rec.baseColor);
        mat.emissive.set("#22d3ee");
        mat.emissiveIntensity = 0.2;
      } else {
        mat.color.copy(rec.baseColor);
        mat.emissive.copy(rec.baseEmissive);
        mat.emissiveIntensity = 0;
      }
      mat.needsUpdate = true;
    }
  }, [
    sceneRoot,
    visible,
    opacity,
    highlighted,
    selectedStructureId,
    selectedMeshName,
    hoveredMeshName,
    isolatedStructureId,
    isolatedMeshName,
    clippingPlanes,
  ]);

  const memoizedGroupProps = useMemo(
    () => ({
      onClick: (e: { stopPropagation: () => void; object: THREE.Object3D }) => {
        if (!visible) return;
        e.stopPropagation();
        const zaName = getZAnatomyObjectName(e.object);
        const specId =
          ((e.object.userData as { specimen_id?: string | null })?.specimen_id) ??
          matchZAnatomyToSpecimenId(zaName);
        onSelect(specId, zaName);
      },
      onPointerOver: (e: { stopPropagation: () => void; object: THREE.Object3D }) => {
        if (!visible) return;
        e.stopPropagation();
        const zaName = getZAnatomyObjectName(e.object);
        const specId =
          ((e.object.userData as { specimen_id?: string | null })?.specimen_id) ??
          matchZAnatomyToSpecimenId(zaName);
        onHover(specId, zaName);
      },
      onPointerOut: (e: { stopPropagation: () => void }) => {
        e.stopPropagation();
        onHover(null, null);
      },
    }),
    [visible, onSelect, onHover]
  );

  if (failed) {
    return <>{fallback}</>;
  }

  if (!sceneRoot || !transform) return null;

  return (
    <group
      name={`zanatomy-layer-${styleKey}`}
      position={explodeOffset}
      {...memoizedGroupProps}
    >
      <group scale={transform.scale} position={transform.offset}>
        <primitive object={sceneRoot} />
      </group>
    </group>
  );
});
