// 离线验证 roadEnhance + vegetation 落区逻辑（Node, 不需要浏览器）
// 复刻 vegetation.js 的采样/排除逻辑验证计数与坐标范围
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const muc = resolve(root, "src/assets/geojson/muc");
const areas = JSON.parse(readFileSync(resolve(muc, "muc_areas.json"), "utf8"));
const buildings = JSON.parse(readFileSync(resolve(muc, "muc_buildings.json"), "utf8"));
const roads = JSON.parse(readFileSync(resolve(muc, "muc_roads.json"), "utf8"));
const data = JSON.parse(readFileSync(resolve(root, "src/assets/tilesets/muc_data.json"), "utf8"));

// 投影
const R = 6378137;
const C = data.campus.center;
const CX = (R * (C.lon * Math.PI)) / 180;
const CY = R * Math.log(Math.tan(Math.PI / 4 + (C.lat * Math.PI / 180) / 2));
const toXY = (lon, lat) => ({ x: R * (lon * Math.PI / 180) - CX, z: CY - R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2)) });

const pointInRing = (px, pz, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
    if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
};
const ringToXZ = (ring) => ring.map(([lon, lat]) => { const p = toXY(lon, lat); return [p.x, p.z]; });
const distToPolyline = (px, pz, pts) => {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const abx = b[0] - a[0], abz = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((px - a[0]) * abx + (pz - a[1]) * abz) / (abx * abx + abz * abz || 1)));
    best = Math.min(best, Math.hypot(px - (a[0] + abx * t), pz - (a[1] + abz * t)));
  }
  return best;
};

// 数据准备
const greenRings = [], waterRings = [], sportsRings = [];
for (const f of areas.features) {
  const t = f.properties && f.properties.area_type;
  const rz = ringToXZ(f.geometry.coordinates[0]);
  if (t === "绿地") greenRings.push(rz);
  else if (t === "水体") waterRings.push(rz);
  else sportsRings.push(rz);
}
console.log("绿地:", greenRings.length, "水体:", waterRings.length, "操场:", sportsRings.length);

const buildingRings = buildings.features.map((f) => ringToXZ(f.geometry.coordinates[0]));
const roadPolys = roads.features.map((f) => f.geometry.coordinates.map(([lon, lat]) => { const p = toXY(lon, lat); return [p.x, p.z]; }));

// BBOX（注意: 北 maxLat → z 最小; 南 minLat → z 最大）
const bb = data.campus.bbox;
const p0 = toXY(bb.minLon, bb.maxLat), p1 = toXY(bb.maxLon, bb.minLat);
const bbox = { minX: p0.x, minZ: p0.z, maxX: p1.x, maxZ: p1.z };
console.log("BBOX 场景范围:", Math.round(bbox.maxX - bbox.minX), "x", Math.round(bbox.maxZ - bbox.minZ), "m");

// 采样
let rngState = 20261130;
const rng = () => { rngState = (rngState * 1103515245 + 12345) & 0x7fffffff; return rngState / 0x7fffffff; };
const inWater = (x, z) => waterRings.some((r) => pointInRing(x, z, r));
const inGreen = (x, z) => greenRings.some((r) => pointInRing(x, z, r));
const inSports = (x, z) => sportsRings.some((r) => pointInRing(x, z, r));
const inBuilding = (x, z) => {
  for (const r of buildingRings) {
    let mnx = Infinity, mxx = -Infinity, mnz = Infinity, mxz = -Infinity;
    for (const [x2, z2] of r) { if (x2 < mnx) mnx = x2; if (x2 > mxx) mxx = x2; if (z2 < mnz) mnz = z2; if (z2 > mxz) mxz = z2; }
    if (x > mnx - 2 && x < mxx + 2 && z > mnz - 2 && z < mxz + 2 && pointInRing(x, z, r)) return true;
  }
  return false;
};
const nearRoad = (x, z) => roadPolys.some((pts) => distToPolyline(x, z, pts) < 8);

let trees = 0, bushes = 0, flowers = 0, skipped = 0, greenPts = 0, blankPts = 0;
const step = 12;
for (let x = bbox.minX; x <= bbox.maxX; x += step) {
  for (let z = bbox.minZ; z <= bbox.maxZ; z += step) {
    const px = x + (rng() - 0.5) * step * 0.9;
    const pz = z + (rng() - 0.5) * step * 0.9;
    if (inWater(px, pz) || inSports(px, pz) || inBuilding(px, pz) || nearRoad(px, pz)) { skipped++; continue; }
    const isGreen = inGreen(px, pz);
    if (isGreen) greenPts++; else blankPts++;
    const r = rng();
    if (isGreen) {
      if (r < 0.4) trees++; else if (r < 0.7) bushes++; else flowers++;
    } else {
      if (r < 0.3) trees++; else if (r < 0.5) bushes++; else if (r < 0.6) flowers++;
    }
  }
}
console.log("采样点: 绿地内", greenPts, "| 空白区", blankPts, "| 排除", skipped);
console.log("植被: 树", trees, "灌木", bushes, "花", flowers);

// 行道树
let roadTrees = 0;
for (const f of roads.features) {
  const n = f.properties && f.properties.name;
  if (!n || !["团结大道", "进步大道", "复兴大道", "求知路", "知行路", "共美路"].includes(n)) continue;
  const pts = f.geometry.coordinates.map(([lon, lat]) => { const p = toXY(lon, lat); return [p.x, p.z]; });
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    roadTrees += 2 * Math.floor(len / 18);
  }
}
console.log("行道树:", roadTrees);
console.log("总树:", trees + roadTrees, "→ InstancedMesh 单 draw call 级");

// 绿地 ring 内采样点验证（草皮覆盖正确性）
let greenArea = 0;
for (const rz of greenRings) {
  let mnx = Infinity, mxx = -Infinity, mnz = Infinity, mxz = -Infinity;
  for (const [x2, z2] of rz) { if (x2 < mnx) mnx = x2; if (x2 > mxx) mxx = x2; if (z2 < mnz) mnz = z2; if (z2 > mxz) mxz = z2; }
  greenArea += (mxx - mnx) * (mxz - mnz);
}
console.log("绿地 ring 包络面积: 约", Math.round(greenArea), "m²");
