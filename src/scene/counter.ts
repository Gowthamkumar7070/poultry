import { contact } from './contact';
import * as T from 'three';
import { loft, photoFinish, type Ring } from './surface';
import { plate, rosemary } from './plating';
import { tray } from './tray';

type Section = [number, number, number, number]; // row, left and right edges, thickness
function rows(lines: Section[]): Ring[] {
  return lines.map(([y, a, b, r]) => [a, y, b, y, r]);
}

// The whole bird is built in anatomical layers so the thighs, tucked wings
// and breast remain separate when viewed at a grazing angle.
function whole(root: T.Group, material: T.Material) {
  const bird = new T.Group();
  root.add(bird);
  bird.position.set(0, 0.16, 0);
  bird.scale.setScalar(0.00426);
  function part(lines: Section[], base: number, mirror = false, keel = false) {
    const geometry = loft(
      rows(lines),
      (x, y, d, sn) => {
        const dip = keel ? Math.exp(-(((x - 316) / 24) ** 2)) * (1 - y / 495) * 20 : 0;
        const shape = d > 0 ? d - dip * sn : d * 0.58;
        const tx = mirror ? 628 - x : x;
        const u = mirror ? tx * 0.965 + 11 : tx;
        const rest = base === 68 ? 31 * T.MathUtils.smoothstep(y, 456, 610) : 0;
        return [tx - 314, base + shape - rest, y - 318, u / 1254, 1 - y / 1254];
      },
      { reverse: mirror, segments: 64 },
    );
    const m = new T.Mesh(geometry, material);
    bird.add(m);
  }
  part(
    [
      [42, 305, 307, 0],
      [79, 173, 452, 92],
      [186, 139, 476, 125],
      [342, 153, 464, 138],
      [475, 187, 436, 113],
      [544, 251, 382, 67],
      [571, 316, 317, 0],
    ],
    85,
  );
  part(
    [
      [23, 307, 309, 0],
      [33, 194, 452, 45],
      [90, 146, 484, 98],
      [190, 155, 468, 138],
      [282, 177, 446, 147],
      [376, 208, 418, 128],
      [442, 250, 385, 79],
      [483, 296, 345, 35],
      [489, 315, 317, 0],
    ],
    113,
    false,
    true,
  );
  for (const side of [false, true]) {
    part(
      [
        [101, 132, 133, 0],
        [124, 102, 151, 27],
        [200, 69, 158, 58],
        [264, 56, 159, 55],
        [296, 72, 150, 26],
        [305, 123, 124, 0],
      ],
      78,
      side,
    );
    part(
      [
        [99, 131, 134, 0],
        [129, 102, 145, 22],
        [198, 112, 152, 29],
        [266, 133, 161, 19],
        [305, 156, 157, 0],
      ],
      119,
      side,
    );
    part(
      [
        [226, 135, 137, 0],
        [267, 103, 171, 40],
        [316, 75, 193, 69],
        [388, 65, 213, 94],
        [450, 91, 220, 79],
        [502, 142, 226, 55],
        [553, 191, 263, 42],
        [585, 199, 271, 39],
        [611, 213, 256, 24],
        [616, 227, 228, 0],
      ],
      68,
      side,
    );
  }
  rosemary(root, -1.205, -0.45, -0.45, 0.86);
  rosemary(root, 1.19, 0.51, -0.44, 0.92);
  return (time: number) => {
    bird.rotation.y = 0.36 * (1 - T.MathUtils.smoothstep(time, 0, 1.28)) - 0.15;
  };
}

function legs(root: T.Group, material: T.Material) {
  const outline = rows([
    [14, 917, 924, 0],
    [27, 848, 984, 31],
    [67, 786, 1060, 81],
    [129, 715, 1132, 111],
    [188, 724, 1131, 127],
    [248, 747, 1122, 122],
    [313, 799, 1117, 110],
    [366, 881, 1099, 83],
    [412, 902, 1060, 67],
    [463, 892, 998, 46],
    [507, 865, 942, 33],
    [559, 833, 914, 36],
    [592, 824, 901, 41],
    [612, 844, 888, 26],
    [618, 857, 860, 0],
  ]);
  const geometry = loft(
    outline,
    (x, y, d, sn) => {
      const band = 1 - 0.564 * T.MathUtils.smoothstep(y, 264, 521);
      return [
        (x - 930) * 0.00295,
        0.201 * band + d * (sn < 0 ? 0.00149 : 0.00274),
        (y - 310) * 0.00354,
        (x * 0.964 + 34) / 1254,
        1 - (y * 0.975 + 7) / 1254,
      ];
    },
    { round: 0.83, segments: 64 },
  );
  const pieces = [-1, 1].map((sign) => {
    const leg = new T.Mesh(geometry, material);
    leg.position.set(0.619 * sign, 0.142, 0);
    leg.scale.x = -sign;
    leg.rotation.y = 0.117 * sign;
    root.add(leg);
    return leg;
  });
  rosemary(root, 0.04, -1.23, 1.55, 1);
  return (time: number) =>
    pieces.forEach((part, i) => {
      part.position.y = 0.142 + 0.27 * (1 - T.MathUtils.smoothstep(time - i * 0.13, 0, 0.62));
    });
}

const chunks: Section[][] = [
  [
    [669, 175, 178, 0],
    [716, 117, 236, 53],
    [768, 76, 294, 86],
    [830, 34, 263, 92],
    [878, 24, 223, 87],
    [916, 99, 224, 52],
    [945, 189, 197, 0],
  ],
  [
    [678, 414, 418, 0],
    [690, 360, 491, 54],
    [735, 343, 540, 87],
    [820, 341, 562, 93],
    [877, 346, 557, 91],
    [914, 390, 528, 69],
    [928, 434, 445, 0],
  ],
  [
    [970, 131, 134, 0],
    [1003, 89, 179, 44],
    [1027, 63, 290, 78],
    [1095, 22, 295, 99],
    [1154, 63, 281, 92],
    [1195, 87, 270, 68],
    [1207, 139, 151, 0],
  ],
  [
    [967, 378, 381, 0],
    [1000, 347, 514, 59],
    [1049, 342, 561, 79],
    [1111, 355, 535, 98],
    [1180, 365, 517, 81],
    [1215, 415, 508, 44],
    [1222, 465, 469, 0],
  ],
];
const cubes: Section[][] = [
  [
    [702, 767, 770, 0],
    [733, 717, 841, 71],
    [769, 694, 906, 89],
    [833, 683, 907, 98],
    [890, 696, 889, 83],
    [929, 787, 871, 39],
    [936, 833, 836, 0],
  ],
  [
    [683, 1097, 1099, 0],
    [712, 1031, 1180, 66],
    [777, 970, 1191, 85],
    [820, 975, 1200, 100],
    [874, 973, 1186, 86],
    [907, 1052, 1158, 56],
    [923, 1097, 1102, 0],
  ],
  [
    [964, 785, 789, 0],
    [992, 741, 843, 59],
    [1033, 702, 905, 78],
    [1109, 690, 889, 101],
    [1171, 694, 886, 87],
    [1191, 727, 878, 58],
    [1200, 825, 826, 0],
  ],
  [
    [957, 1029, 1032, 0],
    [1003, 1004, 1116, 62],
    [1065, 977, 1202, 82],
    [1105, 966, 1200, 101],
    [1150, 961, 1155, 91],
    [1190, 975, 1086, 47],
    [1205, 1010, 1014, 0],
  ],
];
function portions(root: T.Group, material: T.Material, id: string) {
  const curry = id === 'curry-cut';
  const large = curry || id === 'chunks';
  const patterns = curry ? chunks : cubes;
  const shapes = patterns.map((lines, i) => {
    const midX = (curry ? 164 : 797) + (i % 2) * 286,
      midY = 810 + Math.floor(i / 2) * 284;
    return loft(
      rows(lines),
      (x, y, d, sn) => {
        const u = x - midX,
          v = y - midY;
        const curve = Math.abs(sn);
        const wrap = 0.064 + 0.23 * Math.sqrt(curve) * (1 - curve);
        const fold = 0.011 * Math.sin(0.045 * x + 0.018 * y) * Math.sin(0.051 * y);
        return [
          u / 250,
          d / (sn < 0 ? 365 : 255) + 0.284 + fold,
          v / 250,
          (x - u * wrap) / 1254,
          1 - (y - v * 0.06) / 1254,
        ];
      },
      { round: 0.704, segments: 36, steps: 4 },
    );
  });
  // Stagger the cuts in rings, with a smaller pile above them.
  const arrangement = large
    ? [
        [8, 0.937, 0.73, 0.154],
        [3, 0.285, 0.687, 0.173],
        [4, 0.507, 0.712, 0.531],
      ]
    : [
        [12, 0.994, 0.53, 0.151],
        [6, 0.526, 0.547, 0.145],
        [1, 0, 0.56, 0.138],
        [8, 0.698, 0.563, 0.441],
        [3, 0.233, 0.511, 0.471],
      ];
  const pieces: T.Mesh[] = [];
  arrangement.forEach(([count, radius, scale, height], level) => {
    for (let j = 0; j < count; j++) {
      const k = pieces.length;
      const turn = (j * 2 * Math.PI) / count + level * 0.46 + 0.037 * Math.sin(3.2 * k);
      const piece = new T.Mesh(shapes[(j + level) % 4], material);
      piece.scale.setScalar(scale * (1 + 0.087 * Math.sin(k * 23)));
      piece.rotation.set(0.145 * Math.sin(k * 1.33), turn + 1.23 * Math.sin(k * 4.55), 0.12 * Math.cos(k));
      piece.position.set(radius * Math.cos(turn), height, radius * Math.sin(turn));
      piece.userData.floor = height;
      pieces.push(piece);
      root.add(piece);
    }
  });
  rosemary(root, -1.23, -0.62, -0.44, 0.72);
  return (time: number) =>
    pieces.forEach((item, i) => {
      item.position.y = item.userData.floor + 0.29 * (1 - T.MathUtils.smoothstep(time - i * 0.024, 0, 0.41));
    });
}
function breast(root: T.Group, flesh: T.Material, strips: boolean) {
  // Each section follows the rounded thick end and the tapered tenderloin.
  const sections: Ring[] = [
    [10, 216, 10, 217, 0],
    [29, 171, 29, 303, 39],
    [94, 83, 94, 378, 78],
    [179, 21, 179, 433, 104],
    [276, 17, 276, 470, 114],
    [398, 34, 398, 457, 99],
    [548, 83, 548, 407, 76],
    [716, 136, 716, 338, 47],
    [853, 208, 853, 275, 26],
    [881, 240, 881, 241, 0],
  ];
  const geo = loft(
    sections,
    (x, y, d, sn) => {
      const taper = T.MathUtils.smoothstep(x, 372, 861);
      return [
        (x - 454) * 0.00253,
        0.117 - 0.116 * taper + (sn < 0 ? d * 0.0011 : d * 0.00242),
        (y - 244) * 0.00215,
        (x * 0.974 + 9) / 900,
        1 - (y * 0.91 + 21) / 492,
      ];
    },
    { reverse: true, segments: 64 },
  );
  const pieces: T.Mesh[] = [];
  if (strips) {
    const outline: Ring[] = [
      [48, 212, 48, 213, 0],
      [124, 136, 124, 324, 57],
      [321, 96, 321, 339, 85],
      [604, 149, 604, 302, 76],
      [744, 205, 744, 290, 43],
      [802, 242, 802, 246, 0],
    ];
    const strip = loft(
      outline,
      (x, y, d) => [
        (x - 426) * 0.00258,
        0.055 + d * 0.00091 + 0.012 * Math.sin(x * 0.01),
        (y - 225) * 0.00118 + 0.051 * Math.sin(x * 0.013),
        x / 900,
        1 - y / 492,
      ],
      { reverse: true, round: 0.68 },
    );
    for (let i = 0; i < 6; i++) {
      const item = new T.Mesh(strip, flesh);
      item.rotation.y = 0.09 * Math.sin(i * 5);
      item.position.set(0.13 * Math.sin(i * 1.24), 0.145, (i - 2.5) * 0.337);
      item.scale.x = i % 2 ? -0.98 : 1;
      root.add(item);
      pieces.push(item);
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const item = new T.Mesh(geo, flesh);
      item.rotation.set(0.09, 0.28 - i * 0.126, -0.007);
      item.scale.set([0.957, 1.038, 0.922][i], 1 + i * 0.057, 1 - i * 0.023);
      item.position.set(0.016 - i * 0.071, 0.173 + i * 0.014, (i - 1) * 0.638);
      root.add(item);
      pieces.push(item);
    }
  }
  rosemary(root, 1.08, -0.655, 0.62, 0.924);
  return (time: number) =>
    pieces.forEach((item, i) => {
      const base = strips ? 0.145 : 0.173 + i * 0.014;
      item.position.y = base + 0.31 * (1 - T.MathUtils.smoothstep(time - i * 0.107, 0, 0.53));
    });
}
export function counter(root: T.Group, id: string, texture: T.Texture | null) {
  if (id === 'eggs') return tray(root);
  const dish = plate(root);
  const material = photoFinish(texture!, id === 'whole-chicken' ? 0.48 : 0.37, 0.027);
  const update =
    id === 'whole-chicken'
      ? whole(root, material)
      : id === 'skinless-chicken'
        ? legs(root, material)
        : ['chicken-breast', 'fillet', 'strips'].includes(id)
          ? breast(root, material, id === 'strips')
          : portions(root, material, id);
  update(2);
  contact(root, material, dish);
  return update;
}
