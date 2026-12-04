import { toXY } from "../projection";
import buildingsGeo from "@/assets/geojson/muc/muc_buildings.json";

/**
 * 民大丰台校区建筑高度快查。
 *
 * 兼容层用：把业务标记（监控/保安/事故点/巡逻线/热力等）
 * 抬升到其所在位置的建筑物顶部，保证在三维建筑场景中始终可见。
 */

const boxes = buildingsGeo.features.map((f) => {
  const ring = f.geometry.coordinates[0];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const [lon, lat] of ring) {
    const p = toXY(lon, lat);
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  return { minX, maxX, minZ, maxZ, height: f.properties.height || 15 };
});

/** 世界坐标点所在建筑的高度（不在任何建筑内返回 0） */
export function heightAt(x, z) {
  let h = 0;
  for (const b of boxes) {
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
      if (b.height > h) h = b.height;
    }
  }
  return h;
}
