import * as THREE from "three";
import type { Track } from "./robot";

const FACING_VERTEX = /* glsl */ `
  varying float vFacing;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vFacing = dot(normalize(normalMatrix * normalize(position)), normalize(-view.xyz));
    gl_Position = projectionMatrix * view;
  }
`;

/** Geodesic wireframe whose edges bow along the surface; the far side fades so depth is readable. */
export function buildWireframe(track: Track) {
  const group = new THREE.Group();
  const ico = new THREE.IcosahedronGeometry(1, 1);
  const edges = new THREE.EdgesGeometry(ico, 1);
  const source = edges.attributes.position;
  const radius = 0.975;
  const points: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const p = new THREE.Vector3();
  const steps = 8;
  for (let i = 0; i < source.count; i += 2) {
    a.fromBufferAttribute(source, i);
    b.fromBufferAttribute(source, i + 1);
    for (let k = 0; k < steps; k++) {
      for (const t of [k / steps, (k + 1) / steps]) {
        p.lerpVectors(a, b, t).setLength(radius);
        points.push(p.x, p.y, p.z);
      }
    }
  }
  const lines = track(new THREE.BufferGeometry());
  lines.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  group.add(
    new THREE.LineSegments(
      lines,
      track(
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          vertexShader: FACING_VERTEX,
          fragmentShader: /* glsl */ `
            varying float vFacing;
            void main() {
              gl_FragColor = vec4(vec3(0.86, 0.9, 0.96), mix(0.05, 0.2, smoothstep(-0.25, 0.45, vFacing)));
            }
          `,
        }),
      ),
    ),
  );

  const unique = new Map<string, THREE.Vector3>();
  const vertices = ico.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    a.fromBufferAttribute(vertices, i).setLength(radius);
    unique.set(a.toArray().map((n) => n.toFixed(2)).join(), a.clone());
  }
  const steel = track(new THREE.MeshStandardMaterial({ color: 0xe6eaf0, metalness: 0.9, roughness: 0.25 }));
  const orange = track(new THREE.MeshStandardMaterial({ color: 0xff5f00, roughness: 0.4 }));
  const node = track(new THREE.SphereGeometry(0.0125, 12, 10));
  const list = [...unique.values()];
  for (const [material, keep] of [
    [steel, (i: number) => i % 4 !== 0],
    [orange, (i: number) => i % 4 === 0],
  ] as const) {
    const chosen = list.filter((_, i) => keep(i));
    const mesh = new THREE.InstancedMesh(node, material, chosen.length);
    const m = new THREE.Matrix4();
    chosen.forEach((v, i) => mesh.setMatrixAt(i, m.makeTranslation(v)));
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  ico.dispose();
  edges.dispose();
  return group;
}

/** Glass shell: darker far wall, bright rim and studio reflections give the ball its volume. */
export function buildGlass(track: Track, envMap: THREE.Texture) {
  const group = new THREE.Group();
  const sphere = track(new THREE.SphereGeometry(1, 72, 48));

  const inner = new THREE.Mesh(
    sphere,
    track(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        vertexShader: FACING_VERTEX,
        fragmentShader: /* glsl */ `
          varying float vFacing;
          void main() {
            float edge = 1.0 - abs(vFacing);
            vec3 tint = mix(vec3(0.035, 0.05, 0.075), vec3(0.36, 0.44, 0.55), pow(edge, 2.6));
            gl_FragColor = vec4(tint, mix(0.5, 0.78, edge));
          }
        `,
      }),
    ),
  );
  inner.renderOrder = -1;

  const rim = new THREE.Mesh(
    sphere,
    track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: FACING_VERTEX,
        fragmentShader: /* glsl */ `
          varying float vFacing;
          void main() {
            float edge = 1.0 - clamp(vFacing, 0.0, 1.0);
            gl_FragColor = vec4(vec3(0.8, 0.88, 1.0) * (pow(edge, 4.5) * 0.75 + pow(edge, 1.6) * 0.06), 1.0);
          }
        `,
      }),
    ),
  );
  rim.renderOrder = 5;

  // Black body + additive blending leaves only what the glass reflects.
  const reflection = new THREE.Mesh(
    sphere,
    track(
      new THREE.MeshPhysicalMaterial({
        color: 0x000000,
        roughness: 0.04,
        ior: 1.6,
        // Its own envMap, so the reflection can be dimmer than on the arm.
        envMap,
        envMapIntensity: 0.14,
        specularIntensity: 0.6,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  reflection.renderOrder = 6;

  group.add(inner, rim, reflection);
  return group;
}
