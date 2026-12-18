import * as T from 'three';
import { noiseMap, surface } from './surface';

// A continuous pressed-paper surface rises into the dividers between the wells.
export function tray(root: T.Group) {
  const paper = noiseMap(512, '#c7b291', 66);
  paper.repeat.set(1.45, 1.14);
  const cardboard = new T.MeshStandardMaterial({
    map: paper,
    roughness: 1,
    bumpMap: paper,
    bumpScale: 0.042,
    side: T.DoubleSide,
    vertexColors: true,
  });
  const ground = surface(102, 136, (i, j) => {
    const x = (j - 0.5) * 4,
      z = (i - 0.5) * 3;
    const dx = Math.cos(Math.PI * x) ** 2,
      dz = Math.sin(Math.PI * z) ** 2;
    const height = 0.032 + 0.244 * (dx + dz) + 0.217 * (dx * dz) ** 2;
    const lip = Math.max(
      T.MathUtils.smoothstep(Math.abs(x), 1.83, 2),
      T.MathUtils.smoothstep(Math.abs(z), 1.33, 1.5),
    );
    const edge = T.MathUtils.lerp(height, 0.4 + 0.047 * Math.sin(6.28 * x) * Math.sin(6.28 * z), lip);
    const corner =
      T.MathUtils.smoothstep(Math.abs(x), 1.81, 2) * T.MathUtils.smoothstep(Math.abs(z), 1.31, 1.5);
    return [x * (0.761 - 0.026 * corner), edge, z * (0.761 - 0.035 * corner), j, i];
  });
  const points = ground.attributes.position;
  const tones: number[] = [];
  for (let k = 0; k < points.count; k++) {
    const v = 0.53 + 0.5 * T.MathUtils.smoothstep(points.getY(k), 0.03, 0.49);
    tones.push(v, v, v);
  }
  ground.setAttribute('color', new T.Float32BufferAttribute(tones, 3));
  root.add(new T.Mesh(ground, cardboard));
  const rim = new T.MeshStandardMaterial({
    map: paper,
    bumpMap: paper,
    bumpScale: 0.04,
    roughness: 0.96,
    side: T.DoubleSide,
  });
  for (const side of [-1, 1]) {
    for (const alongX of [true, false]) {
      const edge = surface(12, alongX ? 136 : 102, (v, u) => {
        const coord = (u - 0.5) * (alongX ? 4 : 3);
        const bevel = T.MathUtils.smoothstep(Math.abs(coord), alongX ? 1.81 : 1.31, alongX ? 2 : 1.5);
        const lip = v < 0.25 ? Math.sin(v * 4 * Math.PI) * 0.021 * (1 - bevel) : 0;
        const slope = Math.max(0, (v - 0.25) / 0.75);
        const inside =
          0.11 * slope * (0.45 + 0.55 * Math.cos(Math.PI * (coord + (alongX ? 0 : 0.5))) ** 2) * (1 - bevel);
        const axial = coord * 0.761 - Math.sign(coord) * bevel * 0.052;
        const depth = side * ((alongX ? 1.5 : 2) * 0.761 - bevel * 0.052 + lip - inside);
        const height = 0.4 - 0.045 * Math.min(1, v * 4) - slope * 0.318;
        return [alongX ? axial : depth, height, alongX ? depth : axial, u, v * 0.19];
      });
      root.add(new T.Mesh(edge, rim));
    }
  }
  const egg = new T.SphereGeometry(1, 48, 36);
  const tints: number[] = [];
  const p = egg.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const tone = 0.66 + 0.34 * T.MathUtils.smoothstep(p.getY(i), -0.65, 0.36);
    tints.push(tone, tone, tone);
    const y = p.getY(i),
      radius = 0.331 * (1 - 0.122 * y - 0.012 * y * y);
    p.setXYZ(i, p.getX(i) * radius, y * 0.45, p.getZ(i) * radius);
  }
  egg.setAttribute('color', new T.Float32BufferAttribute(tints, 3));
  egg.computeVertexNormals();
  const freckles = noiseMap(384, '#fcf7f0', 27);
  const colors = [
    '#fffaf1',
    '#be723c',
    '#f4e5cc',
    '#a8511d',
    '#b36739',
    '#f9f4f0',
    '#e3a572',
    '#fff7ea',
    '#f4eadc',
    '#a75928',
    '#bf6c33',
    '#fffaf5',
  ];
  const eggs = colors.map((color, i) => {
    const material = new T.MeshStandardMaterial({
      map: freckles,
      bumpMap: freckles,
      bumpScale: 0.009,
      roughness: 0.47,
      vertexColors: true,
      color,
    });
    const item = new T.Mesh(egg, material);
    item.position.set(((i % 4) - 1.5) * 0.761, 0.525, (Math.floor(i / 4) - 1) * 0.761);
    item.rotation.set(0.056 * Math.sin(i * 1.7), i, 0.073 * Math.cos(i * 2.4));
    item.scale.setScalar(0.99 + 0.021 * Math.sin(i * 7));
    root.add(item);
    return item;
  });
  return (time: number) => {
    eggs.forEach((egg, i) => {
      const k = T.MathUtils.smoothstep(time - i * 0.066, 0, 0.47);
      egg.position.y = 0.525 + 1.32 * (1 - k);
      egg.rotation.z = 0.073 * Math.cos(i * 2.4) + (1 - k) * 0.46;
    });
  };
}
