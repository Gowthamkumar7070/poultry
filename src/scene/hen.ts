import * as T from 'three';
import { loft, photoFinish, noiseMap, type Ring } from './surface';

// The rings follow the neck, keel, saddle and rump. Working in the coordinates
// of the plumage atlas keeps feather tracts in place as the skeleton bends.
const outline: Ring[] = [
  [217, 95, 217, 95, 0],
  [164, 102, 267, 105, 44],
  [125, 120, 310, 128, 68],
  [92, 149, 342, 162, 83],
  [94, 180, 372, 207, 91],
  [141, 209, 398, 260, 98],
  [171, 264, 431, 316, 108],
  [154, 339, 491, 366, 140],
  [140, 423, 559, 395, 176],
  [134, 534, 638, 408, 221],
  [158, 659, 748, 406, 254],
  [235, 782, 835, 385, 285],
  [358, 862, 905, 351, 305],
  [490, 922, 977, 339, 310],
  [627, 962, 1046, 340, 288],
  [764, 970, 1100, 366, 251],
  [871, 906, 1131, 434, 194],
  [955, 831, 1123, 551, 126],
  [1009, 728, 1070, 622, 58],
  [1034, 666, 1034, 666, 0],
];
const wing: Ring[] = [
  [285, 533, 285, 533, 0],
  [310, 604, 362, 468, 56],
  [390, 678, 468, 457, 97],
  [463, 711, 571, 471, 110],
  [578, 710, 681, 492, 104],
  [691, 723, 784, 546, 90],
  [790, 709, 879, 603, 69],
  [887, 700, 925, 656, 39],
  [928, 681, 928, 681, 0],
];
const row = (y: number, x: number, end: number, radius: number): Ring => [x, y, end, y, radius];
const smooth = (a: number, b: number, v: number) => T.MathUtils.smoothstep(v, a, b);
const point = (x: number, y: number, z = 0) => new T.Vector3(x - 630, 1200 - y, z);

export function hen(root: T.Group, plumage: T.Texture) {
  const feathers = photoFinish(plumage, 0.82, 0.038);
  const face = photoFinish(plumage, 0.53, 0.023);
  const rig = new T.Group();
  const trunk = new T.Bone(),
    neck = new T.Bone(),
    skull = new T.Bone(),
    fan = new T.Bone();
  rig.add(trunk);
  trunk.position.set(0, 576, 0);
  trunk.add(neck, fan);
  neck.position.set(-240, 35, 0);
  fan.position.set(227, 60, 0);
  neck.add(skull);
  skull.position.set(-167, 340, 0);
  const wings = [-1, 1].map((side) => {
    const bone = new T.Bone();
    bone.position.set(-110, 55, side * 170);
    trunk.add(bone);
    return bone;
  });
  const skeleton = new T.Skeleton([trunk, neck, skull, fan, ...wings]);
  rig.updateMatrixWorld(true);
  skeleton.calculateInverses();

  function skin(shape: T.BufferGeometry, material: T.Material, part: 'body' | 'wing' | 'tail' | 'head') {
    const pos = shape.attributes.position;
    const weights: number[] = [],
      indices: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + 630,
        y = 1200 - pos.getY(i);
      const n = part === 'body' ? (1 - smooth(425, 704, y)) * (1 - smooth(388, 658, x)) : 0;
      const h = part === 'head' ? 1 : n * (1 - smooth(187, 357, y)) * (1 - smooth(260, 488, x));
      const f = part === 'tail' ? smooth(840, 1035, x) : part === 'body' ? smooth(850, 1140, x) * 0.5 : 0;
      if (part === 'wing') {
        const flex = smooth(475, 930, x);
        indices.push(0, pos.getZ(i) < 0 ? 4 : 5, 0, 0);
        weights.push(1 - flex, flex, 0, 0);
        continue;
      }
      indices.push(0, 1, 2, 3);
      weights.push(1 - Math.max(h, n) - f, Math.max(0, n - h), h, f);
    }
    shape.setAttribute('skinIndex', new T.Uint16BufferAttribute(indices, 4));
    shape.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4));
    const mesh = new T.SkinnedMesh(shape, material);
    mesh.bind(skeleton, new T.Matrix4());
    mesh.frustumCulled = false;
    rig.add(mesh);
  }
  function profile(
    rings: Ring[],
    part: 'body' | 'wing' | 'tail' | 'head',
    side = 0,
    offset = 0,
    reverse = false,
  ) {
    const geometry = loft(
      rings,
      (x, y, d, sn, t) => {
        let z = d;
        if (part === 'wing') {
          const rise = Math.sin(Math.PI * t);
          z = side * (178 + 76 * rise + 34 * t + d * 0.77);
        }
        if (part === 'tail') z = d + side * offset * (0.2 + 0.8 * t);
        if (part === 'head') z += side * offset;
        // Fine irregularities follow the feather direction, fading at the seams.
        const r =
          part === 'head'
            ? 0
            : sn * (1.2 * Math.sin(x * 0.05 - y * 0.063) + 0.65 * Math.sin(x * 0.133 + y * 0.076));
        // Pull the UVs in from the thin feather edges where the surface
        // turns around the back. Both flanks share the same seam.
        const back = smooth(760, 1000, x);
        const inset =
          part === 'tail'
            ? 23 * smooth(1040, 1216, x)
            : part === 'body'
              ? back * (23 + 34 * smooth(0.84, 1, t))
              : 0;
        const u = x - inset;
        const v = part === 'tail' ? y + inset * 0.85 : y + (part === 'body' ? back * (600 - y) * 0.083 : 0);
        return [x - 630, 1200 - y, z + r, u / 1254, 1 - v / 1254];
      },
      {
        reverse: reverse !== (part === 'wing' && side < 0),
        segments: part === 'body' ? 96 : 40,
        steps: part === 'body' ? 7 : 5,
      },
    );
    skin(geometry, part === 'head' ? face : feathers, part);
  }
  profile(outline, 'body');
  for (const side of [-1, 1]) {
    profile(wing, 'wing', side);
    // Tapered overlapping tail feathers, with a spread on either side of the rump.
    profile(
      [
        [817, 461, 879, 540, 1],
        [886, 360, 1024, 429, 48],
        [967, 231, 1081, 269, 40],
        [1033, 108, 1122, 173, 34],
        [1096, 45, 1150, 72, 18],
        [1141, 34, 1141, 34, 0],
      ],
      'tail',
      side,
      39,
      true,
    );
    profile(
      [
        [858, 489, 896, 544, 5],
        [956, 310, 1077, 489, 79],
        [1023, 211, 1145, 335, 58],
        [1108, 112, 1182, 208, 33],
        [1168, 95, 1195, 138, 16],
        [1188, 106, 1188, 106, 0],
      ],
      'tail',
      side,
      86,
      true,
    );
    profile(
      [
        [863, 490, 919, 535, 5],
        [974, 364, 1073, 545, 72],
        [1099, 256, 1184, 435, 64],
        [1194, 184, 1217, 254, 18],
        [1211, 191, 1211, 191, 0],
      ],
      'tail',
      side,
      117,
      true,
    );
    profile(
      [
        [895, 458, 918, 546, 0],
        [1026, 382, 1098, 581, 68],
        [1140, 315, 1195, 444, 54],
        [1213, 263, 1226, 348, 22],
        [1227, 284, 1227, 284, 0],
      ],
      'tail',
      side,
      76,
      true,
    );
  }
  // Separate comb, bill and twin wattles, with their own anatomical profiles.
  const crest: Ring[] = [
    [80, 144, 80, 144, 0],
    [87, 114, 92, 148, 9],
    [102, 81, 109, 147, 16],
    [109, 90, 119, 139, 19],
    [123, 49, 132, 124, 14],
    [133, 67, 152, 108, 17],
    [151, 20, 168, 104, 12],
    [161, 54, 179, 98, 17],
    [190, 11, 193, 97, 12],
    [195, 47, 209, 96, 15],
    [219, 18, 222, 94, 11],
    [225, 43, 228, 91, 13],
    [243, 37, 242, 91, 18],
    [261, 57, 256, 80, 10],
    [263, 66, 263, 66, 0],
  ];
  profile(crest, 'head', 0, 0, true);
  profile(
    [
      [48, 205, 48, 205, 0],
      [55, 183, 58, 199, 9],
      [73, 166, 76, 195, 18],
      [95, 154, 103, 193, 30],
      [118, 173, 137, 192, 24],
      [138, 183, 141, 187, 1],
    ],
    'head',
    0,
    0,
    true,
  );
  for (const side of [-1, 1])
    profile(
      [
        row(177, 154, 154, 0),
        row(202, 122, 180, 16),
        row(227, 116, 191, 22),
        row(254, 126, 181, 18),
        row(274, 153, 154, 0),
      ],
      'head',
      side,
      27,
    );

  const sphere = new T.SphereGeometry(1, 24, 16);
  const scales = photoFinish(noiseMap(128, '#d49342', 37), 0.6, 0.022);
  const horn = new T.MeshStandardMaterial({ color: '#c29a6a' });
  const amber = new T.MeshStandardMaterial({ color: '#ae6316', roughness: 0.23 });
  const obsidian = new T.MeshStandardMaterial({ color: '#130f07', roughness: 0.13 });
  const shine = new T.MeshBasicMaterial({ color: '#fffdee' });
  const eyes: T.Group[] = [],
    feet: T.Group[] = [];

  function oval(parent: T.Object3D, mat: T.Material, pos: T.Vector3, w: number, h: number, d: number) {
    const m = new T.Mesh(sphere, mat);
    m.position.copy(pos);
    m.scale.set(w, h, d);
    parent.add(m);
    return m;
  }
  function taper(parent: T.Object3D, a: T.Vector3, b: T.Vector3, r1: number, r2: number, m: T.Material) {
    const delta = b.clone().sub(a);
    const obj = new T.Mesh(new T.CylinderGeometry(r2, r1, delta.length(), 14), m);
    obj.position.copy(a).lerp(b, 0.5);
    obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
    parent.add(obj);
  }
  for (const side of [-1, 1]) {
    const eye = new T.Group();
    eyes.push(eye);
    skull.add(eye);
    eye.position.set(-49, 103, 71 * side);
    eye.rotation.y = -side * 0.28;
    oval(eye, amber, new T.Vector3(), 13, 12, 5);
    oval(eye, obsidian, new T.Vector3(-1, 0, side * 4), 8.5, 8, 3.5);
    oval(eye, shine, new T.Vector3(-4, 4, side * 7.2), 2.2, 2, 1);
    const leg = new T.Group();
    rig.add(leg);
    feet.push(leg);
    leg.position.copy(point(side > 0 ? 524 : 697, 838, side * 103));
    const thigh = loft(
      [
        row(790, 461, 462, 0),
        row(861, 352, 581, 85),
        row(927, 380, 559, 86),
        row(994, 414, 509, 59),
        row(1028, 433, 475, 34),
        row(1044, 450, 452, 0),
      ],
      (x, y, d) => [x - 456, 838 - y, d, x / 1254, 1 - y / 1254],
    );
    leg.add(new T.Mesh(thigh, feathers));
    const ankle = new T.Vector3(side > 0 ? -69 : 27, -320, 0);
    const shank = loft(
      [
        row(987, 450, 451, 0),
        row(1019, 434, 474, 20),
        row(1065, 415, 452, 19),
        row(1122, 391, 429, 20),
        row(1163, 374, 421, 25),
        row(1180, 392, 393, 1),
      ],
      (x, y, d) => {
        const frac = (y - 1019) / 144;
        return [x - 454 + (ankle.x + 58) * frac, 838 - y, d, x / 1254, 1 - y / 1254];
      },
    );
    leg.add(new T.Mesh(shank, face));
    oval(leg, scales, ankle, 27, 24, 24);
    for (const spread of [-1, 0, 1, 2]) {
      const back = spread === 2;
      const tip = new T.Vector3(back ? 67 : spread === 0 ? -157 : -110, -351, back ? 0 : spread * 73).add(
        new T.Vector3(ankle.x, 0, 0),
      );
      const joint = ankle.clone().lerp(tip, 0.35);
      joint.y = -343;
      taper(leg, ankle, joint, 18, 14, scales);
      taper(leg, joint, tip, 14, 8, scales);
      taper(leg, tip, tip.clone().add(new T.Vector3(back ? 11 : -17, -7, 0)), 8, 1, horn);
    }
  }
  const grains = new T.Group();
  rig.add(grains);
  for (let i = 0; i < 22; i++)
    oval(grains, scales, new T.Vector3(-620 + Math.cos(i * 4.2) * 53, 5, Math.sin(i * 2.5) * 49), 8, 4, 5);
  rig.scale.setScalar(0.00204);
  root.add(rig);
  return {
    skeleton,
    animate(time: number, age: number) {
      const feeding = age >= 0 && age < 3.2;
      const dip = feeding ? smooth(0, 0.64, Math.min(age, 3.2 - age)) : 0;
      const peck = dip * (0.944 + 0.056 * Math.sin(13 * age));
      const walk = smooth(0, 1.65, 1.65 - time) * (feeding ? 0 : 1);
      const phase = time * 8;
      rig.position.x = walk * 0.28;
      trunk.position.y = 576 + Math.sin(time * 2.1) * 4 + walk * 9 * Math.abs(Math.sin(phase)) - dip * 68;
      trunk.rotation.z = 0.009 * Math.sin(time * 2.3) + 0.586 * peck;
      neck.rotation.z =
        1.264 * peck + (1 - dip) * (0.022 * Math.sin(time * 4.1) + walk * 0.044 * Math.sin(phase));
      skull.rotation.z = -0.7 * peck + (1 - dip) * 0.026 * Math.cos(time * 3.2);
      skull.rotation.y = (1 - dip) * (0.15 * Math.sin(time * 2.1) - 0.06);
      // Brief feather adjustment, with the tips trailing the shoulder.
      const settle = Math.max(0, Math.cos(time * 1.08 - 2.8)) ** 16;
      wings.forEach((wing, i) => {
        wing.rotation.y =
          (i ? -1 : 1) * (0.009 * Math.sin(time * 2.1) + settle * (0.035 + 0.016 * Math.sin(time * 23 + i)));
        wing.rotation.z = 0.014 * walk * Math.sin(phase + i * Math.PI) + 0.025 * settle;
      });
      fan.rotation.z = 0.032 * Math.sin(time * 2.8) - 0.26 * peck;
      for (const eye of eyes) eye.scale.y = 1 - 0.96 * Math.max(0, Math.cos(time * 2.35)) ** 335;
      feet.forEach((leg, i) => {
        const u = phase + i * Math.PI;
        leg.position.x = (i ? 67 : -106) + Math.sin(u) * 42 * walk;
        leg.position.y = 362 + Math.max(0, Math.cos(u)) * walk * 51;
      });
      grains.visible = feeding;
      grains.children.forEach((g, i) => {
        g.visible = age < 0.68 + i * 0.111;
      });
    },
  };
}
