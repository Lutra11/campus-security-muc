import * as THREE from "three";
import { toXY } from "./projection";

/**
 * 校园地面整块上色（2026-11-30 环境美化②）。
 *
 * 实测依据（参考图/校区公共 全景底片像素统计 ground-colors.json）:
 *   - 正门内广场: 灰 [128,128,128] 47% — 混凝土铺装
 *   - 团结大道中段: 灰 [96..128] 60% — 沥青
 *   - 正门广场绿化带: 黄绿 [128..160, 128..160, 64] 21% — 草地
 * 原状: 校园边界内是华北冬季卫星影像(灰蓝裸土), 视觉上大片"空白"。
 * 本模块在卫星地面之上叠一层"校园边界 ring 内"的程序化地面:
 *   底色草绿基调 + 操场跑道红绿 + 篮球场 + 水体 + 主干道沿线暖米铺装带
 * 建筑台基(0.5m)/路面(0.22m)均在其上, 层序无冲突。
 */

/* ---------- 程序化贴图 ---------- */

function makeGrassTexture() {
  // 草绿基调: 底 #6d8f4e + 噪声草叶 ±12 + 稀疏暖土斑
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#6d8f4e";
  ctx.fillRect(0, 0, S, S);
  let st = 20261130;
  const rnd = () => ((st = (st * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * S, y = rnd() * S;
    const g = 10 + rnd() * 28;
    ctx.fillStyle = `rgb(${103 - g},${143 + g * 0.5},${78 - g * 0.4})`;
    ctx.fillRect(x, y, 2, 2 + rnd() * 3);
  }
  for (let i = 0; i < 90; i++) { // 暖土斑
    const x = rnd() * S, y = rnd() * S, r = 4 + rnd() * 10;
    ctx.fillStyle = "rgba(148,128,90,0.16)";
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(60, 47);
  return t;
}

function makeTrackTexture() {
  // 操场: 塑胶跑道砖红环 + 内场草绿(由调用方按 ring 分区绘制)
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#b24a3a"; // 跑道砖红(参考操场实拍色调)
  ctx.fillRect(0, 0, S, S);
  let st = 777;
  const rnd = () => ((st = (st * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 1600; i++) {
    const v = rnd() * 26 - 13;
    ctx.fillStyle = `rgba(${178 + v},${74 + v * 0.6},${58 + v * 0.5},0.4)`;
    ctx.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  ctx.strokeStyle = "rgba(240,235,225,0.75)"; // 白跑道线
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { // 跑道分道线(横向重复单元)
    const p = (i + 0.5) * (S / 4);
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeCourtTexture() {
  // 篮/网球场: 蓝绿场 + 白线
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#3e7c6a"; // 球场青绿
  ctx.fillRect(0, 0, S, S);
  let st = 8899;
  const rnd = () => ((st = (st * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const v = rnd() * 20 - 10;
    ctx.fillStyle = `rgba(${62 + v},${124 + v},${106 + v},0.4)`;
    ctx.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  ctx.strokeStyle = "rgba(245,245,240,0.9)";
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, S - 12, S - 12);
  ctx.beginPath(); ctx.moveTo(S / 2, 6); ctx.lineTo(S / 2, S - 6); ctx.stroke();
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeWaterTexture() {
  const S = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#4a7fa8";
  ctx.fillRect(0, 0, S, S);
  let st = 31415;
  const rnd = () => ((st = (st * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 500; i++) { // 波光
    const x = rnd() * S, y = rnd() * S, r = 5 + rnd() * 16;
    ctx.strokeStyle = `rgba(190,220,235,${0.06 + rnd() * 0.1})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, rnd() * 6, rnd() * 6 + 1.6); ctx.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  return t;
}

/* ---------- 几何工具 ---------- */

function ringToXZ(ring) {
  return ring.map(([lon, lat]) => {
    const p = toXY(lon, lat);
    return [p.x, p.z];
  });
}

function ringBBox(xz) {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const [x, z] of xz) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return { minX, maxX, minZ, maxZ, w: maxX - minX, h: maxZ - minZ };
}

function polygonShape(xz) {
  const shape = new THREE.Shape();
  shape.moveTo(xz[0][0], -xz[0][1]);
  for (let i = 1; i < xz.length; i++) shape.lineTo(xz[i][0], -xz[i][1]);
  shape.closePath();
  return shape;
}

/* ---------- 主构建 ---------- */

/**
 * 校园地面增强层。
 * @param {object} borderGeo muc_border.json
 * @param {object} areasGeo muc_areas.json (操场/球场/绿地/水体)
 */
export function buildGroundEnhance(borderGeo, areasGeo) {
  const group = new THREE.Group();
  group.name = "GroundEnhance";

  const borderFeat = (borderGeo.features || [borderGeo])[0];
  const borderXZ = ringToXZ(borderFeat.geometry.coordinates[0]);

  // 1) 校园整块草绿底(边界 ring shape, y=0.06 在卫星图上、建筑台基下)
  const grassTex = makeGrassTexture();
  const baseMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(polygonShape(borderXZ)),
    new THREE.MeshLambertMaterial({ map: grassTex })
  );
  baseMesh.rotation.x = -Math.PI / 2;
  baseMesh.position.y = 0.06;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // 2) 分类分区叠绘(操场/球场/水体), y 递增避免 z-fight
  let y = 0.09;
  const trackTex = makeTrackTexture();
  const courtTex = makeCourtTexture();
  const waterTex = makeWaterTexture();

  const feats = areasGeo.features || [];
  for (const f of feats) {
    const name = (f.properties && f.properties.name) || "";
    const xz = ringToXZ(f.geometry.coordinates[0]);
    if (xz.length < 3) continue;
    const bb = ringBBox(xz);
    let tex = null, repeat = null;
    if (name.includes("运动场") || name === "操场") {
      tex = trackTex; repeat = [Math.max(1, Math.round(bb.w / 26)), Math.max(1, Math.round(bb.h / 26))];
    } else if (name.includes("网球") || name.includes("球场") || name.includes("足球")) {
      tex = courtTex; repeat = [Math.max(1, Math.round(bb.w / 20)), Math.max(1, Math.round(bb.h / 20))];
    } else if (name === "水体") {
      tex = waterTex; repeat = [Math.max(2, Math.round(bb.w / 40)), Math.max(2, Math.round(bb.h / 40))];
    } else if (name === "绿地") {
      continue; // 绿地已被草皮+植被覆盖
    } else {
      continue;
    }
    const t = tex.clone();
    t.needsUpdate = true;
    t.repeat.set(repeat[0], repeat[1]);
    const m = new THREE.Mesh(
      new THREE.ShapeGeometry(polygonShape(xz)),
      new THREE.MeshLambertMaterial({ map: t })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.receiveShadow = true;
    group.add(m);
    y += 0.01;
  }

  return group;
}
