import * as THREE from 'three';

export const failureVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const failureFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  uniform bool isFailed;

  void main() {
    if (isFailed) {
      float blink = sin(time * 10.0) * 0.5 + 0.5;
      vec3 col = mix(vec3(1.0, 0.1, 0.1), vec3(0.3, 0.0, 0.0), blink);
      gl_FragColor = vec4(col, 0.9);
    } else {
      gl_FragColor = vec4(0.0, 0.8, 1.0, 0.8);
    }
  }
`;
