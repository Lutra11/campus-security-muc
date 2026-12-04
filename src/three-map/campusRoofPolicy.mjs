const SINGLE_ROOF_BUILDINGS = new Set(["综合楼", "日新楼", "明德楼", "崇理楼"]);

/**
 * Buildings called out during visual review use one calm roof crown.
 * Every other building keeps footprint decomposition, including L/U-shaped
 * computing and engineering teaching buildings.
 */
export function campusRoofLayoutFor(name) {
  const normalized = typeof name === "string" ? name.trim() : "";
  return SINGLE_ROOF_BUILDINGS.has(normalized) ? "single" : "footprint";
}
