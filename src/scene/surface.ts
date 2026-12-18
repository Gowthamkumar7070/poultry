import * as T from 'three';

// Texture-space cross sections. The two points define opposite sides of each
// ring and the fifth coordinate is the radius out of the plane of the atlas.
export type Ring = [number, number, number, number, number];
type Vertex = [number, number, number, number, number];

export function surface(
  rows: number,
  columns: number,
  vertex: (i: number, j: number) => Vertex,
  reverse = false,
) {
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      const [x, y, z, u, v] = vertex(i / rows, j / columns);
      positions.push(x, y, z);
      uv.push(u, v);
      if (i && j) {
        const k = i * (columns + 1) + j,
          a = k - columns - 2;
        if (reverse) indices.push(a, a + 1, k, k, k - 1, a);
        else indices.push(a, k - 1, k, k, a + 1, a);
      }
    }
  }
  const mesh = new T.BufferGeometry();
  mesh.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  mesh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  mesh.setIndex(indices);
  mesh.computeVertexNormals();
  return mesh;
}
function spline(rings: Ring[], t: number) {
  const p = (rings.length - 1) * t,
    i = Math.min(rings.length - 2, Math.floor(p)),
    u = p - i;
  const a = rings[Math.max(0, i - 1)],
    b = rings[i],
    c = rings[i + 1],
    d = rings[Math.min(rings.length - 1, i + 2)];
  return b.map(
    (v, k) =>
      v +
      u * 0.5 * (c[k] - a[k] + u * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + u * (3 * (v - c[k]) + d[k] - a[k]))),
  );
}

export function loft(
  rings: Ring[],
  vertex: (x: number, y: number, d: number, light: number, t: number) => Vertex,
  { reverse = false, round = 1, segments = 48, steps = 5 } = {},
) {
  return surface(
    (rings.length - 1) * steps,
    segments,
    (t, v) => {
      const [xa, ya, xb, yb, depth] = spline(rings, t);
      const angle = v * 2 * Math.PI;
      const fraction = (1 - Math.cos(angle)) * 0.5;
      const sn = Math.sin(angle);
      const d = Math.max(0, depth) * Math.sign(sn) * Math.pow(Math.abs(sn), round);
      return vertex(xa + (xb - xa) * fraction, ya + (yb - ya) * fraction, d, sn, t);
    },
    reverse,
  );
}

export function photoFinish(map: T.Texture, roughness: number, bumpScale: number) {
  return new T.MeshStandardMaterial({
    map,
    roughness,
    bumpMap: map,
    bumpScale,
    side: T.DoubleSide,
  });
}
export function noiseMap(size: number, color: string, variation: number, seed = 7381) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size);
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < pixels.data.length; i += 4) {
    const noise = (random() + random() - 1) * variation - (random() < 0.016 ? variation : 0);
    for (let j = 0; j < 3; j++) pixels.data[i + j] += noise;
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
