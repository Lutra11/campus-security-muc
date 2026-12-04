import campusData from "@/assets/tilesets/muc_data.json";

/**
 * 中央民族大学丰台校区 —— Web 墨卡托局部投影。
 *
 * three.js 场景以校区中心为原点（米制）：
 *   x 轴指向东，z 轴指向南（即北为 -z），y 轴向上。
 * 卫星瓦片与 GeoJSON 全部经过同一套投影，保证贴合。
 */

const R = 6378137;

export const CAMPUS_CENTER = campusData.campus.center;
export const CAMPUS_BBOX = campusData.campus.bbox;

function mercX(lon) {
  return R * (lon * Math.PI) / 180;
}
function mercY(lat) {
  return R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2));
}

const CX = mercX(CAMPUS_CENTER.lon);
const CY = mercY(CAMPUS_CENTER.lat);

/** 经纬度 → 场景局部坐标（米） */
export function toXY(lon, lat) {
  return { x: mercX(lon) - CX, z: CY - mercY(lat) };
}

/** 场景局部坐标 → 经纬度（toXY 的逆变换） */
export function toLonLat(x, z) {
  const lon = ((x + CX) / R) * (180 / Math.PI);
  const y = CY - z;
  const lat = (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) * (180 / Math.PI);
  return { lon, lat };
}

/** 瓦片编号 → 该瓦片西（南）边缘经纬度 */
export function tileToLon(tx, z) {
  return (tx / Math.pow(2, z)) * 360 - 180;
}
export function tileToLat(ty, z) {
  const n = Math.PI - (2 * Math.PI * ty) / Math.pow(2, z);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}
