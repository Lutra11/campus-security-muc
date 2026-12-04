import * as THREE from "three";
import { CAMPUS_BBOX, toXY, tileToLon, tileToLat } from "./projection";

/**
 * 真实卫星影像地面（Esri World Imagery，免费、无 token、支持跨域）。
 *
 * 运行时按需抓取覆盖校区的瓦片并拼接成 CanvasTexture，
 * 地面网格范围与瓦片集合的地理范围严格一致，因此与投影完全对齐。
 */

const TILE_URL = (z, x, y) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;

function lonToTileX(lon, z) {
  return Math.floor(((lon + 180) / 360) * Math.pow(2, z));
}
function latToTileY(lat, z) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * Math.pow(2, z)
  );
}

function loadTile(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/**
 * 生成卫星地面网格。
 * @param {object} opts
 * @param {number} opts.zoom 瓦片级别，17 约 1.2m/像素，18 约 0.6m/像素
 */
export async function createSatelliteGround({ zoom = 17 } = {}) {
  const padLon = 0.0012;
  const padLat = 0.0012;
  const minLon = CAMPUS_BBOX.minLon - padLon;
  const maxLon = CAMPUS_BBOX.maxLon + padLon;
  const minLat = CAMPUS_BBOX.minLat - padLat;
  const maxLat = CAMPUS_BBOX.maxLat + padLat;

  const x0 = lonToTileX(minLon, zoom);
  const x1 = lonToTileX(maxLon, zoom);
  const y0 = latToTileY(maxLat, zoom); // 顶部（北）瓦片
  const y1 = latToTileY(minLat, zoom); // 底部（南）瓦片

  const nx = x1 - x0 + 1;
  const ny = y1 - y0 + 1;

  const canvas = document.createElement("canvas");
  canvas.width = nx * 256;
  canvas.height = ny * 256;
  const ctx = canvas.getContext("2d");

  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      jobs.push(
        loadTile(TILE_URL(zoom, tx, ty)).then((img) => {
          if (img) {
            ctx.drawImage(img, (tx - x0) * 256, (ty - y0) * 256, 256, 256);
          }
        })
      );
    }
  }
  await Promise.all(jobs);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.minFilter = THREE.LinearMipmapLinearFilter;

  // 地面范围与瓦片集合的地理范围一致（避免贴图错位）
  const gMinLon = tileToLon(x0, zoom);
  const gMaxLon = tileToLon(x1 + 1, zoom);
  const gMaxLat = tileToLat(y0, zoom);
  const gMinLat = tileToLat(y1 + 1, zoom);

  const p0 = toXY(gMinLon, gMaxLat); // 西北角
  const p1 = toXY(gMaxLon, gMinLat); // 东南角
  const w = p1.x - p0.x;
  const h = p0.z - p1.z;
  const center = { x: (p0.x + p1.x) / 2, z: (p0.z + p1.z) / 2 };

  const geometry = new THREE.PlaneGeometry(w, h);
  geometry.rotateX(-Math.PI / 2);

  const material = new THREE.MeshLambertMaterial({ map: texture });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "UnwalledGround";
  mesh.position.set(center.x, 0, center.z);
  mesh.receiveShadow = true;
  return mesh;
}
