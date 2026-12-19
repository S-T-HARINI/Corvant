import * as THREE from "three";
import { loadGLTFAsset } from "./gltf-loader";
import { HUMAN_HEIGHT_M } from "./coordinate-system";
import { ZANATOMY_MODEL_URLS } from "./zanatomy-mapper";

export interface ZAnatomyTransform {
  scale: number;
  offset: [number, number, number];
}

let cachedTransformPromise: Promise<ZAnatomyTransform> | null = null;

/**
 * Computes ONE shared normalization transform from `skeletal.glb` so ALL 7
 * Z-Anatomy system GLBs (skeletal, joints, muscular, nervous, cardiovascular,
 * visceral, lymphatic) share identical millimeter-accurate alignment in CORVANT's
 * 1.72 m Y-up metric coordinate space (feet at y=0, centered at x=0, z=0).
 */
export function getSharedZAnatomyTransform(): Promise<ZAnatomyTransform> {
  if (cachedTransformPromise) return cachedTransformPromise;

  cachedTransformPromise = (async () => {
    const gltf = await loadGLTFAsset(ZANATOMY_MODEL_URLS.skeletal);
    if (!gltf) {
      return { scale: 1, offset: [0, 0, 0] };
    }

    gltf.scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const rawHeight = Math.max(0.001, size.y);
    const scale = HUMAN_HEIGHT_M / rawHeight;

    // Place center X/Z at origin and bottom of feet at y = 0
    const offset: [number, number, number] = [
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale,
    ];

    return { scale, offset };
  })();

  return cachedTransformPromise;
}

/**
 * Extracts the exact anatomical identity stored in Z-Anatomy's glTF `extras.za_name`,
 * walking up parent nodes when needed.
 */
export function getZAnatomyObjectName(obj: THREE.Object3D): string {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    const extraName = (curr.userData as { za_name?: string } | undefined)?.za_name;
    if (typeof extraName === "string" && extraName.trim().length > 0) {
      return extraName.trim();
    }
    if (curr.name && curr.name !== "Scene" && !/^mesh_\d+$/i.test(curr.name)) {
      return curr.name.trim();
    }
    curr = curr.parent;
  }
  return obj.name || "Anatomical Structure";
}
