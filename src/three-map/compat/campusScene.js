import * as THREE from "three";
import { createSatelliteGround } from "../satelliteGround";
import { buildBuildings, buildBoundaryLine } from "../campusFeatures";
import { buildRoadSurfaces } from "../roadEnhance";
import { buildVegetation } from "../vegetation";
import { buildGroundEnhance } from "../groundEnhance";
import { applyBuildingTextures } from "../buildingTextures";
import { createGlowWall } from "../wallEffect";
import borderGeo from "@/assets/geojson/muc/muc_border.json";
import buildingsGeo from "@/assets/geojson/muc/muc_buildings.json";
import areasGeo from "@/assets/geojson/muc/muc_areas.json";
import roadsGeo from "@/assets/geojson/muc/muc_roads.json";

/**
 * 兼容层共用的民大丰台基础场景。
 *
 * 与安全概况主页面一致的观感：卫星地面 + 白色建筑体块 + 边界线 + 流光围墙。
 * 卫星贴图在多个地图实例间复用（模块级缓存 geometry/material）。
 */

let groundAssetsPromise = null;
function getGroundAssets() {
  if (!groundAssetsPromise) {
    groundAssetsPromise = createSatelliteGround({ zoom: 17 }).then((mesh) => ({
      geometry: mesh.geometry,
      material: mesh.material,
      name: mesh.name,
    }));
  }
  return groundAssetsPromise;
}

export async function buildBaseScene(engine) {
  const assets = await getGroundAssets();
  const ground = new THREE.Mesh(assets.geometry, assets.material);
  ground.name = assets.name;
  ground.receiveShadow = true;
  engine.add(ground);

  const buildings = buildBuildings(buildingsGeo);
  engine.add(buildings);
  // 建筑立面贴图（与主界面一致的观感；照片缺失时程序化立面兜底）
  applyBuildingTextures(buildings).catch(() => { });

  // 环境美化三件套（2026-11-30 与主界面同步: 路面/植被/地面）
  engine.add(buildRoadSurfaces(roadsGeo));
  engine.add(buildVegetation(areasGeo, buildingsGeo, roadsGeo));
  engine.add(buildGroundEnhance(borderGeo, areasGeo));

  const boundary = buildBoundaryLine(borderGeo);
  engine.add(boundary);

  const wall = createGlowWall(borderGeo.features[0].geometry.coordinates[0], {
    height: 15,
    color: 0x00ff00,
    opacity: 0.35,
  });
  engine.add(wall);
  engine.addUpdate((dt, t) => wall.userData.update?.(t));

  // 建筑在兼容场景中不参与拾取，避免干扰各页面自己的 click/hover 逻辑
  return { ground, buildings, boundary, wall };
}
