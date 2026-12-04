import * as THREE from "three";
import { buildCampusRoofCrown } from "./campusRoof.mjs";
import { buildContourRoof } from "./contourRoof.mjs";

const DETAIL_GROUP = "landmark-details";

function validRing(ring) {
  if (!Array.isArray(ring) || ring.length < 4) return false;
  const unique = new Set(ring.map((p) => Array.isArray(p) ? `${p[0]}|${p[1]}` : "bad"));
  if (unique.size < 3) return false;
  let area = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    area += a[0] * b[1] - b[0] * a[1];
  }
  return Number.isFinite(area) && Math.abs(area) > 1e-12;
}

function footprintPoints(mesh) {
  const pos = mesh?.geometry?.getAttribute?.("position");
  if (!pos || pos.count < 3) return [];
  let minY = Infinity;
  for (let i = 0; i < pos.count; i++) minY = Math.min(minY, pos.getY(i));
  const seen = new Set();
  const pts = [];
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(pos.getY(i) - minY) > 0.02) continue;
    const x = pos.getX(i), z = pos.getZ(i);
    const key = `${x.toFixed(3)}|${z.toFixed(3)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pts.push({ x, z });
  }
  return pts;
}

function orientedBounds(pts) {
  const n = pts.length;
  const cx = pts.reduce((sum, p) => sum + p.x, 0) / n;
  const cz = pts.reduce((sum, p) => sum + p.z, 0) / n;
  let sxx = 0, szz = 0, sxz = 0;
  for (const p of pts) {
    const dx = p.x - cx, dz = p.z - cz;
    sxx += dx * dx; szz += dz * dz; sxz += dx * dz;
  }
  let theta = 0.5 * Math.atan2(2 * sxz, sxx - szz);
  const project = (angle) => {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const p of pts) {
      const u = (p.x - cx) * cos + (p.z - cz) * sin;
      const v = -(p.x - cx) * sin + (p.z - cz) * cos;
      u0 = Math.min(u0, u); u1 = Math.max(u1, u);
      v0 = Math.min(v0, v); v1 = Math.max(v1, v);
    }
    return { u0, u1, v0, v1, width: u1 - u0, depth: v1 - v0 };
  };
  let box = project(theta);
  if (box.depth > box.width) {
    theta += Math.PI / 2;
    box = project(theta);
  }
  return {
    ...box,
    cx, cz, theta,
    uc: (box.u0 + box.u1) / 2,
    vc: (box.v0 + box.v1) / 2,
  };
}

function materialSet(profile) {
  const p = profile.palette;
  const opaque = (color, roughness = 0.72, metalness = 0.03) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  return {
    wall: opaque(p.wall), stone: opaque(p.stone), brick: opaque(p.brick, 0.9),
    red: opaque(p.red), redDark: opaque(p.redDark), roof: opaque(p.roof, 0.78),
    metal: opaque(p.metal, 0.35, 0.38), blue: opaque(p.glass, 0.48, 0.12),
    glass: new THREE.MeshStandardMaterial({
      color: p.glassLight, roughness: 0.2, metalness: 0.08,
      transparent: true, opacity: 0.78, depthWrite: true,
    }),
    whiteShell: new THREE.MeshStandardMaterial({
      color: p.roof, roughness: 0.82, transparent: true,
      opacity: profile.features.shellOpacity || 1, side: THREE.DoubleSide,
    }),
  };
}

function namedGroup(parent, name) {
  const group = new THREE.Group();
  group.name = name;
  parent.add(group);
  return group;
}

function box(parent, name, size, position, material, rotationY = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name || "";
  mesh.position.set(...position);
  mesh.rotation.y = rotationY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinder(parent, name, radius, height, position, material, sides = 14) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, sides), material);
  mesh.name = name || "";
  mesh.position.set(...position);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function hipRoofGeometry(width, depth, rise) {
  const w = width / 2, d = depth / 2, ridge = Math.max(0, w - d * 0.8);
  const vertices = new Float32Array([
    -w, 0, -d, w, 0, -d, w, 0, d, -w, 0, d,
    -ridge, rise, 0, ridge, rise, 0,
  ]);
  const indices = [
    0, 1, 5, 0, 5, 4,
    3, 4, 5, 3, 5, 2,
    0, 4, 3, 1, 2, 5,
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function hipRoof(parent, name, width, depth, y, rise, material, x = 0, z = 0) {
  const mesh = new THREE.Mesh(hipRoofGeometry(width, depth, rise), material);
  mesh.name = name || "";
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function windowGrid(parent, name, bounds, opts) {
  const group = namedGroup(parent, name);
  const cols = opts.cols || 6, rows = opts.rows || 2;
  const totalW = opts.width, totalH = opts.height;
  const cellW = totalW / cols, cellH = totalH / rows;
  const frame = Math.min(0.22, cellW * 0.1);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = opts.x - totalW / 2 + cellW * (col + 0.5);
      const y = opts.y - totalH / 2 + cellH * (row + 0.5);
      box(group, "", [Math.max(0.2, cellW - frame), Math.max(0.3, cellH - frame), 0.16],
        [x, y, opts.z], opts.material);
    }
  }
  box(group, "", [totalW + 0.4, 0.2, 0.28], [opts.x, opts.y + totalH / 2, opts.z], opts.frameMaterial);
  box(group, "", [totalW + 0.4, 0.2, 0.28], [opts.x, opts.y - totalH / 2, opts.z], opts.frameMaterial);
  return group;
}

function screenGrid(parent, name, opts) {
  const group = namedGroup(parent, name);
  const rows = opts.rows || 3, cols = opts.cols || 6;
  const cellW = opts.width / cols, cellH = opts.height / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 3 === 1) continue;
      box(group, "", [cellW * 0.68, cellH * 0.68, 0.24], [
        opts.x - opts.width / 2 + cellW * (c + 0.5),
        opts.y - opts.height / 2 + cellH * (r + 0.5), opts.z,
      ], opts.material);
    }
  }
  return group;
}

function stairFlight(parent, name, opts) {
  const group = namedGroup(parent, name);
  const steps = Math.max(3, opts.steps || 8);
  const tread = opts.depth / steps;
  for (let i = 0; i < steps; i++) {
    const h = opts.height * (i + 1) / steps;
    box(group, "", [opts.width, h, tread], [opts.x, h / 2, opts.z - opts.depth / 2 + tread * (i + 0.5)], opts.material);
  }
  return group;
}

function roofBounds(x, z, width, depth) {
  return {
    u0: x - width / 2, u1: x + width / 2,
    v0: z - depth / 2, v1: z + depth / 2,
    uc: x, vc: z, width, depth,
  };
}

function buildCompound(root, b, H, profile, m) {

  const canopy = namedGroup(root, "gateway-canopy");
  const gateW = Math.max(10, b.width * profile.features.entranceWidthRatio);
  box(canopy, "", [gateW, 0.65, 5.8], [b.uc, H * 0.43, b.v0 - 2.3], m.stone);
  box(canopy, "", [gateW * 0.88, 0.55, 0.45], [b.uc, H * 0.43 + 0.55, b.v0 - 5.0], m.red);
  const columns = namedGroup(root, "gateway-columns");
  for (let i = 0; i < profile.features.columnCount; i++) {
    const x = b.uc - gateW * 0.43 + gateW * 0.86 * i / (profile.features.columnCount - 1);
    cylinder(columns, "", 0.34, H * 0.43, [x, H * 0.215, b.v0 - 4.1], m.stone, 16);
  }
}

function buildTeaching(root, b, H, profile, m) {

  const entry = namedGroup(root, "recessed-entry");
  const entryW = Math.max(7, b.width * profile.features.entranceWidthRatio);
  box(entry, "", [entryW, H * 0.34, 0.5], [b.uc, H * 0.17, b.v0 - 0.28], m.glass);
  box(entry, "", [entryW + 3, 0.55, 4.8], [b.uc, H * 0.38, b.v0 - 2.0], m.stone);
  box(entry, "", [entryW + 1.2, 0.5, 0.5], [b.uc, H * 0.42, b.v0 - 4.35], m.red);

  screenGrid(root, "cinnabar-screens", {
    x: b.uc - b.width * 0.29, y: H * 0.62, z: b.v0 - 0.31,
    width: Math.max(7, b.width * 0.16), height: H * 0.56,
    rows: profile.features.screenRows, cols: profile.features.screenColumns, material: m.red,
  });
  windowGrid(root, "vertical-window-bays", b, {
    x: b.uc + b.width * 0.22, y: H * 0.58, z: b.v0 - 0.32,
    width: Math.max(11, b.width * 0.34), height: H * 0.62,
    rows: 3, cols: 6, material: m.glass, frameMaterial: m.redDark,
  });
}

function buildLibrary(root, b, H, profile, m) {
  const centerW = Math.max(15, b.width * profile.features.centerWidthRatio);
  const crown = namedGroup(root, "library-crown");
  box(crown, "", [centerW, 2.2, b.depth * 0.34], [b.uc, H + 1.1, b.vc], m.brick);
  buildCampusRoofCrown(crown, roofBounds(b.uc, b.vc, centerW + profile.features.crownOverhang, b.depth * 0.42), H + 2.2, m);

  windowGrid(root, "central-curtain-wall", b, {
    x: b.uc, y: H * 0.55, z: b.v0 - 0.4,
    width: centerW * 0.76, height: H * 0.74,
    rows: 3, cols: profile.features.curtainColumns, material: m.glass, frameMaterial: m.red,
  });
  const mullions = namedGroup(root, "curtain-wall-mullions");
  for (let i = 0; i < profile.features.curtainColumns + 1; i++) {
    const x = b.uc - centerW * 0.38 + centerW * 0.76 * i / profile.features.curtainColumns;
    box(mullions, "", [0.3, H * 0.78, 0.4], [x, H * 0.54, b.v0 - 0.65], m.red);
  }

  const bands = namedGroup(root, "side-window-bands");
  for (const dir of [-1, 1]) {
    const wingW = (b.width - centerW) / 2 - 1;
    if (wingW <= 2) continue;
    const x = b.uc + dir * (centerW / 2 + wingW / 2);
    for (let floor = 0; floor < 3; floor++) {
      box(bands, "", [wingW * 0.82, 1.55, 0.22], [x, H * (0.26 + floor * 0.2), b.v0 - 0.34], m.glass);
      box(bands, "", [wingW * 0.86, 0.22, 0.35], [x, H * (0.36 + floor * 0.2), b.v0 - 0.4], m.red);
    }
  }
}

function buildActivity(root, b, H, profile, m) {
  stairFlight(root, "external-stair", {
    x: b.uc - b.width * 0.2, z: b.v0 - Math.min(6, b.depth * 0.22),
    width: Math.max(8, b.width * 0.24), depth: Math.min(10, b.depth * 0.32),
    height: Math.min(5.5, H * 0.36), steps: profile.features.stairSteps, material: m.stone,
  });
  screenGrid(root, "perforated-screens", {
    x: b.uc + b.width * 0.2, y: H * 0.68, z: b.v0 - 0.32,
    width: Math.max(8, b.width * 0.2), height: H * 0.5,
    rows: profile.features.screenRows, cols: profile.features.screenColumns, material: m.red,
  });
  const canopy = namedGroup(root, "activity-canopy");
  box(canopy, "", [Math.max(10, b.width * 0.3), 0.55, 4.5], [b.uc - b.width * 0.2, H * 0.39, b.v0 - 2], m.red);
  cylinder(canopy, "", 0.28, H * 0.38, [b.uc - b.width * 0.3, H * 0.19, b.v0 - 3.6], m.stone, 14);
  cylinder(canopy, "", 0.28, H * 0.38, [b.uc - b.width * 0.1, H * 0.19, b.v0 - 3.6], m.stone, 14);
}

function domeGeometry(length, radius, segments = 32, longitudinal = 10) {
  const positions = [], indices = [];
  for (let ix = 0; ix <= longitudinal; ix++) {
    const x = -length / 2 + length * ix / longitudinal;
    for (let it = 0; it <= segments; it++) {
      const t = Math.PI * it / segments;
      positions.push(x, Math.sin(t) * radius, Math.cos(t) * radius);
    }
  }
  const row = segments + 1;
  for (let ix = 0; ix < longitudinal; ix++) {
    for (let it = 0; it < segments; it++) {
      const a = ix * row + it, b = a + row;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildSportsDome(root, b, H, profile, m) {
  const baseH = profile.features.baseHeight;
  box(root, "sports-base", [b.width, baseH, b.depth], [b.uc, baseH / 2, b.vc], m.blue);
  const radius = Math.max(3.5, b.depth * 0.48);
  const shell = new THREE.Mesh(domeGeometry(b.width * 0.96, radius), m.whiteShell);
  shell.name = "air-dome-shell";
  shell.position.set(b.uc, baseH, b.vc);
  shell.castShadow = true;
  shell.receiveShadow = true;
  root.add(shell);

  const ribs = namedGroup(root, "dome-ribs");
  const ribMat = m.metal;
  for (let i = 0; i < profile.features.ribCount; i++) {
    const x = b.uc - b.width * 0.45 + b.width * 0.9 * i / (profile.features.ribCount - 1);
    const points = [];
    for (let s = 0; s <= 18; s++) {
      const t = Math.PI * s / 18;
      points.push(new THREE.Vector3(x, baseH + Math.sin(t) * (radius + 0.08), b.vc + Math.cos(t) * (radius + 0.08)));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.07, 5, false), ribMat);
    ribs.add(tube);
  }

  const entrance = namedGroup(root, "arched-entrance");
  box(entrance, "", [Math.max(5, b.width * 0.14), baseH * 1.25, 1.1], [b.uc, baseH * 0.62, b.v0 - 0.55], m.glass);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(Math.max(2.5, b.width * 0.07), 0.28, 8, 22, Math.PI), m.blue);
  arch.rotation.z = Math.PI;
  arch.position.set(b.uc, baseH * 1.22, b.v0 - 1.12);
  entrance.add(arch);

  // 气膜主壳保持实景形制，入口附属管理体量使用全校统一屋顶语言。
  const pavilionW = Math.max(6, Math.min(12, b.width * 0.24));
  buildCampusRoofCrown(root, roofBounds(b.uc, b.v0 - 2.8, pavilionW, 5.2), baseH * 1.35, m, { insetRatio: 0.06 });
}

const BUILDERS = {
  compound: buildCompound,
  teaching: buildTeaching,
  library: buildLibrary,
  activity: buildActivity,
  "sports-dome": buildSportsDome,
};

export function removeLandmarkBuildingDetails(mesh) {
  const old = mesh?.children?.find((child) => child.name === DETAIL_GROUP);
  if (!old) return;
  const materials = new Set();
  old.traverse((item) => {
    item.geometry?.dispose?.();
    const mats = Array.isArray(item.material) ? item.material : [item.material];
    for (const mat of mats) if (mat) materials.add(mat);
  });
  for (const material of materials) material.dispose?.();
  mesh.remove(old);
}

/**
 * Apply the campus pipeline fade to both the original shell and custom parts.
 * Passing null restores each material's own opacity (glass and membrane are
 * intentionally not forced to the same value as masonry).
 */
export function setBuildingVisualOpacity(root, opacity) {
  root?.traverse?.((item) => {
    const materials = Array.isArray(item.material) ? item.material : item.material ? [item.material] : [];
    for (const material of materials) {
      material.userData ||= {};
      if (material.userData.campusBaseOpacity === undefined) {
        material.userData.campusBaseOpacity = material.opacity;
        material.userData.campusBaseTransparent = material.transparent;
      }
      if (opacity == null) {
        material.opacity = material.userData.campusBaseOpacity;
        material.transparent = material.userData.campusBaseTransparent || material.opacity < 1;
      } else {
        material.opacity = opacity;
        material.transparent = true;
      }
      material.needsUpdate = true;
    }
  });
}

export function buildLandmarkBuildingDetails(mesh, ring, height, profile) {
  if (!mesh || !profile) throw new Error("buildLandmarkBuildingDetails requires mesh and profile");
  removeLandmarkBuildingDetails(mesh);
  const root = new THREE.Group();
  root.name = DETAIL_GROUP;
  root.userData.profileId = profile.id;
  root.userData.validFootprint = false;
  mesh.add(root);

  const pts = footprintPoints(mesh);
  if (!validRing(ring) || pts.length < 3) return root;
  const bounds = orientedBounds(pts);
  if (![bounds.width, bounds.depth, bounds.cx, bounds.cz].every(Number.isFinite) || bounds.width < 0.5 || bounds.depth < 0.5) return root;

  root.userData.validFootprint = true;
  root.userData.kind = profile.kind;
  const local = new THREE.Group();
  local.name = "landmark-local-frame";
  local.position.set(bounds.cx, 0, bounds.cz);
  local.rotation.y = -bounds.theta;
  root.add(local);

  const localBounds = { ...bounds, cx: 0, cz: 0 };
  const materials = materialSet(profile);
  const builder = BUILDERS[profile.kind];
  if (!builder) throw new Error(`Unknown landmark kind: ${profile.kind}`);
  const wallHeight = Math.max(4, Number(height) || 12.8);
  if (["compound", "teaching", "activity"].includes(profile.kind)) {
    const shape = mesh.geometry.parameters?.shapes;
    if (shape?.isShape || shape instanceof THREE.Shape) {
      buildContourRoof(root, shape, wallHeight);
    } else {
      buildCampusRoofCrown(local, bounds, wallHeight, materials);
    }
  }
  builder(local, localBounds, wallHeight, profile, materials);
  return root;
}

