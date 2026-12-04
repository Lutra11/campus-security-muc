import * as THREE from "three";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function addBox(parent, name, size, position, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name || "";
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function hipRoofGeometry(width, depth, rise) {
  const w = width / 2, d = depth / 2;
  const ridgeHalf = Math.max(0, w - d * 0.82);
  const vertices = new Float32Array([
    -w, 0, -d, w, 0, -d, w, 0, d, -w, 0, d,
    -ridgeHalf, rise, 0, ridgeHalf, rise, 0,
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  geo.setIndex([
    0, 1, 5, 0, 5, 4,
    3, 4, 5, 3, 5, 2,
    0, 4, 3, 1, 2, 5,
  ]);
  geo.computeVertexNormals();
  return geo;
}

function addWindowRow(parent, axis, fixed, center, span, y, count, windowHeight, materials) {
  const gap = span / count;
  const paneWidth = clamp(gap * 0.42, 0.28, 0.72);
  for (let i = 0; i < count; i++) {
    const along = center - span / 2 + gap * (i + 0.5);
    const pane = axis === "x"
      ? addBox(parent, "", [paneWidth, windowHeight, 0.12], [along, y, fixed], materials.glass)
      : addBox(parent, "", [0.12, windowHeight, paneWidth], [fixed, y, along], materials.glass);
    pane.renderOrder = 2;
    if (i % 2 === 0) {
      const frame = axis === "x"
        ? addBox(parent, "", [0.1, windowHeight + 0.18, 0.16], [along + gap * 0.32, y, fixed], materials.redDark)
        : addBox(parent, "", [0.16, windowHeight + 0.18, 0.1], [fixed, y, along + gap * 0.32], materials.redDark);
      frame.renderOrder = 3;
    }
  }
}

/**
 * Build the roof language visible in the supplied MUC photograph:
 * a recessed cinnabar clerestory, narrow vertical windows, warm-white double
 * eaves and a broad dark low-pitched hip roof.
 *
 * Bounds use the caller's local X/Z coordinate frame.
 */
export function buildCampusRoofCrown(parent, bounds, baseY, materials, options = {}) {
  if (!parent || !bounds || !materials) throw new Error("buildCampusRoofCrown requires parent, bounds and materials");
  const rawWidth = Number(bounds.width ?? bounds.u1 - bounds.u0);
  const rawDepth = Number(bounds.depth ?? bounds.v1 - bounds.v0);
  if (!Number.isFinite(rawWidth) || !Number.isFinite(rawDepth) || rawWidth <= 0 || rawDepth <= 0) {
    throw new Error("buildCampusRoofCrown received invalid bounds");
  }

  const uc = Number(bounds.uc ?? (bounds.u0 + bounds.u1) / 2) || 0;
  const vc = Number(bounds.vc ?? (bounds.v0 + bounds.v1) / 2) || 0;
  const minDim = Math.min(rawWidth, rawDepth);
  const inset = clamp(minDim * (options.insetRatio || 0.085), 0.35, 2.4);
  const width = Math.max(1.8, rawWidth - inset * 2);
  const depth = Math.max(1.8, rawDepth - inset * 2);
  const crownHeight = clamp((Number(baseY) || 3.2) * 0.18, 1.25, 3.35);
  const roofRise = clamp(minDim * 0.075, 0.55, 2.15);
  const lowerEave = clamp(minDim * 0.035, 0.28, 0.65);
  const overhang = clamp(minDim * 0.08, 0.55, 1.55);

  const root = new THREE.Group();
  root.name = "campus-roof-crown";
  root.userData = { width, depth, crownHeight, roofRise };
  parent.add(root);

  // A light stone ledge separates the main wall from the recessed red storey.
  addBox(root, "roof-lower-eave", [width + 1.25, lowerEave, depth + 1.25],
    [uc, baseY + lowerEave / 2, vc], materials.stone);

  const clerestory = new THREE.Group();
  clerestory.name = "roof-red-clerestory";
  root.add(clerestory);
  addBox(clerestory, "", [width, crownHeight, depth],
    [uc, baseY + lowerEave + crownHeight / 2, vc], materials.red);

  const windows = new THREE.Group();
  windows.name = "roof-window-bays";
  root.add(windows);
  const windowHeight = crownHeight * 0.56;
  const windowY = baseY + lowerEave + crownHeight * 0.53;
  const longCount = Math.max(3, Math.min(16, Math.round(width / 2.8)));
  const shortCount = Math.max(2, Math.min(8, Math.round(depth / 2.8)));
  addWindowRow(windows, "x", vc - depth / 2 - 0.07, uc, width * 0.84, windowY, longCount, windowHeight, materials);
  addWindowRow(windows, "x", vc + depth / 2 + 0.07, uc, width * 0.84, windowY, longCount, windowHeight, materials);
  addWindowRow(windows, "z", uc - width / 2 - 0.07, vc, depth * 0.78, windowY, shortCount, windowHeight, materials);
  addWindowRow(windows, "z", uc + width / 2 + 0.07, vc, depth * 0.78, windowY, shortCount, windowHeight, materials);

  // White upper fascia + dark broad roof reproduce the strong horizontal cap.
  const upperY = baseY + lowerEave + crownHeight;
  addBox(root, "roof-upper-eave", [width + overhang * 1.35, 0.34, depth + overhang * 1.35],
    [uc, upperY + 0.17, vc], materials.stone);
  const roof = new THREE.Mesh(
    hipRoofGeometry(width + overhang * 2, depth + overhang * 2, roofRise),
    materials.roof,
  );
  roof.name = "roof-hip-shell";
  roof.position.set(uc, upperY + 0.34, vc);
  roof.castShadow = true;
  roof.receiveShadow = true;
  root.add(roof);

  return root;
}

