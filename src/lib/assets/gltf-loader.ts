import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export interface LoadedGLTFEntry {
  gltf: GLTF;
  lastAccessed: number;
  byteEstimate: number;
}

const MAX_CACHE_ENTRIES = 20;
const gltfCache = new Map<string, LoadedGLTFEntry>();
const pendingLoads = new Map<string, Promise<GLTF>>();

let sharedLoader: GLTFLoader | null = null;
let sharedDracoLoader: DRACOLoader | null = null;

function getGLTFLoader(): GLTFLoader | null {
  if (typeof window === "undefined") return null;
  if (!sharedLoader) {
    sharedLoader = new GLTFLoader();
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath("/draco/");
    sharedDracoLoader.preload();
    sharedLoader.setDRACOLoader(sharedDracoLoader);
  }
  return sharedLoader;
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => disposeMaterial(m));
      } else {
        disposeMaterial(mesh.material);
      }
    }
  });
}

function disposeMaterial(material: THREE.Material): void {
  const mat = material as THREE.MeshStandardMaterial;
  if (mat.map) mat.map.dispose();
  if (mat.normalMap) mat.normalMap.dispose();
  if (mat.roughnessMap) mat.roughnessMap.dispose();
  if (mat.metalnessMap) mat.metalnessMap.dispose();
  if (mat.emissiveMap) mat.emissiveMap.dispose();
  material.dispose();
}

function evictLRU(): void {
  if (gltfCache.size <= MAX_CACHE_ENTRIES) return;
  let oldestKey: string | null = null;
  let oldestTime = Infinity;
  for (const [key, entry] of gltfCache.entries()) {
    if (entry.lastAccessed < oldestTime) {
      oldestTime = entry.lastAccessed;
      oldestKey = key;
    }
  }
  if (oldestKey) {
    const entry = gltfCache.get(oldestKey);
    if (entry) {
      disposeObject3D(entry.gltf.scene);
    }
    gltfCache.delete(oldestKey);
  }
}

export async function loadGLTFAsset(
  url: string,
  onProgress?: (percent: number) => void
): Promise<GLTF | null> {
  const loader = getGLTFLoader();
  if (!loader) return null;

  const cached = gltfCache.get(url);
  if (cached) {
    cached.lastAccessed = Date.now();
    onProgress?.(100);
    return cached.gltf;
  }

  const inflight = pendingLoads.get(url);
  if (inflight) return inflight;

  const promise = new Promise<GLTF>((resolve, reject) => {
    loader.load(
      url,
      (gltf) => {
        gltfCache.set(url, {
          gltf,
          lastAccessed: Date.now(),
          byteEstimate: 0,
        });
        evictLRU();
        pendingLoads.delete(url);
        onProgress?.(100);
        resolve(gltf);
      },
      (event) => {
        if (event.total > 0) {
          onProgress?.(Math.min(99, Math.round((event.loaded / event.total) * 100)));
        }
      },
      (error) => {
        pendingLoads.delete(url);
        reject(error);
      }
    );
  });

  pendingLoads.set(url, promise);
  try {
    return await promise;
  } catch {
    return null;
  }
}

export function clearGLTFCache(): void {
  for (const entry of gltfCache.values()) {
    disposeObject3D(entry.gltf.scene);
  }
  gltfCache.clear();
  pendingLoads.clear();
}

export function getGLTFCacheStats(): { count: number; urls: string[] } {
  return {
    count: gltfCache.size,
    urls: Array.from(gltfCache.keys()),
  };
}
