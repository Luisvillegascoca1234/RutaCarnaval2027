// The last low houses and sheet-metal roofs on Mier before the Cívica.
// Signs represent the older survey views from 1113 to 1167, not current tenants.
import { stencil } from './bolivar'

export function mierStores({ w, kind, X, L, box, q, band, face, pane, door, stone, weather, jamb }) {
  const milk = 0xeae5d4,
    navy = 0x304368
  function attic(u, v, H, depth) {
    const front = -depth + 1.166
    band(u, v, 3.81, H - 3.81, 0xb86f55, -depth, 2.25)
    for (let k = 0; k < (H - 4) / 0.168; k++) face(u, v, 4 + k * 0.168, 0.019, 0xdf9c76, front)
    for (let j = 0; j < 3; j++) jamb(u + 0.5 * j * (v - u), 3.86, H - 3.86, 0xa18c79, front, 0.186)
    for (let y = 4.292; y < H - 0.53; y += 2.743) {
      band(u, v, y, 0.18, 0xa59283, front, 0.214)
      if (y + 2.1 < H)
        pane(
          u + 0.133 * (v - u),
          u + 0.752 * (v - u),
          y + 0.611,
          1.312,
          5,
          false,
          0x764f36,
          front + 0.168,
        )
    }
  }
  const text = (words, u, y, W, H, c, d = 0.53, slant = 0) =>
    stencil(q, words, W, H, (a, b) => [X(u) - a - b * slant, y + b, d], c)
  function circle(x, y, r, col, d, ring = 0) {
    for (let i = 0; i < 36; i++) {
      const pt = (k, r) => [
        X(x) + r * Math.cos((k * Math.PI) / 18),
        y + r * Math.sin((k * Math.PI) / 18),
        d,
      ]
      q(pt(i, ring), pt(i, r), pt(i + 1, r), pt(i + 1, ring), col)
    }
  }
  const zinc = (u, v, y, tone) => {
    const n = Math.ceil(((v - u) * L) / 0.133)
    for (let j = 0; j < n; j++) {
      const a = X(u + ((j + 0.5) * (v - u)) / n),
        width = (L * (v - u)) / n
      box(a, y, -1.12, width + 0.003, 0.054, 3.433, tone, -0.213)
      box(a + width * 0.42, y + 0.032, -1.12, 0.024, 0.054, 3.433, 0x78685b, -0.213)
      for (let k = 0; k < 3; k++) {
        const d = 0.33 * Math.sin(j * 91.42 + k * 12.73) - 0.156 * k
        const pt = (x, z) => [a + x, y + 0.033 - (z + 1.12) * 0.2163, z]
        q(
          pt(-width * 0.33, d),
          pt(width * 0.214, d + 0.051),
          pt(width * 0.314, d + 0.135),
          pt(-width * 0.202, d + 0.263),
          k % 2 ? 0x8c5944 : 0x916756,
        )
      }
    }
  }
  if (kind === 'cementHouse' || kind === 'yard') {
    const first = kind === 'cementHouse'
    const u = first ? 0.317 : 0,
      v = first ? 1 : 0.527
    if (first) {
      // Return of the blue house in Calle Petot.
      band(0, 0.317, 0.12, 6.64, 0x2c4188, -1.51, 3.273)
      pane(0.136, 0.267, 4.736, 1.29, 3, false, 0x603229, 0.213)
      door(0.147, 0.241, 2.71, 0x82543b, 0.213)
      for (let j = 0; j < 3; j++) face(0, 0.317, 0.22 + j * 0.39, 0.033, milk, 0.169)
      for (let j = 0; j < 6; j++) face(j * 0.055, j * 0.055 + 0.002, 0.221, 0.79, milk, 0.169)
      text('TIGO', 0.058, 3.428, 1.192, 0.641, milk, 0.169)
      pane(0.423, 0.507, 1.49, 1.387, 2, true, milk)
      band(0.547, 0.885, 0.131, 2.491, 0xa5a09a, 0.147, 0.119)
      for (let j = 0; j < 36; j++) face(0.547, 0.885, 0.179 + 0.067 * j, 0.019, 0x665e57, 0.215)
      pane(0.543, 0.887, 2.616, 0.42, 9, false, 0x685b51, 0.19)
      // Short flagstaff over the shutter on the former cement depot.
      const x = X(0.926)
      for (const t of [0, Math.PI * 0.5]) {
        const pt = (u, v) => [
          x + 0.167 * u + 0.029 * v * Math.cos(t),
          2.593 + 2.253 * u + v * 0.026 * Math.sin(t),
          0.147 + 1.382 * u - v * 0.024 * Math.sin(t),
        ]
        q(pt(0, -1), pt(1, -1), pt(1, 1), pt(0, 1), 0x734630)
      }
      for (let i = 0; i < 16; i++) {
        const pt = (j, k) => {
          const u = j / 16,
            v = k / 3
          return [
            x + 0.164 + u * 1.233 - 0.067 * v,
            4.761 - u * 0.721 - 0.657 * v + 0.103 * Math.sin(u * 7 + v),
            1.452 - 0.358 * v + 0.124 * Math.sin(13 * u),
          ]
        }
        for (let j = 0; j < 3; j++)
          q(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), [0xb43624, 0xe6b320, 0x217039][j])
      }
      for (let k = 0; k < 5; k++) band(0.55, 0.884, 0.291 + k * 0.449, 0.028, 0xc5bbad, 0.222, 0.017)
      weather(0.329, 0.538, 0.864, 0.522, 0xc4bba9, 0.128)
    } else {
      door(0.252, 0.347, 2.779, 0xcac9c3)
      band(0.527, 1, 0.128, 3.514, 0xd8c5a5, 0.04, 0.112)
      door(0.601, 0.854, 2.842, 0xc9a879)
      for (let k = 0; k < 11; k++) {
        const y = 0.17 + 0.169 * k
        for (const s of [-1, 1])
          q(
            [X(0.728), y, 0.214],
            [X(0.728), y + 0.013, 0.214],
            [X(0.728 + s * 0.121), y + 0.846, 0.214],
            [X(0.728 + s * 0.121), y + 0.832, 0.214],
            0x796050,
          )
      }
      door(0.904, 0.996, 2.66, 0x6e3729)
      zinc(0.527, 1, 3.892, 0x907168)
      attic(0.074, 0.947, 8.571, 3.13)
    }
    for (const [a, b] of first
      ? [
          [0.318, 0.54],
          [0.888, 1],
        ]
      : [
          [0, 0.247],
          [0.352, 0.526],
        ]) {
      band(a, b, 0.126, 0.722, 0x626f75, 0.093, 0.066)
      for (let j = 0; j < 3; j++) face(a, b, 0.138 + 0.343 * j, 0.032, milk, 0.143)
      for (let j = 0; j < 2; j++)
        for (let x = a + 0.025 * j; x < b; x += 0.054)
          face(x, x + 0.0024, 0.14 + 0.342 * j, 0.341, milk, 0.14)
    }
    zinc(u, v, 4.153, 0x9e7b71)
    band(u, v, 3.212, 0.813, 0x879397, 0.295, 0.692)
    for (let j = u + 0.003; j < v; j += 0.029) jamb(j, 3.227, 0.784, 0x707c81, 0.66, 0.033)
    text(first ? 'C E M E' : 'N T O', (u + v) / 2, 3.628, L * (v - u) * 0.81, 0.451, milk, 0.732)
    text(
      first ? 'C E M E' : 'N T O',
      (u + v) / 2 - 0.003,
      3.657,
      L * (v - u) * 0.81,
      0.435,
      0xb33832,
      0.748,
    )
    return
  }
  if (kind === 'elFaro') {
    attic(0.481, 0.984, 7.425, 3.032)
    band(0.053, 0.419, 3.53, 3.18, 0x94887e, -4.462, 2.294)
    for (let j = 0; j < 11; j++)
      box(X(0.171), 6.782 + 0.096 * j, -4.633, 1.117, 0.088, 1.131, j % 2 ? 0x333231 : 0x444341)
    box(X(0.171), 7.829, -4.633, 1.193, 0.083, 1.193, 0x45413a)
    band(0, 1, 0.112, 1.032, 0x925746)
    for (let j = 0; j < 4; j++) {
      face(0, 1, 0.117 + 0.292 * j, 0.033, milk, 0.162)
      for (let i = 0; i < 17; i++)
        face(
          i * 0.061 + 0.026 * (j % 2),
          i * 0.061 + 0.003 + 0.026 * (j % 2),
          0.118 + 0.292 * j,
          0.286,
          milk,
          0.162,
        )
    }
    door(0.003, 0.099, 2.694, 0x673e2e)
    door(0.315, 0.434, 2.78, 0x76533c)
    pane(0.322, 0.428, 1.167, 1.528, 2)
    band(0.533, 0.768, 0.166, 2.703, 0x823635, 0.114, 0.141)
    for (let i = 0; i < 34; i++) face(0.533, 0.768, 0.175 + 0.078 * i, 0.027, 0xad6557, 0.194)
    door(0.832, 0.914, 2.655, 0x792f29)
    zinc(0, 0.244, 3.694, 0x9d7567)
    zinc(0.244, 0.505, 3.694, 0xb4a896)
    zinc(0.505, 1, 3.694, 0xa94c43)
    band(0.113, 0.313, 0.681, 2.149, 0x953c37, 0.197, 0.22)
    band(0.121, 0.305, 0.765, 1.992, milk, 0.301, 0.066)
    stencil(
      q,
      'RADIO MOVIL',
      2.047,
      0.187,
      (x, y) => {
        const angle = x * 1.012,
          r = 0.858 + y
        return [X(0.212) - r * Math.sin(angle), 1.762 + r * Math.cos(angle), 0.35]
      },
      navy,
    )
    text('EL FARO', 0.212, 2.052, 1.103, 0.193, navy, 0.349)
    for (let j = 0; j < 2; j++)
      text('TEL     TEL    ', 0.213, 1.334 + j * 0.178, 1.644, 0.111, navy, 0.349)
    face(0.282, 0.295, 2.588, 0.073, navy, 0.344)
    text('1', 0.294, 2.626, 0.063, 0.119, navy, 0.349)
    for (let i = 0; i < 48; i++) {
      const point = (j, d) => {
        const t = (j * Math.PI) / 24
        return [X(0.212) + 0.462 * Math.cos(t), 1.796 + 0.083 * Math.sin(2 * t) + d, 0.356]
      }
      q(point(i, 0), point(i + 1, 0), point(i + 1, 0.043), point(i, 0.043), 0xb48843)
    }
    for (const u of [0.143, 0.271]) {
      for (let k = 0; k < 9; k++)
        circle(
          u + k * 0.0016,
          0.861 + 0.032 * k,
          0.047 + 0.026 * (k % 3),
          k % 2 ? 0x53694a : 0x74885e,
          0.352 + k * 0.001,
        )
    }
    for (let k = 0; k < 3; k++)
      face(0.193 + 0.004 * k, 0.231 - 0.004 * k, 0.821 + 0.097 * k, 0.087, 0xb3ae98, 0.359)
    return
  }
  const bank = w.m < 2830
  if (bank) {
    stone(0, 1, 0.121, 3.285, 0.139, true, 0.111)
    door(0.387, 0.556, 2.882, 0xa9865d)
    band(0.693, 0.951, 0.117, 2.812, 0xaca99e, 0.131, 0.129)
    for (let j = 0; j < 35; j++) face(0.693, 0.951, 0.151 + 0.078 * j, 0.023, 0x59544e, 0.21)
  } else {
    band(0, 0.563, 0.12, 3.16, 0xe4ceb1)
    band(0, 0.563, 0.121, 0.489, navy, 0.129, 0.113)
    door(0.157, 0.347, 2.829, 0x3a2a29)
    pane(0.019, 0.12, 0.553, 1.79, 2)
    for (let j = 0; j < 8; j++)
      for (let k = 0; k < 7; k++) {
        const a = 0.036 + j * 0.013
        face(
          a,
          a + 0.011,
          0.586 + k * 0.189,
          0.154,
          [0xefab34, 0x35689b, 0xf3e0d6, 0xbf4c36][(j * 5 + k * 7) % 4],
          0.236,
        )
      }
    band(0.139, 0.366, 2.359, 0.49, milk, 0.511, 0.991)
    text('PIL', 0.249, 2.616, 0.618, 0.221, navy, 1.025)
    circle(0.454, 1.512, 0.434, navy, 0.221)
    text('PIL', 0.454, 1.517, 0.625, 0.316, milk, 0.231)
    band(0.56, 1, 0.12, 3.161, 0xcac8be)
    door(0.638, 0.768, 2.551, 0x42524e)
    pane(0.824, 0.966, 1.288, 1.331, 3, true)
    // Brick parapets visible above the second billboard.
    band(0.302, 1, 3.328, 5.918, 0xb57255, -2.41, 4.601)
    for (let j = 0; j < 16; j++) face(0.311, 1, 6.891 + j * 0.133, 0.017, 0x976a57, -0.082)
    pane(0.441, 0.733, 7.36, 1.422, 5, false, ironColor, -0.109)
  }
  for (const u of [0.037, 0.969]) jamb(u, 0.121, 6.536, 0x413832, 0.286, 0.109)
  band(0.006, 0.994, 2.977, 4.011, bank ? 0x293036 : 0x373339, 0.313, 0.319)
  if (bank) {
    // Roadside board and its striped support, visible at 1167 Adolfo Mier.
    const u = 0.61
    jamb(u, 0.131, 2.964, 0x26282b, 1.153, 0.081)
    for (let k = 0; k < 11; k++) {
      const y = 0.182 + k * 0.223,
        x = X(u)
      q(
        [x - 0.043, y, 1.214],
        [x + 0.043, y + 0.119, 1.214],
        [x + 0.043, y + 0.218, 1.214],
        [x - 0.043, y + 0.099, 1.214],
        0xe3ae3a,
      )
    }
    box(X(u), 2.961, 1.161, 1.175, 0.847, 0.071, 0xeeeede)
    box(X(u), 2.961, 1.203, 1.135, 0.807, 0.019, 0x272929)
    box(X(u), 2.961, 1.217, 1.083, 0.753, 0.016, 0xeaece4)
    text('RUTA', u, 3.193, 0.509, 0.139, 0x16181a, 1.239)
    text('OBLIGADA', u, 3.019, 0.772, 0.138, 0x16181a, 1.239)
    box(X(u) + 0.064, 2.764, 1.236, 0.548, 0.084, 0.018, 0x191d25)
    const x = X(u) - 0.141
    q(
      [x, 2.643, 1.251],
      [x - 0.244, 2.763, 1.251],
      [x - 0.241, 2.769, 1.251],
      [x, 2.886, 1.251],
      0x191d25,
    )
    circle(0.172, 4.95, 1.273, 0x172125, 0.492)
    circle(0.172, 4.95, 1.158, 0x5d8fb4, 0.497)
    for (let i = 0; i < 24; i++) {
      const d = 0.044 * i,
        r = Math.sqrt(1.134 ** 2 - (d + 0.036) ** 2) / L
      face(0.172 - r, 0.172 + r, 4.921 - d, 0.054, i < 3 ? 0x458c92 : 0xe4e0d3, 0.502)
    }
    for (const [u, h] of [
      [0.126, 0.692],
      [0.207, 0.926],
      [0.231, 0.533],
    ]) {
      const x = X(u),
        y = 4.577 + h
      q(
        [x, 4.514, 0.505],
        [x + 0.071, 4.514, 0.505],
        [x - 0.063, y, 0.505],
        [x - 0.109, y, 0.505],
        0x644b31,
      )
      for (let k = 0; k < 9; k++) {
        const t = k * 0.716
        const p = (s, w) => [
          x - 0.077 + 0.381 * s * Math.cos(t),
          y + s * 0.281 * Math.sin(t) - 0.206 * s * s + w,
          0.507,
        ]
        q(p(0, 0), p(0.45, 0.078), p(1, 0), p(0.49, -0.037), k % 2 ? 0x748039 : 0x536128)
      }
    }
    circle(0.381, 4.95, 1.392, 0x141b21, 0.513)
    for (const [r, w] of [
      [1.348, 0.065],
      [1.112, 0.047],
      [0.744, 0.054],
      [0.49, 0.186],
    ])
      circle(0.381, 4.95, r, 0xb9c4c7, 0.518, r - w)
    for (let i = 0; i < 38; i++) {
      const pt = (j, r) => [
        X(0.381) + Math.cos((j * Math.PI) / 19) * r,
        4.95 + Math.sin((j * Math.PI) / 19) * r,
        0.534,
      ]
      q(pt(i, 0.586), pt(i, 1.08), pt(i + 0.23, 1.08), pt(i + 0.23, 0.586), milk)
    }
    for (let j = 0; j < 3; j++) {
      const a = 0.563 + 0.141 * j
      const b = 4.788 - j * 0.032,
        H = 1.223 - j * 0.137
      q(
        [X(a), b, 0.502],
        [X(a + 0.114), b + 0.097, 0.502],
        [X(a + 0.114), b + H, 0.502],
        [X(a), b + H - 0.146, 0.502],
        [0x8d8981, 0x992e43, 0x2f7781][j],
      )
      text(
        ['PLAN', 'PLAN SUPER', 'PLAN'][j],
        a + 0.056,
        b + H - 0.256,
        j === 1 ? 0.964 : 0.571,
        0.117,
        milk,
        0.516,
      )
      text(j ? 'GANANCIA' : 'PREMIUM', a + 0.056, b + H - 0.408, 0.927, 0.11, milk, 0.516)
      text(['3 5', '3', '2 5'][j], a + 0.056, b + 0.358, 0.583, 0.309, milk, 0.516)
      if (j !== 1) face(a + 0.054, a + 0.058, b + 0.215, 0.045, milk, 0.52)
      text('BS', a + 0.097, b + 0.289, 0.161, 0.103, milk, 0.516)
    }
    text('CUANDO AHORRAS DEPOSITAS TUS SUENOS', 0.419, 6.559, 7.781, 0.246, milk, 0.52, 0.126)
    text('BCP', 0.866, 3.619, 1.482, 0.424, milk, 0.52, 0.196)
    for (const a of [0.775, 0.954])
      for (const s of [-1, 1]) {
        const x = X(a)
        q(
          [x + 0.105, 3.619 + s * 0.174, 0.524],
          [x + 0.071, 3.619 + s * 0.243, 0.524],
          [x - 0.113, 3.619, 0.524],
          [x + 0.012, 3.619, 0.524],
          0xe76141,
        )
      }
  } else {
    q(
      [X(0.008), 6.967, 0.511],
      [X(0.243), 6.967, 0.511],
      [X(0.011), 4.225, 0.511],
      [X(0.008), 4.23, 0.511],
      milk,
    )
    text('YPFB', 0.073, 6.501, 0.874, 0.196, 0xb9473a)
    text('LOS MOTORES EVOLUCIONARON', 0.384, 6.033, 3.779, 0.198, milk)
    text('NOSOTROS TAMBIEN', 0.421, 5.713, 2.712, 0.163, milk)
    band(0.165, 0.57, 4.088, 1.231, 0x201f25, 0.499, 0.041)
    text('EXTREM', 0.371, 4.876, 3.248, 0.489, milk, 0.541, 0.155)
    text('G12', 0.492, 4.354, 0.679, 0.214, milk, 0.541)
    text('PRODUCTO NACIONAL', 0.352, 3.897, 3.007, 0.159, milk)
    text('LUBRICANTES YPFB', 0.172, 3.355, 2.881, 0.188, milk)
    for (const [u, h] of [
      [0.712, 2.952],
      [0.875, 2.274],
    ]) {
      const y = 3.672 + h
      band(u - 0.069, u + 0.069, 3.672, h - 0.408, 0x786147, 0.501, 0.066)
      face(u - 0.069, u - 0.055, 3.681, h - 0.423, 0x4a352b, 0.543)
      face(u + 0.051, u + 0.062, 3.731, h - 0.511, 0xaa8858, 0.542)
      q(
        [X(u - 0.069), y - 0.411, 0.541],
        [X(u + 0.069), y - 0.411, 0.541],
        [X(u + 0.056), y, 0.541],
        [X(u - 0.043), y, 0.541],
        0x765740,
      )
      face(u - 0.031, u + 0.016, y - 0.344, 0.231, 0x201f21, 0.553)
      band(u + 0.023, u + 0.061, y, 0.172, 0xd4ad83, 0.506, 0.071)
      face(u - 0.052, u + 0.049, 3.96, h * 0.591, 0xe0cda0, 0.544)
      face(u - 0.052, u + 0.049, 4.028, 0.168, 0x9e7b46, 0.561)
      text('EXTREM', u, 4.661, 0.903, 0.173, 0x312f34, 0.566, 0.136)
      text('G12', u + 0.014, 4.441, 0.421, 0.124, 0x594332, 0.566)
    }
  }
}

const ironColor = 0x443c33
