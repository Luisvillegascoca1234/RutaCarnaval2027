// Tramo 3, fig. 67, Ciudad, fiesta y mercado, pp. 152–154. An interpretation
// of the festival cross section, not a census of the stalls present in 2026.
const signs = ['API Y PASTELES', 'REFRESCOS', 'SALTEÑAS', 'TOJORÍ', 'HELADOS']
const shade = [0x8a2440, 0x147785, 0xb03a23, 0x3f538d, 0x1d74aa]
const cotton = 0xf3ead3,
  tube = 0x515863,
  skin = 0xb47354,
  dark = 0x332223

export function foodSigns(c) {
  c.save()
  signs.forEach((name, i) => {
    const x = i * 200
    c.fillStyle = ['#6f1440', '#10576b', '#982814', '#313d7c', '#125496'][i]
    c.fillRect(x, 0, 200, 58)
    c.strokeStyle = '#ffd875'
    c.lineWidth = 2
    c.strokeRect(x + 7, 8, 186, 42)
    c.font = '900 27px Arial, sans-serif'
    c.textAlign = 'center'
    c.fillStyle = '#fff7cf'
    c.fillText(name, x + 100, 39, 171)
  })
  c.restore()
}

// One plank, loose plastic seats or a second plank on trestles. Leave
// intervals for people to enter the stalls and the wider northern aisle.
const seats = [6, 4, 7, 5, 3, 6]
const two = (i) => i === 2 || i === 3 || i === 5
export function bolivarFixtures() {
  const list = []
  const add = (m, s, i, d) =>
    list.push([m, s, d, i, i < 6 ? seats[i] * 0.657 : 2.17, i < 6 ? (two(i) ? 1.31 : 0.79) : 1.46])
  for (const [side, first, variant] of [
    [1, 1506.5, [0, 1, 4, 2, 0, 4, 1, 3, 1, 0, 2, 1, 0, 3, 4, 0]],
    [-1, 1506.9, [1, 5, 0, 3, 4, 2, 0, 1, 3, 5, 1, 2, 0, 1]],
    [1, 1615.5, [5, 0, 6, 3, 1, 0, 4, 7, 1, 5, 4, 3, 2]],
    [-1, 1616.6, [1, 4, 0, 2, 4, 3, 5, 1, 8, 3, 4, 5, 0]],
  ]) {
    let end = first - 1.1
    for (const [j, i] of variant.entries()) {
      const width = i < 6 ? seats[i] * 0.657 : 2.17
      const m = end + width / 2
      const d =
        i >= 6
          ? 3.557
          : (two(i) ? 3.365 : 3.106) + 0.083 * Math.sin(m * 2.831) + (side === -1 && m < 1600 ? 0.26 : 0)
      if (m + width / 2 < (first < 1600 ? 1593 : 1681)) {
        // Ends of the shorter planks stop at the utility poles on the curb.
        if (side === 1 && Math.abs(m - 1542.6) < 1) add(1542.08, side, 4, 3.046)
        else if (side === 1 && Math.abs(m - 1573.5) < 1) add(1573.84, side, 1, 3.022)
        else if (side === 1 && Math.abs(m - 1630.6) < 1) add(1631.98, side, 4, 3.94)
        // De Velasco Galvarro a Pagador la calzada es más ancha.
        else add(m, side, i, m > 1603 ? d + 0.75 : d)
      }
      end += width + 0.775 + 2.045 * (0.5 + 0.5 * Math.sin(m * 8.73 + j))
    }
  }
  // Behind the short benches, breaking up the retail frontage. The counters
  // face the pedestrian corridor between these stands and the dancing lane.
  for (const [m, i] of [
    [1508, 0],
    [1511, 2],
    [1518, 1],
    [1524, 3],
    [1531, 4],
    [1535, 0],
    [1543, 2],
    [1547, 1],
    [1557, 3],
    [1561, 0],
    [1564, 2],
    [1573, 4],
    [1579, 1],
    [1583, 3],
    [1590, 0],
  ])
    add(m, -1, i + 6, 6.403 + 0.352 * Math.cos(m * 3.4))
  return list
}

function seating(g, i, lod, spectator, rnd) {
  const { box, rod } = g
  const n = seats[i],
    width = n * 0.657 - 0.08,
    plank = [0x8c5134, 0xb48b69, 0x8a5840, 0xb08251, 0x996542, 0x6c4032][i]
  const chairs = i === 1 || i === 4
  const count = two(i) ? 2 : 1
  for (let r = 0; r < count; r++) {
    const z = (count === 2 ? 0.054 : -0.151) - r * 0.607
    const y = 0.399 + r * (i === 3 ? 0.26 : 0.387)
    if (!chairs) {
      box(0, y - 0.048, z, width, 0.083, 0.328, plank)
      if (lod < 2) {
        for (const x of [-width * 0.443, 0, width * 0.443]) {
          for (const a of [-1, 1])
            rod(
              [x + 0.078 * a, 0, z + a * 0.195],
              [x - 0.078 * a, y - 0.065, z - a * 0.083],
              0.041,
              tube,
            )
          box(x, y - 0.103, z, 0.091, 0.08, 0.372, plank)
        }
        box(0, y - 0.178, z - 0.065, width - 0.17, 0.069, 0.046, tube)
        if (r) box(0, y - 0.431, z + 0.31, width, 0.073, 0.22, plank)
      }
    }
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) * 0.5) * 0.657 + (r ? 0.021 : 0)
      if (chairs) {
        const plastic = [0xcf292c, 0xe5e2d1, 0x2a5b8c, 0x355740][(j + i) % 4]
        box(x, y - 0.045, z, 0.463, 0.075, 0.416, plastic)
        box(x, y + 0.305, z - 0.199, 0.448, 0.262, 0.044, plastic)
        if (lod < 2) {
          for (const a of [-1, 1]) {
            for (const b of [-1, 1])
              rod(
                [x + 0.213 * a, 0, z + 0.195 * b],
                [x + 0.173 * a, y - 0.042, z + 0.164 * b],
                0.032,
                plastic,
              )
            box(x + 0.191 * a, y + 0.15, z - 0.198, 0.049, 0.304, 0.05, plastic)
          }
          if (!lod)
            for (const a of [-1, 0, 1])
              box(x + a * 0.094, y + 0.303, z - 0.172, 0.03, 0.145, 0.008, tube)
        }
      }
      if (j === 2 && (i === 1 || (i === 2 && r === 1))) continue
      spectator(g, lod, rnd, x, y, z, true)
    }
  }
}

function seller(g, i, lod) {
  const { rod, cone, box, panel } = g
  const x = i % 2 ? 0.331 : -0.258,
    z = -0.325
  const blouse = [0x954950, 0xa75835, 0x3d7481, 0xa03f70, 0x416383][i]
  const skirt = [0x234760, 0x742341, 0x2c464b, 0x2d3859, 0x1c4257][i]
  const hat = i % 2 ? 0x4b3730 : 0xd7b081
  cone(x, 0.138, z, 0.331, 0.158, 0.746, skirt, 9, 0.88)
  cone(x, 0.814, z, 0.175, 0.214, 0.499, blouse, 8, 0.76)
  cone(x, 1.315, z, 0.103, 0.131, 0.259, skin, 8, 0.94)
  cone(x, 1.395, z - 0.057, 0.14, 0.136, 0.174, dark, 8, 0.709)
  cone(x, 1.526, z, 0.205, 0.216, 0.031, hat, 10)
  cone(x, 1.551, z, 0.146, 0.122, 0.122, hat, 9)
  if (lod === 2) return
  for (const a of [-1, 1]) {
    box(x + a * 0.106, 0.072, z + 0.042, 0.112, 0.114, 0.202, dark)
    rod([x + a * 0.106, 0.078, z], [x + a * 0.106, 0.197, z], 0.057, skin)
  }
  cone(x, 1.562, z, 0.149, 0.142, 0.029, dark, 9)
  panel(x, 1.112, z + 0.164, 0.259, 0.312, cotton)
  panel(x, 1.391, z + 0.112, 0.047, 0.011, 0x801e31)
  cone(x, 0.197, z, 0.325, 0.317, 0.026, blouse, 9, 0.884)
  for (const s of [-1, 1]) {
    const serving = s === 1 && (i === 0 || i === 3)
    const arm = [x + s * 0.275, 1.052, z + 0.082],
      hand = serving ? [x + 0.134, 1.354, 0.117] : [x + s * 0.16, 1.117, 0.048]
    rod([x + s * 0.147, 1.256, z], arm, 0.088, blouse, 6)
    if (serving) g.move(0.016)
    rod(arm, hand, 0.067, blouse, 6)
    cone(hand[0], hand[1] - 0.05, hand[2], 0.061, 0.048, 0.092, skin, 6)
    if (serving) {
      rod(hand, [-0.058, 1.175, 0.333], 0.014, 0x56453a, 6)
      g.move(0)
    }
    panel(x + s * 0.046, 1.455, z + 0.116, 0.024, 0.022, dark)
    if (!lod) {
      rod([x + s * 0.103, 1.397, z - 0.055], [x + s * 0.114, 0.929, z - 0.196], 0.031, dark, 5)
      box(x + s * 0.115, 0.93, z - 0.2, 0.098, 0.046, 0.057, 0xcc3733)
      rod([x + s * 0.051, 1.308, z + 0.111], [x + s * 0.104, 1.239, z + 0.174], 0.013, cotton)
    }
  }
}

function counter(g, i, lod) {
  const { face, box, panel, cone, rod } = g
  const paint = shade[i],
    steel = 0xb9c1c5
  const h = 2.14 + i * 0.04
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) box(s * 0.939, h / 2, 0.518 * t, 0.038, h, 0.038, tube)
    rod([s * 0.932, h, 0.52], [s * 0.932, h + 0.221, -0.533], 0.036, tube)
  }
  for (let k = 0; k < 10; k++) {
    const x = (k - 5) * 0.215,
      colour = k % 2 && i !== 2 ? cotton : paint
    face(
      [x, h, 0.705],
      [x + 0.215, h, 0.705],
      [x + 0.215, h + 0.232, -0.691],
      [x, h + 0.232, -0.691],
      colour,
    )
    panel(x + 0.1075, h - 0.074, 0.705, 0.216, 0.149, colour)
    if (!lod)
      face(
        [x, h - 0.142, 0.705],
        [x + 0.105, h - 0.221, 0.708],
        [x + 0.215, h - 0.142, 0.705],
        null,
        colour,
      )
  }
  box(0, 0.467, 0.327, 1.903, 0.791, 0.542, paint)
  box(0, 0.877, 0.33, 1.984, 0.066, 0.598, steel)
  panel(0, 0.471, 0.601, 1.565, 0.41, 0xffffff, 8 + i)
  if (lod < 2) {
    for (const x of [-0.881, 0.881]) box(x, 0.476, 0.603, 0.027, 0.76, 0.016, cotton)
    for (const y of [0.178, 0.771]) box(0, y, 0.604, 1.899, 0.021, 0.012, cotton)
    box(0, 0.087, 0.317, 1.779, 0.17, 0.398, tube)
  }
  seller(g, i, lod)
  if (lod === 2) {
    box(0, 1.067, 0.316, 1.317, 0.308, 0.389, [steel, 0x897745, 0xc68745, steel, cotton][i])
    return
  }
  if (i === 0 || i === 3) {
    const aluminum = 0x9da5ad
    for (const x of [-0.53, -0.058]) {
      const y = x < -0.1 ? 1.239 : 1.165
      cone(x, 0.912, 0.333, 0.157, 0.183, y - 0.912, aluminum, 10)
      if (x < -0.1) {
        cone(x, y, 0.333, 0.201, 0.117, 0.036, steel, 10)
        box(x, y + 0.059, 0.333, 0.082, 0.048, 0.041, dark)
      } else cone(x, y, 0.333, 0.163, 0.164, 0.003, i === 3 ? 0xe6b642 : 0x6a244d, 10)
      if (!lod)
        for (const sign of [-1, 1]) box(x + 0.191 * sign, y - 0.047, 0.333, 0.095, 0.041, 0.064, dark)
    }
    for (let j = 0; j < 4; j++) {
      const x = 0.317 + 0.13 * j
      cone(x, 0.911, 0.385, 0.046, 0.061, 0.113, cotton, 7)
      cone(x, 1.023, 0.385, 0.052, 0.051, 0.004, i === 3 ? 0xe6b642 : 0x6a244d, 7)
    }
    if (i === 0) {
      box(0.556, 0.922, 0.169, 0.615, 0.025, 0.194, steel)
      for (let j = 0; j < 4; j++) {
        const x = 0.339 + 0.141 * j
        cone(x, 0.935, 0.17, 0.066, 0.061, 0.049, j % 2 ? 0xe7a44a : 0xd98a39, 6, 1.22)
        cone(x, 0.984, 0.17, 0.062, 0.037, 0.038, 0xf5c878, 6, 1.22)
        if (!lod) rod([x, 1.021, 0.112], [x, 1.021, 0.217], 0.011, 0xfff0c0)
      }
    }
  } else if (i === 1) {
    for (let j = 0; j < 11; j++) {
      const x = (j - 5) * 0.147,
        tone = [0x287745, 0xe05420, 0xbb3032, 0x73a6bf][j % 4]
      const t = 1.144 + (j % 3) * 0.025
      cone(x, 0.911, 0.303, 0.052, 0.057, t - 0.911, tone, 6)
      cone(x, t, 0.303, 0.057, 0.023, 0.036, tone, 6)
      cone(x, t + 0.036, 0.303, 0.022, 0.021, 0.032, 0xd73120, 6)
      if (!lod) cone(x, 0.989, 0.303, 0.057, 0.058, 0.072, cotton, 6)
    }
  } else if (i === 2) {
    for (const y of [0.93, 1.133]) {
      box(0, y, 0.312, 1.613, 0.035, 0.403, steel)
      for (const z of [0.214, 0.418])
        for (let j = -4; j <= 4; j++) {
          const x = j * 0.166
          cone(x, y + 0.019, z, 0.065, 0.057, 0.064, j % 2 ? 0xe69a39 : 0xc87c2a, 6, 1.38)
          if (!lod) rod([x, y + 0.078, z - 0.062], [x, y + 0.078, z + 0.062], 0.018, 0xf2b450)
        }
    }
    for (const x of [-0.782, 0.782])
      for (const z of [0.125, 0.496]) box(x, 1.136, z, 0.024, 0.456, 0.024, tube)
    box(0, 1.367, 0.319, 1.636, 0.047, 0.429, steel)
  } else {
    box(-0.352, 1.042, 0.336, 1.021, 0.257, 0.429, cotton)
    for (const x of [-0.622, -0.084]) cone(x, 1.166, 0.334, 0.176, 0.173, 0.037, steel, 10, 0.87)
    for (let j = 0; j < 4; j++) cone(0.346 + j * 0.132, 0.911, 0.331, 0.031, 0.057, 0.213, 0xd79d56, 7)
  }
}

export function marketFixture(g, i, lod, spectator, rnd) {
  if (i < 6) seating(g, i, lod, spectator, rnd)
  else counter(g, i - 6, lod)
}
