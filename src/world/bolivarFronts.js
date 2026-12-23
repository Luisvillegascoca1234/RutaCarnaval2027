import { MADERA, MOLDURA } from './materia'

// Bolívar. Centres of the lots on each side, rounded to the nearest metre.
// Upper floor arrangement, number of bays, plaster and trim from street-level views.
const south = {
  1710: ['strip', 1, 0xf4f1e7, 0xe7e3d6, 9.5, 5],
  1717: ['strip', 1, 0xdf5663, 0xc33948, 9.24, 3],
  1725: ['sash', 4, 0xf7f2eb, 0xd0c9bf, 9.34, 7],
  1738: ['sash', 5, 0xf3efe7, 0xe3ded0, 7.51, 3],
  1752: ['strip', 3, 0xeee8e1, 0xd9d7d0, 18.9, 7],
  1763: ['brick', 4, 0xd2ab92, 0x89776b, 7.63, 5],
  1772: ['strip', 2, 0xece5d0, 0x75685c, 9.7, 7],
  1780: ['strip', 2, 0xf4ede5, 0x685450, 9.7, 7],
  1787: ['hotel', 2, 0xb37568, 0xffe8dd, 28.4, 6],
  1796: ['pilaster', 4, 0xeae7da, 0xe1dbc6, 8.67, 3],
  1808: ['pilaster', 3, 0xe6e2d4, 0xfff3dc, 8.67, 3],
  1829: ['oriel', 3, 0xeee8df, 0xbcb0a3, 8.1, 4],
  1842: ['low', 0, 0xb9c6d6, 0x7397c1, 4.72, 5],
  1856: ['low', 0, 0xeee7d3, 0xbda797, 4.72, 7],
  1867: ['strip', 1, 0xf4eee3, 0xcfbda7, 6.93, 5],
  1873: ['glass', 1, 0x2b7183, 0x5396ad, 23.11, 5],
  1874: ['glass', 1, 0x2b7183, 0x5396ad, 23.11, 5],
  1884: ['low', 0, 0xf4ece4, 0xccbfb1, 5.45, 7],

  1896: ['low', 0, 0xe4e1d8, 0xc1bdae, 8.4, 11],
  1901: ['low', 0, 0xe4e1d8, 0xc1bdae, 8.4, 11],
  1917: ['low', 0, 0xece2d3, 0xceba9c, 16.2, 6],
  1922: ['low', 0, 0xece2d3, 0xceba9c, 16.2, 6],
  1934: ['low', 0, 0xf4efe8, 0xd4ccc1, 14.2, 7],
  1947: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 5],
  1959: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 5],
  1970: ['low', 0, 0xeae6d9, 0xc6bc9f, 11.62, 7],
  1985: ['low', 0, 0xc68a79, 0xffe5ca, 9.25, 4],
  1999: ['low', 0, 0xece8dc, 0xd2ccc0, 9.25, 2],
  2004: ['low', 0, 0xece8dc, 0xd2ccc0, 9.25, 2],
}
const north = {
  1714: ['sash', 2, 0xc5a489, 0x85674c, 8.1, 2],
  1719: ['sash', 2, 0xc5a489, 0x85674c, 8.1, 7],
  1727: ['sash', 3, 0xc5a489, 0x85674c, 8.1, 3],
  1738: ['strip', 2, 0xe8c4ad, 0x47655f, 13.3, 3],
  1752: ['strip', 3, 0xe8c4ad, 0x47655f, 13.3, 5],
  1768: ['sash', 4, 0xd2b69c, 0xa9917e, 7.8, 5],
  1779: ['sash', 3, 0xd4b99b, 0x99816b, 7.8, 7],
  1787: ['glass', 2, 0xe7e2d7, 0x254b6a, 13.46, 3],
  1794: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1800: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1808: ['pilaster', 2, 0xe7b578, 0xf8ead1, 8.67, 3],
  1829: ['low', 0, 0xe6a24c, 0xa8602d, 4.5, 10],
  1843: ['sash', 5, 0xe8c485, 0xb47c52, 7.6, 4],
  1857: ['pilaster', 4, 0xeedfc0, 0xfff4da, 12.7, 5],
  1869: ['pilaster', 2, 0xeee1c5, 0xfff4da, 12.7, 5],
  1879: ['sash', 2, 0xe5d6b2, 0x2e587b, 7.7, 5],
  1887: ['sash', 3, 0xe5d6b2, 0x2e587b, 7.7, 5],

  1896: ['pilaster', 2, 0xd9cbb4, 0xefe5d0, 8.35, 2],
  1899: ['pilaster', 3, 0xd9cbb4, 0xefe5d0, 8.35, 2],
  1915: ['low', 0, 0xd7bf98, 0xb28a65, 7.93, 3],
  1922: ['low', 0, 0xd7bf98, 0xb28a65, 7.93, 3],
  1936: ['low', 0, 0xc0b49c, 0xb4a38b, 7.36, 4],
  1950: ['school', 3, 0xf2f0eb, 0xe3e0d8, 13.62, 3],
  1963: ['school', 3, 0xf2f0eb, 0xe3e0d8, 13.62, 7],
  1988: ['capilla', 0, 0xf2f0eb, 0x9c323e, 9.25, 5],
  1999: ['low', 0, 0xce9855, 0xa95443, 8.12, 4],
  2003: ['low', 0, 0xce9855, 0xa95443, 8.12, 4],
}
export function boulevard(w) {
  if (w.dist < 12 && Math.abs(w.u) < 0.46 && w.m > 1811 && w.m < 1816)
    return w.side > 0
      ? { elevation: 'pilaster', bays: 3, color: 0xe6e2d4, trim: 0xfff3dc, h: 8.67, tile: 3 }
      : { elevation: 'pilaster', bays: 3, color: 0xe7b578, trim: 0xf8ead1, h: 9.36, tile: 3 }
  if (w.dist < 12 && Math.abs(w.u) < 0.46 && w.m > 1821 && w.m < 1826)
    return w.side > 0
      ? { elevation: 'sash', bays: 3, color: 0xe4d9bb, trim: 0x783936, h: 8.1, tile: 4 }
      : { elevation: 'low', bays: 0, color: 0xe6a24c, trim: 0xa8602d, h: 4.5, tile: 10 }
  if (w.dist > 7 || Math.abs(w.u) < 0.9) {
    if (w.dist > 12.01 || ![1901, -1899, 1917, -1915, 2004, -2003].includes(Math.round(w.m) * w.side))
      return
  }
  const mKey = Math.round(w.m)
  const row = (w.side > 0 ? south : north)[mKey]
  if (!row) return
  const [elevation, bays, color, trim, h, tile] = row
  if (elevation === 'capilla')
    return { elevation, bays, color, trim, h, tile, retiro: 6.75, capilla: true }
  if (elevation === 'school')
    return { elevation, bays, color, trim, h, tile, school: mKey === 1963 ? 'middle' : 'east' }
  return { elevation, bays, color, trim, h, tile }
}

// The Arcángel façade spans the end of two lots. Its tall central opening
// and two offset ribbons of mirrored glass share one lintel over the arcade.
function arcangel(width, box, q) {
  const origin = width * (0.5 - 0.087)
  const slab = (x, bottom, top, w, front, depth, color) =>
    box(origin + x, (bottom + top) * 0.5, front - depth * 0.5, w, top - bottom, depth, color)
  const pale = 0xe5c5a9,
    rose = 0xc4826f,
    wine = 0x763836,
    glass = 0x293446
  const point = (x, y, z) => [origin + x, y, z]
  // Solid backing also closes the roof above the neighbouring low house.
  slab(0, 3.38, 15.45, 9.32, 0.404, 6.081, 0xb89980)
  slab(0, 3.011, 15.38, 3.485, 0.567, 0.244, wine)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const y = 3.418 + i * 2.982
      for (let j = 0; j < 2; j++) {
        const x = (2.553 + j * 1.403) * s
        const y0 = y + (j ? 0.11 : 0.484)
        slab(x, y, y + 2.985, 1.414, 0.513, 0.132, glass)
        slab(x, y0 + 0.627, y + 2.964, 1.364, 0.539, 0.047, (i + j) % 2 ? 0x3c4250 : 0x303648)
        slab(x, y, y0 + 0.639, 1.409, 0.637, 0.172, j ? rose : pale)
        for (let k = -2; k <= 2; k++)
          slab(x + k * 0.283, y, y0 + 0.639, 0.012, 0.644, 0.017, j ? 0xa37364 : 0xc7aa97)
        slab(x, y0 + 0.558, y0 + 0.641, 1.413, 0.677, 0.199, j ? 0xd19b87 : 0xedd3bc)
      }
      slab(s * 3.296, y + 1.518, y + 1.546, 2.716, 0.548, 0.025, 0x221f25)
    }
    slab(s * 1.782, 3.03, 15.544, 0.188, 0.802, 0.428, pale)
    slab(s * 4.595, 3.412, 15.427, 0.135, 0.73, 0.36, pale)
    slab(s * 1.356, 4.484, 7.278, 0.163, 0.776, 0.244, 0xb07751)
    for (let k = 0; k < 5; k++)
      slab(
        s * 1.356,
        6.915 + k * 0.063,
        6.978 + k * 0.063,
        0.204 + k * 0.077,
        0.798 + k * 0.029,
        0.279,
        k % 2 ? 0xb6824f : 0xd6aa72,
      )
  }
  slab(0, 4.432, 7.19, 2.487, 0.667, 0.131, 0x383032)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.346
    slab(x, 4.46, 7.15, 0.317, 0.682, 0.031, i % 2 ? 0x504746 : 0x565256)
    // Reflections of the opposite balconies, broken by the dark mullions.
    for (const y of [4.806, 5.774, 6.245])
      slab(x, y + 0.061 * i, y + 0.247 + 0.061 * i, 0.316, 0.701, 0.028, 0x9f9588)
  }
  for (let i = 0; i < 6; i++) slab(0, 4.48 + i * 0.503, 4.522 + i * 0.503, 2.433, 0.734, 0.066, 0x302728)
  slab(0, 7.174, 15.712, 3.179, 0.789, 0.276, rose)
  slab(0, 7.967, 13.838, 2.266, 0.817, 0.037, glass)
  for (let i = 0; i < 24; i++) {
    const pt = (j, r, z) =>
      point(r * Math.cos((Math.PI * j) / 24), 13.838 + r * Math.sin((Math.PI * j) / 24), z)
    q(
      pt(i, 1.133, 0.817),
      pt(i + 1, 1.133, 0.817),
      point(0.001, 13.838, 0.817),
      point(0, 13.838, 0.817),
      glass,
    )
    q(pt(i, 1.127, 0.911), pt(i + 1, 1.127, 0.911), pt(i + 1, 1.331, 0.911), pt(i, 1.331, 0.911), pale)
    q(
      pt(i, 1.127, 0.911),
      pt(i + 1, 1.127, 0.911),
      pt(i + 1, 1.127, 0.792),
      pt(i, 1.127, 0.792),
      0xa87860,
    )
  }
  for (const s of [-1, 1]) {
    slab(s * 1.23, 7.23, 13.849, 0.213, 0.916, 0.153, pale)
    slab(s * 0.381, 7.23, 14.909, 0.113, 0.916, 0.147, pale)
    for (let k = 0; k < 3; k++)
      slab(s * 0.381, 14.064 + 0.105 * k, 14.14 + 0.105 * k, 0.139 + 0.065 * k, 0.972, 0.192, pale)
    q(
      point(0, 16.231, 0.931),
      point(1.922 * s, 15.341, 0.931),
      point(1.922 * s, 15.49, 0.931),
      point(0, 16.393, 0.931),
      0xac5245,
    )
    q(
      point(0, 15.379, 0.843),
      point(1.911 * s, 15.379, 0.843),
      point(0, 16.29, 0.843),
      point(0, 16.29, 0.843),
      rose,
    )
  }
  for (const x of [-0.758, 0, 0.758]) {
    const v = (a, b) => point(x + a, 7.643 + b, 0.87)
    q(v(-0.126, 0.156), v(0, 0.074), v(0.131, 0.146), v(0, -0.172), 0x6d4734)
    q(v(-0.075, 0.081), v(0, 0.025), v(0.091, 0.09), v(0, -0.103), 0xc89d54)
  }
}

export function upperFloor(w, p, box, q, bottom, stencil) {
  const m = Math.round(w.m) * w.side
  if (m === -1752) arcangel(w.width, box, q)
  const { width: L } = w,
    { h, color, trim, elevation: k, bays } = p
  const line = (y, height, d, c) => box(0, y, d * 0.45, L, height, d, c)
  const surface = (x, y, z, width, height, c) => {
    const l = x - width / 2,
      r = x + width / 2
    q([l, y, z], [r, y, z], [r, y + height, z], [l, y + height, z], c)
  }
  const base = Math.max(3.18, bottom - 0.03)
  const height = h - base
  box(0, base + height / 2, 0.03, L, height, 0.095, color)
  line(h - 0.11, 0.21, 0.41, MOLDURA | trim)
  line(base + 0.025, 0.145, 0.32, MOLDURA | trim)
  if (k === 'low') return
  const classic = k === 'pilaster',
    bayWindow = k === 'oriel',
    glass = k === 'glass',
    hotel = k === 'hotel'
  const strip = k === 'strip' || glass
  const n = Math.max(1, Math.round(height / 3.67)),
    f = height / n,
    span = L / bays
  const green = m === -1738 || m === -1752
  const bata = m <= -1794 && m >= -1812
  const plaster = m === 1808 || m === 1796 || m === 1814
  const frame =
    green || bata || m === 1738 || m === -1779
      ? 0xd4c9b8
      : m === -1843
        ? MADERA | 0x883636
        : glass
          ? 0x15374a
          : strip
            ? 0x586167
            : bayWindow
              ? MADERA | 0x733d30
              : MADERA | 0x5b3f35
  // The blue gallery is seen in profile for almost two blocks. Its party
  // wall remains unglazed except for narrow ventilation slits.
  if (glass && w.side > 0 && h > 20 && w.m > 1869 && w.m < 1877) {
    const dz = Math.min(7.5, L * 0.8)
    box(L / 2 + 0.009, h / 2, -dz / 2, 0.071, h, dz, 0xd7b898)
    for (let j = 0; j < 6; j++) {
      const y = h - 1.92 - j * 3.32
      box(L / 2 + 0.062, y, -dz * 0.635, 0.044, 0.368, dz * 0.36, 0x8c7964)
      for (let i = 0; i < 3; i++)
        box(L / 2 + 0.092, y, -dz * (0.511 + 0.124 * i), 0.019, 0.293, dz * 0.106, 0x414748)
      line(y - 1.41, 0.221, 0.37, j % 2 ? 0x9cd0d8 : 0xcc7340)
    }
    for (const s of [-1, 1]) box(s * L * 0.487, h * 0.57, 0.173, 0.227, h * 0.848, 0.462, 0x256887)
    for (const s of [-1, 1])
      for (const y of [3.633, 3.982, 4.27])
        box(s * L * 0.291, y, 0.799, L * 0.314, 0.053, 0.061, 0xeae1d2)
  }
  if (classic || k === 'sash' || bayWindow) {
    line(h - 0.315, 0.16, 0.275, color)
    line(h - 0.491, 0.084, 0.23, trim)
    if (classic)
      for (let i = 0; i < L / 0.28; i++)
        box(i * 0.28 - L / 2 + 0.064, h - 0.365, 0.24, 0.103, 0.17, 0.19, trim)
  }
  if (k === 'brick') {
    for (let y = base + 0.11; y < h; y += 0.146) {
      surface(0, y, 0.082, L, 0.012, 0xa56e59)
      for (let i = 0; i < 42; i++)
        surface(
          -L / 2 + ((i + (Math.round(y / 0.146) % 2) * 0.5) * L) / 42,
          y,
          0.083,
          0.012,
          0.14,
          0xad785e,
        )
    }
  }
  for (let j = 0; j < n; j++) {
    const y = base + j * f
    const tailored = {
      1725: 1.237,
      1738: 1.493,
      1763: 1.492,
      1772: 1.167,
      1780: 1.167,
      [-1719]: 1.522,
      [-1727]: 1.522,
      [-1768]: 1.421,
      [-1779]: 1.371,
      [-1843]: 1.296,
    }[m]
    const size = tailored || Math.min(f * 0.74, classic ? 2.4 : 2.7)
    const by = y + (f - size) * (m === 1725 ? 0.49 : green ? 0.617 : tailored ? 0.514 : 0.435)
    if (green) {
      box(0, by + 0.742, 0.111, L, 1.644, 0.142, 0x638477)
      for (let k = 0; k < 12; k++) surface(0, by + k * 0.136, 0.185, L, 0.019, 0x46685d)
      line(by + 1.591, 0.084, 0.372, 0x3e6358)
    }
    for (let i = 0; i < bays; i++) {
      const x = (i + 0.5) * span - L / 2
      const projected = bayWindow && i === (m === 1829 ? 0 : bays - 1)
      const z = projected ? 0.84 : green ? 0.256 : 0.129
      const width =
        span *
        (green
          ? 0.731
          : m === 1725 || m === 1763
            ? 0.766
            : m === 1738 && i < 2
              ? 0.365
              : m === 1738
                ? 0.711
                : strip
                  ? 0.932
                  : projected
                    ? 0.79
                    : classic
                      ? 0.44
                      : k === 'school'
                        ? 0.82
                        : 0.58)
      const panels = Math.max(2, Math.min(12, Math.round(width / 0.75)))
      const sh = green ? 1.497 : tailored || (strip ? f * 0.599 : size)
      if (projected) {
        box(x, by + sh / 2, z * 0.5, width + 0.26, sh + 0.55, z, 0x715040)
        box(x, by + sh * 0.52, 0.485, width + 0.284, sh * 0.88, 0.532, 0x3b4444)
        for (const side of [-1, 1]) {
          box(x + side * (width / 2 + 0.13), by + sh / 2, 0.45, 0.08, 0.074, 0.81, trim)
        }
        for (const [dy, d] of [
          [-0.28, 1.02],
          [sh + 0.29, 1.05],
          [sh + 0.43, 0.93],
        ])
          box(x, by + dy, d / 2, width + 0.414, 0.123, d, trim)
        for (let k = 0; k < 6; k++)
          box(x - width / 2 + (k * width) / 5, by - 0.42, 0.41, 0.094, 0.26, 0.73, trim)
      }
      box(x, by + sh / 2, z - 0.05, width + 0.12, sh + 0.144, 0.116, frame)
      for (let t = 0; t < panels; t++) {
        const pw = width / panels,
          px = x - width / 2 + (t + 0.5) * pw
        const open = Math.abs((t * 11 + j * 7 + i * 5 + w.seed) % 7)
        const pane = glass
          ? [0x235475, 0x386985, 0x36627a, 0x415968]
          : [0x475256, 0x3d484a, 0x59636a, 0x3f4143]
        surface(px, by, z + 0.013, pw - 0.042, sh, pane[open % 4])
        surface(px, by, z + 0.014, pw - 0.043, sh * 0.284, glass ? 0x234a61 : 0x333333)
        if ((open < 3 || m === 1725 || m === 1772 || (green && open < 5)) && !glass) {
          const folds = m === 1725 || green || m === 1772 ? 11 : 6
          const pink = m === 1725 && i === 1 && j === 0
          for (let k = 0; k < folds; k++)
            surface(
              px + pw * ((k + 0.5) / folds - 0.5),
              by + 0.038,
              z + 0.016,
              (pw * 0.896) / folds,
              sh * ((open === 0 || green || pink ? 0.91 : 0.63) + 0.038 * Math.sin(k * 67.81 + i)),
              pink
                ? k % 2
                  ? 0xab6358
                  : 0xb78777
                : green || m === 1772
                  ? k % 2
                    ? 0xd0c7b7
                    : 0xbab5a7
                  : k % 2
                    ? 0x998c78
                    : 0xb9a995,
            )
        } else {
          q(
            [px - pw * 0.44, by + sh * 0.54, z + 0.017],
            [px + pw * 0.425, by + sh * 0.625, z + 0.017],
            [px + pw * 0.425, by + sh * 0.696, z + 0.017],
            [px - pw * 0.44, by + sh * 0.607, z + 0.017],
            glass ? 0x668299 : 0x778182,
          )
        }
      }
      box(x, by + sh * 0.71, z + 0.029, width + 0.08, 0.045, 0.073, frame)
      if (w.m < 1894) {
        for (let t = 0; t <= panels; t++)
          box(
            x - width / 2 + (t * width) / panels,
            by + sh / 2,
            z + 0.063,
            0.045,
            sh + 0.053,
            0.059,
            frame,
          )
        if (projected || bata || plaster || m === -1843 || m === -1779 || m === 1829)
          for (let t = 1; t < 6; t++) box(x, by + (t * sh) / 6, z + 0.046, width, 0.033, 0.063, frame)
        if (projected) {
          for (let i = 0; i < 4; i++) {
            const a = x + ((i - 1.5) * width) / 4
            box(a, by - 0.177, z + 0.063, width * 0.241, 0.29, 0.167, 0x533e34)
            box(a, by - 0.177, z + 0.156, width * 0.203, 0.207, 0.039, 0x896354)
          }
        }
      }
      if (k === 'school') {
        for (let t = 0; t <= panels; t++)
          box(x - width / 2 + (width * t) / panels, by + sh / 2, z + 0.068, 0.061, sh, 0.066, 0x63342a)
        for (let t = 0; t < 4; t++) box(x, by + (sh * t) / 3, z + 0.068, width, 0.044, 0.059, 0x63342a)
      }
      if (!strip) box(x, by - 0.094, z + 0.014, width + 0.35, 0.121, 0.25, trim)
      if (classic) {
        box(x, by + sh + 0.138, 0.16, width + 0.46, 0.177, 0.332, trim)
        box(x, by + sh + 0.255, 0.187, width + 0.602, 0.065, 0.416, trim)
        box(x, by + sh + 0.032, 0.21, 0.229, 0.28, 0.17, trim)
        if (bata) {
          box(x, by - 0.194, 0.18, width + 0.083, 0.389, 0.191, color)
          for (const s of [-1, 1]) {
            const a = x + s * width * 0.265
            q(
              [a - 0.157, by - 0.208, 0.292],
              [a, by - 0.065, 0.292],
              [a + 0.157, by - 0.208, 0.292],
              [a, by - 0.357, 0.292],
              trim,
            )
          }
          box(x, by - 0.21, 0.271, 0.145, 0.399, 0.097, trim)
          for (const s of [-1, 1])
            box(x + s * width * 0.523, by + sh / 2 - 0.202, 0.188, 0.112, sh + 0.426, 0.235, trim)
        } else if (!plaster || i === bays - 1) {
          box(x, by + 0.49, 0.31, width + 0.22, 0.098, 0.12, trim)
          for (let t = 0; t < 8; t++) {
            const a = x + ((t - 3.5) * width) / 8
            box(a, by + 0.22, 0.31, 0.065, 0.49, 0.084, trim)
            if (w.m < 1894)
              for (const [dy, r] of [
                [0.092, 0.109],
                [0.182, 0.135],
                [0.267, 0.107],
                [0.388, 0.094],
              ])
                box(a, by + dy, 0.31, r, 0.085, r, trim)
          }
        }
      }
    }
    if (glass || strip) line(by - 0.168, 0.199, 0.352, trim)
  }
  if (classic || hotel || k === 'school')
    for (let i = 0; i <= bays; i++) {
      const x = ((i - bays / 2) * (L - 0.34)) / bays
      box(x, base + height / 2, 0.142, hotel ? 0.44 : 0.287, height - 0.16, 0.35, trim)
      if (classic) for (const dy of [0.65, 0.84]) box(x, h - dy, 0.244, 0.532, 0.16, 0.39, trim)
    }
  if (hotel && w.side > 0 && w.m < 1800) {
    const x = -L * 0.33
    const depth = Math.min(7.5, L * 0.8)
    box(L / 2 + 0.022, h * 0.509, -depth * 0.484, 0.11, h * 0.982, depth, 0xe5dfcf)
    for (let j = 0; j < 7; j++) {
      const y = 4.78 + 3.31 * j
      box(0, y + 0.923, 0.216, L, 0.275, 0.505, 0xf0e3d5)
      box(L / 2 + 0.077, y + 0.913, -depth / 2, 0.102, 0.158, depth, 0xc0af9b)
      const a = (u, t) => [u * L, y + t, 0.651 - (0.397 * Math.max(0, Math.abs(u) - 0.32)) / 0.184]
      for (const s of [-1, 1]) {
        box(s * 0.117 * L, y + 0.12, 0.381, L * 0.075, 3.32, 0.639, 0xad665e)
        for (let j = 0; j < 4; j++) {
          const u = s * (0.157 + j * 0.08),
            v = u + s * 0.078
          const back = (t, h) => {
            const pt = a(t, h)
            pt[2] -= 0.025
            return pt
          }
          q(
            back(u, -1.031),
            back(v, -1.031),
            back(v, 0.763),
            back(u, 0.763),
            j % 2 ? 0x826059 : 0x79534b,
          )
          q(a(u, 0.763), a(v, 0.763), a(v, 0.894), a(u, 0.894), 0xdad5cb)
          q(a(u, -1.29), a(v, -1.29), a(v, -1.05), a(u, -1.05), 0xe6d4c7)
          for (let k = 0; k < 8; k++) {
            const l = u + s * k * 0.00975,
              r = l + s * 0.009
            q(
              a(l, -1.012),
              a(r, -1.012),
              a(r, 0.722),
              a(l, 0.722),
              [0x8a614b, 0xa87b56, 0x996542, 0xb58661][(k + j) % 4],
            )
          }
          const corner = (t, h) => {
            const p = a(t, h)
            p[2] += 0.017
            return p
          }
          q(
            corner(u, -1.023),
            corner(u + s * 0.005, -1.023),
            corner(u + s * 0.005, 0.738),
            corner(u, 0.738),
            0x523d30,
          )
        }
      }
      box(0, y, 0.312, L * 0.155, 3.215, 0.185, 0x674745)
      box(0, y, 0.489, L * 0.17, 3.295, 0.185, 0x65463b)
      for (let k = 0; k < 12; k++)
        box((k - 5.5) * L * 0.0139, y, 0.586, L * 0.0134, 3.231, 0.035, k % 3 ? 0x896042 : 0x6a4936)
      for (const s of [-1, 1]) {
        const a = s * 0.117 * L
        box(a, y, 0.739, L * 0.073, 3.308, 0.093, 0xc78380)
        for (let i = -3; i <= 3; i++) box(a, y + i * 0.462, 0.791, L * 0.072, 0.017, 0.012, 0xe5b3af)
        box(a, y, 0.793, 0.019, 3.308, 0.016, 0xe5b3af)
      }
    }
    for (const y of [h - 0.72, h - 5.34]) box(x, y, 0.248, 0.122, 0.128, 0.694, 0x7f725e)
    box(x, h - 3.05, 0.916, 0.225, 4.83, 1.39, 0x1c3458)
    for (const sign of [-1, 1]) {
      for (const [i, ch] of [...'HOTEL'].entries())
        stencil(
          q,
          ch,
          0.52,
          0.632,
          (a, b) => [x + 0.115 * sign, h - 1.28 - i * 0.89 + b, 0.916 + a * sign],
          0xebbf66,
        )
    }
  }
}
