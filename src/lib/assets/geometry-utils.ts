import * as THREE from "three";

/**
 * Shared procedural anatomical geometry builders and material helpers.
 * Ensures consistent orientation, smooth normals, and non-destructive highlight colors.
 */

export function createSmoothTubeGeometry(
  points: Array<[number, number, number]>,
  radius: number,
  tubularSegments = 24,
  radialSegments = 12
): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
}

export function createLatheProfileGeometry(
  profile: Array<[number, number]>,
  segments = 24
): THREE.LatheGeometry {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

export function getEffectiveMaterialProps(options: {
  baseColor: string;
  opacity: number;
  selected?: boolean;
  hovered?: boolean;
  layerHighlighted?: boolean;
  clippingPlanes?: THREE.Plane[];
  roughness?: number;
  metalness?: number;
}) {
  const {
    baseColor,
    opacity,
    selected = false,
    hovered = false,
    layerHighlighted = false,
    clippingPlanes,
    roughness = 0.52,
    metalness = 0.08,
  } = options;

  let emissive = "#000000";
  let emissiveIntensity = 0;

  if (selected) {
    emissive = "#22d3ee";
    emissiveIntensity = 0.55;
  } else if (hovered) {
    emissive = "#14b8a6";
    emissiveIntensity = 0.35;
  } else if (layerHighlighted) {
    emissive = "#22d3ee";
    emissiveIntensity = 0.22;
  }

  return {
    color: selected ? "#67e8f9" : baseColor,
    opacity: Math.max(0.04, Math.min(1, opacity)),
    transparent: opacity < 0.99,
    depthWrite: opacity >= 0.65,
    emissive,
    emissiveIntensity,
    roughness,
    metalness,
    clippingPlanes: clippingPlanes && clippingPlanes.length > 0 ? clippingPlanes : undefined,
    side: clippingPlanes && clippingPlanes.length > 0 ? THREE.DoubleSide : THREE.FrontSide,
  };
}
