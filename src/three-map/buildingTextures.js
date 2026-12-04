import * as THREE from "three";
import { rebuildBuildingUVs } from "./buildingUV";
import { TEX_DIR, TEX_EXTENSIONS, texCandidatesFor } from "./buildingTexManifest";
import {
  makeChineseFacade, makeChineseRoofTex, makeFlatRoofTex,
  buildChineseDetails, styleKeyFor, isPitchedStyle,
} from "./buildingChineseStyle";
import { getLandmarkProfile } from "./landmarkProfiles.mjs";
import { buildLandmarkBuildingDetails } from "./landmarkBuildings.mjs";
import { campusRoofLayoutFor } from "./campusRoofPolicy.mjs";

/**
 * 建筑立面系统（新中式程序化建模 + 照片可选增强）。
 *
 * 职责：buildBuildings() 生成的白色挤出体 → 新中式楼群。
 *   - 立面：新中式画布（青砖勒脚/竖向长窗/朱砂窗楣/檐口线脚/底层幕墙）
 *   - 顶盖：坡顶楼青瓦垄 / 平顶楼米灰铺装 + 女儿墙压边
 *   - 3D 细节：檐口挑板、组合四坡顶（矩形分解）、门廊（台基+朱砂柱+雨棚）
 *   - 照片增强（public/building_tex/楼名.jpg 有则用）：立面贴照片 + 檐口板
 *
 * 前提：buildBuildings() 之后调用，本函数内部先 rebuildBuildingUVs。
 */

// ---------------------------------------------------------------- 程序化立面（新中式）
const WINDOW_UNIT = 8; // 立面贴图单元宽度（米）：4 扇竖长窗 ≈ 2 开间

/**
 * 新中式立面：整楼一张画布（底层青砖勒脚/幕墙 + 竖向长窗 + 朱砂窗楣 + 檐口线脚）。
 * v 方向贴一次（repeat.y = 1/height），u 方向 8m 一单元平铺。
 */
export function makeProceduralFacade(info) {
  const lv = info.levels || Math.max(1, Math.round((info.height || 12.8) / 3.2));
  const tex = makeChineseFacade(info.name, lv, info.height || 12.8, info.styleKey || "teaching");
  tex.repeat.set(1 / WINDOW_UNIT, 1 / (info.height || 12.8));
  return tex;
}

/** 坡顶楼顶盖贴图：青瓦垄（俯视米制 UV，4m 一单元） */
export function makeProceduralRoof() {
  const tex = makeChineseRoofTex();
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  // 俯视 UV 为世界米制（u=x, v=z），4m 一单元 → repeat = 1/4
  tex.repeat.set(1 / 4, 1 / 4);
  return tex;
}

/** 平顶楼顶盖贴图：米灰铺装 + 女儿墙压边 */
export function makeFlatRoofMaterial() {
  return new THREE.MeshLambertMaterial({ map: makeFlatRoofTex() });
}

// ---------------------------------------------------------------- 照片加载
const photoCache = new Map(); // url -> Promise<HTMLImageElement|null>

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/** 探测一栋楼的照片（候选名 × 扩展名），命中返回 {img}，否则 null */
async function findPhoto(name, baseUrl) {
  const candidates = texCandidatesFor(name);
  for (const cand of candidates) {
    if (!cand) continue;
    for (const ext of TEX_EXTENSIONS) {
      const url = `${baseUrl}${TEX_DIR}/${encodeURIComponent(cand)}${ext}`;
      if (photoCache.has(url)) {
        const p = photoCache.get(url);
        const img = await p.catch(() => null);
        if (img) return { img };
        continue;
      }
      const p = loadImage(url);
      photoCache.set(url, p);
      const img = await p;
      if (img) return { img };
      // 404 的 url 缓存住（避免 46 栋楼重复探测）
      photoCache.set(url, Promise.resolve(null));
    }
  }
  return null;
}

// ---------------------------------------------------------------- 材质组装
/**
 * 组装一栋楼的材质数组（组0=顶盖, 组1=侧墙）。
 *
 * 侧墙 UV 为米制（u=周长弧长 0..perimeter, v=高度 0..height），
 * three 的采样坐标 uv' = uv * repeat + offset，因此 repeat 必须是
 * “每米多少个贴图单元”＝1/单元宽度（而不是周长/单元宽度）：
 *   - 新中式立面：单元 = “8m 宽 × 整楼高”→ repeat = (1/8, 1/height)
 *   - 照片：单元 = “PHOTO_W 米宽 × 整楼高”→ repeat = (1/PHOTO_W, 1/height)
 *
 * @param {object} info rebuildBuildingUVs 返回 + {name, levels, height, styleKey}
 * @param {{img:HTMLImageElement}|null} photo
 */
const PHOTO_W = 16; // 照片约定宽度（米）——拍照指南约定 ~2 开间

export function makeFacadeMaterials(info, photo) {
  // 侧墙材质
  let facadeMat;
  if (photo) {
    const tex = new THREE.Texture(photo.img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    tex.repeat.set(1 / PHOTO_W, 1 / (info.height || 12.8));
    tex.needsUpdate = true;
    facadeMat = new THREE.MeshLambertMaterial({ map: tex });
  } else {
    const tex = makeProceduralFacade(info); // 内部已设 repeat=(1/8, 1/height)
    facadeMat = new THREE.MeshLambertMaterial({ map: tex });
  }

  // 顶盖材质：坡顶 → 青瓦；平顶 → 铺装（照片楼平顶，铺装顶）
  const roofMat = isPitchedStyle(info.styleKey) && !photo
    ? new THREE.MeshLambertMaterial({ map: makeProceduralRoof() })
    : makeFlatRoofMaterial();

  return [roofMat, facadeMat];
}

// ---------------------------------------------------------------- 主入口
/**
 * 给 buildBuildings() 生成的楼群应用新中式立面 + 3D 细节（一次调用，异步）。
 *
 * @param {THREE.Group} buildingsGroup
 * @param {object} [opts]
 * @param {string} [opts.baseUrl] 照片目录前缀，默认 "./"（publicPath）
 */
export async function applyBuildingTextures(buildingsGroup, opts = {}) {
  if (!buildingsGroup) return;
  const baseUrl = opts.baseUrl || "./";
  const roofTexShared = makeChineseRoofTex(); // 46 栋共用一张青瓦贴图
  const jobs = [];
  for (const mesh of buildingsGroup.children) {
    const ud = mesh.userData;
    if (!ud || !ud.ring) continue;
    jobs.push(
      (async () => {
        // 1. UV 重算（米制）
        const info = rebuildBuildingUVs(mesh.geometry, ud.ring, { levels: ud.levels });
        info.name = ud.name;
        info.height = info.height || ud.height;
        // 2. 风格判定（新中式形制）
        info.styleKey = styleKeyFor(ud);
        ud.styleKey = info.styleKey; // 回写: 运行时普查/调试可见
        // 3. 核心建筑走照片校准后的独立几何；普通建筑仍可探测立面照片。
        const landmarkProfile = getLandmarkProfile(ud.name);
        const photo = landmarkProfile ? null : await findPhoto(ud.name, baseUrl);
        // 4. 材质（数组：组0盖 / 组1墙）
        mesh.material = makeFacadeMaterials(info, photo);
        // 5. 五栋样板楼使用独立构件；其余建筑保持原新中式通用细节。
        if (landmarkProfile) {
          buildLandmarkBuildingDetails(mesh, ud.ring, ud.height, landmarkProfile);
          ud.landmarkProfile = landmarkProfile.id;
          ud.landmarkKind = landmarkProfile.kind;
          // 气膜馆的原始四层挤出体只保留为拾取壳，不参与渲染。
          if (landmarkProfile.kind === "sports-dome") {
            for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
              material.visible = false;
            }
            ud.landmarkReplacesShell = true;
          }
        } else {
          buildChineseDetails(mesh, ud.ring, ud.height, info.styleKey, {
            roofTex: roofTexShared,
            roofLayout: campusRoofLayoutFor(ud.name),
            withPitchedRoof: !photo,
            withPorch: !photo,
          });
        }
        mesh.userData.textured = true;
      })()
    );
  }
  await Promise.all(jobs);
}
