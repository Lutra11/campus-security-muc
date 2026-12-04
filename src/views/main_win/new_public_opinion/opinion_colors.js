import { reactive } from "vue";

/**
 * 舆情热度可视化共享配色（图例与地图联动，支持自由修改）。
 *
 * 档位阈值与 step 表达式一致：0-100 / 100-400 / 400-800 / 800+，
 * 分区数据（muc_districts.json）的 area_heat 按该刻度模拟。
 */

export const DEFAULT_OPINION_COLORS = ["#4271ff", "#789eff", "#afcbff", "#e5f8ff"];

export const opinionColors = reactive({
  levels: [
    { label: "800以上", color: DEFAULT_OPINION_COLORS[0] },
    { label: "400-800", color: DEFAULT_OPINION_COLORS[1] },
    { label: "100-400", color: DEFAULT_OPINION_COLORS[2] },
    { label: "0-100", color: DEFAULT_OPINION_COLORS[3] },
  ],
});

/** 生成当前配色的 step 表达式（fill / fill-extrusion 通用） */
export function buildOpinionStep() {
  const [l4, l3, l2, l1] = opinionColors.levels;
  return ["step", ["get", "area_heat"], l1.color, 100, l2.color, 400, l3.color, 800, l4.color];
}

/** 恢复默认配色 */
export function resetOpinionColors() {
  opinionColors.levels.forEach((l, i) => (l.color = DEFAULT_OPINION_COLORS[i]));
}
