import * as THREE from "three";

// The building extrusion and the roof share the same Shape in the east/north plane.
export function buildContourRoof(parent, shape, wallHeight) {
  const crown = new THREE.Group();
  crown.name = "campus-roof-crown";
  crown.position.y = wallHeight;
  crown.rotation.x = -Math.PI / 2;
  parent.add(crown);

  const paint = (color) => new THREE.MeshLambertMaterial({ color });
  const bandHeight = Math.min(1.1, wallHeight * 0.07);
  const band = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: bandHeight, bevelEnabled: false }),
    paint(0x934936),
  );
  crown.add(band);

  // Bevel out to the drip edge, then back to an inset crown. One continuous
  // surface keeps inside corners and the open ends of teaching wings legible.
  const bounds = new THREE.Box2().setFromPoints(shape.getPoints());
  const span = Math.min(bounds.max.x - bounds.min.x, bounds.max.y - bounds.min.y);
  const run = Math.min(4.8, span * 0.08);
  const lip = Math.min(0.52, run * 0.3);
  const fascia = Math.min(0.22, run * 0.16);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: fascia, bevelEnabled: true, bevelSegments: 1,
    bevelOffset: -run, bevelSize: run + lip, bevelThickness: run * 0.34,
  });
  const pos = geometry.getAttribute("position");
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.max(0, pos.getZ(i)));
  geometry.computeVertexNormals();
  geometry.clearGroups();
  // Only the vertical fascia gets the limestone finish. Keep the upper
  // facets and central deck the same slate colour.
  let start = 0, materialIndex = 0;
  const normal = geometry.getAttribute("normal");
  for (let i = 0; i < pos.count; i += 3) {
    const next = Math.abs(normal.getZ(i)) < 0.01 ? 1 : 0;
    if (next !== materialIndex) {
      if (i > start) geometry.addGroup(start, i - start, materialIndex);
      start = i;
      materialIndex = next;
    }
  }
  geometry.addGroup(start, pos.count - start, materialIndex);
  const shell = new THREE.Mesh(geometry, [paint(0x44505a), paint(0xd6cbb8)]);
  shell.name = "contour-roof-shell";
  shell.position.z = bandHeight;
  shell.castShadow = shell.receiveShadow = true;
  crown.add(shell);
  return crown;
}
