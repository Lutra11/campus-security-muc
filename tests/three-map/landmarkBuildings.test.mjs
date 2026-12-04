import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";

import { getLandmarkProfile } from "../../src/three-map/landmarkProfiles.mjs";
import {
  buildLandmarkBuildingDetails,
  removeLandmarkBuildingDetails,
  setBuildingVisualOpacity,
} from "../../src/three-map/landmarkBuildings.mjs";

const RING = [
  [116.1680, 39.8080],
  [116.1688, 39.8082],
  [116.1686, 39.8087],
  [116.1678, 39.8085],
  [116.1680, 39.8080],
];

const EXPECTED_PARTS = {
  综合楼: ["gateway-canopy", "gateway-columns"],
  日新楼: ["recessed-entry", "cinnabar-screens", "vertical-window-bays"],
  智慧中心: ["library-crown", "central-curtain-wall", "curtain-wall-mullions", "side-window-bands"],
  学生活动中心: ["external-stair", "perforated-screens", "activity-canopy"],
  运动中心: ["sports-base", "air-dome-shell", "dome-ribs", "arched-entrance"],
};

function partNames(group) {
  const names = new Set();
  group.traverse((item) => {
    if (item.name) names.add(item.name);
  });
  return names;
}

for (const name of ["综合楼", "日新楼"]) {
  test(`${name} uses one clean roof crown without the previous stacked roof parts`, () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
    const group = buildLandmarkBuildingDetails(mesh, RING, 16, getLandmarkProfile(name));
    const names = partNames(group);
    let roofCount = 0;
    group.traverse((item) => {
      if (item.name === "campus-roof-crown") roofCount += 1;
    });

    assert.equal(roofCount, 1);
    assert.equal(names.has("compound-eaves"), false);
    assert.equal(names.has("pavilion-roofs"), false);
    assert.equal(names.has("flat-parapet"), false);
  });
}

function assertFiniteTree(group) {
  group.traverse((item) => {
    for (const value of [...item.position.toArray(), ...item.scale.toArray(), ...item.rotation.toArray().slice(0, 3)]) {
      assert.equal(Number.isFinite(value), true, `${item.name || item.type} contains a non-finite transform`);
    }
  });
}

for (const [name, expectedParts] of Object.entries(EXPECTED_PARTS)) {
  test(`${name} builds its photograph-specific component inventory`, () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
    const group = buildLandmarkBuildingDetails(mesh, RING, 16, getLandmarkProfile(name));
    const names = partNames(group);

    assert.equal(group.name, "landmark-details");
    assert.equal(group.userData.profileId, getLandmarkProfile(name).id);
    for (const part of expectedParts) assert.equal(names.has(part), true, `${name} missing ${part}`);
    assert.equal(names.has("campus-roof-crown"), true, `${name} missing the campus-wide roof style`);
    assertFiniteTree(group);
  });
}

test("rebuilding a landmark replaces its previous detail group", () => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
  const profile = getLandmarkProfile("综合楼");
  const first = buildLandmarkBuildingDetails(mesh, RING, 16, profile);
  const second = buildLandmarkBuildingDetails(mesh, RING, 16, profile);

  assert.notEqual(first, second);
  assert.equal(mesh.children.filter((child) => child.name === "landmark-details").length, 1);
  removeLandmarkBuildingDetails(mesh);
  assert.equal(mesh.children.filter((child) => child.name === "landmark-details").length, 0);
});

test("degenerate footprint returns a diagnostic group without invalid geometry", () => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
  const ring = [[116.168, 39.808], [116.168, 39.808], [116.168, 39.808]];
  const group = buildLandmarkBuildingDetails(mesh, ring, 16, getLandmarkProfile("日新楼"));

  assert.equal(group.userData.validFootprint, false);
  assert.equal(group.children.length, 0);
  assertFiniteTree(group);
});

test("pipeline opacity mode fades landmark materials and restores their individual base opacity", () => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
  buildLandmarkBuildingDetails(mesh, RING, 16, getLandmarkProfile("运动中心"));
  const materials = [];
  mesh.traverse((item) => {
    if (!item.material) return;
    for (const material of Array.isArray(item.material) ? item.material : [item.material]) materials.push(material);
  });
  const original = materials.map((material) => material.opacity);

  setBuildingVisualOpacity(mesh, 0.12);
  assert.equal(materials.every((material) => material.opacity === 0.12 && material.transparent), true);
  setBuildingVisualOpacity(mesh, null);
  assert.deepEqual(materials.map((material) => material.opacity), original);
});
