import { Vector3 } from "three";

/**
 * Converts latitude/longitude to a position on a sphere of given radius.
 * Convention: x-axis negated so that longitude increases eastward when
 * viewed from the standard camera position (matches world-map orientation).
 */
export function latLonToVec3(lat: number, lon: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new Vector3(x, y, z);
}

/**
 * Builds a great-circle-ish arc between two points on the sphere, lifted
 * outward from the surface. Lift scales with flow weight so heavier flows
 * read as more prominent arcs.
 */
export function buildArcPoints(
  start: Vector3,
  end: Vector3,
  radius: number,
  weight: number,
  segments = 64
): Vector3[] {
  const points: Vector3[] = [];
  const liftFactor = 0.15 + (weight / 10) * 0.35; // weight 1-10 -> 0.185-0.5

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = new Vector3().lerpVectors(start, end, t);
    // Lift outward along the normal, peaking at the midpoint (sin curve)
    const lift = Math.sin(t * Math.PI) * radius * liftFactor;
    point.normalize().multiplyScalar(radius + lift);
    points.push(point);
  }
  return points;
}
