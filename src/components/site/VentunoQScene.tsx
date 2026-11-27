"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/** Tạo texture silkscreen + đường mạch đồng tinh tế cho mặt PCB của VENTUNO Q. */
function createPcbTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Nền PCB đen nhám pha xanh đậm đặc trưng dòng Arduino công nghiệp
  ctx.fillStyle = "#14191c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Lưới via đồng mờ
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 24; x < canvas.width; x += 28) {
    for (let y = 24; y < canvas.height; y += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Đường mạch đồng (traces) chạy từ khối SoC ra các cổng & header
  ctx.strokeStyle = "rgba(180, 195, 200, 0.14)";
  ctx.lineWidth = 2.2;
  const traces: [number, number][][] = [
    [[140, 120], [260, 120], [310, 170], [430, 170]],
    [[140, 145], [248, 145], [298, 195], [430, 195]],
    [[140, 480], [270, 480], [320, 430], [450, 430]],
    [[140, 505], [285, 505], [335, 455], [450, 455]],
    [[640, 140], [740, 140], [785, 185], [890, 185]],
    [[640, 165], [728, 165], [773, 210], [890, 210]],
    [[640, 475], [745, 475], [790, 520], [910, 520]],
    [[540, 535], [640, 535], [680, 575], [840, 575]],
  ];
  for (const pts of traces) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  // Đường nhấn Safety Orange mảnh trên PCB
  ctx.strokeStyle = "rgba(255, 95, 0, 0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(46, 594);
  ctx.lineTo(310, 594);
  ctx.stroke();

  // Silkscreen chữ kỹ thuật sắc nét
  ctx.fillStyle = "rgba(245, 245, 243, 0.88)";
  ctx.font = "700 28px monospace";
  ctx.fillText("VENTUNO Q", 52, 574);

  ctx.fillStyle = "rgba(255, 95, 0, 0.92)";
  ctx.font = "600 14px monospace";
  ctx.fillText("DUAL-BRAIN · 40 TOPS NPU", 232, 574);

  ctx.fillStyle = "rgba(220, 226, 230, 0.55)";
  ctx.font = "600 13px monospace";
  ctx.fillText("JHAT 40-PIN GPIO", 300, 56);
  ctx.fillText("UNO SHIELD I/O", 640, 608);
  ctx.fillText("STM32H5F5", 726, 378);
  ctx.fillText("M.2 NVMe", 748, 250);
  ctx.fillText("MIPI CSI ×3", 72, 235);
  ctx.fillText("CAN-FD", 904, 488);
  ctx.fillText("2.5GbE · USB3 · HDMI", 64, 430);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Tạo texture nhãn kim loại nhỏ trên nắp tản nhiệt. */
function createHeatsinkBadgeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#17191c";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "#ff5f00";
  ctx.fillRect(0, 0, 14, 128);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 44px sans-serif";
  ctx.fillText("VENTUNO Q", 36, 68);

  ctx.fillStyle = "rgba(255,255,255,0.62)";
  ctx.font = "600 21px monospace";
  ctx.fillText("QUALCOMM IQ8 · 40 TOPS", 38, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Tạo texture bóng đổ mềm dưới board. */
function createShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  grad.addColorStop(0, "rgba(10, 10, 10, 0.24)");
  grad.addColorStop(0.55, "rgba(10, 10, 10, 0.10)");
  grad.addColorStop(1, "rgba(10, 10, 10, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Dựng mô hình 3D bo mạch Arduino VENTUNO Q (160×100 mm):
 * - PCB đen nhám viền cam Safety Orange + silkscreen
 * - Khối tản nhiệt nhôm phay 14 lá + quạt tản nhiệt 7 cánh quay mượt
 * - Chip MCU STM32H5F5 + khe M.2 NVMe 2230
 * - Cổng công nghiệp: 2.5GbE, 2× USB 3.0, HDMI, USB-C PD, DC Jack, CAN-FD terminal, 3× MIPI CSI
 * - Header 40-pin JHAT (chân vàng) + Arduino UNO headers + LED trạng thái cam/xanh
 */
function buildVentunoQBoard() {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(obj: T) => {
    disposables.push(obj);
    return obj;
  };

  // Vật liệu dùng chung
  const pcbTex = createPcbTexture();
  if (pcbTex) track(pcbTex);
  const badgeTex = createHeatsinkBadgeTexture();
  if (badgeTex) track(badgeTex);

  const pcbTopMat = track(
    new THREE.MeshStandardMaterial({
      map: pcbTex ?? undefined,
      color: pcbTex ? 0xffffff : 0x14191c,
      roughness: 0.52,
      metalness: 0.15,
    }),
  );
  const pcbEdgeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff5f00,
      roughness: 0.42,
      metalness: 0.18,
    }),
  );
  const pcbBottomMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x101417,
      roughness: 0.6,
      metalness: 0.12,
    }),
  );
  const aluminumMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xc8ccd0,
      roughness: 0.28,
      metalness: 0.86,
    }),
  );
  const darkMetalMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x25282c,
      roughness: 0.38,
      metalness: 0.72,
    }),
  );
  const portSteelMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd6d9dc,
      roughness: 0.24,
      metalness: 0.9,
    }),
  );
  const matteBlackMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1c1f,
      roughness: 0.65,
      metalness: 0.12,
    }),
  );
  const goldMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd9a84e,
      roughness: 0.25,
      metalness: 0.92,
    }),
  );
  const orangeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff5f00,
      roughness: 0.35,
      metalness: 0.15,
    }),
  );
  const orangeLedMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff5f00,
      emissive: 0xff5f00,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    }),
  );
  const greenLedMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      emissive: 0x16a34a,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    }),
  );
  const usbBlueMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1d6fd6,
      roughness: 0.4,
    }),
  );
  const terminalGreenMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a5c3a,
      roughness: 0.55,
    }),
  );

  // 1. Thân PCB chính (tỉ lệ 160×100 mm -> 3.4 × 2.12 × 0.085)
  const W = 3.4;
  const D = 2.12;
  const H = 0.085;
  const pcbGeo = track(new THREE.BoxGeometry(W, H, D));
  const pcb = new THREE.Mesh(pcbGeo, [
    pcbEdgeMat,
    pcbEdgeMat,
    pcbTopMat,
    pcbBottomMat,
    pcbEdgeMat,
    pcbEdgeMat,
  ]);
  root.add(pcb);

  // 4 lỗ bắt ốc mạ vàng ở 4 góc
  const ringGeo = track(new THREE.CylinderGeometry(0.085, 0.085, H + 0.012, 20));
  const holeGeo = track(new THREE.CylinderGeometry(0.048, 0.048, H + 0.018, 16));
  for (const [x, z] of [
    [-W / 2 + 0.16, -D / 2 + 0.16],
    [W / 2 - 0.16, -D / 2 + 0.16],
    [-W / 2 + 0.16, D / 2 - 0.16],
    [W / 2 - 0.16, D / 2 - 0.16],
  ]) {
    const ring = new THREE.Mesh(ringGeo, goldMat);
    ring.position.set(x, 0, z);
    root.add(ring);
    const hole = new THREE.Mesh(holeGeo, matteBlackMat);
    hole.position.set(x, 0, z);
    root.add(hole);
  }

  // 2. Khối tản nhiệt nhôm phay + quạt chủ động trung tâm (Qualcomm Dragonwing IQ8)
  const hsGroup = new THREE.Group();
  hsGroup.position.set(-0.18, H / 2, -0.05);

  // Đế tản nhiệt
  const hsW = 1.48;
  const hsD = 1.24;
  const baseGeo = track(new THREE.BoxGeometry(hsW, 0.09, hsD));
  const hsBase = new THREE.Mesh(baseGeo, darkMetalMat);
  hsBase.position.y = 0.045;
  hsGroup.add(hsBase);

  // Thanh nhấn cam chạy dọc cạnh tản nhiệt
  const accentBarGeo = track(new THREE.BoxGeometry(hsW + 0.01, 0.032, 0.04));
  const accentBar = new THREE.Mesh(accentBarGeo, orangeMat);
  accentBar.position.set(0, 0.07, hsD / 2 + 0.01);
  hsGroup.add(accentBar);

  // 14 lá tản nhiệt nhôm phay
  const finCount = 14;
  const finGeo = track(new THREE.BoxGeometry(hsW - 0.04, 0.28, 0.026));
  const finMesh = new THREE.InstancedMesh(finGeo, aluminumMat, finCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < finCount; i++) {
    const z = -hsD / 2 + 0.07 + (i / (finCount - 1)) * (hsD - 0.14);
    dummy.position.set(0, 0.22, z);
    dummy.updateMatrix();
    finMesh.setMatrixAt(i, dummy.matrix);
  }
  finMesh.instanceMatrix.needsUpdate = true;
  hsGroup.add(finMesh);

  // Khung quạt tròn chìm trên đỉnh tản nhiệt
  const shroudOuter = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.45, 0.47, 0.11, 36)),
    darkMetalMat,
  );
  shroudOuter.position.set(0.08, 0.34, 0);
  hsGroup.add(shroudOuter);

  const shroudInner = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.39, 0.39, 0.12, 32)),
    matteBlackMat,
  );
  shroudInner.position.set(0.08, 0.345, 0);
  hsGroup.add(shroudInner);

  // Cụm cánh quạt quay được
  const fanRotor = new THREE.Group();
  fanRotor.position.set(0.08, 0.365, 0);
  const hub = new THREE.Mesh(track(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 24)), darkMetalMat);
  fanRotor.add(hub);
  const hubCap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.045, 0.045, 0.066, 20)), orangeMat);
  fanRotor.add(hubCap);

  const bladeGeo = track(new THREE.BoxGeometry(0.24, 0.014, 0.085));
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.y = angle;
    const blade = new THREE.Mesh(bladeGeo, matteBlackMat);
    blade.position.set(0.21, 0, 0);
    blade.rotation.x = 0.38;
    pivot.add(blade);
    fanRotor.add(pivot);
  }
  hsGroup.add(fanRotor);

  // Nhãn VENTUNO Q trên cạnh trái tản nhiệt
  if (badgeTex) {
    const badgeMat = track(
      new THREE.MeshStandardMaterial({
        map: badgeTex,
        roughness: 0.35,
        metalness: 0.3,
      }),
    );
    const badge = new THREE.Mesh(track(new THREE.PlaneGeometry(0.68, 0.17)), badgeMat);
    badge.rotation.x = -Math.PI / 2;
    badge.position.set(-0.34, 0.365, hsD / 2 - 0.13);
    hsGroup.add(badge);
  }
  root.add(hsGroup);

  // 3. MCU STM32H5F5 (Real-time Brain) + tụ điện SMD xung quanh
  const mcu = new THREE.Mesh(track(new THREE.BoxGeometry(0.32, 0.045, 0.32)), matteBlackMat);
  mcu.position.set(0.95, H / 2 + 0.022, 0.14);
  root.add(mcu);
  const mcuDot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 12)), aluminumMat);
  mcuDot.position.set(0.84, H / 2 + 0.024, 0.03);
  root.add(mcuDot);

  // 4. Module M.2 2230 NVMe SSD (góc trên phải)
  const ssdGroup = new THREE.Group();
  ssdGroup.position.set(1.06, H / 2 + 0.06, -0.42);
  const ssdBoard = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 0.028, 0.46)), matteBlackMat);
  ssdGroup.add(ssdBoard);
  const ssdChip = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.036, 0.24)), darkMetalMat);
  ssdChip.position.set(0.06, 0.015, 0);
  ssdGroup.add(ssdChip);
  const ssdSlot = new THREE.Mesh(track(new THREE.BoxGeometry(0.09, 0.08, 0.48)), darkMetalMat);
  ssdSlot.position.set(-0.32, -0.02, 0);
  ssdGroup.add(ssdSlot);
  const ssdScrew = new THREE.Mesh(track(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12)), portSteelMat);
  ssdScrew.position.set(0.29, -0.01, 0);
  ssdGroup.add(ssdScrew);
  root.add(ssdGroup);

  // 5. Cụm cổng công nghiệp cạnh trái (2.5GbE, 2× USB 3.0, HDMI, USB-C PD, DC Barrel)
  const leftX = -W / 2 + 0.16;

  // 2.5GbE RJ45 Ethernet
  const eth = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.28, 0.34)), portSteelMat);
  eth.position.set(leftX + 0.04, H / 2 + 0.14, 0.62);
  root.add(eth);
  const ethHole = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.18, 0.24)), matteBlackMat);
  ethHole.position.set(-W / 2 - 0.01, H / 2 + 0.13, 0.62);
  root.add(ethHole);

  // 2× USB 3.0 Type-A
  for (const zOff of [0.22, -0.14]) {
    const usb = new THREE.Mesh(track(new THREE.BoxGeometry(0.36, 0.26, 0.28)), portSteelMat);
    usb.position.set(leftX + 0.02, H / 2 + 0.13, zOff);
    root.add(usb);
    const usbIn = new THREE.Mesh(track(new THREE.BoxGeometry(0.04, 0.16, 0.2)), matteBlackMat);
    usbIn.position.set(-W / 2 - 0.008, H / 2 + 0.13, zOff);
    root.add(usbIn);
    const tongue = new THREE.Mesh(track(new THREE.BoxGeometry(0.045, 0.025, 0.16)), usbBlueMat);
    tongue.position.set(-W / 2 - 0.006, H / 2 + 0.16, zOff);
    root.add(tongue);
  }

  // HDMI Type-A
  const hdmi = new THREE.Mesh(track(new THREE.BoxGeometry(0.26, 0.13, 0.3)), portSteelMat);
  hdmi.position.set(leftX - 0.03, H / 2 + 0.065, -0.5);
  root.add(hdmi);

  // USB-C PD / DP
  const usbc = new THREE.Mesh(track(new THREE.BoxGeometry(0.2, 0.08, 0.19)), portSteelMat);
  usbc.position.set(leftX - 0.05, H / 2 + 0.04, -0.78);
  root.add(usbc);

  // DC Barrel Jack 7-24V (góc dưới trái)
  const dcJack = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.22, 0.2)), matteBlackMat);
  dcJack.position.set(-W / 2 + 0.56, H / 2 + 0.11, D / 2 - 0.14);
  root.add(dcJack);

  // 6. Cổng CAN-FD Screw Terminal (cạnh phải dưới)
  const canTerm = new THREE.Mesh(track(new THREE.BoxGeometry(0.22, 0.21, 0.34)), terminalGreenMat);
  canTerm.position.set(W / 2 - 0.14, H / 2 + 0.105, 0.48);
  root.add(canTerm);
  for (const z of [0.38, 0.48, 0.58]) {
    const screw = new THREE.Mesh(track(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 12)), portSteelMat);
    screw.position.set(W / 2 - 0.14, H / 2 + 0.22, z);
    root.add(screw);
  }

  // 7. 3× MIPI CSI Camera Connectors
  const csiGeo = track(new THREE.BoxGeometry(0.07, 0.06, 0.32));
  for (const z of [-0.62, -0.22, 0.18]) {
    const csi = new THREE.Mesh(csiGeo, darkMetalMat);
    csi.position.set(-1.08, H / 2 + 0.03, z);
    root.add(csi);
    const latch = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, 0.072, 0.28)), aluminumMat);
    latch.position.set(-1.05, H / 2 + 0.036, z);
    root.add(latch);
  }

  // 8. Header 40-pin Raspberry Pi JHAT (2×20 chân vàng, cạnh trên)
  const gpioBase = new THREE.Mesh(track(new THREE.BoxGeometry(1.42, 0.055, 0.16)), matteBlackMat);
  gpioBase.position.set(0.15, H / 2 + 0.028, -D / 2 + 0.14);
  root.add(gpioBase);

  const pinGeo = track(new THREE.BoxGeometry(0.018, 0.19, 0.018));
  const pins = new THREE.InstancedMesh(pinGeo, goldMat, 40);
  let idx = 0;
  for (let col = 0; col < 20; col++) {
    for (let row = 0; row < 2; row++) {
      dummy.position.set(-0.51 + col * 0.069, H / 2 + 0.11, -D / 2 + 0.105 + row * 0.07);
      dummy.updateMatrix();
      pins.setMatrixAt(idx++, dummy.matrix);
    }
  }
  pins.instanceMatrix.needsUpdate = true;
  root.add(pins);

  // 9. Arduino UNO Female Headers (cạnh dưới phải)
  const uno1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 0.16, 0.085)), matteBlackMat);
  uno1.position.set(0.55, H / 2 + 0.08, D / 2 - 0.13);
  root.add(uno1);
  const uno2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.54, 0.16, 0.085)), matteBlackMat);
  uno2.position.set(1.2, H / 2 + 0.08, D / 2 - 0.13);
  root.add(uno2);

  // 10. Đèn LED trạng thái (Safety Orange + Online Green)
  const ledOrange = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 0.03, 0.04)), orangeLedMat);
  ledOrange.position.set(0.68, H / 2 + 0.016, 0.62);
  root.add(ledOrange);

  const ledGreen = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 0.03, 0.04)), greenLedMat);
  ledGreen.position.set(0.8, H / 2 + 0.016, 0.62);
  root.add(ledGreen);

  // Bóng đổ mềm phía dưới bo mạch
  const shadowTex = createShadowTexture();
  if (shadowTex) track(shadowTex);
  const shadowPlane = new THREE.Mesh(
    track(new THREE.PlaneGeometry(4.4, 3.0)),
    track(
      new THREE.MeshBasicMaterial({
        map: shadowTex ?? undefined,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      }),
    ),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.62;

  return {
    root,
    shadowPlane,
    fanRotor,
    orangeLedMat,
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}

/**
 * Khối 3D tương tác bo mạch Arduino VENTUNO Q.
 * - Nghiêng mượt theo chuột + kéo xoay 360° trực tiếp.
 * - Tự dừng render khi cuộn khỏi màn hình và tôn trọng prefers-reduced-motion.
 */
export function VentunoQScene() {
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
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 2.35, 4.95);
    camera.lookAt(0, 0.05, 0);

    // Ánh sáng studio nổi khối trên nền Hero tối (tách bật nhôm phay, chân vàng và viền cam)
    const hemi = new THREE.HemisphereLight(0xffffff, 0x1a2230, 1.55);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf2, 2.75);
    key.position.set(4.2, 7.0, 4.8);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xdbeafe, 1.25);
    fill.position.set(-4.8, 3.6, 3.0);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xff6a1a, 1.45);
    rim.position.set(2.4, 1.5, -4.5);
    scene.add(rim);

    const { root, shadowPlane, fanRotor, orangeLedMat, dispose } = buildVentunoQBoard();

    // Góc trình diễn mặc định kiểu Industrial Showcase
    const BASE_RX = 0.42;
    const BASE_RY = -0.46;
    const BASE_RZ = 0.08;
    root.rotation.set(BASE_RX, BASE_RY, BASE_RZ);
    scene.add(root);
    scene.add(shadowPlane);

    const resize = () => {
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Tương tác chuột & kéo xoay
    let pointerX = 0;
    let pointerY = 0;
    let isDown = false;
    let lastX = 0;
    let lastY = 0;
    let dragRy = 0;
    let dragRx = 0;

    const onWindowMove = (e: PointerEvent) => {
      if (isDown) {
        dragRy += (e.clientX - lastX) * 0.0085;
        dragRx = Math.max(-0.55, Math.min(0.65, dragRx + (e.clientY - lastY) * 0.0065));
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onDown = (e: PointerEvent) => {
      isDown = true;
      setDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      if (!isDown) return;
      isDown = false;
      setDragging(false);
    };

    container.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    // Chỉ render khi hiển thị trong viewport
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
      if (!reduced) {
        fanRotor.rotation.y -= 0.14;
        orangeLedMat.emissiveIntensity = 1.4 + Math.sin(t * 2.8) * 0.55;
        root.position.y = Math.sin(t * 1.4) * 0.065;
        shadowPlane.scale.setScalar(1 - Math.sin(t * 1.4) * 0.035);
      }

      const targetRx = BASE_RX + dragRx + pointerY * 0.12;
      const targetRy = BASE_RY + dragRy + pointerX * 0.2;
      root.rotation.x += (targetRx - root.rotation.x) * 0.07;
      root.rotation.y += (targetRy - root.rotation.y) * 0.07;

      renderer.render(scene, camera);
    };

    if (reduced) {
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", onUp);
      dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[340px] w-full select-none sm:h-[420px] lg:h-[520px]">
      <div
        ref={wrapRef}
        aria-label="Mô hình 3D tương tác bo mạch Arduino VENTUNO Q"
        role="img"
        className={`size-full touch-pan-y ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      />
      <div className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-2 rounded-full border border-white/15 bg-screen/75 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur-md">
        <span className="size-1.5 rounded-full bg-highlight" aria-hidden />
        VENTUNO Q · Kéo để xoay 3D
      </div>
    </div>
  );
}
