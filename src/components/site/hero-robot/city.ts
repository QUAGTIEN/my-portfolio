import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { PartSource, Track } from "./robot";

/**
 * Smart city inside the ball: streets and towers on top, the real electronics
 * that run it on a deck below. Z is up, the ball has radius 1.
 */

const GROUND = -0.2;
const DECK = -0.5;
const CITY_RADIUS = 0.84;
const DECK_RADIUS = 0.74;
/** Distance between streets and size of a city block. */
const PITCH = 0.205;
const BLOCK = 0.15;
/** Cars stay inside this circle. */
const TRAFFIC_RADIUS = 0.74;
/** Size of one window cell; a facade tile holds 8 x 16 of them. */
const CELL = 0.0165;
const HUB_HEIGHT = GROUND + 0.63;

const UPRIGHT = Math.PI / 2; // three.js cylinders point along Y

/** Deterministic random, so the skyline is the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const FACADES = [
  { wall: "#2b333d", dark: "#222b35", lit: ["#ffd9a0", "#ffc27a", "#fff0d6"], rate: 0.3 },
  { wall: "#1d252e", dark: "#16202a", lit: ["#bfe6f5", "#e8f6ff", "#ffd9a0"], rate: 0.34 },
  { wall: "#39414b", dark: "#222b35", lit: ["#ffcf94", "#ffe7c4"], rate: 0.22 },
];

function facadeMaterial({ wall, dark, lit, rate }: (typeof FACADES)[number], random: () => number, track: Track) {
  const cells = Array.from({ length: 128 }, () => (random() < rate ? lit[Math.floor(random() * lit.length)] : null));
  const paint = (glow: boolean) => {
    const texture = track(
      canvasTexture(256, 512, (ctx) => {
        ctx.fillStyle = glow ? "black" : wall;
        ctx.fillRect(0, 0, 256, 512);
        cells.forEach((color, i) => {
          if (glow && !color) return;
          ctx.fillStyle = color ?? dark;
          ctx.fillRect((i % 8) * 32 + 6, Math.floor(i / 8) * 32 + 7, 20, 17);
        });
      }),
    );
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    return texture;
  };
  return track(
    new THREE.MeshStandardMaterial({
      map: paint(false),
      emissiveMap: paint(true),
      emissive: 0xffffff,
      emissiveIntensity: 0.8,
      // Matte enough that the orange side light does not flash across whole streets.
      roughness: 0.75,
      metalness: 0.05,
    }),
  );
}

/** Round circuit board: asphalt streets with copper lane marks, gold pads around the edge. */
function groundTexture() {
  return canvasTexture(2048, 2048, (ctx) => {
    const px = (v: number) => (v / CITY_RADIUS) * 1024;
    ctx.translate(1024, 1024);
    ctx.fillStyle = "#0c2b30";
    ctx.fillRect(-1024, -1024, 2048, 2048);
    const streets = Array.from({ length: 9 }, (_, i) => px((i - 4 + 0.5) * PITCH));
    ctx.fillStyle = "#151b22";
    for (const c of streets) {
      ctx.fillRect(c - px(0.026), -1024, px(0.052), 2048);
      ctx.fillRect(-1024, -c - px(0.026), 2048, px(0.052));
    }
    ctx.strokeStyle = "#f0a35a";
    ctx.lineWidth = 3.5;
    ctx.setLineDash([16, 13]);
    for (const c of streets) {
      ctx.beginPath();
      ctx.moveTo(c, -1024);
      ctx.lineTo(c, 1024);
      ctx.moveTo(-1024, -c);
      ctx.lineTo(1024, -c);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.lineWidth = px(0.075);
    ctx.strokeStyle = "#0b2529";
    ctx.beginPath();
    ctx.arc(0, 0, px(0.8), 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#dca94f";
    for (let k = 0; k < 96; k++) {
      ctx.rotate(Math.PI / 48);
      ctx.fillRect(px(0.775), -9, px(0.045), 18);
    }
  });
}

/** Collects static geometry per material and merges it, so the whole city takes a handful of draw calls. */
function createBatcher(track: Track) {
  const batches = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const matrix = new THREE.Matrix4();
  return {
    add(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, upright = false) {
      const flat = geometry.index ? geometry.toNonIndexed() : geometry;
      if (upright) matrix.makeRotationX(UPRIGHT);
      else matrix.identity();
      flat.applyMatrix4(matrix.setPosition(x, y, z));
      const list = batches.get(material);
      if (list) list.push(flat);
      else batches.set(material, [flat]);
    },
    flush(group: THREE.Group) {
      for (const [material, list] of batches) {
        const merged = mergeGeometries(list);
        for (const g of list) g.dispose();
        group.add(new THREE.Mesh(track(merged), material));
      }
    },
  };
}

/** The 12 edges of a box as thin bars: how a detection model outlines what it sees. */
function detectionBoxGeometry(w: number, d: number, h: number, t: number) {
  const bars: THREE.BufferGeometry[] = [];
  const bar = (x: number, y: number, z: number, sx: number, sy: number, sz: number) =>
    bars.push(new THREE.BoxGeometry(sx, sy, sz).translate(x, y, z));
  for (const a of [-0.5, 0.5]) {
    for (const b of [-0.5, 0.5]) {
      bar(0, a * d, (b + 0.5) * h, w + t, t, t);
      bar(a * w, 0, (b + 0.5) * h, t, d + t, t);
      bar(a * w, b * d, h / 2, t, t, h + t);
    }
  }
  const merged = mergeGeometries(bars);
  for (const g of bars) g.dispose();
  return merged;
}

const DECK_PARTS: [string, number][] = [
  ["lqfp64", 0.0165],
  ["capsmd", 0.0145],
  ["qfn48", 0.022],
  ["capbig", 0.0125],
  ["lqfp48", 0.02],
  ["tant", 0.016],
  ["soic16", 0.018],
  ["capsmd", 0.0145],
  ["xtal", 0.014],
];

function buildElectronics(parts: Map<string, PartSource>, group: THREE.Group, track: Track) {
  const plastic = track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 }));
  const metal = track(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.25 }));
  const placements = new Map<string, THREE.Matrix4[]>();
  for (const [count, radius, offset] of [
    [22, 0.63, 0],
    [15, 0.43, 3],
  ]) {
    for (let k = 0; k < count; k++) {
      const [name, scale] = DECK_PARTS[(k + offset) % DECK_PARTS.length];
      const source = parts.get(name);
      if (!source) continue;
      const box = new THREE.Box3();
      for (const { geometry, matrix } of source) {
        geometry.computeBoundingBox();
        if (geometry.boundingBox) box.union(geometry.boundingBox.clone().applyMatrix4(matrix));
      }
      const angle = (k / count) * Math.PI * 2;
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, DECK - box.min.z * scale),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), angle),
        new THREE.Vector3().setScalar(scale),
      );
      placements.set(name, [...(placements.get(name) ?? []), m]);
    }
  }
  const out = new THREE.Matrix4();
  for (const [name, matrices] of placements) {
    for (const { geometry, matrix, metal: isMetal } of parts.get(name) ?? []) {
      const mesh = new THREE.InstancedMesh(geometry, isMetal ? metal : plastic, matrices.length);
      matrices.forEach((m, i) => mesh.setMatrixAt(i, out.multiplyMatrices(m, matrix)));
      group.add(mesh);
    }
  }
}

function buildTraffic(group: THREE.Group, random: () => number, track: Track) {
  const cars = Array.from({ length: 44 }, (_, i) => {
    const lane = (Math.floor(random() * 8) - 4 + 0.5) * PITCH;
    const direction = random() > 0.5 ? 1 : -1;
    return {
      vertical: random() > 0.5,
      lane,
      direction,
      reach: Math.sqrt(Math.max(0, TRAFFIC_RADIUS ** 2 - lane ** 2)),
      start: random(),
      speed: 0.035 + random() * 0.03,
      tracked: i % 3 === 0,
    };
  }).filter((car) => car.reach > 0.25);
  const tracked = cars.filter((car) => car.tracked);

  const paint = track(new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.4 }));
  const glass = track(new THREE.MeshStandardMaterial({ color: 0x0c1117, roughness: 0.2 }));
  const orange = track(new THREE.MeshBasicMaterial({ color: 0xff5f00, toneMapped: false }));
  const bodies = new THREE.InstancedMesh(
    track(new THREE.BoxGeometry(0.036, 0.017, 0.01).translate(0, 0, 0.009)),
    paint,
    cars.length,
  );
  const cabins = new THREE.InstancedMesh(
    track(new THREE.BoxGeometry(0.019, 0.0145, 0.008).translate(-0.002, 0, 0.018)),
    glass,
    cars.length,
  );
  const boxes = new THREE.InstancedMesh(
    track(detectionBoxGeometry(0.07, 0.046, 0.05, 0.0034)),
    orange,
    tracked.length,
  );
  const colors = [0xe9edf2, 0xbfc7d0, 0x3f7fb8, 0xd8dde3].map((c) => new THREE.Color(c));
  cars.forEach((_, i) => bodies.setColorAt(i, colors[i % colors.length]));
  for (const mesh of [bodies, cabins, boxes]) {
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  const p = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const m = new THREE.Matrix4();
  const Z = new THREE.Vector3(0, 0, 1);
  return (t: number) => {
    let box = 0;
    cars.forEach((car, i) => {
      const length = car.reach * 2;
      const travelled = (car.start * length + t * car.speed) % length;
      const along = (travelled - car.reach) * car.direction;
      const side = car.lane + car.direction * (car.vertical ? 0.012 : -0.012);
      if (car.vertical) p.set(side, along, GROUND + 0.002);
      else p.set(along, side, GROUND + 0.002);
      q.setFromAxisAngle(Z, (car.vertical ? UPRIGHT : 0) + (car.direction < 0 ? Math.PI : 0));
      // Grow in and shrink out at the edge of the city instead of popping.
      const edge = Math.min(travelled, length - travelled);
      m.compose(p, q, s.setScalar(THREE.MathUtils.clamp(edge / 0.06, 0.001, 1)));
      bodies.setMatrixAt(i, m);
      cabins.setMatrixAt(i, m);
      if (car.tracked) boxes.setMatrixAt(box++, m);
    });
    for (const mesh of [bodies, cabins, boxes]) mesh.instanceMatrix.needsUpdate = true;
  };
}

export function buildCity(parts: Map<string, PartSource>, track: Track) {
  const group = new THREE.Group();
  const random = seeded(11);
  const batch = createBatcher(track);

  const facades = FACADES.map((f) => facadeMaterial(f, random, track));
  const anyFacade = () => facades[Math.floor(random() * facades.length)];
  const roof = track(new THREE.MeshStandardMaterial({ color: 0x48525e, roughness: 0.6 }));
  const steel = track(new THREE.MeshStandardMaterial({ color: 0xc3cad3, metalness: 1, roughness: 0.25 }));
  const gold = track(new THREE.MeshStandardMaterial({ color: 0xd9a64b, metalness: 1, roughness: 0.3 }));
  const board = track(new THREE.MeshStandardMaterial({ color: 0x0d3138, roughness: 0.5 }));
  const leaf = track(new THREE.MeshStandardMaterial({ color: 0x3f8f63, roughness: 0.9 }));
  const grass = track(new THREE.MeshStandardMaterial({ color: 0x1f5a45, roughness: 0.9 }));
  const accent = track(new THREE.MeshStandardMaterial({ color: 0xff5f00, emissive: 0xff5f00, emissiveIntensity: 0.9 }));

  /** Adds a box building and returns the height of its roof. */
  const addTower = (x: number, y: number, size: number, height: number, facade: THREE.Material, z = GROUND) => {
    const box = new THREE.BoxGeometry(size, size, height).toNonIndexed();
    const position = box.attributes.position;
    const normal = box.attributes.normal;
    const uv = box.attributes.uv;
    const columns = Math.round(size / CELL) / 8;
    const rows = Math.round(height / CELL) / 16;
    const shift = Math.floor(random() * 8) / 8;
    for (let i = 0; i < 24; i++) {
      const along = Math.abs(normal.getX(i)) > 0.5 ? position.getY(i) : position.getX(i);
      uv.setXY(i, shift + (along / size + 0.5) * columns, (position.getZ(i) / height + 0.5) * rows);
    }
    // Faces come in the order ±x, ±y, +z, -z: walls, then the roof; the floor is never seen.
    const slice = (from: number, to: number) => {
      const g = new THREE.BufferGeometry();
      for (const [name, width] of [["position", 3], ["normal", 3], ["uv", 2]] as const) {
        const source = box.attributes[name].array as Float32Array;
        g.setAttribute(name, new THREE.BufferAttribute(source.slice(from * width, to * width), width));
      }
      return g;
    };
    batch.add(slice(0, 24), facade, x, y, z + height / 2);
    batch.add(slice(24, 30), roof, x, y, z + height / 2);
    box.dispose();
    return z + height;
  };
  const addRoundTower = (x: number, y: number, radius: number, height: number, facade: THREE.Material) => {
    const wall = new THREE.CylinderGeometry(radius, radius, height, 36, 1, true);
    const uv = wall.attributes.uv;
    const rows = Math.round(height / CELL) / 16;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * rows);
    batch.add(wall, facade, x, y, GROUND + height / 2, true);
    batch.add(new THREE.CylinderGeometry(radius * 0.72, radius, 0.02, 36), steel, x, y, GROUND + height + 0.01, true);
    return GROUND + height + 0.02;
  };

  // ---- Boards ----
  const groundMap = track(groundTexture());
  batch.add(
    new THREE.CircleGeometry(CITY_RADIUS, 96),
    track(new THREE.MeshStandardMaterial({ map: groundMap, roughness: 0.5, metalness: 0.15 })),
    0,
    0,
    GROUND + 0.001,
  );
  for (const [radius, thickness, top] of [
    [CITY_RADIUS, 0.045, GROUND],
    [DECK_RADIUS, 0.035, DECK],
  ]) {
    batch.add(new THREE.CylinderGeometry(radius, radius, thickness, 96), board, 0, 0, top - thickness / 2, true);
    batch.add(
      new THREE.CylinderGeometry(radius + 0.003, radius + 0.003, 0.008, 96, 1, true),
      gold,
      0,
      0,
      top - thickness / 2,
      true,
    );
  }
  for (let k = 0; k < 12; k++) {
    const a = ((k + 0.5) / 12) * Math.PI * 2;
    batch.add(
      new THREE.CylinderGeometry(0.0065, 0.0065, GROUND - DECK - 0.04, 10),
      gold,
      Math.cos(a) * 0.71,
      Math.sin(a) * 0.71,
      (GROUND + DECK) / 2 - 0.02,
      true,
    );
  }

  // ---- City blocks ----
  const rooftops: THREE.Vector3[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const x = i * PITCH;
      const y = j * PITCH;
      const r = Math.hypot(x, y);
      if (r > 0.68 || (i === 0 && j === 0)) continue;
      const facade = anyFacade();
      const height = 0.1 + 0.5 * Math.exp((-r * r) / 0.16) * (0.65 + random() * 0.6) + random() * 0.08;
      const type = random();
      if (r > 0.3 && type < 0.16) {
        batch.add(new THREE.BoxGeometry(BLOCK, BLOCK, 0.006), grass, x, y, GROUND + 0.004);
        for (let k = 0; k < 13; k++) {
          const tx = x + (random() - 0.5) * 0.125;
          const ty = y + (random() - 0.5) * 0.125;
          batch.add(new THREE.IcosahedronGeometry(0.0135, 1), leaf, tx, ty, GROUND + 0.017);
        }
      } else if (type < 0.36) {
        rooftops.push(new THREE.Vector3(x, y, addRoundTower(x, y, BLOCK * 0.42, height, facade)));
      } else if (type < 0.66) {
        let z = addTower(x, y, BLOCK * 0.94, height * 0.45, facade);
        z = addTower(x, y, BLOCK * 0.7, height * 0.35, facade, z);
        z = addTower(x, y, BLOCK * 0.42, height * 0.22, facade, z);
        batch.add(new THREE.CylinderGeometry(0.0022, 0.0022, 0.07, 6), steel, x, y, z + 0.035, true);
        rooftops.push(new THREE.Vector3(x, y, z + 0.07));
      } else {
        for (const [a, b] of [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ]) {
          const bx = x + a * BLOCK * 0.26;
          const by = y + b * BLOCK * 0.26;
          const z = addTower(bx, by, BLOCK * 0.43, height * (0.5 + random() * 0.6), anyFacade());
          if (random() > 0.5) batch.add(new THREE.BoxGeometry(0.022, 0.022, 0.012), steel, bx, by, z + 0.006);
        }
      }
    }
  }

  // ---- Landmark: a tower that collects the data of the whole city ----
  const profile = [
    [0.062, 0], [0.04, 0.07], [0.022, 0.24], [0.016, 0.5], [0.02, 0.53], [0.052, 0.56],
    [0.06, 0.585], [0.05, 0.61], [0.018, 0.63], [0.009, 0.7], [0.003, 0.86],
  ].map(([r, h]) => new THREE.Vector2(r, h));
  batch.add(new THREE.BoxGeometry(BLOCK, BLOCK, 0.03), roof, 0, 0, GROUND + 0.015);
  batch.add(new THREE.LatheGeometry(profile, 48), steel, 0, 0, GROUND + 0.03, true);
  batch.add(new THREE.TorusGeometry(0.06, 0.0042, 10, 64), accent, 0, 0, GROUND + 0.615);
  batch.add(new THREE.SphereGeometry(0.009, 12, 10), accent, 0, 0, GROUND + 0.89);

  // ---- Data links: rooftops -> landmark, with a packet travelling on each ----
  const hub = new THREE.Vector3(0, 0, HUB_HEIGHT);
  const wire = track(new THREE.MeshBasicMaterial({ color: 0xff9a55, transparent: true, opacity: 0.55 }));
  const curves = rooftops
    .filter((p) => Math.hypot(p.x, p.y) > 0.28)
    .slice(0, 9)
    .map((p) => {
      const middle = p.clone().lerp(hub, 0.5);
      middle.z = Math.max(p.z, hub.z) + 0.1;
      const curve = new THREE.QuadraticBezierCurve3(p, middle, hub);
      batch.add(new THREE.TubeGeometry(curve, 28, 0.002, 6), wire);
      batch.add(new THREE.SphereGeometry(0.008, 12, 10), accent, p.x, p.y, p.z);
      return curve;
    });
  batch.flush(group);

  const packets = new THREE.InstancedMesh(
    track(new THREE.SphereGeometry(0.0095, 12, 10)),
    track(new THREE.MeshBasicMaterial({ color: 0xffd2ad })),
    curves.length,
  );
  packets.frustumCulled = false;
  group.add(packets);

  buildElectronics(parts, group, track);
  const updateTraffic = buildTraffic(group, random, track);

  group.scale.setScalar(1.07);
  group.position.z = 0.05;

  const at = new THREE.Vector3();
  const m = new THREE.Matrix4();
  return {
    group,
    update: (t: number) => {
      updateTraffic(t);
      curves.forEach((curve, i) => packets.setMatrixAt(i, m.makeTranslation(curve.getPoint((t * 0.22 + i * 0.37) % 1, at))));
      packets.instanceMatrix.needsUpdate = true;
    },
  };
}
