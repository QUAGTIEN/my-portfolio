import * as THREE from "three";
import type { PartSource } from "./robot";

type Track = <T extends { dispose: () => void }>(resource: T) => T;

/** Millimetres -> ball radius (1), plus how many copies and what is printed on top. */
const COMPONENTS: { name: string; scale: number; count: number; label?: [string, string] }[] = [
  { name: "board_ai", scale: 0.0138, count: 1 },
  { name: "board_esp", scale: 0.0142, count: 1 },
  { name: "board_mcu", scale: 0.0138, count: 1 },
  { name: "board_sensor", scale: 0.0165, count: 2 },
  { name: "esp32", scale: 0.018, count: 2, label: ["ESP32", "WROOM-32"] },
  { name: "lqfp100", scale: 0.024, count: 2, label: ["STM32F4", "07VGT6"] },
  { name: "bga", scale: 0.023, count: 2, label: ["NPU", "INT8 · 4 TOPS"] },
  { name: "lqfp64", scale: 0.027, count: 3, label: ["STM32F1", "03RBT6"] },
  { name: "lqfp48", scale: 0.028, count: 2, label: ["GD32", "F303"] },
  { name: "tqfp32", scale: 0.028, count: 3, label: ["ATMEGA", "328P-AU"] },
  { name: "qfn48", scale: 0.03, count: 3, label: ["ESP32", "S3"] },
  { name: "dip28", scale: 0.0125, count: 2 },
  { name: "dip16", scale: 0.015, count: 2 },
  { name: "dip8", scale: 0.018, count: 3 },
  { name: "soic16", scale: 0.022, count: 2 },
  { name: "soic8", scale: 0.026, count: 3 },
  { name: "to220", scale: 0.012, count: 2 },
  { name: "capbig", scale: 0.018, count: 2 },
  { name: "capmid", scale: 0.018, count: 3 },
  { name: "capsmd", scale: 0.018, count: 3 },
  { name: "tant", scale: 0.024, count: 4 },
  { name: "res", scale: 0.02, count: 6 },
  { name: "diode", scale: 0.018, count: 3 },
  { name: "led", scale: 0.015, count: 3 },
  { name: "xtal", scale: 0.018, count: 3 },
  { name: "header", scale: 0.015, count: 2 },
  { name: "jst", scale: 0.015, count: 2 },
  { name: "term", scale: 0.013, count: 1 },
  { name: "relay", scale: 0.013, count: 1 },
  { name: "pot", scale: 0.014, count: 1 },
  { name: "buzzer", scale: 0.015, count: 1 },
];

/** Deterministic random, so the pile looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Item = {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  axis: THREE.Vector3;
  scale: number;
  phase: number;
  radius: number;
};

/** Laser marking on the chip package. */
function markingTexture([name, sub]: [string, string]) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "600 25px Arial, sans-serif";
    ctx.fillText(name, 64, 60, 112);
    ctx.font = "400 17px Arial, sans-serif";
    ctx.fillText(sub, 64, 84, 112);
    ctx.beginPath();
    ctx.arc(18, 112, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

/** Jumbled, separate components floating inside the ball. */
export function buildComponents(parts: Map<string, PartSource>, track: Track) {
  const group = new THREE.Group();
  const random = seeded(20);
  const plastic = track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, envMapIntensity: 1.5 }));
  const metal = track(
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.28, envMapIntensity: 1.5 }),
  );
  const plane = track(new THREE.PlaneGeometry(1, 1));
  const placed: Item[] = [];
  const updates: ((t: number) => void)[] = [];

  for (const { name, scale, count, label } of COMPONENTS) {
    const source = parts.get(name);
    if (!source?.length) continue;
    const box = new THREE.Box3();
    for (const { geometry, matrix } of source) {
      geometry.computeBoundingBox();
      if (geometry.boundingBox) box.union(geometry.boundingBox.clone().applyMatrix4(matrix));
    }
    const size = box.getSize(new THREE.Vector3());
    const reach = (size.length() / 2) * scale;

    const items: Item[] = [];
    for (let i = 0; i < count; i++) {
      // Keep the freest of many random spots: an even but irregular pile.
      let best: THREE.Vector3 | null = null;
      let bestGap = -Infinity;
      const limit = Math.max(0.05, 0.93 - reach);
      for (let k = 0; k < 240; k++) {
        const p = new THREE.Vector3(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1);
        if (p.lengthSq() > 1) continue;
        p.multiplyScalar(limit);
        let gap = 0.12;
        for (const q of placed) gap = Math.min(gap, p.distanceTo(q.position) - (reach + q.radius) * 0.72);
        if (gap > bestGap) {
          bestGap = gap;
          best = p;
        }
      }
      const item: Item = {
        position: best ?? new THREE.Vector3(),
        quaternion: new THREE.Quaternion()
          .set(random() - 0.5, random() - 0.5, random() - 0.5, random() - 0.5)
          .normalize(),
        axis: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(),
        scale,
        phase: random() * Math.PI * 2,
        radius: reach,
      };
      placed.push(item);
      items.push(item);
    }

    const layers = source.map(({ geometry, matrix, metal: isMetal }) => ({
      mesh: new THREE.InstancedMesh(geometry, isMetal ? metal : plastic, count),
      matrix,
    }));
    if (label) {
      const texture = track(markingTexture(label));
      const material = track(
        new THREE.MeshStandardMaterial({
          alphaMap: texture,
          transparent: true,
          opacity: 0.8,
          color: 0xd5d9de,
          roughness: 0.7,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
      );
      const side = Math.min(size.x, size.y) * 0.68;
      layers.push({
        mesh: new THREE.InstancedMesh(plane, material, count),
        matrix: new THREE.Matrix4()
          .makeScale(side, side, 1)
          .setPosition(0, name === "esp32" ? -size.y * 0.12 : 0, size.z / 2 + 0.03),
      });
    }
    for (const { mesh } of layers) {
      mesh.frustumCulled = false;
      group.add(mesh);
    }

    const m = new THREE.Matrix4();
    const out = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    updates.push((t) => {
      items.forEach((item, i) => {
        q.setFromAxisAngle(item.axis, Math.sin(t * 0.35 + item.phase) * 0.16).multiply(item.quaternion);
        p.copy(item.position).addScaledVector(item.axis, Math.sin(t * 0.5 + item.phase) * 0.012);
        m.compose(p, q, s.setScalar(item.scale));
        for (const layer of layers) layer.mesh.setMatrixAt(i, out.multiplyMatrices(m, layer.matrix));
      });
      for (const layer of layers) layer.mesh.instanceMatrix.needsUpdate = true;
    });
  }

  return {
    group,
    update: (t: number) => updates.forEach((run) => run(t)),
  };
}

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
              gl_FragColor = vec4(vec3(0.86, 0.9, 0.96), mix(0.1, 0.62, smoothstep(-0.25, 0.45, vFacing)));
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
  const node = track(new THREE.SphereGeometry(0.017, 12, 10));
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
export function buildGlass(track: Track) {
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
        envMapIntensity: 1.1,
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
