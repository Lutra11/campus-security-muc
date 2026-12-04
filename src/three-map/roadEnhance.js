import * as THREE from "three";
import { toXY } from "./projection";

/**
 * 道路增强渲染（2026-11-30 环境美化）。
 *
 * 原 buildRoads 是 105 条 2 点白色细线叠在卫星图上, 无宽度无路面质感。
 * 本模块生成带真实宽度的贴地路面:
 *   1. 实体路面: 沿路网 polyline 挤出定宽 ribbon (深灰沥青 + 程序化颗粒纹理)
 *   2. 路缘石: 具名主干道两侧浅灰路缘带
 *   3. 中线: 主干道中央低饱和黄虚线
 *   4. 分级: 团结/进步/复兴大道 11m, 求知/知行/共美路 8m, 无名支路 5m
 *
 * 管线模式切换仍由 campus_3D.vue 控制 roadsGroup.visible —
 * 本模块产物挂入 roadsGroup 同级的独立 group "roadSurfaces", 由调用方决定显隐。
 */

const ROAD_CATALOG = {
  团结大道: { width: 11, curb: true, dash: true },
  进步大道: { width: 11, curb: true, dash: true },
  复兴大道: { width: 11, curb: true, dash: true },
  求知路: { width: 8, curb: true, dash: true },
  知行路: { width: 8, curb: true, dash: true },
  共美路: { width: 8, curb: true, dash: true },
};
const DEFAULT_ROAD = { width: 5, curb: false, dash: false };

// 路面色板（与卫星影像协调的深色调）
const ASPHALT = "#3f4348"; // 主干道深灰沥青
const ASPHALT_MINOR = "#4a4f55"; // 支路稍浅
const CURB = "#9aa0a6"; // 路缘石浅灰
const DASH = "#d9c46a"; // 低饱和黄中线

/** 程序化沥青画布: 底色 + 颗粒噪声 + 混凝土横缝 */
function makeAsphaltTexture(baseColor) {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    const a = 0.02 + Math.random() * 0.05;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }
  for (let i = 0; i < 500; i++) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    const a = 0.03 + Math.random() * 0.06;
    ctx.fillStyle = `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }
  // 横向接缝（贴图 1 单位 = 4m，缝距 4m）
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 1;
  for (let k = 0; k <= 4; k++) {
    const yy = (k * S) / 4 + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, yy);
    ctx.lineTo(S, yy);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/** 虚线中线画布（u=沿路向, v=横向; u 周期 12m: 6m 实 6m 空） */
function makeDashTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 32);
  ctx.fillStyle = DASH;
  ctx.fillRect(0, 4, 128, 24); // 实半周期, 纵向留边
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * 沿 polyline 挤出定宽贴地条带。
 * 返回 BufferGeometry: positions/uvs/indices, uv.y=沿路累计米数/4 (4m/贴图单元),
 * uv.x=横向 0..1。
 */
function ribbonGeometry(pts, halfW, yOffset) {
  const positions = [];
  const uvs = [];
  const indices = [];
  // 每点方向 = 前后段平均
  const dirs = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b.x - a.x;
    let dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    dx /= len;
    dz /= len;
    return { x: dz, z: -dx }; // 左法线
  });
  let vAcc = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const n = dirs[i];
    if (i > 0) {
      vAcc += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    }
    const v = vAcc / 4; // 4m 一贴图单元
    positions.push(p.x + n.x * halfW, yOffset, p.z + n.z * halfW);
    positions.push(p.x - n.x * halfW, yOffset, p.z - n.z * halfW);
    uvs.push(0, v);
    uvs.push(1, v);
    if (i > 0) {
      const b0 = (i - 1) * 2;
      indices.push(b0, b0 + 1, b0 + 2, b0 + 1, b0 + 3, b0 + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** 虚线中线: 窄条带 (宽 0.35m), 用 dash 贴图 u 方向重复 */
function dashGeometry(pts, halfW, yOffset) {
  const g = ribbonGeometry(pts, halfW, yOffset);
  // 改 uv: x 全用 0.5 附近贴图中心带, y=累计米/12
  const uv = g.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) {
    uv.setY(i, uv.getY(i) / 3); // 4m 单位 → 12m 周期
    uv.setX(i, uv.getX(i) * 0.25 + 0.375); // 0..1 → 0.375..0.625 取中线带
  }
  uv.needsUpdate = true;
  return g;
}

/**
 * 构建道路曲面组。
 * @returns THREE.Group name="roadSurfaces"
 *   userData: { count, totalLen } 供运行时验证
 */
export function buildRoadSurfaces(roadsGeojson) {
  const group = new THREE.Group();
  group.name = "roadSurfaces";

  const texMain = makeAsphaltTexture(ASPHALT);
  const texMinor = makeAsphaltTexture(ASPHALT_MINOR);
  const texCurb = makeAsphaltTexture(CURB);
  const texDash = makeDashTexture();

  const matMain = new THREE.MeshLambertMaterial({ map: texMain });
  const matMinor = new THREE.MeshLambertMaterial({ map: texMinor });
  const matCurb = new THREE.MeshLambertMaterial({ map: texCurb });
  const matDash = new THREE.MeshBasicMaterial({
    map: texDash,
    transparent: true,
    depthWrite: false,
  });

  let totalLen = 0;
  let count = 0;
  for (const feature of roadsGeojson.features) {
    const name = (feature.properties && feature.properties.name) || "";
    const spec = ROAD_CATALOG[name] || DEFAULT_ROAD;
    const coords = feature.geometry.coordinates;
    if (!coords || coords.length < 2) continue;
    const pts = coords.map(([lon, lat]) => toXY(lon, lat));
    if (pts.length < 2) continue;

    const isMain = !!ROAD_CATALOG[name];
    const halfW = spec.width / 2;
    const yRoad = 0.22;
    const yCurb = 0.26;
    const yDash = 0.3;

    // 路面
    const road = new THREE.Mesh(ribbonGeometry(pts, halfW, yRoad), isMain ? matMain : matMinor);
    road.userData = { roadName: name, width: spec.width };
    group.add(road);

    // 路缘石（主干道）
    if (spec.curb) {
      const curbW = halfW + 0.55;
      const gL = ribbonGeometry(pts, curbW, yCurb);
      const gR = ribbonGeometry(pts, curbW, yCurb);
      // 左右各一条 0.55m 宽窄带: 通过缩放 uv.x 后平移顶点难; 简化: 整宽再叠一层路面盖中间
      // → 实际做法: curb 用整宽 ribbon(浅色), 再在上面叠窄一点的原色路面(0.55 边距)
      group.add(new THREE.Mesh(gL, matCurb));
      const innerHalf = halfW - 0.18; // 略窄避免 z-fighting, curb 边缘露出 0.55m
      const inner = ribbonGeometry(pts, innerHalf, yRoad + 0.02);
      group.add(new THREE.Mesh(inner, isMain ? matMain : matMinor));
      void gR;
    }

    // 中线
    if (spec.dash) {
      group.add(new THREE.Mesh(dashGeometry(pts, 0.18, yDash), matDash));
    }

    // 里程
    for (let i = 1; i < pts.length; i++) {
      totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    }
    count++;
  }
  group.userData = { count, totalLen: Math.round(totalLen) };
  return group;
}
