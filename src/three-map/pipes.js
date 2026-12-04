import * as THREE from "three";
import { toXY } from "./projection";

/**
 * 校区三维管线（电力 / 供水 / 排污三色管网）。
 *
 * 原项目的管线是 Cesium Ion 上的 3D Tiles 资产（挂在原作者账号上，无法迁移），
 * 这里基于真实路网生成贴地的三套管廊，保留高亮交互语义。
 */

const PIPE_DEFS = {
  Electric_pipes: { color: 0xffd700, y: 3.2, pick: 3, radius: 1.4 },
  Water_pipes: { color: 0x1e90ff, y: 1.8, pick: 7, radius: 1.2 },
  Sewage_pipes: { color: 0x8a2be2, y: 0.6, pick: 11, radius: 1.0 },
};

export function buildPipes(roadsGeojson) {
  const group = new THREE.Group();
  group.name = "pipes";

  for (const [key, def] of Object.entries(PIPE_DEFS)) {
    const sub = new THREE.Group();
    sub.name = key;

    const lines = roadsGeojson.features
      .map((f) => f.geometry.coordinates)
      .sort((a, b) => b.length - a.length)
      .filter((coords) => coords.length >= 3);

    lines.forEach((coords, idx) => {
      if (idx % def.pick !== 0) return;
      const pts = coords.map(([lon, lat]) => {
        const p = toXY(lon, lat);
        return new THREE.Vector3(p.x, def.y, p.z);
      });
      const curve = new THREE.CatmullRomCurve3(pts);
      const geometry = new THREE.TubeGeometry(curve, Math.min(pts.length * 4, 120), def.radius, 8, false);
      const material = new THREE.MeshLambertMaterial({
        color: def.color,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(geometry, material);
      sub.add(mesh);
    });

    group.add(sub);
  }
  return group;
}

/** 高亮 / 恢复某一套管线 */
export function setPipeHighlight(group, key, state) {
  const sub = group.getObjectByName(key);
  if (!sub) return;
  sub.traverse((o) => {
    if (o.material) {
      o.material.color.setHex(state ? 0xff0000 : PIPE_DEFS[key].color);
      o.material.emissive?.setHex(state ? 0x550000 : 0x000000);
    }
  });
}

/** 管线模式的整体透明 / 恢复 */
export function setPipesVisible(group, visible) {
  group.visible = visible;
}
