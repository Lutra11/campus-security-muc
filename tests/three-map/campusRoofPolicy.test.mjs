import test from "node:test";
import assert from "node:assert/strict";

import { campusRoofLayoutFor } from "../../src/three-map/campusRoofPolicy.mjs";

test("uses one clean roof for the four buildings whose tops are visually cluttered", () => {
  for (const name of ["综合楼", "日新楼", "明德楼", "崇理楼"]) {
    assert.equal(campusRoofLayoutFor(name), "single", `${name} should use one roof crown`);
  }
});

test("keeps footprint-shaped roofs for L/U teaching buildings and preserves untouched categories", () => {
  assert.equal(campusRoofLayoutFor("信息工程教学楼"), "footprint");
  assert.equal(campusRoofLayoutFor("计算机科学与技术楼"), "footprint");
  assert.equal(campusRoofLayoutFor("1号宿舍楼"), "footprint");
  assert.equal(campusRoofLayoutFor("智慧中心"), "footprint");
  assert.equal(campusRoofLayoutFor("图书馆"), "footprint");
});
