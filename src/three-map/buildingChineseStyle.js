import * as THREE from "three";
import { toXY } from "./projection";
import { buildCampusRoofCrown } from "./campusRoof.mjs";
import { buildContourRoof } from "./contourRoof.mjs";

/**
 * 现代新中式（新中国风）教育建筑程序化建模。
 *
 * 设计转译（提示词 → 建模要素）：
 *   - 檐口：楼顶一圈挑檐板 + 立面画布顶部檐口线脚（简式转译，无斗拱）
 *   - 坡屋顶：宿舍/小建筑/图书馆(智慧中心)用深灰青瓦四坡顶；
 *     L 形/围合形楼做矩形分解 → 组合四坡顶，“分合有致”
 *   - 门廊柱廊：主入口台基 + 朱砂红圆柱 + 朱砂雨棚（轴线中正，居长边中点）
 *   - 色彩：浅米灰石材基底 + 深灰青砖勒脚 + 朱砂红窗楣/立柱，素雅克制
 *   - 现代：大面积玻璃幕墙（教学/图书馆底层）+ 规整竖向长窗
 *   - 图书馆：国子监意象——重檐（上层四坡顶 + 下层环檐）
 *
 * 细节几何统一在 OBB（最小旋转包围盒）子坐标系内构建：
 *   sub.position=(cx,0,cz), sub.rotation.y=-θ；局部 X=U 长轴, Z=V 短轴。
 * 挂在主 mesh 下，raycast 拾取 recursive=false 不受影响。
 */

// ---------------------------------------------------------------- 色彩体系
// 2026-11-30 按参考图实测修正（ASCII 像素分析, 见 %LOCALAPPDATA%/Temp/campus-shots/pixel-analysis.json）
// 实测: 综合楼=暖棕木格栅立面(#b08968) + 深灰分格线; 日新楼=灰白墙(#e8e8e6)+深窗;
//       正门/大道=暖米色调; 图书馆=蓝灰玻璃占比高
export const CS_PALETTE = {
  stone: "#e5e3dd", // 浅暖灰白主墙（日新楼实测 #e8e8e6, 略加暖）
  stoneLight: "#f0eee8", // 石材亮面（层间带/檐口板）
  paving: "#c8c2b1", // 屋面铺装
  brick: "#5c6160", // 深灰青砖（勒脚/基座）
  brickDark: "#4f5453", // 青砖深缝
  cinnabar: "#9e3b28", // 朱砂红（立柱/窗楣/线条）
  cinnabarDeep: "#7d2c1e", // 朱砂深
  tile: "#4b4e53", // 深灰青瓦
  glass: "#3b566e", // 玻璃蓝灰
  glassDeep: "#22333f", // 玻璃深
  frame: "#3a3d40", // 窗框深灰
  eave: "#d6d0bf", // 檐口板暖白
  wood: "#b08968", // 暖棕木饰面（综合楼实测主导色）
  woodDeep: "#8d6a4d", // 木饰面深（分格线/阴影）
};

// 楼型 → 立面色带方案（实测各楼主导色）
// teaching(综合/日新) = 灰白墙; dorm/public/small = 米暖墙; library = 米白+蓝灰玻璃;
export const FACADE_SCHEMES = {
  teaching: { base: "#e5e3dd", band: "#f0eee8", plinth: "#5c6160" },
  library: { base: "#e5e3dd", band: "#f0eee8", plinth: "#5c6160" },
  dorm: { base: "#d8d2c3", band: "#e7e2d4", plinth: "#5c6160" },
  public: { base: "#d8d2c3", band: "#e7e2d4", plinth: "#5c6160" },
  small: { base: "#d8d2c3", band: "#e7e2d4", plinth: "#5c6160" },
};

// ---------------------------------------------------------------- 风格判定
/**
 * 楼型 → 新中式形制（2026-11-30 按参考图实测修订）。
 *   library  图书馆（智慧中心）：重檐四坡顶 + 蓝灰玻璃占比高
 *   complex  综合楼：平顶 + 暖棕木格栅主立面 + 中央朱砂入口 + 顶部白檐口
 *   dorm     宿舍：青瓦组合四坡顶 + 米暖墙 + 阳台栏板
 *   teaching 教学楼（日新实测）：灰白墙 + 深色窗 + 平顶 + 檐口板 + 门廊
 *   public   公共场馆（运动/活动/医院/商贸/看台…）：平顶 + 檐口板 + 门廊
 *   small    小建筑（1 层 / 矮楼 / footprint<400㎡）：小青瓦坡顶，无门廊
 * @param {object} info 含 geojson 的 { name, height, levels, ring }
 */
export function styleKeyFor(info) {
  const n = String(info.name || "");
  if (/智慧中心|图书馆/.test(n)) return "library";
  if (/综合楼/.test(n)) return "complex";
  if (/宿舍/.test(n)) return "dorm";
  if (/明德|日新|致远|博文|崇理|生物与环境|信息工程/.test(n)) return "teaching";
  if (/运动|活动|医院|商贸|物流|健康|看台/.test(n)) return "public";
  if ((info.height || 12.8) <= 6.5 || (info.levels || 4) <= 1) return "small";
  if (ringAreaM2(info.ring) < 400) return "small";
  return "teaching";
}

export function isPitchedStyle(styleKey) {
  return styleKey === "dorm" || styleKey === "small" || styleKey === "library";
}

// ---------------------------------------------------------------- 立面画布
/**
 * 整楼一张立面画布（v 方向贴 1 次，repeat.y = 1/height；u 方向 8m 一单元）。
 * 2026-11-30 按参考图实测分楼型渲染：
 *   complex  综合楼：暖棕木格栅主面 + 深灰分格线 + 白檐口
 *   teaching 日新楼：灰白墙 + 深色窗 + 底层深框幕墙
 *   library  图书馆：米白墙 + 蓝灰玻璃大窗
 *   dorm     宿舍：米暖墙 + 阳台栏板 + 朱砂窗楣
 * 其余楼型沿用米灰石材体系（校区公共实拍为暖米色调）
 */
export function makeChineseFacade(name, levels, height, styleKey) {
  const lv = Math.max(1, levels || Math.round((height || 12.8) / 3.2));
  const H = lv * 72;
  const W = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const pxPerM = H / (height || 12.8);
  const isTeach = styleKey === "teaching" || styleKey === "library";
  const isDorm = styleKey === "dorm";
  const isComplex = styleKey === "complex";

  // 色带方案（FACADE_SCHEMES 实测值）
  const scheme = FACADE_SCHEMES[styleKey] || FACADE_SCHEMES.teaching;

  // 1. 主墙底色（分楼型）+ 细颗粒 + 水平密缝
  ctx.fillStyle = scheme.base;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = i % 2 ? "#ffffff" : "#8a8577";
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
  ctx.globalAlpha = 0.1;
  ctx.fillStyle = "#6b6659";
  for (let y = 0; y < H; y += 0.6 * pxPerM) ctx.fillRect(0, y, W, 1);
  ctx.globalAlpha = 1;

  const floorH = H / lv;

  // 1a. 综合楼：暖棕木格栅整体立面（实测主导色 #b08968 区块）
  if (isComplex) {
    ctx.fillStyle = CS_PALETTE.wood;
    ctx.fillRect(0, 0, W, H - 1.2 * pxPerM); // 全高木色底（勒脚以下再压深灰）
    // 深木色竖向格栅条（竖梃阵列，约 0.9m 一根）
    const nLouver = Math.round((W / (8 / 0.9))); // 8m 单元 ≈ 9 根
    ctx.fillStyle = CS_PALETTE.woodDeep;
    for (let i = 0; i <= nLouver; i++) {
      const x = (i / nLouver) * W;
      ctx.fillRect(x, 0, Math.max(1, (0.09 * W) / 8), H - 1.2 * pxPerM);
    }
    // 木格栅横向分格线（每层一道）
    ctx.fillStyle = "rgba(61,42,28,0.35)";
    for (let f = 1; f < lv; f++) {
      ctx.fillRect(0, H - f * floorH, W, Math.max(1, 0.05 * pxPerM));
    }
  }

  // 2. 底层青砖勒脚 1.2m（横缝 0.2m、竖缝错位排砖）
  const plinthH = 1.2 * pxPerM;
  ctx.fillStyle = CS_PALETTE.brick;
  ctx.fillRect(0, H - plinthH, W, plinthH);
  ctx.strokeStyle = CS_PALETTE.brickDark;
  ctx.lineWidth = 1;
  for (let y = H - plinthH; y < H; y += 0.2 * pxPerM) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    const row = Math.round(y / (0.2 * pxPerM));
    for (let k = 0; k < 16; k++) {
      const x = ((k + (row % 2) * 0.5) * W) / 16;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 0.2 * pxPerM); ctx.stroke();
    }
  }

  // 3. 各层窗阵
  const cols = 4;
  const winW = W / cols;
  for (let f = 0; f < lv; f++) {
    const fy0 = H - (f + 1) * floorH; // 该层顶
    ctx.fillStyle = scheme.band; // 层间带
    ctx.fillRect(0, fy0, W, 0.28 * pxPerM);
    ctx.fillStyle = "#a49e8d";
    ctx.fillRect(0, fy0 + 0.28 * pxPerM, W, 1);

    const isCurtain = isTeach && f === 0; // 教学楼底层玻璃幕墙
    const isComplexMid = isComplex && f > 0; // 综合楼 2 层起窗带
    for (let c = 0; c < cols; c++) {
      const x = c * winW;
      const pad = winW * (isCurtain ? 0.04 : 0.16);
      const wx = x + pad, ww = winW - pad * 2;
      let top = fy0 + 0.45 * pxPerM;
      let bot = isCurtain ? fy0 + floorH - 0.15 * pxPerM : fy0 + floorH - 0.85 * pxPerM;
      if (isComplexMid) { // 综合楼: 窗带嵌入木格栅，稍窄高窗
        top = fy0 + 0.6 * pxPerM;
        bot = fy0 + floorH - 1.0 * pxPerM;
      }
      const wy = top, wh = bot - top;

      if (!isCurtain && !isComplexMid) { // 朱砂窗楣（宿舍/教学）
        ctx.fillStyle = CS_PALETTE.cinnabar;
        ctx.fillRect(wx - 2, wy - 0.16 * pxPerM, ww + 4, 0.16 * pxPerM);
        ctx.fillStyle = CS_PALETTE.cinnabarDeep;
        ctx.fillRect(wx - 2, wy - 0.02 * pxPerM, ww + 4, 2);
      }
      ctx.fillStyle = isComplexMid ? CS_PALETTE.woodDeep : CS_PALETTE.frame; // 窗框
      ctx.fillRect(wx - 2, wy, ww + 4, wh + 4);
      const g = ctx.createLinearGradient(0, wy, 0, wy + wh); // 玻璃
      g.addColorStop(0, isCurtain ? "#4d6d88" : CS_PALETTE.glass);
      g.addColorStop(1, CS_PALETTE.glassDeep);
      ctx.fillStyle = g;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.fillStyle = CS_PALETTE.frame; // 竖梃
      const mull = isDorm ? 1 : 2;
      for (let m = 1; m <= mull; m++) {
        ctx.fillRect(wx + (ww * m) / (mull + 1) - 1, wy, 2, wh);
      }
      ctx.globalAlpha = 0.14; // 高光
      ctx.fillStyle = "#cfe3ff";
      ctx.fillRect(wx + 2, wy + 2, ww * 0.26, wh - 4);
      ctx.globalAlpha = 1;

      if (isDorm) { // 阳台栏板
        ctx.fillStyle = CS_PALETTE.stoneLight;
        ctx.fillRect(wx - 1, bot - 0.75 * pxPerM, ww + 2, 0.75 * pxPerM);
        ctx.strokeStyle = "#b5afa0";
        ctx.strokeRect(wx - 1, bot - 0.75 * pxPerM, ww + 2, 0.75 * pxPerM);
      }
    }
  }

  // 4. 顶部檐口线脚
  // 4a. 综合楼: 顶部亮白檐口带（实测顶部白线）+ 深灰收头
  const eaveH = 0.55 * pxPerM;
  if (isComplex) {
    ctx.fillStyle = "#f4f2ec";
    ctx.fillRect(0, 0, W, eaveH * 1.6);
    ctx.fillStyle = "#3d3d3d";
    ctx.fillRect(0, eaveH * 1.6, W, Math.max(2, 0.06 * pxPerM));
  } else {
    ctx.fillStyle = scheme.band;
    ctx.fillRect(0, 0, W, eaveH);
    ctx.fillStyle = "#b7b1a1";
    ctx.fillRect(0, eaveH * 0.45, W, eaveH * 0.2);
    ctx.fillStyle = "#6b6659";
    ctx.fillRect(0, eaveH, W, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 深灰青瓦贴图：瓦垄 1m 一垄（俯视米制 UV，4m×4m 一单元，坡面 u=檐边米 v=0檐1脊） */
export function makeChineseRoofTex() {
  const S = 256;
  const canvas = document.createElement("canvas");
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = CS_PALETTE.tile;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 4; i++) {
    const x = (i + 0.5) * (S / 4);
    const g = ctx.createLinearGradient(x - 8, 0, x + 8, 0);
    g.addColorStop(0, "rgba(255,255,255,0.10)");
    g.addColorStop(0.5, "rgba(0,0,0,0.22)");
    g.addColorStop(1, "rgba(255,255,255,0.10)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 10, 0, 20, S);
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(x + 11, 0, 2, S);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 平顶屋面贴图：米灰铺装 + 女儿墙压边（整顶拉伸一次，不重复） */
export function makeFlatRoofTex() {
  const S = 256;
  const canvas = document.createElement("canvas");
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = CS_PALETTE.paving;
  ctx.fillRect(0, 0, S, S);
  ctx.globalAlpha = 0.06;
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 ? "#ffffff" : "#8a8577";
    ctx.fillRect(Math.random() * S, Math.random() * S, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "rgba(90,90,80,0.4)"; // 女儿墙压边
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, S - 10, S - 10);
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, S - 24, S - 24);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ---------------------------------------------------------------- 矩形分解
/** 多边形光栅化 → 最大矩形分解（直方图法），返回矩形列表（输入 pts 的 x/z 即平面 2D 坐标） */
function decomposeRects(pts) {
  const xs = pts.map((p) => p.x), zs = pts.map((p) => p.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const res = 1; // 1m 网格
  const nx = Math.max(1, Math.ceil((maxX - minX) / res));
  const nz = Math.max(1, Math.ceil((maxZ - minZ) / res));
  const work = new Uint8Array(nx * nz);
  let total = 0;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const inside = pointInPoly(minX + (ix + 0.5) * res, minZ + (iz + 0.5) * res, pts) ? 1 : 0;
      work[iz * nx + ix] = inside;
      total += inside;
    }
  }
  const rects = [];
  let remain = total;
  while (remain > total * 0.06 && rects.length < 4) {
    const r = largestRect(work, nx, nz);
    if (!r || r.w < 3 || r.h < 3) break;
    for (let iz = r.z; iz < r.z + r.h; iz++) {
      for (let ix = r.x; ix < r.x + r.w; ix++) {
        remain -= work[iz * nx + ix];
        work[iz * nx + ix] = 0;
      }
    }
    rects.push({
      x0: minX + r.x * res, z0: minZ + r.z * res,
      x1: minX + (r.x + r.w) * res, z1: minZ + (r.z + r.h) * res,
    });
  }
  return rects;
}

function pointInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x, zi = pts[i].z, xj = pts[j].x, zj = pts[j].z;
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/** 直方图 + 单调栈：最大全 1 矩形 */
function largestRect(mask, nx, nz) {
  const hist = new Int32Array(nx);
  let best = null, bestA = 0;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      hist[ix] = mask[iz * nx + ix] ? hist[ix] + 1 : 0;
    }
    const stack = [];
    for (let ix = 0; ix <= nx; ix++) {
      const h = ix < nx ? hist[ix] : 0;
      let start = ix;
      while (stack.length && stack[stack.length - 1].h >= h) {
        const top = stack.pop();
        const a = top.h * (ix - top.x);
        if (a > bestA) { bestA = a; best = { x: top.x, z: iz - top.h + 1, w: ix - top.x, h: top.h }; }
        start = top.x;
      }
      stack.push({ x: start, h });
    }
  }
  return bestA >= 9 ? best : null;
}

// ---------------------------------------------------------------- 四坡顶
/**
 * 单矩形四坡顶（歇山近似）：脊线沿长轴内收、四面落坡。
 * UV：u=檐边弧长（米），v=0 檐口 → 1 屋脊；材质 DoubleSide（檐下仰视可见）。
 */
function roofGeometry(x0, z0, x1, z1, baseY, eave, rise, ridgeInsetRatio) {
  const ex0 = x0 - eave, ex1 = x1 + eave, ez0 = z0 - eave, ez1 = z1 + eave;
  const cx = (ex0 + ex1) / 2, cz = (ez0 + ez1) / 2;
  const w = ex1 - ex0, d = ez1 - ez0;
  const ridgeY = baseY + rise;
  let r0, r1;
  if (w >= d) {
    const half = (w / 2) * (1 - ridgeInsetRatio);
    r0 = { x: cx - half, z: cz, y: ridgeY };
    r1 = { x: cx + half, z: cz, y: ridgeY };
  } else {
    const half = (d / 2) * (1 - ridgeInsetRatio);
    r0 = { x: cx, z: cz - half, y: ridgeY };
    r1 = { x: cx, z: cz + half, y: ridgeY };
  }
  const c = [
    { x: ex0, z: ez0 }, { x: ex1, z: ez0 }, { x: ex1, z: ez1 }, { x: ex0, z: ez1 },
  ];
  const verts = [];
  const uvs = [];
  for (let i = 0; i < 4; i++) {
    const pA = { x: c[i].x, y: baseY, z: c[i].z };
    const pB = { x: c[(i + 1) % 4].x, y: baseY, z: c[(i + 1) % 4].z };
    const mid = { x: (pA.x + pB.x) / 2, z: (pA.z + pB.z) / 2 };
    const ridgePt = dist2(mid, r0) < dist2(mid, r1) ? r0 : r1;
    const len = dist2(pA, pB);
    verts.push(pA.x, pA.y, pA.z, ridgePt.x, ridgePt.y, ridgePt.z, pB.x, pB.y, pB.z);
    uvs.push(0, 0, len / 2, 1, len, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function dist2(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

// ---------------------------------------------------------------- OBB
/** 最小面积旋转包围盒（PCA 主轴）。u/v 为质心系 OBB 坐标。 */
function obbOf(pts) {
  const n = pts.length;
  const cx = pts.reduce((s, p) => s + p.x, 0) / n;
  const cz = pts.reduce((s, p) => s + p.z, 0) / n;
  let sxx = 0, szz = 0, sxz = 0;
  for (const p of pts) {
    const dx = p.x - cx, dz = p.z - cz;
    sxx += dx * dx; szz += dz * dz; sxz += dx * dz;
  }
  const th = 0.5 * Math.atan2(2 * sxz, sxx - szz);
  const cos = Math.cos(th), sin = Math.sin(th);
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
  for (const p of pts) {
    const u = (p.x - cx) * cos + (p.z - cz) * sin;
    const v = -(p.x - cx) * sin + (p.z - cz) * cos;
    u0 = Math.min(u0, u); u1 = Math.max(u1, u);
    v0 = Math.min(v0, v); v1 = Math.max(v1, v);
  }
  return { cx, cz, th, cos, sin, u0, u1, v0, v1 };
}

// ---------------------------------------------------------------- 细节构建
/**
 * 新中式 3D 细节（统一红色退台顶层+低坡四坡顶 / 檐口板 / 门廊）。
 * 全部几何在 OBB 子坐标系内构建，挂到主 mesh 下（不参与拾取，随主 mesh 显隐）。
 *
 * @param {THREE.Mesh} mesh 主建筑 mesh
 * @param {Array} ring geojson ring（经纬度）
 * @param {number} height 楼高（米）
 * @param {string} styleKey styleKeyFor 的返回值
 * @param {object} [opts] { roofTex 共享青瓦贴图, withPitchedRoof, withPorch }（照片楼传 false）
 */
export function buildChineseDetails(mesh, ring, height, styleKey, opts = {}) {
  const group = new THREE.Group();
  group.name = "chinese-details";
  const pts = ringToPts(ring);
  const obb = obbOf(pts);
  const H = height || 12.8;

  // OBB 子坐标系：局部 X=U 轴（长轴）、Z=V 轴；世界 = R_y(-θ)·局部 + (cx,0,cz)
  const sub = new THREE.Group();
  sub.position.set(obb.cx, 0, obb.cz);
  sub.rotation.y = -obb.th;
  group.add(sub);

  const stoneMat = new THREE.MeshLambertMaterial({ color: CS_PALETTE.eave });
  const cinnabarMat = new THREE.MeshLambertMaterial({ color: CS_PALETTE.cinnabar });
  const cinnabarDeepMat = new THREE.MeshLambertMaterial({ color: CS_PALETTE.cinnabarDeep });
  const glassMat = new THREE.MeshLambertMaterial({
    color: CS_PALETTE.glass,
    transparent: true,
    opacity: 0.82,
  });
  const tileMat = new THREE.MeshLambertMaterial({
    map: opts.roofTex || makeChineseRoofTex(),
    side: THREE.DoubleSide,
  });
  const mk = (geo, mat) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    sub.add(m);
    return m;
  };

  const L = obb.u1 - obb.u0;
  const D = obb.v1 - obb.v0;

  // ---- 檐口挑板（四边，出挑 0.7m，位于墙顶收头）----
  const eaveW = 0.7, eaveT = 0.42, eaveY = H - eaveT - 0.08;
  const boards = [
    { x: 0, z: obb.v0 - eaveW / 2, sx: L + eaveW * 2, sz: eaveW },
    { x: 0, z: obb.v1 + eaveW / 2, sx: L + eaveW * 2, sz: eaveW },
    { x: obb.u0 - eaveW / 2, z: 0, sx: eaveW, sz: D + eaveW * 2 },
    { x: obb.u1 + eaveW / 2, z: 0, sx: eaveW, sz: D + eaveW * 2 },
  ];
  const contourRoof = opts.roofLayout === "single";
  for (const b of contourRoof ? [] : boards) {
    const m = mk(new THREE.BoxGeometry(b.sx, eaveT, b.sz), stoneMat);
    m.position.set(b.x, eaveY, b.z);
  }

  // ---- 全校统一屋顶：朱砂退台顶层 + 竖窗 + 双檐 + 深灰低坡四坡顶 ----
  // footprint 投影到 OBB 平面后按矩形分解，L/U/围合建筑会形成多个屋顶亭，
  // 不会被一整块大屋顶粗暴覆盖。
  const local = pts.map((p) => ({
    x: (p.x - obb.cx) * obb.cos + (p.z - obb.cz) * obb.sin,
    z: -(p.x - obb.cx) * obb.sin + (p.z - obb.cz) * obb.cos,
  }));
  const roofRects = contourRoof ? [] : decomposeRects(local);
  if (contourRoof) {
    const shape = new THREE.Shape(pts.map(p => new THREE.Vector2(p.x, -p.z)));
    buildContourRoof(group, shape, H);
  } else if (!roofRects.length) {
    roofRects.push({ x0: obb.u0, x1: obb.u1, z0: obb.v0, z1: obb.v1 });
  }
  const campusRoofMaterials = {
    red: cinnabarMat,
    redDark: cinnabarDeepMat,
    stone: stoneMat,
    glass: glassMat,
    roof: tileMat,
  };
  for (const r of roofRects) {
    buildCampusRoofCrown(sub, {
      u0: r.x0, u1: r.x1, v0: r.z0, v1: r.z1,
      uc: (r.x0 + r.x1) / 2, vc: (r.z0 + r.z1) / 2,
      width: r.x1 - r.x0, depth: r.z1 - r.z0,
    }, H - 0.05, campusRoofMaterials);
  }
  if (styleKey === "library") {
    // 智慧中心保留一道中段环檐，加强主楼的水平层次。
    const s = 0.9;
    const m = mk(new THREE.BoxGeometry(L * s + 2.4, 0.35, D * s + 2.4), stoneMat);
    m.position.set(0, H * 0.68, 0);
  }

  // ---- 门廊（台基 + 圆柱 + 雨棚；置于长边中点，轴线中正）----
  // 2026-11-30 实测: 综合楼入口=暖棕木色柱+中央红带; 日新=灰墙深框无红柱
  const withPorch = opts.withPorch !== false && styleKey !== "small";
  if (withPorch) {
    const nCol = (styleKey === "teaching" || styleKey === "library" || styleKey === "complex") && L >= 60 ? 6 : 4;
    const porchW = nCol * 3.2;
    const porchD = 3.2;
    const along = L >= D;
    const off = porchD / 2 + 0.4;
    const baseH = 0.5;
    const colH = H * 0.62;
    const px = along ? 0 : obb.u0 - off;
    const pz = along ? obb.v0 - off : 0;
    const colMat = styleKey === "complex"
      ? new THREE.MeshLambertMaterial({ color: CS_PALETTE.woodDeep }) // 综合楼: 深木柱
      : styleKey === "teaching"
        ? new THREE.MeshLambertMaterial({ color: CS_PALETTE.frame }) // 日新实测: 深灰柱
        : cinnabarMat; // 其余保留朱砂
    const canopyMat = styleKey === "complex"
      ? new THREE.MeshLambertMaterial({ color: CS_PALETTE.wood }) // 综合楼: 木色雨棚
      : styleKey === "teaching"
        ? new THREE.MeshLambertMaterial({ color: CS_PALETTE.frame })
        : cinnabarMat;

    const base = mk(
      new THREE.BoxGeometry(along ? porchW + 1.2 : porchD + 1.4, baseH, along ? porchD + 1.4 : porchW + 1.2),
      stoneMat
    );
    base.position.set(px, baseH / 2, pz);

    const colGeo = new THREE.CylinderGeometry(0.3, 0.34, colH, 10);
    const colBaseGeo = new THREE.CylinderGeometry(0.46, 0.5, 0.35, 10);
    for (let i = 0; i < nCol; i++) {
      const t = ((i / (nCol - 1)) - 0.5) * porchW;
      const x = along ? t : px;
      const z = along ? pz : t;
      const col = mk(colGeo, colMat);
      col.position.set(x, baseH + colH / 2, z);
      const cb = mk(colBaseGeo, stoneMat);
      cb.position.set(x, baseH + 0.17, z);
    }

    const canopy = mk(
      new THREE.BoxGeometry(along ? porchW + 1.6 : porchD + 1.2, 0.28, along ? porchD + 1.2 : porchW + 1.6),
      canopyMat
    );
    canopy.position.set(px, baseH + colH + 0.14, pz);
  }

  // ---- 综合楼专属：中央朱砂竖带（实测主立面中央红色入口体量）----
  if (styleKey === "complex" && opts.withPorch !== false) {
    const bandW = Math.min(3.5, L * 0.12);
    const bandH = H * 0.86;
    const band = mk(new THREE.BoxGeometry(bandW, bandH, 0.5), cinnabarMat);
    // 置于长边一侧中部（与门廊同侧），贴墙面
    const along = L >= D;
    const offOut = 0.28;
    if (along) {
      band.position.set(0, bandH / 2, obb.v0 - offOut);
    } else {
      band.position.set(obb.u0 - offOut, bandH / 2, 0);
    }
  }

  mesh.add(group);
  return group;
}

/** geojson ring → 场景米制点（去首尾重复，与 campusFeatures 同一投影） */
function ringToPts(ring) {
  const out = [];
  const has = (p) => out.some((q) => Math.abs(q.x - p.x) < 1e-6 && Math.abs(q.z - p.z) < 1e-6);
  for (const [lon, lat] of ring) {
    const p = toXY(lon, lat);
    if (!has(p)) out.push(p);
  }
  return out;
}

/** geojson ring 的 footprint 面积（平方米，shoelace） */
export function ringAreaM2(ring) {
  if (!ring || !ring.length) return 0;
  const pts = ringToPts(ring);
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    a += p.x * q.z - q.x * p.z;
  }
  return Math.abs(a) / 2;
}
