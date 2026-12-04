import * as THREE from "three";
import { toXY, CAMPUS_BBOX } from "./projection";

/**
 * 空白区域植被美化（2026-11-30 环境美化）。
 *
 * 落区判定（全按真实 GeoJSON ring 计算, 不猜位置）:
 *   - 草皮: 绿地 ring 内全铺 + 楼间空白区（在 CAMPUS_BBOX 内、且不在任何建筑/操场/水体/道路 buffer 内的采样点）
 *   - 树阵: 草皮内泊松随机 + 沿具名主干道两侧 18m 间隔
 *   - 花带: 绿地 ring 内带状撒点
 *   - 点在多边形内判定（ray casting）+ 点到线段距离（路侧 buffer）
 *
 * 性能: 全 InstancedMesh 合批, 树/花各 1 draw call 级
 * 拾取安全: 不注册拾取, 不进 buildingsMap
 */

// ---------- 色板 ----------
const GREEN_BASE = "#4e7a3a";
const GREEN_DARK = "#3f6230";
const FLOWER_COLORS = [0xc2564f, 0xd4a94e, 0xb06fb0, 0xe07a5f];

/** 程序化草皮贴图 */
export function makeGrassTexture() {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = GREEN_BASE;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    ctx.strokeStyle = Math.random() < 0.5 ? GREEN_DARK : "#5f8a45";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 3 - 1.5, y - 2 - Math.random() * 3);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// ---------- 几何 ----------
/** 通用分层树: 圆柱干 + 两层球冠 (原点=树根中心, y 向上) */
function makeTreeGeometry() {
  const trunk = new THREE.CylinderGeometry(0.18, 0.26, 1.7, 6);
  trunk.translate(0, 0.85, 0);
  const c1 = new THREE.SphereGeometry(1.6, 7, 6);
  c1.translate(0, 2.75, 0);
  const c2 = new THREE.SphereGeometry(1.15, 7, 6);
  c2.translate(0, 3.9, 0);
  return mergeGeoms([trunk, c1, c2]);
}

/** 低灌木(圆球) */
function makeBushGeometry() {
  const b = new THREE.SphereGeometry(0.7, 6, 5);
  b.scale(1, 0.75, 1);
  b.translate(0, 0.45, 0);
  return b;
}

/** 花簇: 小四棱锥 */
function makeFlowerGeometry() {
  const f = new THREE.ConeGeometry(0.28, 0.5, 5);
  f.translate(0, 0.25, 0);
  return f;
}

/** 合并几何（BufferGeometryUtils 手写版, 免依赖） */
function mergeGeoms(geoms) {
  let vCount = 0;
  let iCount = 0;
  for (const g of geoms) {
    vCount += g.getAttribute("position").count;
    iCount += g.getIndex().count;
  }
  const pos = new Float32Array(vCount * 3);
  const nor = new Float32Array(vCount * 3);
  const idx = new Uint32Array(iCount);
  let vOff = 0;
  let iOff = 0;
  for (const g of geoms) {
    const p = g.getAttribute("position");
    const n = g.getAttribute("normal");
    pos.set(p.array, vOff * 3);
    if (n) nor.set(n.array, vOff * 3);
    const gi = g.getIndex().array;
    for (let i = 0; i < gi.length; i++) idx[iOff + i] = gi[i] + vOff;
    vOff += p.count;
    iOff += gi.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

// ---------- 落区几何工具 ----------
/** 点在多边形内 (ray casting), ring: [[lon,lat],...] 或投影后 [[x,z],...] */
function pointInRing(px, pz, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const zi = ring[i][1];
    const xj = ring[j][0];
    const zj = ring[j][1];
    if (zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/** ring 投影到场景坐标 [[x,z],...] */
function ringToXZ(ring) {
  return ring.map(([lon, lat]) => {
    const p = toXY(lon, lat);
    return [p.x, p.z];
  });
}

/** ring 的轴对齐包围盒 */
function ringBBox(ring) {
  let minX = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxZ = -Infinity;
  for (const [x, z] of ring) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return { minX, minZ, maxX, maxZ, w: maxX - minX, h: maxZ - minZ };
}

/** 点到折线最小距离(米) — 用于道路避让 */
function distToPolyline(px, pz, pts) {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const abx = b[0] - a[0];
    const abz = b[1] - a[1];
    const t = Math.max(
      0,
      Math.min(1, ((px - a[0]) * abx + (pz - a[1]) * abz) / (abx * abx + abz * abz || 1))
    );
    const dx = px - (a[0] + abx * t);
    const dz = pz - (a[1] + abz * t);
    best = Math.min(best, Math.hypot(dx, dz));
  }
  return best;
}

// 可供测试导出
export const _internal = { pointInRing, ringToXZ, ringBBox, distToPolyline, makeTreeGeometry, makeBushGeometry, makeFlowerGeometry, mergeGeoms };

// ============================================================
// 主构建入口
// ============================================================

/**
 * 构建植被组。
 * @param {object} areasGeo   muc_areas.json
 * @param {object} buildingsGeo muc_buildings.json
 * @param {object} roadsGeo   muc_roads.json
 * @returns THREE.Group name="vegetation", userData={trees,bushes,flowers,grassPatches}
 */
export function buildVegetation(areasGeo, buildingsGeo, roadsGeo) {
  const group = new THREE.Group();
  group.name = "vegetation";

  // ---- 0. 数据准备 ----
  const greenRings = []; // 绿地 ring（场景坐标）
  const waterRings = [];
  const sportsRings = []; // 操场(排除)
  for (const f of areasGeo.features) {
    const t = f.properties && f.properties.area_type;
    const rz = ringToXZ(f.geometry.coordinates[0]);
    if (t === "绿地") greenRings.push(rz);
    else if (t === "水体") waterRings.push(rz);
    else sportsRings.push(rz);
  }
  const buildingRings = buildingsGeo.features.map((f) => ringToXZ(f.geometry.coordinates[0]));
  const roadPolys = roadsGeo.features.map((f) =>
    f.geometry.coordinates.map(([lon, lat]) => {
      const p = toXY(lon, lat);
      return [p.x, p.z];
    })
  );

  // ---- 1. 草皮底面（绿地 ring 内全铺）----
  const grassTex = makeGrassTexture();
  const grassMat = new THREE.MeshLambertMaterial({ map: grassTex, side: THREE.DoubleSide });
  let grassPatches = 0;
  for (const rz of greenRings) {
    const shape = new THREE.Shape(rz.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(-Math.PI / 2);
    // uv 按场景米数 (贴图 1 单元 = 8m)
    const uv = g.getAttribute("uv");
    const posA = g.getAttribute("position");
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, posA.getX(i) / 8, posA.getZ(i) / 8);
    }
    uv.needsUpdate = true;
    const m = new THREE.Mesh(g, grassMat);
    m.position.y = 0.18;
    group.add(m);
    grassPatches++;
  }

  // ---- 2. 空白区采样: BBOX 内泊松撒点 → 草簇/树/花 ----
  // 采样步长 12m, 排除: 建筑/操场/水体/绿地(已铺)/道路 8m buffer
  const bbox = CAMPUS_BBOX_XZ();
  const treePos = [];
  const bushPos = [];
  const flowerPos = [];
  const step = 12;
  let rngState = 20261130;
  function rng() {
    rngState = (rngState * 1103515245 + 12345) & 0x7fffffff;
    return rngState / 0x7fffffff;
  }
  const inWater = (x, z) => waterRings.some((r) => pointInRing(x, z, r));
  const inGreen = (x, z) => greenRings.some((r) => pointInRing(x, z, r));
  const inSports = (x, z) => sportsRings.some((r) => pointInRing(x, z, r));
  const inBuilding = (x, z) =>
    buildingRings.some((r) => {
      const b = ringBBox(r);
      return x > b.minX - 2 && x < b.maxX + 2 && z > b.minZ - 2 && z < b.maxZ + 2 && pointInRing(x, z, r);
    });
  const nearRoad = (x, z) => roadPolys.some((pts) => distToPolyline(x, z, pts) < 8);

  for (let x = bbox.minX; x <= bbox.maxX; x += step) {
    for (let z = bbox.minZ; z <= bbox.maxZ; z += step) {
      // 抖动采样点
      const px = x + (rng() - 0.5) * step * 0.9;
      const pz = z + (rng() - 0.5) * step * 0.9;
      if (inWater(px, pz) || inSports(px, pz) || inBuilding(px, pz) || nearRoad(px, pz)) continue;
      const isGreen = inGreen(px, pz);
      const r = rng();
      if (isGreen) {
        // 绿地内: 树 40% / 灌木 30% / 花 30%
        if (r < 0.4) treePos.push([px, pz]);
        else if (r < 0.7) bushPos.push([px, pz]);
        else flowerPos.push([px, pz]);
      } else {
        // 空白区: 稀疏树 30% / 灌木 20% / 花 10%, 其余留空(卫星图原生地被)
        if (r < 0.3) treePos.push([px, pz]);
        else if (r < 0.5) bushPos.push([px, pz]);
        else if (r < 0.6) flowerPos.push([px, pz]);
      }
    }
  }

  // ---- 3. 路侧行道树（具名主干道两侧, 18m 间隔）----
  const MAIN_ROADS = ["团结大道", "进步大道", "复兴大道", "求知路", "知行路", "共美路"];
  const byName = {};
  for (const f of roadsGeo.features) {
    const n = f.properties && f.properties.name;
    if (n && MAIN_ROADS.includes(n)) (byName[n] = byName[n] || []).push(f);
  }
  for (const feats of Object.values(byName)) {
    for (const f of feats) {
      const pts = f.geometry.coordinates.map(([lon, lat]) => {
        const p = toXY(lon, lat);
        return [p.x, p.z];
      });
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const dx = (b[0] - a[0]) / len;
        const dz = (b[1] - a[1]) / len;
        const nx = -dz;
        const nz = dx;
        const nSteps = Math.floor(len / 18);
        for (let k = 0; k < nSteps; k++) {
          const t = (k + 0.5) * 18;
          const cx = a[0] + dx * t;
          const cz = a[1] + dz * t;
          // 两侧 8.5m (路宽 11m 半幅 + 3m)
          treePos.push([cx + nx * 8.5, cz + nz * 8.5]);
          treePos.push([cx - nx * 8.5, cz - nz * 8.5]);
        }
      }
    }
  }

  // ---- 4. InstancedMesh 合批 ----
  const treeGeo = makeTreeGeometry();
  const treeMat = new THREE.MeshLambertMaterial({ color: 0x3d6b3f });
  const treeInst = new THREE.InstancedMesh(treeGeo, treeMat, Math.max(1, treePos.length));
  const bushGeo = makeBushGeometry();
  const bushMat = new THREE.MeshLambertMaterial({ color: 0x2f5d33 });
  const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, Math.max(1, bushPos.length));
  const flowerGeo = makeFlowerGeometry();
  const dummy = new THREE.Object3D();
  let ti = 0;
  for (const [x, z] of treePos) {
    dummy.position.set(x, 0.2, z);
    const s = 0.75 + rng() * 0.6;
    dummy.scale.set(s, s * (0.9 + rng() * 0.35), s);
    dummy.rotation.y = rng() * Math.PI * 2;
    dummy.updateMatrix();
    treeInst.setMatrixAt(ti++, dummy.matrix);
  }
  treeInst.count = ti;
  let bi = 0;
  for (const [x, z] of bushPos) {
    dummy.position.set(x, 0.2, z);
    const s = 0.6 + rng() * 0.8;
    dummy.scale.set(s, s, s);
    dummy.rotation.y = rng() * Math.PI * 2;
    dummy.updateMatrix();
    bushInst.setMatrixAt(bi++, dummy.matrix);
  }
  bushInst.count = bi;
  // 花: 按色分桶, 每色一个 InstancedMesh (容量=桶大小, 避免轮转索引错位)
  const flowerBuckets = FLOWER_COLORS.map(() => []);
  let fi = 0;
  for (const [x, z] of flowerPos) {
    const bIdx = fi % flowerBuckets.length;
    flowerBuckets[bIdx].push([x, z, 0.8 + rng() * 0.7]);
    fi++;
  }
  const flowerInsts = [];
  for (let ci = 0; ci < FLOWER_COLORS.length; ci++) {
    const bucket = flowerBuckets[ci];
    const inst = new THREE.InstancedMesh(
      flowerGeo,
      new THREE.MeshLambertMaterial({ color: FLOWER_COLORS[ci] }),
      Math.max(1, bucket.length)
    );
    let k = 0;
    for (const [x, z, s] of bucket) {
      dummy.position.set(x, 0.2, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = rng() * Math.PI * 2;
      dummy.updateMatrix();
      inst.setMatrixAt(k++, dummy.matrix);
    }
    inst.count = k;
    flowerInsts.push(inst);
  }
  group.add(treeInst, bushInst, ...flowerInsts);

  group.userData = {
    trees: ti,
    bushes: bi,
    flowers: fi,
    grassPatches,
  };
  return group;
}

/** 校区 BBOX（场景坐标）— 投影自 CAMPUS_BBOX（经纬度）; 北 maxLat → z 最小 */
function CAMPUS_BBOX_XZ() {
  const p0 = toXY(CAMPUS_BBOX.minLon, CAMPUS_BBOX.maxLat);
  const p1 = toXY(CAMPUS_BBOX.maxLon, CAMPUS_BBOX.minLat);
  return { minX: p0.x, minZ: p0.z, maxX: p1.x, maxZ: p1.z };
}
