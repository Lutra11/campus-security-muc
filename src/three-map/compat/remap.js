import mucData from "@/assets/tilesets/muc_data.json";
import chzuBorder from "@/assets/geojson/campus/chzuBorder.json";

/**
 * 旧校园（滁州学院）坐标 → 中央民族大学丰台校区 的线性重映射。
 *
 * 兼容层用：旧业务数据（滁州坐标）整体平移缩放到民大校区范围内，
 * 使其在民大卫星底图上继续展示。外部的点（如学生外出轨迹）
 * 经同一仿射变换后落在校区附近，保持相对位置关系。
 */

function bboxOf(ring) {
  let minLon = Infinity;
  let minLat = Infinity;
  let maxLon = -Infinity;
  let maxLat = -Infinity;
  for (const [lon, lat] of ring) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return { minLon, minLat, maxLon, maxLat };
}

const chzuGeom = chzuBorder.features[0].geometry;
const chzuRing = chzuGeom.type === "LineString" ? chzuGeom.coordinates : chzuGeom.coordinates[0];
const chzuBBox = bboxOf(chzuRing);
const mucBBox = mucData.campus.bbox;

const K_LON = (mucBBox.maxLon - mucBBox.minLon) / (chzuBBox.maxLon - chzuBBox.minLon);
const K_LAT = (mucBBox.maxLat - mucBBox.minLat) / (chzuBBox.maxLat - chzuBBox.minLat);

/** 滁州坐标 → 民大坐标 */
export function remapLngLat(lon, lat) {
  return [
    mucBBox.minLon + (lon - chzuBBox.minLon) * K_LON,
    mucBBox.minLat + (lat - chzuBBox.minLat) * K_LAT,
  ];
}

/** 民大坐标 → 滁州坐标（事件回调里还原成旧坐标系） */
export function unmapLngLat(lon, lat) {
  return [
    chzuBBox.minLon + (lon - mucBBox.minLon) / K_LON,
    chzuBBox.minLat + (lat - mucBBox.minLat) / K_LAT,
  ];
}

/** 递归重映射 GeoJSON 所有坐标（含嵌套 Polygon/LineString/Point） */
export function remapGeoJson(obj) {
  if (Array.isArray(obj)) {
    if (typeof obj[0] === "number") return remapLngLat(obj[0], obj[1]);
    return obj.map(remapGeoJson);
  }
  return obj;
}
