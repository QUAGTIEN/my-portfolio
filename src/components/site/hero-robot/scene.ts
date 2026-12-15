import * as THREE from "three";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { buildComponents, buildGlass, buildWireframe } from "./ball";
import { BALL_RADIUS, buildRobot, collectParts } from "./robot";

/** Forearm level, gripper pointing down: the ball hangs under the wrist. */
const POSE = [0, 8, -14, 0, -78, 62] as const;
/** Turns the robot so the forearm reaches towards the viewer and to the left. */
const ROBOT_TURN = THREE.MathUtils.degToRad(128);
const FOV = 33;
/** Below this width / height ratio the view widens instead of cropping the ball. */
const MIN_ASPECT = 0.95;

/** Dark photo studio with a few softboxes: what polished metal needs to look like metal. */
function buildStudio() {
  const scene = new THREE.Scene();
  const box = new THREE.BoxGeometry(1, 1, 1);
  const materials: THREE.Material[] = [];
  const add = (level: number, position: [number, number, number], size: [number, number, number], side: THREE.Side = THREE.FrontSide) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(level, level * 1.01, level * 1.04), side });
    materials.push(material);
    const mesh = new THREE.Mesh(box, material);
    mesh.position.set(...position);
    mesh.scale.set(...size);
    scene.add(mesh);
  };
  add(0.1, [0, 0, 0], [20, 12, 20], THREE.BackSide);
  add(0.32, [0, -5.9, 0], [20, 0.1, 20]); // floor bounce
  add(7, [-2, 5.5, 2], [7, 0.1, 3]); // overhead softbox
  add(6, [-9, 1.5, 3], [0.1, 6, 2.2]); // left strip
  add(3.5, [9, 1, 1], [0.1, 7, 1.6]); // right strip
  add(0.95, [2.5, 1.5, 9.5], [5, 4, 0.1]); // front fill
  add(5, [4, 2, -9.5], [2, 7, 0.1]); // back rim
  return {
    scene,
    dispose: () => {
      box.dispose();
      for (const material of materials) material.dispose();
    },
  };
}

export type HeroScene = { dispose: () => void };

export async function createHeroScene(
  container: HTMLElement,
  { reducedMotion, onReady }: { reducedMotion: boolean; onReady: () => void },
  signal: AbortSignal,
): Promise<HeroScene> {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [robotFile, partsFile] = await Promise.all([
    loader.loadAsync("/models/hero-robot.glb"),
    loader.loadAsync("/models/hero-parts.glb"),
  ]);
  signal.throwIfAborted();

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(resource: T) => {
    disposables.push(resource);
    return resource;
  };
  for (const file of [robotFile, partsFile]) {
    file.scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        track(o.geometry);
        track(o.material as THREE.Material);
      }
    });
  }

  const renderer = track(new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }));
  const small = window.matchMedia("(max-width: 767px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%";
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = buildStudio();
  scene.environment = track(pmrem.fromScene(studio.scene, 0.02)).texture;
  studio.dispose();
  pmrem.dispose();

  const metalMaterial = (color: number, roughness: number) =>
    track(new THREE.MeshPhysicalMaterial({ color, metalness: 0.92, roughness, clearcoat: 0.3, clearcoatRoughness: 0.3 }));
  const robot = buildRobot(collectParts(robotFile.scene), {
    body: metalMaterial(0xd4d8de, 0.28),
    joint: metalMaterial(0xaab0b8, 0.32),
    finger: metalMaterial(0xe2e5ea, 0.24),
    pad: metalMaterial(0x8b9199, 0.38),
  });
  robot.root.rotation.y = ROBOT_TURN;
  robot.setPose(POSE);
  scene.add(robot.root);

  const spin = new THREE.Group();
  const components = buildComponents(collectParts(partsFile.scene), track);
  components.update(0);
  spin.add(buildWireframe(track), components.group);
  robot.ball.add(buildGlass(track), spin);

  robot.root.updateMatrixWorld(true);
  const ballCenter = robot.ball.getWorldPosition(new THREE.Vector3());

  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.copy(ballCenter).add(new THREE.Vector3(-1.4, 2.2, 1.8));
  key.target.position.copy(ballCenter);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.006;
  Object.assign(key.shadow.camera, { left: -1.4, right: 1.4, top: 1.4, bottom: -1.4, near: 0.5, far: 6 });
  const warm = new THREE.DirectionalLight(0xff7a2e, 0.9);
  warm.position.copy(ballCenter).add(new THREE.Vector3(2, -0.6, -1.6));
  warm.target = key.target;
  const inside = new THREE.PointLight(0xfff1e2, 0.35, BALL_RADIUS * 3, 1.6);
  inside.position.copy(ballCenter).add(new THREE.Vector3(-0.02, 0.06, 0.1));
  scene.add(key, key.target, warm, inside);

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
  const eye = ballCenter.clone().add(new THREE.Vector3(0.08, 0.17, 2.14));
  const look = ballCenter.clone().add(new THREE.Vector3(0.19, 0.15, 0));

  let dirty = true;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    camera.aspect = w / h;
    const widen = Math.max(1, MIN_ASPECT / camera.aspect);
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * widen));
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    dirty = true;
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // ---- Drag to spin the contents of the ball, with inertia ----
  const X = new THREE.Vector3(1, 0, 0);
  const Y = new THREE.Vector3(0, 1, 0);
  const turn = new THREE.Quaternion();
  const parent = new THREE.Quaternion();
  const axis = new THREE.Vector3();
  const rotate = (dx: number, dy: number) => {
    // Rotate about screen axes although the ball hangs from a tilted gripper.
    robot.ball.getWorldQuaternion(parent).invert();
    spin.quaternion.premultiply(turn.setFromAxisAngle(axis.copy(Y).applyQuaternion(parent), dx));
    spin.quaternion.premultiply(turn.setFromAxisAngle(axis.copy(X).applyQuaternion(parent), dy));
    dirty = true;
  };
  rotate(0.5, 0.3);

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let velocityX = 0;
  let velocityY = 0;
  const pointer = new THREE.Vector2();
  const projected = new THREE.Vector3();
  const overBall = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    projected.copy(ballCenter).project(camera);
    const x = rect.left + ((projected.x + 1) / 2) * rect.width;
    const y = rect.top + ((1 - projected.y) / 2) * rect.height;
    const unitsToPixels = rect.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * eye.distanceTo(ballCenter));
    return Math.hypot(e.clientX - x, e.clientY - y) < BALL_RADIUS * unitsToPixels * 1.08;
  };
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  container.addEventListener(
    "pointerdown",
    (e) => {
      if (!overBall(e)) return;
      dragging = true;
      [lastX, lastY, velocityX, velocityY] = [e.clientX, e.clientY, 0, 0];
      container.setPointerCapture(e.pointerId);
      container.style.cursor = "grabbing";
    },
    options,
  );
  container.addEventListener(
    "pointermove",
    (e) => {
      if (!dragging) {
        container.style.cursor = overBall(e) ? "grab" : "";
        return;
      }
      velocityX = (e.clientX - lastX) * 0.008;
      velocityY = (e.clientY - lastY) * 0.008;
      [lastX, lastY] = [e.clientX, e.clientY];
      rotate(velocityX, velocityY);
    },
    options,
  );
  const release = () => {
    dragging = false;
    container.style.cursor = "";
  };
  container.addEventListener("pointerup", release, options);
  container.addEventListener("pointercancel", release, options);
  if (!reducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1),
      options,
    );
  }

  let visible = true;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  visibility.observe(container);

  const drift = new THREE.Vector2();
  const pose: number[] = [...POSE];
  const timer = new THREE.Timer();
  timer.connect(document);
  let elapsed = 0;

  const draw = () => {
    camera.position.set(eye.x + drift.x * 0.12, eye.y - drift.y * 0.07, eye.z);
    camera.lookAt(look);
    renderer.render(scene, camera);
    dirty = false;
  };

  renderer.setAnimationLoop(() => {
    timer.update();
    if (!visible) return;
    const dt = Math.min(timer.getDelta(), 0.05);
    const frames = dt * 60;
    if (!dragging && Math.hypot(velocityX, velocityY) > 0.0004) {
      rotate(velocityX * frames, velocityY * frames);
      const friction = 0.94 ** frames;
      velocityX *= friction;
      velocityY *= friction;
    } else if (!dragging && !reducedMotion) {
      rotate(0.16 * dt, 0.04 * dt);
    }
    if (!reducedMotion) {
      elapsed += dt;
      // The arm holds its load: small, slow corrections at the shoulder, elbow and wrist.
      const sway = Math.sin(elapsed * 0.7);
      pose[0] = POSE[0] + Math.sin(elapsed * 0.45) * 1.1;
      pose[1] = POSE[1] + sway * 0.5;
      pose[2] = POSE[2] - sway * 0.9;
      pose[4] = POSE[4] + sway * 0.4;
      robot.setPose(pose);
      components.update(elapsed);
      drift.lerp(pointer, 1 - 0.94 ** frames);
      dirty = true;
    }
    if (dirty) draw();
  });
  draw();
  onReady();

  return {
    dispose: () => {
      renderer.setAnimationLoop(null);
      listeners.abort();
      resizeObserver.disconnect();
      visibility.disconnect();
      timer.dispose();
      key.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      for (const resource of disposables) resource.dispose();
      canvas.remove();
    },
  };
}
