import * as T from 'three';

// Estimate how much of the soft overhead light reaches each point in the
// resting arrangement. Bake it once, so rotation adds no post-processing pass.
export function contact(root: T.Group, food: T.MeshStandardMaterial, plate: T.MeshStandardMaterial) {
  const n = 128,
    scale = 0.31 * n;
  const peaks = new Float32Array(n * n);
  const pieces: { mesh: T.Mesh; points: T.BufferAttribute }[] = [];
  root.updateMatrixWorld();
  root.traverse((node) => {
    if (!(node instanceof T.Mesh) || node.material !== food) return;
    const points = node.geometry.getAttribute('position').clone() as T.BufferAttribute;
    points.applyMatrix4(node.matrixWorld);
    for (let k = 0; k < points.count; k++) {
      const x = Math.floor(n / 2 + points.getX(k) * scale);
      const z = Math.floor(n / 2 + points.getZ(k) * scale);
      const y = points.getY(k);
      if (x < 1 || z < 1 || x >= n - 1 || z >= n - 1) continue;
      for (let j = -1; j <= 1; j++)
        for (let i = -1; i <= 1; i++) {
          const index = x + i + (z + j) * n;
          peaks[index] = Math.max(peaks[index], y);
        }
    }
    pieces.push({ mesh: node, points });
  });
  // Separable blur gives a soft contact gradient on the stoneware.
  const plane = new Float32Array(n * n);
  for (let i = 0; i < plane.length; i++) plane[i] = Math.min(1, peaks[i] * 2.45);
  const tmp = plane.slice();
  for (const stride of [1, n, 1, n, 1, n]) {
    tmp.set(plane);
    for (let i = 2 * stride; i < plane.length - 2 * stride; i++)
      plane[i] =
        (tmp[i - 2 * stride] + 4 * tmp[i - stride] + 6 * tmp[i] + 4 * tmp[i + stride] + tmp[i + 2 * stride]) /
        16;
  }
  const ao = new T.DataTexture(
    Uint8Array.from(plane, (v) => 255 - 206 * v),
    n,
    n,
    T.RedFormat,
  );
  ao.minFilter = ao.magFilter = T.LinearFilter;
  ao.needsUpdate = true;
  plate.aoMap = ao;
  // Neighbouring pieces shade each other most in the narrow crevices.
  const offsets = [-4, -4 * n + 3, -4 * n, 4 * n + 3, 4, 4 * n - 3, 4 * n, -4 * n - 3];
  const seen = new Set<T.BufferGeometry>();
  for (const { mesh, points } of pieces) {
    if (seen.has(mesh.geometry)) mesh.geometry = mesh.geometry.clone();
    seen.add(mesh.geometry);
    const colors = new Float32Array(points.count * 3);
    for (let k = 0; k < points.count; k++) {
      const x = Math.floor(n / 2 + points.getX(k) * scale),
        z = Math.floor(n / 2 + points.getZ(k) * scale);
      const h = points.getY(k);
      let occlusion = 0;
      for (const delta of offsets) {
        occlusion += T.MathUtils.clamp(((peaks[x + z * n + delta] || 0) - h - 0.01) * 5.5, 0, 1);
      }
      const value = 1 - occlusion * 0.065 - 0.19 * (1 - T.MathUtils.smoothstep(h, 0.13, 0.29));
      colors[k * 3] = value + (1 - value) * 0.13;
      colors[k * 3 + 1] = value;
      colors[k * 3 + 2] = value;
    }
    mesh.geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
  }
  food.vertexColors = true;
}
