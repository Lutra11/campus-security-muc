import test from "node:test";
import assert from "node:assert/strict";

import {
  LANDMARK_PROFILES,
  getLandmarkProfile,
} from "../../src/three-map/landmarkProfiles.mjs";

const EXPECTED = [
  ["综合楼", "administration-compound", "compound"],
  ["日新楼", "rixin-teaching", "teaching"],
  ["智慧中心", "library-wisdom-center", "library"],
  ["学生活动中心", "student-activity-center", "activity"],
  ["运动中心", "air-dome-sports-center", "sports-dome"],
];

test("resolves every photographed landmark to its distinct modelling profile", () => {
  for (const [name, id, kind] of EXPECTED) {
    const profile = getLandmarkProfile(name);
    assert.ok(profile, `${name} should resolve`);
    assert.equal(profile.id, id);
    assert.equal(profile.kind, kind);
  }

  assert.equal(new Set(EXPECTED.map(([name]) => getLandmarkProfile(name).signature)).size, 5);
});

test("does not classify unrelated or blank buildings as landmarks", () => {
  assert.equal(getLandmarkProfile("1号宿舍楼"), null);
  assert.equal(getLandmarkProfile(""), null);
  assert.equal(getLandmarkProfile(null), null);
});

test("exposes deeply immutable profiles so scene setup cannot mutate shared style", () => {
  assert.equal(Object.keys(LANDMARK_PROFILES).length, 5);
  for (const profile of Object.values(LANDMARK_PROFILES)) {
    assert.equal(Object.isFrozen(profile), true);
    assert.equal(Object.isFrozen(profile.palette), true);
    assert.equal(Object.isFrozen(profile.features), true);
  }
});
