/**
 * 建筑立面照片映射清单。
 *
 * 用法：把民大丰台校区各楼的照片放入 public/building_tex/，
 * 文件名 = 楼名 + 扩展名（.jpg/.jpeg/.png/.webp 均可），
 * 系统按楼名自动匹配 —— 无需改任何代码。
 *
 * 想跳过某些楼、或指定不同文件名时，在 TEX_OVERRIDES 里加一行即可。
 * 没有照片的楼自动落到程序化立面（按楼型生成窗阵、层线、配色），
 * 照片补齐后无需重启即可生效（dev 热更新；线上需重新 build）。
 */

/** 扩展名探测顺序（按此顺序找第一个存在的文件） */
export const TEX_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/** 照片目录（publicPath 下的静态目录，随 dist 一起部署） */
export const TEX_DIR = "building_tex";

/** 楼名 → 文件名覆盖（不含扩展名）。一般留空，按“楼名=文件名”自动匹配。 */
export const TEX_OVERRIDES = {
  // 例："1号宿舍楼": "dorm-1",
  // 例："中央民族大学医院（丰台门诊）": "hospital",
};

/** 默认楼名列表的别名（楼名过长/含括号时建议重命名照片并用覆盖映射） */
export const TEX_ALIASES = {
  "中央民族大学医院（丰台门诊）": ["中央民族大学医院", "丰台门诊", "校医院"],
  生物与环境教学楼: ["生环楼"],
  信息工程教学楼: ["信工楼"],
  学生活动中心: ["活动中心"],
  商贸服务中心: ["商贸中心"],
};

/**
 * 生成“楼名 → 照片 URL”的尝试顺序：
 *   [TEX_OVERRIDES[name], name, ...TEX_ALIASES[name]]
 * 由 buildingTextures.js 依次探测，命中即用。
 */
export function texCandidatesFor(name) {
  const list = [];
  if (TEX_OVERRIDES[name]) list.push(TEX_OVERRIDES[name]);
  if (name) list.push(name);
  const aliases = TEX_ALIASES[name];
  if (aliases) list.push(...aliases);
  return list;
}
