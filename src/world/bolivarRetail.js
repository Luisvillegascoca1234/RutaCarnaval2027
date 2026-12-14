// Individual shop fronts along the central three blocks. Signs that can be
// read in the 2015 views coexist with the current map where a bay is hidden.
const paper = 0xfff4df,
  red = 0xb72f31,
  navy = 0x22426b,
  blue = 0x164794,
  teal = 0x216664,
  pink = 0xb74964,
  ochre = 0xdaa14d,
  leaf = 0x93af37
const left = {
  1710: ['CENTRO', 0xb66c51, paper],
  1717: ['HUARI', 0xd5485d, paper, 'HUARI'],
  1725: ['REY SHOPPING', 0x2e3962, paper],
  1738: ['TIP TOP', 0xeccab4, teal, 'TIP TOP'],
  1752: ['EDIFICIO BOLIVAR', 0xeeeae1, navy],
  1763: ['', 0xcac7be, navy],
  1772: ['ROMAN JEANS', navy, paper, 'ROMAN'],
  1780: ['SILVIA', red, paper],
  1787: ['VIVA', 0xfaf8ec, leaf],
  1796: ['', 0xd4cfc1, teal],
  1808: ['FARMACIA', teal, paper],
  1829: ['PUNTO TIGO', 0x274795, paper, 'TIGO'],
  1842: ['PUNTO TIGO', 0x1e80b2, paper],
  1856: ['ENTEL', 0xf8f5ec, 0x167ca1, 'ENTEL'],
  1867: ['LOS ANDES', paper, red],
  1873: ['GALERIA IRMA', navy, ochre],
  1874: ['GALERIA IRMA', navy, ochre],
  1884: ['', 0xf3eee6, navy],
  1896: ['', 0xdfdfcf, navy],
  1922: ['VIVA', leaf, paper],
  1934: ['EDIFICIO PINTO', paper, 0x393338],
  1947: ['ATHLETIC', 0xed893a, navy, 'KODAK'],
  1958: ['NATURAL', 0x4f522b, paper],
  1959: ['NATURAL', 0x4f522b, paper],
  1970: ['MANACO', paper, red],
}
const right = {
  1714: ['SAN JORGE', blue, paper],
  1719: ['VIVA', leaf, paper],
  1727: ['XCLUSIVO', 0x302e36, 0x75c8ce, 'XCLUSIVO'],
  1738: ['MODA EN PIE', navy, paper],
  1752: ['ZONA CASUAL', 0x4097a8, paper, 'ZONA CASUAL'],
  1768: ['TIGO', 0x2d4287, paper],
  1779: ['NOVEDADES', 0xd7cab0, red],
  1787: ['PUNTO IDEAL', 0xddd9c8, 0x3a4149],
  1794: ['ABDIAS LOPEZ', 0x3ea99e, paper],
  1800: ['', 0xe5d8bf, teal],
  1808: ['BATA', paper, red],
  1829: ['LUX', 0xe2a54a, 0x6e392d],
  1843: ['ESENCIA SPA', 0xefe3d5, pink],
  1879: ['SONY', 0x282831, paper],
  1887: ['SAN MIGUEL', paper, red],
  1896: ['OPTICA', red, paper],
  1922: ['NUEVA PLAZA', 0xd54270, paper],
  1936: ['YANBAL', 0xee9578, paper],
  1950: ['RUNNER', paper, 0x2c6478],
  1963: ['MADISON', 0xdb7136, paper],
}
export function retail(w, p, box, q, stencil, sign) {
  if (w.m < 1695 || w.m > 1980 || w.dist > 7 || !p.elevation) return
  const L = w.width,
    m = Math.round(w.m),
    south = w.side > 0
  const spec = (south ? left : right)[m]
  const x = (u) => L * (0.5 - u)
  const paint = (a, y, z, l, h, c) =>
    q([a - l / 2, y, z], [a + l / 2, y, z], [a + l / 2, y + h, z], [a - l / 2, y + h, z], c)
  const fascia = (a, y, z, l, h, title, panel, ink) => {
    box(a, y, z, l, h, 0.092, panel)
    box(a, y - h / 2, z + 0.021, l, 0.048, 0.128, 0x75685c)
    if (title)
      stencil(
        q,
        title,
        Math.min(l * 0.847, title.length * 0.33),
        Math.min(0.33, h * 0.455),
        (u, v) => [a - u, y + v, z + 0.052],
        ink,
      )
  }
  if ((!south && (m === 1857 || m === 1869)) || (south && m === 1884)) {
    const bank = !south
    const c = bank ? 0xe6d9bb : 0xe9e5df,
      trim = bank ? 0xcbbb9c : 0xc8c3bc
    box(0, 2.31, 0.394, L, 4.588, 0.218, c)
    box(0, 0.373, 0.581, L, 0.613, 0.166, 0x928574)
    for (let j = 0; j < 10; j++) paint(0, 0.619 + j * 0.392, 0.508, L, 0.023, trim)
    const n = bank ? 3 : 4,
      span = L / n
    for (let j = 0; j < n; j++) {
      const a = x((j + 0.5) / n),
        r = span * (bank ? 0.31 : 0.402),
        b = bank ? 2.877 : 3.036
      const v = (i, t, d) => [
        a + (r + t) * Math.cos((i * Math.PI) / 14),
        b + (r * 0.8 + t) * Math.sin((i * Math.PI) / 14),
        d,
      ]
      box(a, b / 2 + 0.042, 0.595, 2 * r, b - 0.075, 0.113, 0x273035)
      for (let i = 0; i < 14; i++) {
        q(v(i, 0, 0.692), v(i + 1, 0, 0.692), v(i + 1, 0.19, 0.692), v(i, 0.19, 0.692), i % 3 ? trim : c)
        q(v(i, 0, 0.654), v(i + 1, 0, 0.654), [a + 0.005, b, 0.654], [a, b, 0.654], 0x263339)
        if (i % 2 === 0)
          q(v(i, 0, 0.665), v(i + 0.097, 0, 0.665), [a + 0.025, b, 0.665], [a, b, 0.665], trim)
      }
      box(a, b, 0.649, 2 * r, 0.119, 0.113, c)
      for (const s of [-1, 1]) {
        box(a + s * (r + 0.091), b / 2, 0.617, 0.198, b, 0.162, trim)
        box(a + s * r * 0.68, 4.376, 0.664, 0.24, 0.525, 0.436, trim)
        box(a + s * r * 0.68, 4.568, 0.831, 0.274, 0.244, 0.607, c)
      }
      if (bank && m === 1857 && j === 1) {
        fascia(a, 2.68, 0.829, 3.61, 0.456, 'CAJERO AUTOMATICO', teal, paper)
        box(a, 1.277, 0.697, 1.544, 2.237, 0.196, 0x678479)
        box(a, 1.423, 0.856, 0.644, 0.433, 0.201, 0x232e35)
        box(a, 1.002, 0.934, 0.698, 0.084, 0.285, 0xcdcec4)
      } else {
        const count = bank ? 14 : 5
        for (let i = 1; i < count; i++)
          box(
            a + r * ((2 * i) / count - 1),
            b / 2 + 0.057,
            0.705,
            bank ? 0.032 : 0.076,
            b - 0.117,
            0.065,
            bank ? paper : trim,
          )
        for (const f of [0.253, 0.687, 0.759]) box(a, b * f, 0.732, 2 * r, 0.045, 0.051, trim)
      }
      if (bank) {
        box(a, 4.746, 0.648, span - 0.21, 0.276, 1.029, c)
        box(a, 5.334, 1.106, span - 0.294, 0.107, 0.127, c)
        for (let k = 0; k < 13; k++) {
          const xx = a + (span * (k - 6)) / 14.7
          box(xx, 5.121, 1.104, 0.083, 0.486, 0.116, c)
          box(xx, 5.035, 1.104, 0.14, 0.143, 0.15, trim)
        }
        // Scrolls in the white grilles below the fanlights, and the curved
        // ornamental stonework supporting each of the projecting balconies.
        if (m !== 1857 || j !== 1) {
          for (const s of [-1, 1]) {
            box(a + s * r * 0.083, b * 0.514, 0.773, 0.106, b - 0.072, 0.064, c)
            for (let k = 0; k < 4; k++) {
              const u = a + s * r * (0.182 + 0.201 * k)
              for (const dy of [0.87, 2.568])
                for (let l = 0; l < 9; l++) {
                  const point = (i, t) => {
                    const angle = i * 0.727,
                      radius = 0.113 - 0.0071 * i + t
                    return [u + radius * Math.sin(angle), dy + radius * Math.cos(angle), 0.787]
                  }
                  q(point(l, 0.001), point(l + 1, 0.001), point(l + 1, 0.021), point(l, 0.021), paper)
                }
            }
          }
          for (let k = -6; k <= 6; k++) {
            const dx = (k * r) / 7
            const dy = 0.8 * Math.sqrt(r * r - dx * dx)
            box(a + dx, b + dy / 2, 0.711, 0.029, dy, 0.043, paper)
          }
          for (let k = 0; k < 10; k++) {
            const pt = (i, t) => [
              a + t,
              4.058 + 0.567 * (1 - Math.cos((i * Math.PI) / 20)),
              0.731 + 0.428 * Math.sin((i * Math.PI) / 20),
            ]
            q(
              pt(k, -r * 0.839),
              pt(k, r * 0.839),
              pt(k + 1, r * 0.839),
              pt(k + 1, -r * 0.839),
              k % 2 ? 0xd2c4a9 : 0xdacbaf,
            )
          }
          for (let k = -6; k <= 6; k++) {
            const u = a + k * r * 0.125
            for (let l = 0; l < 6; l++) {
              const edge = (i, t) => [
                u + t,
                4.072 + 0.559 * (1 - Math.cos((i * Math.PI) / 12)),
                0.755 + 0.428 * Math.sin((i * Math.PI) / 12),
              ]
              q(edge(l, -0.019), edge(l, 0.019), edge(l + 1, 0.019), edge(l + 1, -0.019), 0xc5b696)
            }
          }
        }
      } else {
        for (let k = 0; k < 13; k++) {
          const x = a - r * 0.971 + k * 0.049
          box(x, 1.424, 0.799, 0.037, 2.586, 0.051, k % 2 ? 0xb5b6af : 0x85857d)
        }
        for (const s of [-1, 1]) {
          const x = a + r * 0.943 * s
          box(x, 4.223, 0.788, 0.358, 0.638, 0.201, paper)
          for (let k = 0; k < 6; k++)
            box(
              x,
              4.345,
              0.877 + 0.046 * k,
              0.281 - k * 0.028,
              0.265 - k * 0.019,
              0.057,
              k % 2 ? 0xb0a388 : 0xc0ad93,
            )
        }
        for (let i = 0; i < 14; i++) {
          const pt = (k, t) => [
            a + r * (k / 7 - 1),
            b + 0.081 + 0.323 * Math.sin((k * Math.PI) / 7) ** 2 + t,
            0.76,
          ]
          q(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0.065), pt(i, 0.065), 0xe4e2cd)
        }
        for (let i = 0; i < 3; i++) {
          box(a, 1.341 + i * 0.329, 0.651, 1.945, 0.032, 0.114, 0xbaac87)
          for (let l = 0; l < 9; l++) {
            const x = a + (l - 4) * 0.208
            paint(
              x,
              1.371 + i * 0.329,
              0.673,
              0.16,
              0.223,
              [0x5a6d74, 0xb87756, 0xb3ab9c, 0x23272b][(i + l) % 4],
            )
            paint(x, 1.399 + i * 0.329, 0.682, 0.112, 0.14, 0x322923)
          }
        }
      }
    }
    if (m === 1857)
      fascia(0, 4.527, 1.182, L * 0.964, 0.46, 'BANCO MERCANTIL SANTA CRUZ', 0xd7c8a8, 0x765628)
    return
  }
  if (spec) {
    const [word, col, ink, blade] = spec
    // Keep mapped shops, substituting locally identified names for the
    // repeated generic labels on the unoccupied halves.
    const shops = w.shops || []
    if (!shops.length) fascia(0, 2.914, 0.179, L - 0.036, 0.824, word, col, ink)
    else if (shops.length === 1)
      fascia((-shops[0][0] * L) / 4, 2.914, 0.178, L * 0.492, 0.824, word, col, ink)
    if (blade) sign(box, q, L * 0.356 * w.side, 3.429, 1.44, 0.741, [blade], col, ink)
  }
  const upright = (a, b, word, c, ink) => {
    const h = 0.425 * word.length + 0.38
    box(a, b + h * 0.5, 0.846, 0.182, h, 0.774, c)
    for (const y of [b, b + h]) {
      box(a, y, 0.575, 0.138, 0.075, 1.373, 0x574f44)
      box(a, y, 0.864, 0.244, 0.073, 0.861, 0x9b8860)
    }
    for (let j = 0; j < word.length; j++)
      for (const s of [-1, 1])
        stencil(
          q,
          word[j],
          0.351,
          0.352,
          (u, v) => [a + s * 0.1, b + h - 0.383 - 0.425 * j + v, 0.839 + s * u],
          ink,
        )
  }
  if (!south && m === 1714) upright(x(0.83), 3.25, 'FARMACIA', paper, navy)
  if (!south && m === 1887) upright(x(0.701), 3.05, 'FARMACIA', paper, red)
  if (!south && m === 1879) upright(x(0.726), 3.45, 'SONY', 0x332729, paper)
  if (south && m === 1970) upright(x(0.82), 3.26, 'MANACO', red, paper)
  if (south && m === 1787) sign(box, q, x(0.83), 14.49, 1.66, 0.829, ['REGAL'], navy, ochre)
  if (south && m === 1738) {
    fascia(x(0.776), 2.919, 0.262, L * 0.421, 0.821, 'FUJI COLOR', 0x277442, paper)
    for (const u of [0.532, 0.732, 0.968]) {
      box(x(u), 1.288, 0.196, 0.495, 2.39, 0.252, 0x288399)
      for (let j = 0; j < 8; j++) paint(x(u), 0.17 + j * 0.281, 0.325, 0.485, 0.017, 0xafc3bd)
    }
    for (let j = 0; j < 3; j++) box(x(0.475), 3.87 + j * 0.886, 0.107, 0.108, 0.863, 0.17, 0xc1bba7)
  }
  if ((!south && m === 1768) || (south && m === 1842) || (!south && m === 1936)) {
    const pos = m === 1842 ? x(0.22) : x(0.735),
      span = L * 0.425
    for (const s of [-1, 1]) {
      box(pos + s * span * 0.48, 1.368, 0.286, span * 0.114, 2.472, 0.205, blue)
      for (let k = 0; k < 4; k++)
        paint(
          pos + s * span * 0.48,
          0.41 + k * 0.293,
          0.398,
          span * 0.087,
          0.204,
          k % 2 ? 0xc3d9dc : 0xb94432,
        )
    }
    fascia(pos, 2.651, 0.384, span, 0.624, 'PUNTO TIGO', blue, paper)
    for (let j = 0; j < 14; j++) {
      const d = (j / 14) * span
      box(pos - span * 0.5 + d, 2.291, 0.554, span * 0.072, 0.076, 0.656, blue, -0.206)
      box(pos - span * 0.5 + d, 2.174, 0.867, span * 0.072, 0.175, 0.071, j % 3 ? blue : 0x244e9d)
    }
    if (m === 1768) {
      box(pos, 1.209, 0.28, span * 0.846, 2.171, 0.266, navy)
      for (let j = 0; j < 29; j++) paint(pos, 0.154 + 0.074 * j, 0.425, span * 0.837, 0.011, 0x193153)
    }
  }
  if (south && m === 1856) {
    box(x(0.207), 2.068, 0.318, L * 0.394, 3.934, 0.184, 0xaf2829)
    box(x(0.207), 1.333, 0.421, L * 0.14, 2.424, 0.092, 0x71422c)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 4; k++)
        box(x(0.207) + (j - 0.5) * 0.814, 0.475 + k * 0.562, 0.482, 0.741, 0.495, 0.045, 0x8d5233)
    for (let j = 0; j < 3; j++) {
      const a = x(0.515 + j * 0.151)
      box(a, 3.953, 0.318, 1.878, 1.091, 0.199, [0xa32f33, teal, 0x2281ab][j])
      stencil(q, ['MOVIL', 'TU', 'ENTEL'][j], 1.335, 0.31, (u, v) => [a - u, 3.946 + v, 0.431], paper)
    }
  }
  if (!south && m === 1922) {
    // Scalloped quarter domes of the corner boutique.
    for (const u of [0.106, 0.442, 0.803]) {
      const a = x(u),
        r = 1.06
      const pt = (i, j) => {
        const t = (i * Math.PI) / 16,
          b = (j * Math.PI) / 12
        return [
          a + r * Math.cos(t) * Math.cos(b),
          2.274 + 0.802 * Math.sin(b),
          0.221 + r * Math.sin(t) * Math.cos(b),
        ]
      }
      for (let i = 0; i < 16; i++) {
        for (let j = 0; j < 6; j++)
          q(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), i % 2 ? 0xf5bb2d : 0xeeb634)
        const end = (k) => {
          const p = pt(k, 0)
          p[1] -= k % 2 ? 0.226 : 0.164
          return p
        }
        q(pt(i, 0), pt(i + 1, 0), end(i + 1), end(i), 0xe9ac27)
      }
    }
    box(x(0.141), 3.898, 0.273, 2.188, 2.127, 0.173, 0xb52551)
    stencil(q, 'NUEVA', 1.657, 0.308, (u, v) => [x(0.141) - u, 4.094 + v, 0.384], paper)
    stencil(q, 'PLAZA', 1.657, 0.308, (u, v) => [x(0.141) - u, 3.667 + v, 0.384], paper)
  }
  if (south && m >= 1945 && m <= 1971) {
    box(0, 3.348, 0.563, L, 0.109, 1.168, 0x968059, -0.139)
    for (let j = 0; j < 7; j++) box(x((j + 0.5) / 7), 3.282, 0.53, 0.073, 0.084, 1.144, 0x654c37, -0.139)
    if (m === 1958 || m === 1959) {
      box(0, 6.54, 0.881, 0.061, 0.061, 2.094, 0x514840, 0.546)
      for (let i = 0; i < 10; i++)
        for (let j = 0; j < 3; j++) {
          const v = (i, j) => [
            -0.078 * i + 0.125 * Math.sin(0.468 * i + j * 0.537),
            6.989 - i * 0.207 - j * 0.091,
            0.996 + j * 0.274 + 0.134 * Math.cos(0.551 * i),
          ]
          q(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1), [0xbe2939, 0xffcd33, 0x178752][j])
        }
    }
  }
}
