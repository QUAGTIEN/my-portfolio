"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CHIPS = [
  { name: "STM32", sub: "CORTEX-M33", accent: "#ff5f00" },
  { name: "ESP32", sub: "WIFI · BLE", accent: "#ff5f00" },
  { name: "JETSON", sub: "EDGE AI", accent: "#22c55e" },
  { name: "PIC", sub: "MCU CTRL", accent: "#ff5f00" },
  { name: "RPi 5", sub: "VISION OS", accent: "#38bdf8" },
  { name: "NPU", sub: "INT8 TINYML", accent: "#ff5f00" },
] as const;

/** Tạo texture mặt chip QFP đen nhám có in chữ kỹ thuật sắc nét (STM32, ESP32, JETSON, PIC...). */
function createChipTexture(name: string, sub: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Thân chip đen nhám
  ctx.fillStyle = "#12151a";
  ctx.fillRect(0, 0, 256, 256);

  // Viền khắc laser mảnh
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 228, 228);

  // Chấm định vị chân số 1
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(38, 38, 8, 0, Math.PI * 2);
  ctx.fill();

  // Đường mạch mảnh góc đối diện
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(190, 224);
  ctx.lineTo(224, 224);
  ctx.lineTo(224, 190);
  ctx.stroke();

  // Tên chip lớn sắc nét
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 48px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, 128, 118);

  // Dòng phụ kỹ thuật
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "600 18px monospace";
  ctx.fillText(sub, 128, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Dựng 3 lớp 3D trong cùng 1 scene Three.js:
 * 1. Cánh tay robot màu bạc / kim loại nhôm phay kẹp từ góc phải trên.
 * 2. Quả cầu Wireframe Geodesic xoay 360° (kéo xoay tự do mọi trục, đỉnh phát sáng trắng & cam).
 * 3. Lõi 6 chip vi điều khiển QFP chân vàng (STM32, ESP32, JETSON, PIC, RPi 5, NPU) nằm giữa quả cầu.
 */
function buildSceneObjects() {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(obj: T) => {
    disposables.push(obj);
    return obj;
  };

  // ---- Vật liệu dùng chung ----
  const silverMetalMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd8dee6,
      metalness: 0.88,
      roughness: 0.24,
    }),
  );
  const brightChromeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xeef2f7,
      metalness: 0.94,
      roughness: 0.16,
    }),
  );
  const titaniumJointMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x3b424d,
      metalness: 0.82,
      roughness: 0.34,
    }),
  );
  const rubberPadMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1b1f26,
      metalness: 0.15,
      roughness: 0.82,
    }),
  );
  const goldPinMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe0b254,
      metalness: 0.92,
      roughness: 0.22,
    }),
  );
  const pcbCoreMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x161b22,
      metalness: 0.3,
      roughness: 0.55,
    }),
  );
  const orangeGlowMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff5f00,
      emissive: 0xff5f00,
      emissiveIntensity: 1.9,
      roughness: 0.2,
    }),
  );
  const whiteNodeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe2e8f0,
      emissiveIntensity: 1.35,
      roughness: 0.2,
    }),
  );

  // =========================================================================
  // LỚP 1: QUẢ CẦU WIREFRAME GEODESIC + LÕI LINH KIỆN VI MẠCH (XOAY 360°)
  // =========================================================================
  const orbGroup = new THREE.Group();
  orbGroup.position.set(-0.22, -0.08, 0);

  // Khung lưới Wireframe Icosahedron (detail = 1 → 42 đỉnh, 120 cạnh)
  const icoGeo = track(new THREE.IcosahedronGeometry(1.52, 1));
  const edgesGeo = track(new THREE.EdgesGeometry(icoGeo, 1));
  const wireMat = track(
    new THREE.LineBasicMaterial({
      color: 0xdbe4f0,
      transparent: true,
      opacity: 0.52,
    }),
  );
  const wireLines = new THREE.LineSegments(edgesGeo, wireMat);
  orbGroup.add(wireLines);

  // Vòng xích đạo mảnh màu cam tạo chiều sâu quỹ đạo
  const ringGeo = track(new THREE.TorusGeometry(1.54, 0.008, 12, 96));
  const ringMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xff5f00,
      transparent: true,
      opacity: 0.32,
    }),
  );
  const eqRing = new THREE.Mesh(ringGeo, ringMat);
  eqRing.rotation.x = Math.PI / 2.2;
  orbGroup.add(eqRing);

  // Thu thập danh sách đỉnh duy nhất của Icosahedron để đặt hạt phát sáng trắng & cam
  const posAttr = icoGeo.attributes.position;
  const uniqueVerts: THREE.Vector3[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vy = posAttr.getY(i);
    const vz = posAttr.getZ(i);
    const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
    }
  }

  const nodeGeo = track(new THREE.SphereGeometry(0.036, 12, 12));
  const orangeVerts = uniqueVerts.filter((_, i) => i % 4 === 0);
  const whiteVerts = uniqueVerts.filter((_, i) => i % 4 !== 0);

  const orangeNodes = new THREE.InstancedMesh(nodeGeo, orangeGlowMat, orangeVerts.length);
  const whiteNodes = new THREE.InstancedMesh(nodeGeo, whiteNodeMat, whiteVerts.length);
  const dummy = new THREE.Object3D();

  orangeVerts.forEach((v, i) => {
    dummy.position.copy(v);
    dummy.scale.setScalar(1.25);
    dummy.updateMatrix();
    orangeNodes.setMatrixAt(i, dummy.matrix);
  });
  orangeNodes.instanceMatrix.needsUpdate = true;
  orbGroup.add(orangeNodes);

  whiteVerts.forEach((v, i) => {
    dummy.position.copy(v);
    dummy.scale.setScalar(0.88);
    dummy.updateMatrix();
    whiteNodes.setMatrixAt(i, dummy.matrix);
  });
  whiteNodes.instanceMatrix.needsUpdate = true;
  orbGroup.add(whiteNodes);

  // ---- LÕI VI MẠCH BÊN TRONG QUẢ CẦU (STM32, ESP32, JETSON, PIC, RPi 5, NPU) ----
  const coreGroup = new THREE.Group();

  // Khối khung PCB trung tâm + lõi cam phát sáng xuyên khe
  const innerGlow = new THREE.Mesh(track(new THREE.BoxGeometry(0.74, 0.74, 0.74)), orangeGlowMat);
  coreGroup.add(innerGlow);

  const coreChassis = new THREE.Mesh(track(new THREE.BoxGeometry(0.92, 0.92, 0.92)), pcbCoreMat);
  coreGroup.add(coreChassis);

  // 6 chip QFP chân vàng gắn lên 6 mặt của khối lõi
  const faceConfigs: { pos: [number, number, number]; rot: [number, number, number] }[] = [
    { pos: [0, 0, 0.49], rot: [0, 0, 0] },
    { pos: [0, 0, -0.49], rot: [0, Math.PI, 0] },
    { pos: [0.49, 0, 0], rot: [0, Math.PI / 2, 0] },
    { pos: [-0.49, 0, 0], rot: [0, -Math.PI / 2, 0] },
    { pos: [0, 0.49, 0], rot: [-Math.PI / 2, 0, 0] },
    { pos: [0, -0.49, 0], rot: [Math.PI / 2, 0, 0] },
  ];

  const chipBodyGeo = track(new THREE.BoxGeometry(0.62, 0.62, 0.08));
  const pinHGeo = track(new THREE.BoxGeometry(0.08, 0.022, 0.024));
  const pinVGeo = track(new THREE.BoxGeometry(0.022, 0.08, 0.024));

  faceConfigs.forEach((cfg, idx) => {
    const info = CHIPS[idx % CHIPS.length];
    const chipWrap = new THREE.Group();
    chipWrap.position.set(...cfg.pos);
    chipWrap.rotation.set(...cfg.rot);

    const tex = createChipTexture(info.name, info.sub, info.accent);
    if (tex) track(tex);
    const topMat = track(
      new THREE.MeshStandardMaterial({
        map: tex ?? undefined,
        color: 0xffffff,
        roughness: 0.4,
        metalness: 0.25,
      }),
    );

    const chipMesh = new THREE.Mesh(chipBodyGeo, [
      pcbCoreMat,
      pcbCoreMat,
      pcbCoreMat,
      pcbCoreMat,
      topMat,
      pcbCoreMat,
    ]);
    chipWrap.add(chipMesh);

    // 7 chân vàng mỗi cạnh QFP (28 chân / chip)
    for (let p = -3; p <= 3; p++) {
      const offset = p * 0.075;
      const pinL = new THREE.Mesh(pinHGeo, goldPinMat);
      pinL.position.set(-0.34, offset, -0.01);
      chipWrap.add(pinL);

      const pinR = new THREE.Mesh(pinHGeo, goldPinMat);
      pinR.position.set(0.34, offset, -0.01);
      chipWrap.add(pinR);

      const pinT = new THREE.Mesh(pinVGeo, goldPinMat);
      pinT.position.set(offset, 0.34, -0.01);
      chipWrap.add(pinT);

      const pinB = new THREE.Mesh(pinVGeo, goldPinMat);
      pinB.position.set(offset, -0.34, -0.01);
      chipWrap.add(pinB);
    }

    coreGroup.add(chipWrap);
  });

  // 4 vệ tinh linh kiện SMD nhỏ bay quanh lõi bên trong quả cầu
  const smdGeo = track(new THREE.BoxGeometry(0.2, 0.12, 0.05));
  const smdPositions: [number, number, number][] = [
    [0.88, 0.56, 0.38],
    [-0.86, -0.52, 0.44],
    [0.62, -0.78, -0.45],
    [-0.72, 0.68, -0.48],
  ];
  smdPositions.forEach(([x, y, z]) => {
    const smd = new THREE.Mesh(smdGeo, pcbCoreMat);
    smd.position.set(x, y, z);
    smd.lookAt(0, 0, 0);
    coreGroup.add(smd);
    const dot = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.05, 0.06)), orangeGlowMat);
    dot.position.set(x, y, z);
    dot.lookAt(0, 0, 0);
    coreGroup.add(dot);
  });

  orbGroup.add(coreGroup);

  // =========================================================================
  // LỚP 2: CÁNH TAY ROBOT KIM LOẠI BẠC (NHÔM PHAY) KẸP TỪ GÓC PHẢI TRÊN
  // =========================================================================
  const armGroup = new THREE.Group();
  // Đặt cổ tay robot ngay phía trên-phải của quả cầu
  armGroup.position.set(1.48, 1.02, 0.12);
  armGroup.rotation.set(0.08, -0.18, 0.48);

  // Cụm cổ tay trụ bạc sáng + vòng cam định vị
  const wrist = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.28, 0.42, 28)), silverMetalMat);
  wrist.rotation.z = Math.PI / 2;
  wrist.position.set(0.18, 0, 0);
  armGroup.add(wrist);

  const wristRing = new THREE.Mesh(track(new THREE.TorusGeometry(0.255, 0.022, 12, 32)), orangeGlowMat);
  wristRing.rotation.y = Math.PI / 2;
  wristRing.position.set(0.02, 0, 0);
  armGroup.add(wristRing);

  // Cánh tay trước (2 thanh nhôm bạc song song + khớp khuỷu kim loại)
  const beamGeo = track(new THREE.BoxGeometry(1.45, 0.14, 0.16));
  const beamTop = new THREE.Mesh(beamGeo, silverMetalMat);
  beamTop.position.set(1.02, 0.13, 0);
  armGroup.add(beamTop);

  const beamBot = new THREE.Mesh(beamGeo, silverMetalMat);
  beamBot.position.set(1.02, -0.13, 0);
  armGroup.add(beamBot);

  // Thanh giằng ngang sáng chrome giữa 2 thanh cánh tay
  for (const bx of [0.65, 1.15, 1.55]) {
    const strut = new THREE.Mesh(track(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 16)), brightChromeMat);
    strut.position.set(bx, 0, 0);
    armGroup.add(strut);
  }

  // Khớp khuỷu trụ lớn (titan tối + nắp bạc sáng + ốc cam)
  const elbow = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.32, 0.44, 28)), titaniumJointMat);
  elbow.rotation.x = Math.PI / 2;
  elbow.position.set(1.78, 0, 0);
  armGroup.add(elbow);

  const elbowCap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.19, 0.19, 0.48, 24)), brightChromeMat);
  elbowCap.rotation.x = Math.PI / 2;
  elbowCap.position.set(1.78, 0, 0);
  armGroup.add(elbowCap);

  const elbowRing = new THREE.Mesh(track(new THREE.TorusGeometry(0.23, 0.018, 12, 32)), orangeGlowMat);
  elbowRing.position.set(1.78, 0, 0.23);
  armGroup.add(elbowRing);

  // Cánh tay trên vươn ra ngoài khung hình góc trên phải
  const upperArm = new THREE.Mesh(track(new THREE.BoxGeometry(1.6, 0.34, 0.26)), silverMetalMat);
  upperArm.position.set(2.35, 0.48, 0);
  upperArm.rotation.z = 0.56;
  armGroup.add(upperArm);

  // Cụm đế kẹp (Gripper Housing) màu bạc sáng
  const gripperHead = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.52, 0.34)), brightChromeMat);
  gripperHead.position.set(-0.08, 0, 0);
  armGroup.add(gripperHead);

  // 2 ngàm kẹp cơ khí 2 đốt màu bạc ôm lấy quả cầu Wireframe
  const buildFinger = (sign: 1 | -1) => {
    const fGroup = new THREE.Group();
    fGroup.position.set(-0.2, sign * 0.22, 0);

    // Chốt khớp ngàm
    const pivot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.065, 0.065, 0.22, 16)), titaniumJointMat);
    pivot.rotation.x = Math.PI / 2;
    fGroup.add(pivot);

    // Đốt 1 vươn chéo mở rộng ôm cầu
    const seg1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.56, 0.11, 0.14)), silverMetalMat);
    seg1.position.set(-0.24, sign * 0.16, 0);
    seg1.rotation.z = -sign * 0.52;
    fGroup.add(seg1);

    // Khớp nối giữa đốt 1 và đốt 2
    const midJoint = new THREE.Mesh(track(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16)), brightChromeMat);
    midJoint.rotation.x = Math.PI / 2;
    midJoint.position.set(-0.48, sign * 0.3, 0);
    fGroup.add(midJoint);

    // Đốt 2 gập vào kẹp nhẹ viền quả cầu
    const seg2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.52, 0.095, 0.13)), brightChromeMat);
    seg2.position.set(-0.7, sign * 0.18, 0);
    seg2.rotation.z = sign * 0.42;
    fGroup.add(seg2);

    // Đệm kẹp cao su chống trượt ở đầu ngàm
    const pad = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.045, 0.14)), rubberPadMat);
    pad.position.set(-0.84, sign * 0.1, 0);
    pad.rotation.z = sign * 0.42;
    fGroup.add(pad);

    return fGroup;
  };

  armGroup.add(buildFinger(1));
  armGroup.add(buildFinger(-1));

  return {
    orbGroup,
    coreGroup,
    armGroup,
    orangeGlowMat,
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}

/**
 * Khối 3D trung tâm Hero:
 * Cánh tay robot kim loại bạc kẹp quả cầu Wireframe xoay 360° chứa lõi chip STM32, ESP32, JETSON, PIC...
 * - Cầm chuột kéo xoay 360° theo mọi trục (quaternion trackball) có quán tính mượt.
 * - Tự dừng render khi cuộn khỏi màn hình và tôn trọng prefers-reduced-motion.
 */
export function RoboticWireframeCore() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0.15, 0.18, 6.2);
    camera.lookAt(0.15, 0.05, 0);

    // Ánh sáng studio chuyên đánh bật kim loại bạc & chân chip vàng
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.85);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.9);
    key.position.set(4.5, 6.0, 5.5);
    scene.add(key);

    const coolFill = new THREE.DirectionalLight(0xc7d9f8, 1.45);
    coolFill.position.set(-5.0, 2.8, 3.5);
    scene.add(coolFill);

    const orangeRim = new THREE.DirectionalLight(0xff6a1a, 1.5);
    orangeRim.position.set(1.5, -3.2, -3.5);
    scene.add(orangeRim);

    const coreLight = new THREE.PointLight(0xff5f00, 2.4, 4.5);
    coreLight.position.set(-0.22, -0.08, 0.4);
    scene.add(coreLight);

    const { orbGroup, coreGroup, armGroup, orangeGlowMat, dispose } = buildSceneObjects();
    scene.add(orbGroup);
    scene.add(armGroup);

    const resize = () => {
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Kéo xoay 360° theo mọi trục với quán tính (trackball)
    let isDown = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    const axisY = new THREE.Vector3(0, 1, 0);
    const axisX = new THREE.Vector3(1, 0, 0);
    const deltaQuat = new THREE.Quaternion();

    const applySpin = (dx: number, dy: number) => {
      deltaQuat.setFromAxisAngle(axisY, dx);
      orbGroup.quaternion.premultiply(deltaQuat);
      deltaQuat.setFromAxisAngle(axisX, dy);
      orbGroup.quaternion.premultiply(deltaQuat);
    };

    const onDown = (e: PointerEvent) => {
      isDown = true;
      setDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      container.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = (e.clientX - lastX) * 0.009;
      const dy = (e.clientY - lastY) * 0.009;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = dx;
      velY = dy;
      applySpin(dx, dy);
    };

    const onUp = (e: PointerEvent) => {
      if (!isDown) return;
      isDown = false;
      setDragging(false);
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    container.addEventListener("pointerdown", onDown);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerup", onUp);
    container.addEventListener("pointercancel", onUp);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      raf = requestAnimationFrame(renderFrame);
      if (!visible) return;

      const t = clock.getElapsedTime();

      if (!isDown) {
        if (Math.abs(velX) > 0.0004 || Math.abs(velY) > 0.0004) {
          applySpin(velX, velY);
          velX *= 0.94;
          velY *= 0.94;
        } else if (!reduced) {
          applySpin(0.0042, 0.0014);
        }
      }

      if (!reduced) {
        // Lõi chip xoay lệch pha nhẹ bên trong quả cầu kiểu con quay hồi chuyển
        coreGroup.rotation.y = Math.sin(t * 0.55) * 0.25;
        coreGroup.rotation.x = Math.cos(t * 0.45) * 0.18;

        // Cánh tay robot thở cơ học cực nhẹ
        armGroup.position.y = 1.02 + Math.sin(t * 1.4) * 0.025;
        armGroup.rotation.z = 0.48 + Math.sin(t * 1.4) * 0.015;

        // Nhịp sáng dịu cho đỉnh cam
        orangeGlowMat.emissiveIntensity = 1.65 + Math.sin(t * 2.5) * 0.45;
      }

      renderer.render(scene, camera);
    };

    if (reduced) {
      applySpin(0.45, 0.25);
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onDown);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerup", onUp);
      container.removeEventListener("pointercancel", onUp);
      dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[370px] w-full select-none sm:h-[450px] lg:h-[520px]">
      <div
        ref={wrapRef}
        role="img"
        aria-label="Cánh tay robot kim loại bạc kẹp quả cầu Wireframe 3D chứa lõi vi mạch STM32, ESP32, Jetson, PIC — kéo chuột để xoay 360 độ"
        className={`size-full touch-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      />
    </div>
  );
}
