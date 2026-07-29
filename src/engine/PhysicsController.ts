import * as THREE from 'three';

export interface OrbitalPositionOptions {
  radiusX: number;
  radiusY: number;
  inclinationDeg: number; // e.g. 51.6° for ISS
  angleRad: number;
  center?: THREE.Vector3;
}

export class PhysicsController {
  /**
   * Calculates 3D orbital position given semi-major radii and inclination angle
   */
  public static calculateOrbitalPosition(options: OrbitalPositionOptions): THREE.Vector3 {
    const { radiusX, radiusY, inclinationDeg, angleRad, center = new THREE.Vector3(0, 0, 0) } = options;

    // 1. Orbital position in un-inclined 2D orbital plane (XY)
    const localPos = new THREE.Vector3(
      Math.cos(angleRad) * radiusX,
      Math.sin(angleRad) * radiusY,
      0
    );

    // 2. Apply 3D inclination matrix rotation around Z/X axes
    const euler = new THREE.Euler(0, 0, THREE.MathUtils.degToRad(-inclinationDeg), 'XYZ');
    localPos.applyEuler(euler);

    return localPos.add(center);
  }

  /**
   * Determines if target point lies within Earth's shadow cone behind Earth (relative to Sun light direction)
   */
  public static isInEarthShadow(
    point: THREE.Vector3,
    earthCenter: THREE.Vector3,
    sunPosition: THREE.Vector3,
    earthRadius: number
  ): boolean {
    const sunToEarth = new THREE.Vector3().subVectors(earthCenter, sunPosition).normalize();
    const earthToPoint = new THREE.Vector3().subVectors(point, earthCenter);
    const dot = earthToPoint.dot(sunToEarth);

    if (dot <= 0) return false; // In front of Earth facing Sun

    const perpDistance = earthToPoint.clone().sub(sunToEarth.clone().multiplyScalar(dot)).length();
    return perpDistance < earthRadius * 1.05;
  }
}
