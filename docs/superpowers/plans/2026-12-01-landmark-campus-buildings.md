# Landmark Campus Buildings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build five photograph-informed, individually recognizable Three.js landmark buildings without breaking the existing campus interaction model.

**Architecture:** A pure profile module maps GeoJSON names to landmark identities. A DOM-free Three.js geometry module creates named detail groups in each footprint's oriented bounding-box frame, while the existing texture pipeline selects the landmark path and preserves the original parent mesh.

**Tech Stack:** Vue 3, Three.js r160, Node.js built-in test runner, Vue CLI 5

**Spec:** `docs/superpowers/specs/2026-12-01-landmark-campus-buildings-design.md`

## Global Constraints

- No new runtime dependency or external GLTF/GLB asset.
- Preserve the original building mesh and `mesh.userData` as the interaction owner.
- Geometry must derive placement, orientation and scale from the existing GeoJSON ring.
- Ordinary buildings must retain the existing procedural Chinese-style path.
- Shared materials must be reused within a landmark group.

## Review Focus

- Unknown or blank building names must return `null` and retain the generic path.
- Degenerate or too-small rings must not produce NaN transforms or crash scene setup.
- Reapplying textures must not append duplicate landmark groups.
- Sports-center replacement shell must remain pickable through the original mesh.
- Landmark child materials must follow parent opacity changes used by pipeline mode.

---

### Task 1: Landmark profile contract

**Files:**
- Create: `src/three-map/landmarkProfiles.mjs`
- Create: `tests/three-map/landmarkProfiles.test.mjs`
- Modify: `package.json`

**Interfaces:**
- Produces: `getLandmarkProfile(name: string): LandmarkProfile | null`, `LANDMARK_PROFILES`

- [ ] Write table-driven failing tests for all five mappings, unique signatures, immutable results, and unknown-name fallback.
- [ ] Run `node --test tests/three-map/landmarkProfiles.test.mjs` and confirm module-not-found failure.
- [ ] Implement the minimal profile module and add `test:landmarks` script.
- [ ] Run the profile test and confirm all cases pass.

### Task 2: Photograph-informed geometry builders

**Files:**
- Create: `src/three-map/landmarkBuildings.mjs`
- Create: `tests/three-map/landmarkBuildings.test.mjs`

**Interfaces:**
- Consumes: `LandmarkProfile` from Task 1.
- Produces: `buildLandmarkBuildingDetails(mesh, ring, height, profile): THREE.Group`, `removeLandmarkBuildingDetails(mesh): void`

- [ ] Write failing tests asserting each landmark's characteristic named components, valid finite transforms, and duplicate replacement behavior.
- [ ] Run `node --test tests/three-map/landmarkBuildings.test.mjs` and confirm module-not-found failure.
- [ ] Implement shared OBB/material/primitive helpers and five focused builders.
- [ ] Run geometry tests and confirm all cases pass.

### Task 3: Existing pipeline integration

**Files:**
- Modify: `src/three-map/buildingTextures.js`
- Modify: `src/views/main_win/default_main/default_main/campus_3D.vue` only if opacity propagation requires it.
- Test: `tests/three-map/landmarkBuildings.test.mjs`

**Interfaces:**
- Consumes: profile resolver and landmark detail builder.
- Produces: automatic landmark selection inside `applyBuildingTextures` while retaining generic fallback.

- [ ] Add an integration-oriented test for landmark metadata and material opacity propagation.
- [ ] Run it and confirm the missing integration behavior fails.
- [ ] Branch landmark buildings inside `applyBuildingTextures`, mark `userData.landmarkProfile`, and keep normal buildings unchanged.
- [ ] Run the full landmark suite.

### Task 4: Build and visual readiness verification

**Files:**
- Modify only files required by build errors found in this task.

**Interfaces:**
- Consumes: Tasks 1-3.
- Produces: production bundle containing all five landmark builders.

- [ ] Run `npm run test:landmarks` and record the passing count.
- [ ] Run `npm run build` and require exit code 0.
- [ ] Inspect build warnings and distinguish pre-existing size warnings from implementation errors.
- [ ] Review the five builder component inventories against the design document.

### Task 5: Campus-wide reference roof language

**Files:**
- Create: `src/three-map/campusRoof.mjs`
- Create: `tests/three-map/campusRoof.test.mjs`
- Modify: `src/three-map/buildingChineseStyle.js`
- Modify: `src/three-map/landmarkBuildings.mjs`
- Modify: `tests/three-map/landmarkBuildings.test.mjs`

**Interfaces:**
- Produces: `buildCampusRoofCrown(parent, bounds, baseY, materials, options): THREE.Group`
- Consumes: OBB/rect bounds in the parent's local coordinate frame.

- [ ] Write failing tests for the red clerestory, vertical windows, double eaves, low hip shell and finite scale adaptation.
- [ ] Implement the shared roof crown without DOM or external assets.
- [ ] Replace generic flat/pitched branching with the shared roof on every decomposed footprint rectangle.
- [ ] Add the shared crown to all conventional landmark bodies and the sports-center entrance pavilion.
- [ ] Run landmark tests and production build.
