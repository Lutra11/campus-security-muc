import { toXY } from "./projection";

/**
 * 建筑立面 UV 重算（纯几何数学，无 DOM / 无 IO）。
 *
 * 背景：ExtrudeGeometry 默认侧墙 UV 是 generateSideWallUV 的 “x/y + 1-z”，
 * 四面墙互相拉伸错位，无法贴立面照片。本模块把侧墙 UV 重写为米制度量：
 *   u = 该点在楼面周长上的弧长（米），v = 海拔高度（米）
 * 配合 texture.repeat / offset 把 “米” 换算为 “贴图单元数”，
 * 使一张立面照片的 “一扇窗” 在任意尺寸的楼上保持真实比例。
 *
 * 顶/底盖（材质组 0）重写为俯视平面 UV：u = x, v = z（世界米），供屋顶贴图。
 *
 * 关键细节（three r160 ExtrudeGeometry 源码核实 + 实验验证）：
 *   - 材质组 0 = 顶/底盖（先 addGroup），组 1 = 侧墙（后 addGroup）
 *   - 侧墙逐段生成，每段墙一个 quad = 6 顶点，顶点序：
 *       [P_j低, P_k低, P_j高, P_k低, P_k高, P_j高]
 *   - ring 首尾闭合点已被 three 去重，闭合墙段是 (P_last → P_0)，
 *     其 P_0 端的 u 必须取 perimeter（而非 0），否则贴图在闭合墙上被拉伸
 */

/** GeoJSON ring → 场景顶点 [{x, z}]（与 campusFeatures.shapeFromRing 同一投影） */
export function ringToPoints(ring) {
  return ring.map(([lon, lat]) => toXY(lon, lat));
}

/** 去掉 ring 首尾重复闭合点 → 唯一顶点序列 */
function uniquePoints(pts) {
  if (pts.length < 2) return pts.slice();
  const a = pts[0],
    b = pts[pts.length - 1];
  if (Math.hypot(a.x - b.x, a.z - b.z) < 1e-9) return pts.slice(0, -1);
  return pts.slice();
}

/**
 * 重算一栋楼 ExtrudeGeometry 的 UV（原地修改 uv attribute）。
 *
 * 前提（与 campusFeatures.buildBuildings 生成方式一致）：
 *   new THREE.ExtrudeGeometry(shapeFromRing(ring), { depth: height, bevelEnabled: false })
 *   geometry.rotateX(-Math.PI / 2)
 *
 * @param {THREE.BufferGeometry} geometry
 * @param {number[][]} ring GeoJSON 外环 [[lon,lat],...]（首尾闭合）
 * @param {object} [opts]
 * @param {number} [opts.levels] 楼层数（透传）
 * @returns {{perimeter:number, height:number, levels:number,
 *            minX:number, minZ:number, maxX:number, maxZ:number,
 *            segments:Array<{start:number, quads:number, iA:number, iB:number,
 *                            uA:number, uB:number, length:number, flip:boolean}>}}
 *          segments：每段墙（含弧长区间与是否需要照片镜像），供贴图系统使用
 */
export function rebuildBuildingUVs(geometry, ring, opts = {}) {
  const pos = geometry.getAttribute("position");
  const uvAttr = geometry.getAttribute("uv");
  if (!pos || !uvAttr) throw new Error("rebuildBuildingUVs: geometry 缺少 position/uv");

  const capGroup = geometry.groups.find((g) => g.materialIndex === 0);
  const wallGroup = geometry.groups.find((g) => g.materialIndex === 1);
  if (!capGroup || !wallGroup) {
    throw new Error("rebuildBuildingUVs: 缺少 0/1 材质组（非标准 ExtrudeGeometry）");
  }

  const raw = ringToPoints(ring);
  const pts = uniquePoints(raw);
  const m = pts.length; // 唯一顶点数；墙段 (i,i+1) 共 m 段（含闭合 m-1 → 0）

  // 沿 ring 的累计弧长（米）
  const s = [0];
  for (let i = 1; i < m; i++) {
    s.push(s[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  const closing = Math.hypot(pts[m - 1].x - pts[0].x, pts[m - 1].z - pts[0].z);
  const perimeter = s[m - 1] + closing;

  // 世界包围盒（顶盖 UV 归一用）与楼高
  let minX = Infinity,
    maxX = -Infinity,
    minZ = Infinity,
    maxZ = -Infinity,
    maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
    if (y > maxY) maxY = y;
  }
  const height = maxY;

  // 形心（墙段外向判定用）
  let cx = 0,
    cz = 0;
  for (let i = 0; i < m; i++) {
    cx += pts[i].x;
    cz += pts[i].z;
  }
  cx /= m;
  cz /= m;

  // 顶点 → ring 点索引（世界坐标最近匹配，容差 2cm）
  const tol = 0.02;
  const cache = new Map();
  function ringIndex(x, z) {
    const key = x.toFixed(3) + "|" + z.toFixed(3);
    let hit = cache.get(key);
    if (hit !== undefined) return hit;
    let best = -1,
      bestD = Infinity;
    for (let i = 0; i < m; i++) {
      const d = Math.hypot(x - pts[i].x, z - pts[i].z);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    hit = bestD <= tol ? best : -1;
    cache.set(key, hit);
    return hit;
  }

  const uvArr = uvAttr.array;
  const setUV = (vi, u, v) => {
    uvArr[vi * 2] = u;
    uvArr[vi * 2 + 1] = v;
  };

  // ---------------------------------------------------------------- 侧墙
  // 每个 quad 6 顶点 [P_j低, P_k低, P_j高, P_k低, P_k高, P_j高]，
  // 其中 (P_j, P_k) 是该面墙的两个 ring 端点。
  // u 取该墙真实的弧长区间：普通墙 [s[i], s[i+1]]，
  // 闭合墙（端点对 {0, m-1}）为 [s[m-1], perimeter] —— P_0 端取 perimeter。
  const quadsTotal = wallGroup.count / 6;
  const segments = [];
  let run = null;

  const uAt = (i) => (i === 0 ? perimeter : s[i]);
  // 闭合墙判定：端点对 {0, m-1}（m>1 时）
  const isSeam = (i, j) => m > 1 && ((i === 0 && j === m - 1) || (j === 0 && i === m - 1));

  for (let q = 0; q < quadsTotal; q++) {
    const b = wallGroup.start + q * 6;
    const iA = ringIndex(pos.getX(b + 0), pos.getZ(b + 0)); // P_j
    const iB = ringIndex(pos.getX(b + 1), pos.getZ(b + 1)); // P_k
    if (iA < 0 || iB < 0 || iA === iB) {
      run = null;
      continue; // 理论不发生：跳过并断段
    }
    // 6 顶点 UV：P_j 端顶点用 uA，P_k 端用 uB，v = 各自海拔
    const uA = uAt(iA),
      uB = uAt(iB);
    const yA = pos.getY(b + 0),
      yB = pos.getY(b + 1),
      yA2 = pos.getY(b + 2),
      yB2 = pos.getY(b + 4),
      yA3 = pos.getY(b + 5);
    setUV(b + 0, uA, yA);
    setUV(b + 1, uB, yB);
    setUV(b + 2, uA, yA2);
    setUV(b + 3, uB, pos.getY(b + 3));
    setUV(b + 4, uB, yB2);
    setUV(b + 5, uA, yA3);

    // 同一面墙的 quad 连续输出 → 合并成 segment
    const same =
      run && ((run.iA === iA && run.iB === iB) || (run.iA === iB && run.iB === iA));
    if (!same) {
      const seam = isSeam(iA, iB);
      run = {
        start: b,
        quads: 0,
        iA,
        iB,
        uA,
        uB,
        length: seam ? perimeter - s[m - 1] : Math.abs(s[iA] - s[iB]),
        flip: false,
      };
      segments.push(run);
    }
    run.quads++;
  }

  // 每段墙：外向法向 + 照片是否需要水平镜像
  // 观察者站在墙外看墙：视线 D = -N（N 为背离形心的外向法向），
  // 屏幕右向 R = (N.z, 0, -N.x)；u 增大方向与 R 同向 → 照片自然展开（flip=false）。
  for (const seg of segments) {
    const pa = pts[seg.iA],
      pb = pts[seg.iB];
    const mx = (pa.x + pb.x) / 2,
      mz = (pa.z + pb.z) / 2;
    // 墙向量（沿 u 增大方向）
    let dx, dz;
    if (seg.uA < seg.uB) {
      dx = pb.x - pa.x;
      dz = pb.z - pa.z;
    } else {
      dx = pa.x - pb.x;
      dz = pa.z - pb.z;
    }
    // 外向法向（两个候选中取背离形心者）
    let nx = -dz,
      nz = dx;
    if (nx * (mx - cx) + nz * (mz - cz) < 0) {
      nx = -nx;
      nz = -nz;
    }
    const rx = nz,
      rz = -nx; // 屏幕右向
    seg.flip = dx * rx + dz * rz < 0;
  }

  // ---------------------------------------------------------------- 顶/底盖
  // 俯视平面 UV（米）：u = x, v = z（世界坐标原样，由材质做 offset/repeat 归一）
  for (let i = capGroup.start; i < capGroup.start + capGroup.count; i++) {
    setUV(i, pos.getX(i), pos.getZ(i));
  }

  uvAttr.needsUpdate = true;

  return { perimeter, height, levels: opts.levels, minX, minZ, maxX, maxZ, segments };
}
