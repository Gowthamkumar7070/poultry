import * as T from 'three';
import { noiseMap, surface } from './surface';

export function plate(root: T.Group) {
  const profile = [
    [0, 0.053],
    [0.85, 0.053],
    [0.92, 0.014],
    [0.98, 0.014],
    [1.003, 0.048],
    [1.21, 0.055],
    [1.32, 0.083],
    [1.43, 0.13],
    [1.53, 0.19],
    [1.611, 0.268],
    [1.664, 0.325],
    [1.685, 0.356],
    [1.68, 0.377],
    [1.656, 0.388],
    [1.63, 0.376],
    [1.578, 0.31],
    [1.472, 0.222],
    [1.379, 0.179],
    [1.24, 0.145],
    [1.02, 0.131],
    [0.6, 0.124],
    [0, 0.124],
  ];
  const geometry = new T.LatheGeometry(
    profile.map(([x, y]) => new T.Vector2(x, y)),
    128,
  );
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++)
    geometry.attributes.uv.setXY(i, p.getX(i) * 0.31 + 0.5, p.getZ(i) * 0.31 + 0.5);
  const glaze = noiseMap(768, '#f3e4cf', 22);
  const material = new T.MeshStandardMaterial({
    map: glaze,
    bumpMap: glaze,
    bumpScale: 0.008,
    roughness: 0.32,
  });
  root.add(new T.Mesh(geometry, material));
  const rim = new T.Mesh(
    new T.TorusGeometry(1.66, 0.012, 8, 128),
    new T.MeshStandardMaterial({ color: '#af8554', roughness: 0.47 }),
  );
  rim.position.y = 0.383;
  rim.rotation.x = Math.PI / 2;
  root.add(rim);
  return material;
}

export function rosemary(root: T.Group, x: number, z: number, yaw: number, scale = 1) {
  const sprig = new T.Group();
  sprig.position.set(x, 0.235, z);
  sprig.rotation.y = yaw;
  sprig.scale.setScalar(scale);
  root.add(sprig);
  const stem = new T.Mesh(
    new T.CylinderGeometry(0.006, 0.018, 0.99, 7),
    new T.MeshStandardMaterial({ color: '#6b6635' }),
  );
  stem.rotation.x = 1.47;
  sprig.add(stem);
  const greens = ['#476021', '#284105', '#899c54', '#5c7728'].map(
    (color) => new T.MeshStandardMaterial({ color, roughness: 0.67, side: T.DoubleSide }),
  );
  const needle = surface(7, 4, (i, j) => {
    const width = 0.047 * Math.max(0.006, Math.sin(Math.PI * i) ** 0.59);
    return [(j - 0.5) * width, 0.03 * Math.sin(i * 3.8) - 0.004 * Math.abs(j - 0.5), i * 0.262, j, i];
  });
  const leaf = new T.Object3D();
  for (let c = 0; c < 4; c++) {
    const needles = new T.InstancedMesh(needle, greens[c], 13);
    for (let i = 0; i < 13; i++) {
      const n = i * 4 + c,
        side = (i + c) % 2 ? 1 : -1;
      leaf.position.set(0, (n - 26) * 0.0016, -0.485 + 0.017 * n);
      leaf.rotation.set(
        -0.16 - 0.35 * Math.sin(n * 1.7),
        side * (0.43 + 0.63 * (Math.sin(n * 4.7) + 1) * 0.5),
        Math.sin(n * 7) * 0.69,
      );
      leaf.scale.setScalar(1.07 - Math.pow(n / 55, 3) * 0.55);
      leaf.updateMatrix();
      needles.setMatrixAt(i, leaf.matrix);
    }
    sprig.add(needles);
  }
}
