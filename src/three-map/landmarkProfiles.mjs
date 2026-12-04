/**
 * Photograph-informed configuration for the first group of campus landmarks.
 * This module intentionally stays free of Three.js and DOM APIs so names and
 * modelling decisions can be verified without creating a renderer.
 */

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

const COMMON = {
  wall: 0xd8d3c8,
  stone: 0xeee9df,
  brick: 0x656966,
  red: 0xa54430,
  redDark: 0x743022,
  glass: 0x315b72,
  glassLight: 0x6f9caf,
  roof: 0x41494d,
  metal: 0xb9b8b2,
};

export const LANDMARK_PROFILES = deepFreeze({
  综合楼: {
    id: "administration-compound",
    kind: "compound",
    signature: "three-pavilion-roofs-and-gateway",
    palette: { ...COMMON, wall: 0xc9c3b7, roof: 0x3f4b4d },
    features: { roofRise: 2.5, entranceWidthRatio: 0.2, columnCount: 6 },
  },
  日新楼: {
    id: "rixin-teaching",
    kind: "teaching",
    signature: "recessed-entry-and-cinnabar-screens",
    palette: { ...COMMON, wall: 0xd8d7d2, brick: 0x71736f },
    features: { screenRows: 3, screenColumns: 7, entranceWidthRatio: 0.26 },
  },
  智慧中心: {
    id: "library-wisdom-center",
    kind: "library",
    signature: "central-glass-hall-and-wide-crown",
    palette: { ...COMMON, wall: 0x777b78, glass: 0x274f68, red: 0x963b2b },
    features: { curtainColumns: 7, crownOverhang: 2.2, centerWidthRatio: 0.38 },
  },
  学生活动中心: {
    id: "student-activity-center",
    kind: "activity",
    signature: "external-stair-and-perforated-screens",
    palette: { ...COMMON, wall: 0xd6ccb9, red: 0xa64b35 },
    features: { stairSteps: 10, screenRows: 4, screenColumns: 6 },
  },
  运动中心: {
    id: "air-dome-sports-center",
    kind: "sports-dome",
    signature: "white-air-dome-with-blue-skirt",
    palette: { ...COMMON, wall: 0xf2f4f3, glass: 0x27588b, roof: 0xf4f5f2 },
    features: { ribCount: 11, baseHeight: 2.2, shellOpacity: 0.96 },
  },
});

export function getLandmarkProfile(name) {
  if (typeof name !== "string") return null;
  return LANDMARK_PROFILES[name.trim()] || null;
}

