import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";

import { buildCampusRoofCrown } from "../../src/three-map/campusRoof.mjs";

const materials = {
  red: new THREE.MeshStandardMaterial({ color: 0xa54430 }),
  redDark: new THREE.MeshStandardMaterial({ color: 0x743022 }),
  stone: new THREE.MeshStandardMaterial({ color: 0xeee9df }),
  glass: new THREE.MeshStandardMaterial({ color: 0x315b72 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x41494d }),
};

function namesIn(group) {
  const names = new Set();
  group.traverse((item) => item.name && names.add(item.name));
  return names;
}

test("builds the photographed red clerestory, narrow windows, double eaves and low hip roof", () => {
  const parent = new THREE.Group();
  const crown = buildCampusRoofCrown(parent, {
    u0: -24, u1: 24, v0: -10, v1: 10, uc: 0, vc: 0, width: 48, depth: 20,
  }, 16, materials);
  const names = namesIn(crown);

  assert.equal(crown.name, "campus-roof-crown");
  for (const part of ["roof-red-clerestory", "roof-window-bays", "roof-lower-eave", "roof-upper-eave", "roof-hip-shell"]) {
    assert.equal(names.has(part), true, `missing ${part}`);
  }
  assert.equal(crown.userData.crownHeight > 1.5 && crown.userData.crownHeight < 4, true);
  assert.equal(crown.userData.roofRise < crown.userData.crownHeight, true);
});

test("adapts to a small footprint without invalid or negative geometry", () => {
  const parent = new THREE.Group();
  const crown = buildCampusRoofCrown(parent, {
    u0: -2, u1: 2, v0: -1.5, v1: 1.5, uc: 0, vc: 0, width: 4, depth: 3,
  }, 3.2, materials);

  crown.traverse((item) => {
    for (const value of [...item.position.toArray(), ...item.scale.toArray()]) {
      assert.equal(Number.isFinite(value), true);
      assert.equal(value >= 0 || item.position.toArray().includes(value), true);
    }
  });
  assert.equal(crown.userData.width > 0, true);
  assert.equal(crown.userData.depth > 0, true);
});
