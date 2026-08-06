import * as THREE from 'three';

export const laserLinkVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const laserLinkFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;

  void main() {
    float pulse = sin((vUv.x * 12.0 - time * 4.0));
    pulse = smoothstep(0.4, 0.95, pulse);

    vec3 laserColor = mix(vec3(0.0, 0.9, 1.0), vec3(1.0, 0.3, 0.9), pulse);
    float alpha = 0.4 + pulse * 0.6;

    gl_FragColor = vec4(laserColor, alpha);
  }
`;
