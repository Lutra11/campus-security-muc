import * as THREE from "three";
import { toXY } from "./projection";

/**
 * 校园要素构建：建筑挤出体、场地/绿地/水体、路网、边界线。
 * 全部使用与卫星地面一致的 Web 墨卡托局部投影。
 */

const AREA_COLORS = {
  水体: 0x1c6dd0,
  操场: 0xd2b48c,
  绿地: 0x2e8b57,
};

function ringToPoints(ring) {
  // GeoJSON ring [[lon,lat],...] → 场景顶点
  return ring.map(([lon, lat]) => toXY(lon, lat));
}

function ringCenter(ring) {
  let x = 0;
  let z = 0;
  const pts = ringToPoints(ring);
  for (const p of pts) {
    x += p.x;
    z += p.z;
  }
  return { x: x / pts.length, z: z / pts.length };
}

function shapeFromRing(ring) {
  const pts = ringToPoints(ring);
  // Shape 的 (x, y) 经 rotateX(-90°) 后映射到场景 (x, 0, -y)，
  // 因此 y 取 -p.z 使场景 z 与投影一致。
  const shape = new THREE.Shape();
  shape.moveTo(pts[0].x, -pts[0].z);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i].x, -pts[i].z);
  }
  shape.closePath();
  return shape;
}

/**
 * 建筑挤出体。每个 mesh：
 *   userData = { key, name, region, height, ring }
 */
export function buildBuildings(buildingsGeojson) {
  const group = new THREE.Group();
  group.name = "buildings";
  for (const feature of buildingsGeojson.features) {
    const ring = feature.geometry.coordinates[0];
    const { name, region, height, levels } = feature.properties;
    const geometry = new THREE.ExtrudeGeometry(shapeFromRing(ring), {
      depth: height,
      bevelEnabled: false,
    });
    geometry.rotateX(-Math.PI / 2);
    const material = new THREE.MeshLambertMaterial({
      color: 0xf2f0ea,
      transparent: true,
      opacity: 0.92,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      key: `b${feature.id}`,
      name,
      region,
      height,
      levels,
      ring,
    };
    group.add(mesh);
  }
  return group;
}

/** 场地 / 绿地 / 水体（平铺在卫星地面上方的半透明面） */
export function buildAreas(areasGeojson) {
  const group = new THREE.Group();
  group.name = "areas";
  for (const feature of areasGeojson.features) {
    const ring = feature.geometry.coordinates[0];
    const color = AREA_COLORS[feature.properties.area_type] || 0xaaaaaa;
    const geometry = new THREE.ShapeGeometry(shapeFromRing(ring));
    geometry.rotateX(-Math.PI / 2);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 0.4;
    mesh.userData = { name: feature.properties.name, ring, type: feature.properties.area_type };
    group.add(mesh);
  }
  return group;
}

/** 路网（白色细线，叠加在卫星影像上） */
export function buildRoads(roadsGeojson) {
  const group = new THREE.Group();
  group.name = "roads";
  const material = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
  });
  for (const feature of roadsGeojson.features) {
    const coords = feature.geometry.coordinates;
    const pts = coords.map(([lon, lat]) => {
      const p = toXY(lon, lat);
      return new THREE.Vector3(p.x, 0.3, p.z);
    });
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geometry, material);
    group.add(line);
  }
  return group;
}

/** 校园边界线 */
export function buildBoundaryLine(borderGeojson) {
  const ring = borderGeojson.features[0].geometry.coordinates[0];
  const pts = ring.map(([lon, lat]) => {
    const p = toXY(lon, lat);
    return new THREE.Vector3(p.x, 0.5, p.z);
  });
  const geometry = new THREE.BufferGeometry().setFromPoints(pts);
  const material = new THREE.LineBasicMaterial({ color: 0x00ffff });
  const line = new THREE.LineLoop(geometry, material);
  line.userData = { ring };
  return line;
}

export { ringCenter };
