// Junín closes the northern end of the view up the Avenida Cívica. Its façades
// and their billboards are in linaresMercado.js; the street furniture is here.
import { plazaTrees } from './plazaTrees'
const { sin, PI } = Math
const iron = 0x494544

function junin({ box, beam }) {
  // Newspaper rack at the foot of the Hotel Virgen del Socavón.
  const x = 1.036,
    z = 111.894,
    yaw = PI - 0.102
  const deck = (col, dx, y, d, w, h, l) =>
    box(col, x + dx * 0.9948 + d * 0.1018, y, z + dx * 0.1018 - d * 0.9948, w, h, l, 0, yaw)
  for (let i = 0; i < 4; i++) {
    deck(0x473832, 4.119, 0.412 + i * 0.368, 0.676, 1.538, 0.067, 0.445)
    for (let j = 0; j < 5; j++) {
      const a = 3.583 + j * 0.272
      deck(
        [0xc7beb1, 0x984738, 0x718398, 0xc89751][(j + i) % 4],
        a,
        0.578 + i * 0.368,
        0.721,
        0.248,
        0.353,
        0.061,
      )
      for (let k = 0; k < 3; k++)
        deck(
          k === 0 ? 0xfff0c9 : 0x3a3932,
          a,
          0.689 + i * 0.368 - k * 0.071,
          0.758,
          0.207,
          k === 0 ? 0.041 : 0.021,
          0.021,
        )
    }
  }
  for (const [a, b] of [
    [-16, -6],
    [-6, 6],
    [6, 18],
  ]) {
    for (let j = 0; j < 3; j++) {
      const point = (i) => [
        a + ((b - a) * i) / 6,
        6.917 + j * 0.243 - 0.402 * sin((i * PI) / 6),
        109.307 + j * 0.268,
      ]
      for (let i = 0; i < 6; i++) beam(0x353332, point(i), point(i + 1), 0.026)
    }
  }
  for (const dx of [-16, -6, 6, 18]) {
    box(0x63584e, dx, 3.937, 109.619, 0.112, 7.351, 0.123)
    box(iron, dx, 7.376, 109.619, 0.141, 0.091, 1.079)
  }
}

function cable(g, x, y, from, to, sag) {
  let p = [x, y, from]
  for (let j = 1; j <= 12; j++) {
    const t = j / 12,
      q = [x, y - 4 * t * (1 - t) * sag, from + t * (to - from)]
    g.beam(0x373537, p, q, 0.024)
    p = q
  }
}

// Terrain-following avenue details (Junín rack and cables, obelisk plaque, elevated rear trees).
export function civicaDetalles(g, block, texture, treeOffset = () => 0) {
  junin(g)
  const { box, beam } = g
  for (const dx of [-16, -6, 6, 18]) block(dx - 0.12, dx + 0.12, 109.501, 109.739)
  block(4.474, 5.961, 111.372, 111.749)
  // Obelisk east-side bronze plaque & frame on Av. Cívica east walk.
  for (const s of [-1, 1]) {
    const z = 50.17 + s * 0.478
    box(0x55504b, -9.194, 1.955, z, 0.077, 2.278, 0.078)
    for (let j = 0; j < 5; j++)
      beam(0x706357, [-9.158, 1.012 + j * 0.361, z], [-9.158, 1.316 + j * 0.361, 50.17], 0.033)
  }
  for (const y of [3.351, 3.67]) box(0xb9a168, -9.18, y, 50.17, 0.041, 0.021, 1.111)
  for (const y of [3.492, 3.553]) box(0xcdba89, -9.183, y, 50.17, 0.04, 0.022, 0.844)
  // Three mature trees planted on the elevated rear promenade behind the OSM grandstands.
  const trees = plazaTrees(
    g.root,
    g,
    (x, z, r) => block(x - r, x + r, z - r, z + r),
    () => {},
  )
  for (const [tx, tz, h, kind] of [
    [33.8, 55.2, 10.1, 'pine'],
    [34.6, 60.2, 10.3, 'broad'],
    [33.6, 65.4, 9.2, 'pine'],
  ]) {
    const lift = treeOffset(tx, tz)
    trees.tree(tx, tz, h, kind, true)
    // Shift freshly added tree parts vertically if the rear deck sits above raw terrain.
    if (lift > 0.02) {
      g.box(0x8a6d56, tx, lift / 2, tz, 0.9, lift, 0.9)
    }
  }
  trees.finish()
}

// Leveled grandstand details (floodlight cables, flagpoles, green security grates, flank murals).
// Drawn into the leveled grandstand kit (datum = y_civ).
export function standDetalles(g, texture, hApron, hTop) {
  const { box, post, beam } = g
  for (const [a, b] of [
    [13.8, 34.5],
    [34.5, 52.0],
    [52.0, 69.2],
  ])
    cable(g, 11.4, hApron + 10.2, a, b, 0.82)
  // Three ceremonial flagpoles mounted along the upper grandstand crest parapet.
  for (const z of [40.3, 41.55, 42.8]) {
    post(0xb2ac9d, 28.95, hTop + 3.25, z, 0.036, 6.482)
    g.oval(0xbba564, 28.95, hTop + 6.52, z, 0.116, 0.131, 0.116)
    beam(0xb7b39f, [28.95, hTop + 6.4, z], [29.04, hTop + 0.85, z + 0.126], 0.017)
  }
  // Low decorative green fence panels at the front of the seating tiers.
  for (const z of [22.4, 34.0, 48.2]) {
    const x = 18.6
    for (let j = 0; j < 29; j++)
      box(0x425f4c, x, hApron + 0.72, z + (j - 14) * 0.173, 0.028, 1.34, 0.029)
    for (const h of [hApron + 0.1, hApron + 1.36]) box(0x355644, x, h, z, 0.068, 0.072, 4.91)
    for (const s of [-1, 1]) box(0x3f5a44, x, hApron + 0.72, z + s * 2.428, 0.067, 1.385, 0.063)
  }
}

// Small groups seated on the leveled main grandstand on non-festival days (datum = y_civ).
export function resting({ oval, beam }, hApron = 3.0) {
  for (const [j, z, coat] of [
    [8, 19.5, 0x434342],
    [8, 20.15, 0x944334],
    [5, 33.4, 0x292e30],
    [5, 34.05, 0xb5a798],
    [3, 47.8, 0x713e2b],
    [6, 51.6, 0x211f23],
    [6, 52.25, 0xe7e2de],
    [7, 63.2, 0x34405a],
  ]) {
    const x = 19.45 + j * 0.94 - 0.16,
      y = hApron + 0.34 + j * 0.31
    oval(coat, x - 0.056, y + 0.332, z, 0.354, 0.657, 0.447)
    oval(0xb5805f, x - 0.109, y + 0.792, z, 0.218, 0.289, 0.22)
    oval(0x302627, x - 0.074, y + 0.858, z, 0.25, 0.205, 0.245)
    for (const s of [-1, 1]) {
      const v = z + s * 0.119
      beam(0x2a3747, [x, y + 0.084, v], [x - 0.441, y + 0.081, v], 0.172)
      beam(0x2a3747, [x - 0.405, y + 0.093, v], [x - 0.45, y - 0.31, v + 0.039 * s], 0.142)
      oval(0x252529, x - 0.52, y - 0.32, v + 0.039 * s, 0.292, 0.154, 0.17)
      beam(coat, [x - 0.035, y + 0.551, v + 0.07 * s], [x - 0.252, y + 0.254, v + 0.109 * s], 0.131)
      beam(coat, [x - 0.252, y + 0.254, v + 0.109 * s], [x - 0.421, y + 0.25, v], 0.117)
      oval(0xae7755, x - 0.453, y + 0.254, v, 0.125, 0.12, 0.103)
    }
  }
}
