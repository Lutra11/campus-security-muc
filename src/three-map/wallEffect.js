import * as THREE from "three";
import { toXY } from "./projection";

/**
 * 立体流光围墙（替代 Cesium WallDiffuseMaterialProperty）。
 *
 * 竖直方向渐隐 + 环向扫描流光，additive 混合在大屏上有很强的科技感。
 * mesh.userData.update(t) 由引擎每帧调用驱动动画。
 */
export function createGlowWall(
  ring,
  { height = 15, color = 0x00ff00, opacity = 0.4, speed = 1.2 } = {}
) {
  // ring: [[lon, lat], ...]
  const pts = ring.map(([lon, lat]) => toXY(lon, lat));
  const n = pts.length;

  const positions = [];
  const uvs = [];
  for (let i = 0; i < n; i++) {
    positions.push(pts[i].x, 0, pts[i].z);
    positions.push(pts[i].x, height, pts[i].z);
    uvs.push(i / n, 0, i / n, 1);
  }
  const indices = [];
  for (let i = 0; i < n; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = ((i + 1) % n) * 2;
    const d = ((i + 1) % n) * 2 + 1;
    indices.push(a, b, c, b, d, c);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uSpeed: { value: speed },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uSpeed;
      varying vec2 vUv;
      void main() {
        float scan = 0.5 + 0.5 * sin((vUv.x * 240.0 - uTime * uSpeed) * 3.14159);
        float grad = smoothstep(1.0, 0.05, vUv.y);
        gl_FragColor = vec4(uColor, uOpacity * grad * (0.35 + 0.65 * scan));
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.userData.update = (t) => {
    material.uniforms.uTime.value = t;
  };
  return mesh;
}
