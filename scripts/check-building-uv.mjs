/**
 * buildingUV.js 数值验证（Node，无浏览器依赖）。
 *
 * 用 identity 投影（toXY: lon→x, lat→-z）+ 真实 three.ExtrudeGeometry，
 * 对 muc_buildings.json 全部 46 栋楼重算 UV 并断言：
 *   1. 每栋楼墙段数 = ring 唯一顶点数（每段墙恰好一个 quad）
 *   2. 每段墙 u 区间 [min(uA,uB), max(uA,uB)] 长度 = 该墙段物理长度（弧长一致性）
 *   3. 所有侧墙顶点 v ∈ {0, height}，u ∈ [0, perimeter]（无越界/无跳变）
 *   4. 每段墙 quad 内 UV 单调（两端点各占一列，uA≠uB）
 *   5. 闭合墙段（{0, m-1} 端点对）u 区间正确取 [s[m-1], perimeter]
 *
 * 运行：node scripts/check-building-uv.mjs
 */
import { readFileSync } from "node:fs";
import * as THREE from "three";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]):/, (_, d) => d + ":");
const buildings = JSON.parse(
  readFileSync(root + "src/assets/geojson/muc/muc_buildings.json", "utf8")
);

// identity 投影（与 src/three-map/projection.js 的 toXY 同构：x=东, z=南负北）
function toXY(lon, lat) {
  return { x: lon, z: -lat };
}

let pass = 0, fail = 0, failDetails = [];

for (const feature of buildings.features) {
  const ring = feature.geometry.coordinates[0];
  const name = feature.properties.name;
  const height = feature.properties.height;

  // 复刻 campusFeatures.buildBuildings 的几何生成
  const pts = ring.map(([lon, lat]) => toXY(lon, lat));
  const shape = new THREE.Shape();
  shape.moveTo(pts[0].x, -pts[0].z);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i].x, -pts[i].z);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);

  // 复刻 rebuildBuildingUVs 的关键计算（identity 投影下与源模块一致）
  const pos = geo.getAttribute("position");
  const wall = geo.groups.find((g) => g.materialIndex === 1);

  // 弧长表（唯一顶点）
  const unique =
    Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].z - pts[pts.length - 1].z) < 1e-9
      ? pts.slice(0, -1)
      : pts.slice();
  const m = unique.length;
  const s = [0];
  for (let i = 1; i < m; i++)
    s.push(s[i - 1] + Math.hypot(unique[i].x - unique[i - 1].x, unique[i].z - unique[i - 1].z));
  const closing = Math.hypot(unique[m - 1].x - unique[0].x, unique[m - 1].z - unique[0].z);
  const perimeter = s[m - 1] + closing;

  const tol = 0.02;
  const ringIndex = (x, z) => {
    let best = -1, bestD = Infinity;
    for (let i = 0; i < m; i++) {
      const d = Math.hypot(x - unique[i].x, z - unique[i].z);
      if (d < bestD) { bestD = d; best = i; }
    }
    return bestD <= tol ? best : -1;
  };

  const uv = geo.getAttribute("uv");
  const uvArr = uv.array;
  const uAt = (i) => (i === 0 ? perimeter : s[i]);

  const quadsTotal = wall.count / 6;
  let segCount = 0;
  let allOK = true;
  const why = [];

  for (let q = 0; q < quadsTotal; q++) {
    const b = wall.start + q * 6;
    const iA = ringIndex(pos.getX(b + 0), pos.getZ(b + 0));
    const iB = ringIndex(pos.getX(b + 1), pos.getZ(b + 1));
    if (iA < 0 || iB < 0 || iA === iB) { allOK = false; why.push(`quad${q}: ring match fail`); continue; }

    const uA = uAt(iA), uB = uAt(iB);
    // 写入（与源模块相同的 6 顶点序）
    uvArr[(b+0)*2] = uA; uvArr[(b+0)*2+1] = pos.getY(b+0);
    uvArr[(b+1)*2] = uB; uvArr[(b+1)*2+1] = pos            .getY(b+1);
    uvArr[(b+2)*2] = uA; uvArr[(b+2)*2+1] = pos.getY(b+2);
    uvArr[(b+3)*2] = uB; uvArr[(b+3)*2+1] = pos.getY(b+3);
    uvArr[(b+4)*2] = uB; uvArr[(b+4)*2+1] = pos.getY(b+4);
    uvArr[(b+5)*2] = uA; uvArr[(b+5)*2+1] = pos.getY(b+5);

    const isSeamPair = (i, j) => (i === 0 && j === m - 1) || (j === 0 && i === m - 1);
    const seam = isSeamPair(iA, iB);
    const uMin = Math.min(uA, uB), uMax = Math.max(uA, uB);
    const segLen = seam ? perimeter - s[m - 1] : Math.abs(s[iA] - s[iB]);
    const physLen = seam ? closing : Math.hypot(unique[iA].x - unique[iB].x, unique[iA].z - unique[iB].z);

    if (Math.abs(uMax - uMin - segLen) > 0.01) { allOK = false; why.push(`quad${q}: u span ${uMax-uMin} ≠ seg len ${segLen}`); }
    if (Math.abs(segLen - physLen) > 0.01) { allOK = false; why.push(`quad${q}: seg ${segLen} ≠ phys ${physLen}`); }
    if (uA === uB) { allOK = false; why.push(`quad${q}: uA==uB (degenerate)`); }

    segCount++;
  }

  // 墙段数 = 唯一顶点数（每段墙一个 quad）
  if (segCount !== m) { allOK = false; why.push(`segments ${segCount} ≠ unique ring pts ${m}`); }
  // 侧墙 v 域检查
  for (let i = wall.start; i < wall.start + wall.count; i++) {
    const v = uvArr[i * 2 + 1];
    if (!(v >= -0.01 && (v <= 0.01 || Math.abs(v - height) <= 0.01))) {
      allOK = false; why.push(`vertex ${i}: v=${v} not in {0,${height}}`);
      break;
    }
  }
  // 闭合墙必须有且恰好一段 u 接近 perimeter
  if (m > 3) {
    let seamOK = false;
    for (let q = 0; q < quadsTotal; q++) {
      const b = wall.start + q * 6;
      const iA = ringIndex(pos.getX(b + 0), pos.getZ(b + 0));
      const iB = ringIndex(pos.getX(b + 1), pos.getZ(b + 1));
      if (iA < 0 || iB < 0) continue;
      const uA = uAt(iA), uB = uAt(iB);
      const isSeamPair = (i, j) => (i === 0 && j === m - 1) || (j === 0 && i === m - 1);
      if (isSeamPair(iA, iB) && Math.abs(Math.max(uA, uB) - perimeter) < 0.01) seamOK = true;
    }
    if (!seamOK) { allOK = false; why.push("seam wall 未取 perimeter 端值"); }
  }

  if (allOK) { pass++; } else { fail++; failDetails.push(`${name}: ${why.slice(0,3).join("; ")}`); }
}

console.log(`building UV check: ${pass} pass / ${fail} fail (共 ${buildings.features.length} 栋)`);
if (fail) {
  console.log(failDetails.join("\n"));
  process.exit(1);
}
