import * as THREE from "three";

/** One node of the GLB: its meshes plus the matrix that undoes vertex quantization. */
export type PartSource = { geometry: THREE.BufferGeometry; matrix: THREE.Matrix4; metal: boolean }[];

export function collectParts(root: THREE.Object3D): Map<string, PartSource> {
  root.updateMatrixWorld(true);
  const parts = new Map<string, PartSource>();
  for (const node of root.children) {
    const list: PartSource = [];
    node.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const material = o.material as THREE.MeshStandardMaterial;
      list.push({ geometry: o.geometry, matrix: o.matrixWorld.clone(), metal: material.name === "metal" });
    });
    parts.set(node.name, list);
  }
  return parts;
}

export type Track = <T extends { dispose: () => void }>(resource: T) => T;

type Vec3 = [number, number, number];

/** Joint origins and axes of the HIWIN RA620-1621, in metres, Z up (from its URDF). */
const ARM_JOINTS: { xyz: Vec3; axis: Vec3 }[] = [
  { xyz: [0, 0, 0.245], axis: [0, 0, 1] },
  { xyz: [0.106, 0.15, 0.28], axis: [1, 0, 0] },
  { xyz: [0.0385, 0, 0.77], axis: [1, 0, 0] },
  { xyz: [-0.1445, 0.231, 0.15], axis: [0, 1, 0] },
  { xyz: [0, 0.454, 0], axis: [1, 0, 0] },
  { xyz: [0, 0.0885, 0], axis: [0, 1, 0] },
];
const FLANGE_Y = 0.0215;

/** Finger mounts on the Robotiq 3-finger palm (from its URDF). */
const FINGERS: { xyz: Vec3; rpy: Vec3; spread: number }[] = [
  { xyz: [0.0455, 0.0214, 0], rpy: [0, 0, Math.PI / 2], spread: 0 },
  { xyz: [-0.0455, 0.0214, 0.036], rpy: [0, Math.PI, -Math.PI / 2], spread: -0.17 },
  { xyz: [-0.0455, 0.0214, -0.036], rpy: [0, Math.PI, -Math.PI / 2], spread: 0.17 },
];
const PALM_BACK = 0.054;
const PALM_FACE = 0.051;
const LINK_1 = new THREE.Vector2(0.05, -0.028);
const LINK_2 = 0.039;
const LINK_3 = 0.034;
/** Half the thickness of a finger, so the pads touch the glass instead of sinking in. */
const FINGER_RADIUS = 0.0135;

/** Gripper is enlarged so it can hold a ball that stays readable next to the arm. */
const GRIPPER_SCALE = 2.15;
const BALL_IN_GRIPPER = 0.1;
export const BALL_RADIUS = BALL_IN_GRIPPER * GRIPPER_SCALE;

/** Finger pose that lays each link against a circle: walk from pivot to pivot at constant distance. */
function solveFinger(center: THREE.Vector2, radius: number) {
  const reach = radius + FINGER_RADIUS;
  const walk = (from: THREE.Vector2, length: number) => {
    const d = from.distanceTo(center);
    const toCenter = Math.atan2(center.y - from.y, center.x - from.x);
    const cos = (d * d + length * length - reach * reach) / (2 * d * length);
    const angle = toCenter - Math.acos(THREE.MathUtils.clamp(cos, -1, 1));
    return { angle, to: new THREE.Vector2(from.x + Math.cos(angle) * length, from.y + Math.sin(angle) * length) };
  };
  const a = walk(new THREE.Vector2(0.02, 0), LINK_1.length());
  const b = walk(a.to, LINK_2);
  const c = walk(b.to, LINK_3);
  const joint1 = a.angle - Math.atan2(LINK_1.y, LINK_1.x);
  // Link 2 is mounted rotated by -0.52 rad.
  return [joint1, b.angle - joint1 + 0.52, c.angle - b.angle] as const;
}

export type Robot = {
  root: THREE.Group;
  /** Empty group at the centre of the ball, moves with the flange. */
  ball: THREE.Group;
  setPose: (degrees: readonly number[]) => void;
};

export function buildRobot(
  parts: Map<string, PartSource>,
  materials: { body: THREE.Material; joint: THREE.Material; finger: THREE.Material; pad: THREE.Material },
): Robot {
  const addMesh = (parent: THREE.Object3D, name: string, material: THREE.Material) => {
    for (const { geometry, matrix } of parts.get(name) ?? []) {
      const mesh = new THREE.Mesh(geometry, material);
      matrix.decompose(mesh.position, mesh.quaternion, mesh.scale);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  };
  const child = (parent: THREE.Object3D, xyz: Vec3, rpy: Vec3 = [0, 0, 0]) => {
    const group = new THREE.Group();
    group.position.set(...xyz);
    group.rotation.set(rpy[0], rpy[1], rpy[2], "ZYX");
    parent.add(group);
    return group;
  };

  const root = new THREE.Group();
  const base = child(root, [0, 0, 0], [-Math.PI / 2, 0, 0]); // Z up -> Y up
  addMesh(base, "arm_0", materials.body);

  let link: THREE.Object3D = base;
  const joints = ARM_JOINTS.map(({ xyz, axis }, i) => {
    const joint = child(link, xyz);
    addMesh(joint, `arm_${i + 1}`, i >= 4 ? materials.joint : materials.body);
    link = joint;
    return { joint, axis: new THREE.Vector3(...axis) };
  });

  const palm = child(link, [0, FLANGE_Y + PALM_BACK * GRIPPER_SCALE, 0]);
  palm.scale.setScalar(GRIPPER_SCALE);
  addMesh(palm, "grip_palm", materials.body);

  const ballCenter = new THREE.Vector3(0, PALM_FACE + BALL_IN_GRIPPER + 0.004, 0);
  for (const { xyz, rpy, spread } of FINGERS) {
    const mount = child(palm, xyz, rpy);
    mount.rotateY(spread);
    mount.updateMatrix();
    const local = ballCenter.clone().applyMatrix4(mount.matrix.clone().invert());
    const [q1, q2, q3] = solveFinger(
      new THREE.Vector2(local.x, local.y),
      Math.sqrt(BALL_IN_GRIPPER ** 2 - local.z ** 2),
    );

    addMesh(child(mount, [0.02, 0, 0]), "grip_link_0", materials.joint);
    const link1 = child(mount, [0.02, 0, 0], [0, 0, q1]);
    addMesh(child(link1, [LINK_1.x, LINK_1.y, 0], [0, 0, -0.52]), "grip_link_1", materials.finger);
    const link2 = child(link1, [LINK_1.x, LINK_1.y, 0], [0, 0, -0.52 + q2]);
    addMesh(child(link2, [LINK_2, 0, 0.0075]), "grip_link_2", materials.finger);
    const link3 = child(link2, [LINK_2, 0, 0], [0, 0, q3]);
    addMesh(child(link3, [0, 0, 0], [0, 0, 0.52]), "grip_link_3", materials.pad);
  }

  const ball = child(palm, ballCenter.toArray() as Vec3);
  ball.scale.setScalar(BALL_IN_GRIPPER); // children use radius = 1

  return {
    root,
    ball,
    setPose: (degrees) => {
      joints.forEach(({ joint, axis }, i) => {
        joint.quaternion.setFromAxisAngle(axis, THREE.MathUtils.degToRad(degrees[i] ?? 0));
      });
    },
  };
}
