// 新中式建模离线验证：风格分类（46 楼）+ 矩形分解合理性（覆盖率/块数）
// 纯函数离线复算（投影与 buildingChineseStyle.js 同源——从 muc_data.json 读中心）
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const nodeRequire = createRequire(import.meta.url);

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]):/, (_, d) => d + ":");
const geo = JSON.parse(readFileSync(`${root}/src/assets/geojson/muc/muc_buildings.json`, "utf8"));
const campus = JSON.parse(readFileSync(`${root}/src/assets/tilesets/muc_data.json`, "utf8")).campus;

// ---- projection.toXY 等价实现（同一中心）----
const R = 6378137;
const CX = R * (campus.center.lon * Math.PI) / 180;
const CY = R * Math.log(Math.tan(Math.PI / 4 + (campus.center.lat * Math.PI / 180) / 2));
const toXY = (lon, lat) => ({
  x: R * (lon * Math.PI) / 180 - CX,
  z: CY - R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2)),
});
const ringToPts = (ring) => {
  const out = [];
  for (const [lon, lat] of ring) {
    const p = toXY(lon, lat);
    if (!out.some((q) => Math.abs(q.x - p.x) < 1e-6 && Math.abs(q.z - p.z) < 1e-6)) out.push(p);
  }
  return out;
};
const ringAreaM2 = (ring) => {
  const pts = ringToPts(ring);
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    a += p.x * q.z - q.x * p.z;
  }
  return Math.abs(a) / 2;
};

// ---- styleKeyFor（与 buildingChineseStyle.js 逐字一致）----
function styleKeyFor(info) {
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

// ---- 矩形分解（与 buildingChineseStyle.js 逐字一致）----
function pointInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x, zi = pts[i].z, xj = pts[j].x, zj = pts[j].z;
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function largestRect(mask, nx, nz) {
  const hist = new Int32Array(nx);
  let best = null, bestA =  0;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) hist[ix] = mask[iz * nx + ix] ? hist[ix] + 1 : 0;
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
function decomposeRects(pts) {
  const xs = pts.map((p) => p.x), zs = pts.map((p) => p.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const res = 1;
  const nx = Math.max(1, Math.ceil((maxX - minX) / res));
  const nz = Math.max(1, Math.ceil((maxZ - minZ) / res));
  const work = new Uint8Array(nx * nz);
  let total = 0;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const v = pointInPoly(minX + (ix + 0.5) * res, minZ + (iz + 0.5) * res, pts) ? 1 : 0;
      work[iz * nx + ix] = v;
      total += v;
    }
  }
  const rects = [];
  let remain = total;
  while (remain > total * 0.06 && rects.length < 4) {
    const r = largestRect(work, nx, nz);
    if (!r || r.w < 3 || r.h < 3) break;
    for (let iz = r.z; iz < r.z + r.h; iz++) {
      for (let ix = r.x; ix < r.x + r.w; ix++) { remain -= work[iz * nx + ix]; work[iz * nx + ix] = 0; }
    }
    rects.push({ x0: minX + r.x * res, z0: minZ + r.z * res, x1: minX + (r.x + r.w) * res, z1: minZ + (r.z + r.h) * res });
  }
  return { rects, total };
}

// ---- 验证 ----
let pass = 0, fail = 0;
const byStyle = {};
for (const f of geo.features) {
  const p = f.properties;
  const ring = f.geometry.coordinates[0];
  const key = styleKeyFor({ name: p.name, height: p.height, levels: p.levels, ring });
  byStyle[key] = (byStyle[key] || 0) + 1;
  if (key === "dorm" || key === "small" || key === "library") {
    const pts = ringToPts(ring);
    const { rects, total } = decomposeRects(pts);
    const covered = rects.reduce((a, r) => a + (r.x1 - r.x0) * (r.z1 - r.z0), 0);
    const ratio = covered / total;
    const ok = ratio >= 0.55 && rects.length >= 1;
    if (ok) pass++; else fail++;
    console.log(
      `${ok ? "✓" : "✗"} ${p.name} [${key}] ${rects.length}块 覆盖${(ratio * 100).toFixed(0)}% (${covered.toFixed(0)}/${total}m²)`
    );
  }
}
console.log(`\n分解检查: ${pass} pass / ${fail} fail`);
console.log("风格分布:", JSON.stringify(byStyle));

// 抽查明德楼（35.6° 斜置）OBB 分解（应仍得到合理矩形）
const md = geo.features.find((f) => f.properties.name === "明德楼");
const mdPts = ringToPts(md.geometry.coordinates[0]);
const { rects } = decomposeRects(mdPts);
console.log(`\n明德楼(斜置教学/平顶) 分解: ${rects.length} 矩形 — 平顶楼不坡顶，仅门廊/檐口板`);
