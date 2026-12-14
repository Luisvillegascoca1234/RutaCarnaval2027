import { cockade, lantern, parasol, wiring } from './bolivarAccesorios'
// The last full block of Bolívar before La Plata. Corners use the same
// section on both street faces. The chapel occupies a single wide lot.
const white = 0xf4efe4,
  ink = 0x31282a,
  brown = 0x663f32,
  iron = 0x474745,
  red = 0xae3136,
  sand = 0xbaab92,
  slate = 0x374247
const pi = Math.PI
export function velasco(w, p, box, q, stencil, shopSign, extras) {
  const { banner, tallSign, sign, awning, lead } = extras
  const W = w.width,
    L = W / 2,
    H = p.h,
    m = w.side * Math.round(w.m)
  const X = (t) => W * (0.5 - t)
  const lamp = {
    1922: 0.519,
    1985: 0.944,
    1999: 0.043,
    '-1936': 0.958,
    '-1963': 0.057,
    '-1975': 0.038,
    '-1999': 0.907,
  }[m]
  if (lamp !== undefined) lantern(box, q, X(lamp), m === -1975 ? 3.25 : 3.973, 1.036)
  if ([1922, -1922, -1936, 1985, -1950, -1963].includes(m))
    wiring(box, q, X(m === -1922 ? 0.794 : 0.013), 4.256, 0.536)
  const strip = (y, b, d, c) => box(0, y, d * 0.5, W, b, d, c)
  function bar(x, y, d, b, h, c) {
    q(
      [x - b / 2, y - h / 2, d],
      [x + b / 2, y - h / 2, d],
      [x + b / 2, y + h / 2, d],
      [x - b / 2, y + h / 2, d],
      c,
    )
  }
  function panes(x, y, b, h, n, r, frame = brown, glass = slate, d = 0.18) {
    box(x, y, d - 0.049, b + 0.1, h + 0.12, 0.142, frame)
    const dx = b / n,
      dy = h / r
    for (let i = 0; i < n; i++) {
      const a = x - b * 0.5 + (i + 0.5) * dx
      const curtain = (Math.round(x + y + i) + 21) % 4 === 1
      bar(a, y, d + 0.024, dx - 0.043, h, curtain ? 0xa39b8d : glass)
      if (curtain) {
        for (let k = -2; k <= 2; k++) bar(a + dx * 0.16 * k, y, d + 0.028, 0.026, h, 0xc3b9a7)
      } else {
        bar(a, y + h * 0.256, d + 0.027, dx - 0.05, h * 0.426, glass === slate ? 0x455363 : 0x678486)
        bar(a + dx * 0.35, y, d + 0.029, 0.022, h, 0x708089)
      }
    }
    for (let i = 1; i < r; i++) box(x, y - h * 0.5 + i * dy, d + 0.029, b, 0.044, 0.049, frame)
    box(x, y - h / 2 - 0.099, d - 0.008, b + 0.281, 0.102, 0.243, frame)
  }
  function arch(x, y, d, r, b, c, fill, point = 0) {
    const xy = (j, s, z = d) => [
      x + s * Math.cos((pi * j) / 20),
      y + s * Math.sin((pi * j) / 20) + point * (1 - Math.abs(Math.cos((pi * j) / 20))),
      z,
    ]
    for (let j = 0; j < 20; j++) {
      q(xy(j, r), xy(j + 1, r), xy(j + 1, r + b), xy(j, r + b), c)
      if (fill)
        q([x, y, d - 0.012], xy(j, r, d - 0.012), xy(j + 1, r, d - 0.012), [x, y, d - 0.012], fill)
    }
  }
  function oriel(x, b, frame, d) {
    box(x, 5.64, d * 0.5, b, 3.21, d, frame)
    const n = Math.round(b / 0.58)
    panes(x, 6.115, b - 0.133, 2.09, n, 3, frame, 0x2e4d50, d + 0.088)
    for (let i = 0; i < n; i++) {
      const a = x + ((i - (n - 1) / 2) * b) / n
      box(a, 4.54, d + 0.038, b / n - 0.094, 0.747, 0.075, 0x545a52)
      box(a, 4.54, d + 0.078, b / n - 0.144, 0.657, 0.048, frame)
      box(a - (0.5 * b) / n, 4.99, d + 0.079, 0.063, 2.05, 0.118, 0xc6c8b6)
    }
    for (let y of [4.01, 4.105, 5.042, 7.26, 7.36]) {
      box(x, y, d * 0.5, b + 0.284, 0.079, d + 0.341, frame)
      box(x, y - 0.039, d + 0.122, b + 0.3, 0.026, 0.133, 0x504a41)
    }
    for (const s of [-1, 1]) {
      box(x + s * (b * 0.5 + 0.009), 6.1, d * 0.5, 0.055, 2, d * 0.87, 0x31494a)
      for (let y of [5.61, 6.28, 6.87])
        box(x + s * (b * 0.5 + 0.043), y, d * 0.5, 0.022, 0.041, d, frame)
      box(x + s * b * 0.398, 3.713, d * 0.364, 0.247, 0.61, d * 0.586, frame, 0.59)
    }
  }
  function sunshade(x, b, y = 2.16) {
    const pos = (i, j) => [
      x + b * 0.5 * Math.cos((pi * i) / 14) * Math.cos((pi * j) / 10),
      y + 1.044 * Math.sin((pi * j) / 10),
      0.214 + 1.24 * Math.sin((pi * i) / 14) * Math.cos((pi * j) / 10),
    ]
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 14; i++) {
        const c = i % 2 ? 0xe3b442 : 0xf5c957
        q(pos(i, j), pos(i + 1, j), pos(i + 1, j + 1), pos(i, j + 1), c)
        if (!j) {
          const tip = (k) => {
            const [a, b, d] = pos(k, 0)
            return [a, b - 0.177, d]
          }
          q(pos(i, 0), pos(i + 1, 0), tip(i + 1), tip(i), c)
        }
      }
  }
  function gateway(x, b, h, c, glass = false) {
    if (!glass) box(x, h / 2, 0.274, b, h, 0.152, 0x743830)
    else {
      box(x, h - 0.196, 0.284, b, 0.365, 0.16, 0x342e2f)
      for (const s of [-1, 1]) box(x + s * b * 0.455, 1.268, 0.293, 0.137, 2.312, 0.16, 0x413433)
      for (let i = 0; i < 3; i++) box(x, 0.668 + i * 0.592, 0.34, b * 0.873, 0.028, 0.055, 0x9a8470)
    }
    for (const s of [-1, 1]) {
      box(x + s * (b * 0.5 + 0.077), h / 2, 0.258, 0.137, h, 0.262, c)
      if (!glass) box(x + s * b * 0.246, h * 0.485, 0.37, b * 0.422, h * 0.87, 0.043, 0x8d463c)
    }
    arch(x, h, 0.397, b * 0.5, 0.166, c, 0x483b37)
    box(x, h + b * 0.5 + 0.093, 0.367, 0.274, 0.391, 0.257, c)
    for (let i = 1; i < 6; i++)
      lead(
        [x, h, 0.414],
        [x + 0.499 * b * Math.cos((pi * i) / 6), h + 0.5 * b * Math.sin((pi * i) / 6), 0.414],
        0.034,
        c,
      )
  }
  function rails(x, y, d, b, c, thin = false) {
    box(x, y - 0.083, d * 0.46, b + 0.19, 0.163, d + 0.192, c)
    box(x, y + 0.75, d, b + 0.071, 0.085, 0.115, c)
    const n = Math.floor(b / 0.176)
    for (let j = 0; j <= n; j++) {
      const a = x + b * (j / n - 0.5)
      box(a, y + 0.353, d, thin ? 0.025 : 0.073, 0.725, 0.061, c)
      if (!thin) box(a, y + 0.296, d, 0.116, 0.273, 0.122, c)
    }
  }
  if (m === 1896 || m === -1896 || m === -1922 || m === -1999) {
    const s = m === 1896 || m === -1922 ? -1 : 1
    const a = s * (L - 0.153),
      z = 1.087
    box(a, 2.315, z, 0.087, 4.435, 0.092, 0x2f5146)
    box(a, 0.312, z, 0.168, 0.611, 0.168, iron)
    box(a, 3.865, z, 0.295, 0.998, 0.303, 0x25272a)
    for (let i = 0; i < 3; i++) {
      const y = 4.178 - i * 0.31
      const c =
        i === 0
          ? m === -1922
            ? 0x5d281f
            : 0xe92f28
          : i === 1
            ? 0x624a29
            : m === -1922
              ? 0x49b36a
              : 0x1f4940
      box(a, y, z + 0.16, 0.188, 0.19, 0.035, c)
      box(a, y + 0.121, z + 0.228, 0.228, 0.038, 0.166, 0x313333)
      box(a + s * 0.16, y, z, 0.034, 0.193, 0.195, i === 0 ? 0x68261c : i === 2 ? 0x4bb895 : 0x624a29)
      box(a + s * 0.226, y + 0.125, z, 0.168, 0.041, 0.246, 0x262826)
    }
    if (Math.abs(m) === 1896)
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 12; i++) {
          const f = (t) => [
            a + s * t * 15.76,
            5.795 + 0.117 * j - 0.594 * Math.sin(pi * t),
            0.5 + t * 0.098,
          ]
          lead(f(i / 12), f((i + 1) / 12), 0.026)
        }
  }
  if (m === 1896 || m === 1901) {
    const reverse = m === 1901 ? 1 : -1
    strip(3.82, 0.149, 0.537, 0xc7c5bb)
    strip(7.744, 0.151, 0.384, white)
    oriel(reverse * (L - 1.522), 3.286, 0x85928b, 1.023)
    const count = m === 1896 ? 2 : 3
    for (let i = 0; i < count; i++) {
      const a = reverse * (L - 3.56 - ((i + 0.5) * (W - 3.56)) / count)
      panes(a, 5.74, 1.148, 2.56, 3, 4, 0x63584c)
      rails(a, 4.197, 0.778, 1.856, iron, true)
      for (let j = -2; j <= 2; j++) {
        const x = a + j * 0.369
        for (let k = 0; k < 2; k++) {
          const y = 4.409 + k * 0.334
          const ring = (n, t) => [
            x + (0.146 + t) * Math.cos((n * pi) / 6),
            y + (0.153 + t) * Math.sin((n * pi) / 6),
            0.818,
          ]
          for (let n = 0; n < 12; n++)
            q(ring(n, 0), ring(n + 1, 0), ring(n + 1, 0.019), ring(n, 0.019), 0x676454)
        }
      }
      for (let s of [-1, 1]) box(a + s * 0.728, 5.711, 0.14, 0.161, 3.001, 0.162, white)
      for (let j = 0; j < 2; j++) box(a, 7.184 + j * 0.11, 0.13, 1.937, 0.088, 0.287, 0xe6e1d7)
    }
    for (let j = 0; j < 5; j++) strip(3.62 - j * 0.553, 0.023, 0.123, 0xa19d91)
    const a = reverse * (L - 1.56)
    for (let s of [-1, 1])
      for (let j = 0; j < 4; j++)
        box(a + s * (1.145 + 0.072 * j), 1.291, 0.277, 0.032, 2.312, 0.146, j % 2 ? 0xe47832 : 0xbf4a24)
  }
  if (m === -1896 || m === -1899) {
    const a = (m === -1896 ? 1 : -1) * (L - 0.271)
    box(a, 1.825, 0.228, 0.686, 3.38, 0.36, 0x213a81)
    shopSign(box, q, a, 3.29, 1.134, 0.51, ['TIGO'], 0x233870, white)
    if (m === -1896) {
      sign(X(0.53), 3.183, 3.44, 0.79, 'OPTICA', red, white)
      sign(X(0.53), 2.708, 3.44, 0.343, 'NUEVA VISION', 0x8f2832, 0xffcf7c)
      for (const s of [-1, 1]) box(X(0.53) + s * 1.402, 1.328, 0.306, 0.381, 2.382, 0.243, red)
    }
  }
  if (m === -1915 || m === -1922 || m === -1936) {
    const n = m === -1936 ? 4 : 3
    for (let j = 0; j < n; j++) {
      const a = X((j + 0.5) / n)
      panes(
        a,
        5.728,
        (W * 0.749) / n,
        1.88,
        4,
        3,
        m === -1936 ? 0xc1c1ac : brown,
        m === -1936 ? 0x60736e : slate,
      )
    }
    strip(4.618, 0.131, 0.253, 0xc5ad8a)
    strip(H - 0.43, 0.095, 0.305, sand)
    if (m === -1915) for (let t of [0.135, 0.383, 0.628, 0.884]) sunshade(X(t), W * 0.221)
    if (m === -1922) {
      sign(X(0.151), 3.104, 2.776, 0.638, 'YUMI', 0x933e27, 0xf8ca67)
      sunshade(X(0.906), W * 0.173)
      const a = -L + 0.208
      box(a, 3.956, 0.425, 0.166, 1.826, 1.64, white)
      for (let s of [-1, 1]) {
        const point = (u, v) => [a + s * 0.091, 3.96 + v, 0.441 + u]
        q(
          point(-0.715, 0.769),
          point(0.715, 0.769),
          point(-0.715, -0.769),
          point(-0.715, -0.769),
          0xb1345e,
        )
        q(
          point(0.715, -0.769),
          point(0.715, 0.709),
          point(-0.693, -0.769),
          point(-0.693, -0.769),
          0xafb444,
        )
      }
      awning(X(0.678), 2.484, W * 0.289, 0.682, 0x93ae42)
    }
    if (m === -1936) {
      sign(X(0.601), 3.729, 2.87, 0.489, 'YANBAL', 0xca8472, white)
      for (const s of [-1, 1]) box(X(0.35) + s * 1.895, 1.326, 0.261, 0.357, 2.423, 0.169, 0x223779)
      for (let k = 0; k < 3; k++)
        box(X(0.35) + (k - 1) * 0.82, 2.03, 0.326, 0.273, 0.303, 0.029, [0x314e77, red, 0x425295][k])
      awning(X(0.35), 2.598, W * 0.29, 0.811, 0x24366a)
      for (let k = 0; k < 4; k++)
        sign(X(0.246 + 0.072 * k), 2.419, 1.056, 0.36, 'TIGO', 0x24366a, white, 0.996)
      box(X(0.85), 2.406, 0.204, W * 0.296, 0.215, 0.371, 0x679983)
      shopSign(box, q, X(0.817), 4.34, 1.503, 0.664, ['VIVA'], 0x87a346, white)
    }
  }
  if (m === 1917 || m === 1922 || m === 1934) {
    const mirror = m === 1934
    const floors = mirror ? 3 : 4
    const step = (H - 3.5) / floors
    for (let j = 0; j < floors; j++) {
      const y = 3.55 + j * step
      const depth = mirror ? 0.62 : j === 0 ? 0.19 : 0.835
      box(0, y + step * 0.49, depth * 0.5, W, step, depth, p.color)
      for (let k = 0; k < 3; k++) {
        const a = X((k + 0.5) / 3)
        panes(
          a,
          y + step * 0.59,
          W * (mirror ? 0.326 : 0.301),
          step * (mirror ? 0.826 : 0.509),
          5,
          1,
          mirror ? 0xd2d5c9 : 0x615248,
          mirror ? 0x325952 : slate,
          depth + 0.051,
        )
        if (k === 0) continue
        box(
          X(k / 3),
          y + step * 0.5,
          depth + 0.101,
          mirror ? 0.082 : 0.157,
          step,
          0.248,
          mirror ? white : 0xbd9774,
        )
      }
      box(0, y + 0.115, depth * 0.45, W, 0.189, depth + 0.392, mirror ? white : 0xdfd4c3)
    }
    if (mirror) {
      // Glass marquee and projecting, chamfered bay above the Pinto portal.
      sign(X(0.377), 3.826, 3.521, 0.576, 'EDIFICIO PINTO', 0xede8da, ink, 1.075)
      box(X(0.377), 4.167, 0.726, 3.777, 0.094, 0.939, white)
      box(X(0.377), 3.498, 0.748, 3.777, 0.107, 0.977, sand)
      cockade(q, X(0.377), 5.256, 0.94, 0.421)
      for (let k = 0; k < 2; k++) {
        const y = 7.061 + 3.551 * k
        const corners = [
          [-1.009, 0.731],
          [-0.648, 1.165],
          [0.648, 1.165],
          [1.009, 0.731],
        ]
        const pt = (i, b, d = 0) => [X(0.372) + corners[i][0], y + b, corners[i][1] + d]
        for (let n = 0; n < 3; n++) {
          q(pt(n, 0.076), pt(n + 1, 0.076), pt(n + 1, 2.99), pt(n, 2.99), n === 1 ? 0x66837b : 0x365653)
          for (const level of [0.041, 0.573, 2.881])
            q(
              pt(n, level, 0.017),
              pt(n + 1, level, 0.017),
              pt(n + 1, level + 0.119, 0.017),
              pt(n, level + 0.119, 0.017),
              white,
            )
        }
        for (let i = 0; i < 4; i++) box(...pt(i, 1.513), 0.062, 3.012, 0.068, white)
      }
      sign(X(0.1), 3.193, 2.578, 0.455, 'FOTO STUDIO', 0x6f2732, white, 0.476)
      for (let j = 0; j < 18; j++) bar(X(0.115), 0.192 + j * 0.139, 0.358, W * 0.196, 0.023, 0xb9b5ac)
      for (let j = 0; j < 2; j++)
        sign(
          X(0.765 + j * 0.123),
          5.182,
          1.449,
          0.907,
          j ? 'DENTAL' : 'CENTRO',
          0xb8ccc9,
          0x12486b,
          0.774,
        )
      cockade(q, X(0.821), 6.052, 0.817, 0.226)
      awning(X(0.875), 2.965, W * 0.231, 0.761, 0xd4a482)
      shopSign(box, q, X(0.248), 3.46, 1.323, 0.563, ['TIGO'], 0x1d4790, white)
    } else {
      strip(6.773, 0.218, 1.083, white)
      for (let k = 0; k < 8; k++) box(X((k + 0.5) / 8), 6.652, 0.801, 0.139, 0.024, 0.139, ink)
      if (m === 1922) {
        for (const t of [0.639, 0.856]) parasol(box, q, X(t), 1.131, 2.321, 0xe4e0d4, white)
        sign(X(0.633), 3.034, 2.946, 0.829, 'PUNTO TIGO', 0xfad55d, 0x24438b)
        sign(X(0.884), 3.066, 2.578, 0.739, 'ENTEL', white, 0x2c7b9e)
        sign(X(0.884), 2.522, 2.469, 0.339, 'CELULARES', white, ink)
      }
      for (let s of [-1, 1]) box(s * (L - 0.196), 3.298, 0.387, 0.344, 6.371, 0.426, 0xba9978)
    }
  }
  if ([1947, 1959, 1970].includes(m)) {
    for (let i = 0; i < 3; i++) {
      const y = 4.885 + 2.621 * i
      panes(0, y, W - 0.34, 1.17, 13, 1, 0x9a9a88, 0x3d4a45)
      strip(y - 0.707, 0.133, 0.545, sand)
      strip(y + 0.655, 0.053, 0.322, white)
    }
    box(L - 0.092, 7.38, 0.196, 0.173, 7.772, 0.328, sand)
    if (m !== 1970) banner(X(0.773), 6.473, 1.753, [red, 0xf1b630, 0x218652])
    strip(3.391, 0.127, 0.713, 0xd6c4a6)
    if (m === 1947) {
      shopSign(box, q, X(0.587), 4.333, 1.824, 0.958, ['ATHLETIC'], 0xe87b33, white)
      for (const s of [-1, 1])
        for (let k = 0; k < 18; k++)
          bar(X(0.394) + s * 1.868, 0.241 + k * 0.128, 0.377, 1.065, 0.021, 0xc16b36)
      box(X(0.808), 2.837, 0.311, 4.286, 0.326, 0.301, 0xb89234)
      for (let i = 0; i < 9; i++)
        box(X(0.808) + 0.446 * (i - 4), 1.588, 0.327, 0.041, 2.179, 0.042, 0xa88031)
    }
    if (m === 1959) {
      shopSign(box, q, X(0.35), 3.79, 1.641, 0.767, ['SPORT'], red, white)
      const colors = [0xc24442, 0xec9738, 0x347b96, 0x72964e, 0xc45255, 0x35949d]
      for (let i = 0; i < 6; i++)
        sign(X(0.557 + i * 0.051), 2.996, 0.571, 0.737, 'LEKIDS'[i], colors[i], white, 0.418)
      parasol(box, q, X(0.54), 1.275, 2.041, 0xdedddb, white)
      tallSign(X(0.828), 3.459, 'KIDS', 0xb24744, white)
    }
    if (m === 1970) {
      tallSign(X(0.22), 3.446, 'MANACO', red, white)
      sign(X(0.484), 3.009, W * 0.514, 0.829, 'MANACO', 0xf3e7d1, red, 0.41)
      for (let i = -6; i <= 6; i++) box(X(0.486) + 0.396 * i, 2.426, 0.372, 0.039, 0.341, 0.054, white)
      awning(X(0.87), 2.582, W * 0.216, 0.824, 0x385387)
      box(X(0.091), 1.43, 0.289, 1.825, 2.611, 0.153, 0x9b9c93)
      sign(X(0.09), 1.545, 1.549, 0.341, 'GARAJE', 0x9b9c93, ink, 0.384)
    }
  }
  if (m === -1950 || m === -1963) {
    for (let i = 0; i < 6; i++) box(-L + (i * W) / 5, 2.022, 0.214, 0.181, 3.733, 0.246, 0x908879)
    if (m === -1950) {
      shopSign(box, q, X(0.77), 4.013, 1.021, 0.593, ['TIGO'], 0x153b73, white)
      sign(X(0.177), 3.169, 4.291, 0.979, 'RUNNER', 0xe3c9a3, 0x2d5365, 0.462)
      sign(X(0.177), 2.471, 4.214, 0.398, 'BEST GO', 0x973330, white, 0.481)
      sign(X(0.854), 2.469, 1.871, 0.348, 'CODECELL', 0xf2ead8, 0x378572, 0.413)
      const a = X(0.487)
      panes(a, 1.412, 2.421, 1.816, 3, 2, 0x78634b, 0x394343, 0.363)
      for (const k of [-1, 1]) cockade(q, a + 0.621 * k, 1.941, 0.435, 0.159)
    }
    if (m === -1963) {
      sign(X(0.822), 3.143, 3.93, 0.801, 'MADISON', 0xc75933, white, 0.533)
      sign(X(0.822), 2.826, 3.45, 0.285, 'LIBRERIA Y PAPELERIA', 0xeeaf77, 0x224876, 0.544)
      for (let k = 0; k < 2; k++) {
        const a = X(0.547 + k * 0.273),
          b = W * (k ? 0.239 : 0.172)
        box(a, 1.39, 0.281, b, 2.356, 0.101, 0x382f30)
        for (let j = 0; j < 5; j++) {
          for (let i = 0; i < 7; i++) {
            const x = a + b * ((i + 0.5) / 7 - 0.5)
            bar(
              x,
              0.659 + j * 0.386,
              0.347,
              b * 0.132,
              0.35,
              [0xb8946d, 0x89958a, 0xaab1ac, 0x456871, 0xdcab62, 0xada9a1][(k + i + 2 * j) % 6],
            )
            bar(x, 0.568 + j * 0.386, 0.349, b * 0.075, 0.064, 0xcacac1)
          }
          box(a, 0.478 + j * 0.386, 0.392, b, 0.039, 0.109, 0x74533b)
        }
        box(a, 1.391, 0.423, 0.067, 2.368, 0.084, 0x856039)
      }
    }
  }
  if (m === -1975) {
    // El patio alto, la reja ligera sobre el parapeto y las banderas del colegio.
    for (let i = -4; i <= 4; i++) box(i * W * 0.119, H + 0.473, 0.156, 0.038, 0.983, 0.038, iron)
    for (const y of [0.35, 0.896]) box(0, H + y, 0.156, W, 0.027, 0.036, iron)
    banner(X(0.743), H + 2.465, 1.291, [red, 0xedc546, 0x317348], 0.314)
    box(X(0.743), H + 1.19, 0.314, 0.042, 2.65, 0.042, iron)
    for (const k of [0, 1]) {
      const a = X(0.051 + 0.091 * k)
      box(a, 0.982, 0.626, 0.844, 1.759, 0.789, k ? 0x908f76 : 0x667886)
      box(a, 1.333, 1.025, 0.727, 0.714, 0.056, 0x344952)
      box(a, 1.907, 0.65, 0.942, 0.116, 0.894, white)
      sign(a, 1.716, 0.821, 0.204, k ? 'TARJETAS' : 'TIGO', 0x314066, white, 1.083)
      for (let i = -1; i <= 1; i++)
        bar(a + i * 0.205, 1.13, 1.063, 0.168, 0.242, [0xe79968, 0x4168ab, white][i + 1])
    }
  }
  if ([1985, 1999, 2004].includes(m)) {
    const bank = m !== 1985
    const n = bank ? 3 : 5
    const c = bank ? 0xeae5da : 0xd59983
    const trim = bank ? 0xbdb9aa : 0xeeccae
    strip(4.465, 0.27, 0.483, trim)
    strip(4.192, 0.13, 0.35, c)
    strip(H - 0.326, 0.137, 0.354, trim)
    for (let i = 0; i < n; i++) {
      const a = X((i + 0.5) / n)
      panes(a, 6.697, 1.376, 2.434, 3, 4, 0x51372d)
      const railColor = bank ? 0xcac4b5 : 0xadb8aa
      box(a, 5.133, 0.251, 1.78, 0.148, 0.521, railColor)
      box(a, 5.733, 0.38, 1.668, 0.112, 0.197, railColor)
      for (let k = -3; k <= 3; k++) {
        const x = a + k * 0.215
        box(x, 5.422, 0.379, 0.072, 0.523, 0.074, railColor)
        for (const j of [0.239, 0.529]) box(x, 5 + j, 0.379, 0.12, 0.099, 0.132, railColor)
        box(x, 5.392, 0.379, 0.138, 0.138, 0.133, railColor)
      }
      box(a, 8.129, 0.157, 1.93, 0.191, 0.275, trim)
      for (let s of [-1, 1]) {
        box(a + s * 0.807, 6.777, 0.151, 0.133, 2.785, 0.161, trim)
        box(a + s * 1.071, 6.736, 0.14, 0.129, 3.981, 0.155, c)
      }
      if (!bank && i !== 2 && i !== 3) {
        gateway(a, 1.892, 2.729, 0xb88972, i !== 4)
        box(a, 3.828, 0.423, 0.211, 0.331, 0.149, white)
        for (const k of [-1, 0, 1])
          arch(a + k * 0.109, 3.906 + 0.091 * (k === 0), 0.513, 0.059, 0.038, white, 0x81786e)
      }
    }
    if (!bank) {
      for (let i = 0; i < 8; i++) strip(0.47 + i * 0.452, 0.023, 0.276, 0x946a5a)
      shopSign(box, q, X(0.703), 3.969, 2.154, 0.822, ['FARMACIA', 'AMERICANA'], red, white)
      sign(X(0.534), 2.497, 5.151, 0.372, 'AMERICANA', 0x273959, white, 0.484)
      for (let j = 0; j < 12; j++) {
        const a = X(j < 6 ? 0.394 : 0.795) + 0.173 * (j % 2)
        const y = 0.77 + 0.32 * Math.floor((j % 6) / 2)
        box(a, y, 0.285, 0.298, 0.372, 0.021, white)
        for (let k = 0; k < 4; k++)
          bar(a, y + 0.11 - k * 0.061, 0.301, 0.232, k ? 0.023 : 0.052, k ? 0x406293 : red)
      }
    } else {
      sign(0, 3.27, W - 0.115, 0.911, '', 0x9cc957, 0x21447c, 0.498)
      for (let j = -1; j <= 1; j++) {
        const a = (W * j) / 3
        stencil(q, 'BANCO', 1.416, 0.199, (u, v) => [a - u, 3.509 + v, 0.509], 0x284369)
        stencil(q, 'ECOFUTURO', 2.146, 0.362, (u, v) => [a - u, 3.138 + v, 0.509], 0x254776)
      }
      if (m === 1999) parasol(box, q, X(0.784), 1.194, 2.238, 0xe0d2c9, 0xc76f56)
      for (let i = 0; i < 3; i++) {
        const a = X((i + 0.5) / 3)
        for (let j = -5; j <= 5; j++) box(a + j * 0.144, 1.443, 0.323, 0.031, 2.589, 0.067, iron)
        for (let j = 0; j < 5; j++) box(a, 0.576 + j * 0.476, 0.339, 1.567, 0.036, 0.049, iron)
      }
    }
  }
  if (m === -1999 || m === -2003) {
    const side = m === -2003
    for (let j = 0; j < 7; j++) strip(4.22 + j * 0.516, 0.022, 0.131, 0x885741)
    for (let i = 0; i < 3; i++) {
      const a = X((i + 0.5) / 3)
      if (side && i === 2) {
        gateway(a, 1.643, 2.714, 0x918273)
        box(a, 1.413, 0.417, 1.622, 2.565, 0.102, 0xd8c6a8)
        oriel(a, 2.774, 0xb48b66, 0.968)
      } else {
        panes(a, 5.835, 1.322, 2.368, 3, 3, 0xae7754)
        rails(a, 4.551, 0.454, 1.525, iron, true)
      }
      for (let s of [-1, 1]) box(a + s * 1.06, 5.846, 0.132, 0.194, 4.428, 0.164, p.trim)
    }
    if (!side) {
      shopSign(box, q, X(0.137), 3.914, 1.771, 0.577, ['COCA COLA'], red, white)
      banner(X(0.511), 6.1, 0.955, [red, 0xf4c332, 0x3d855b], 0.696)
      box(L - 0.353, 1.477, 0.292, 1.292, 2.707, 0.151, 0xa57537)
      const a = L - 1.381
      oriel(a, 2.784, 0xb48b66, 0.934)
      gateway(a, 1.563, 2.601, 0x8a7257)
      box(a, 1.363, 0.433, 1.512, 2.529, 0.108, 0xd4c5a6)
      for (let s of [-1, 1]) box(a + s * 0.37, 1.362, 0.497, 0.629, 2.353, 0.041, 0xc1ae90)
    }
  }

  if (m === -1988) {
    // San Francisco's stone gateway, stepped parapet and triple bellcote.
    // A receding inner arch gives the metal screen depth without cutting
    // into the building volume behind the facade.
    const x = 1.846,
      c = 0xb8a082,
      c2 = 0xa18970
    box(0, 2.369, 0.193, W, 4.738, 0.264, p.color)
    box(x, 4.5, 0.314, 7.652, 8.917, 0.373, 0xe7dbc3)
    for (let s of [-1, 1]) {
      box(x + s * 2.65, 2.562, 0.62, 0.64, 5.125, 0.597, c)
      for (let i = 0; i < 3; i++)
        box(x + s * (2.312 + i * 0.296), 2.811, 0.88, 0.127, 5.422, 0.243, i === 1 ? c : c2)
      for (let y of [0.365, 0.622, 3.377, 3.545, 5.166, 5.403])
        box(x + s * 2.637, y, 0.771, 1.011, 0.113, 0.792, c)
      box(x + s * 2.614, 5.729, 0.623, 0.479, 0.634, 0.513, c2)
      box(x + s * 2.614, 6.031, 0.648, 0.61, 0.094, 0.664, c)
      for (let j = 0; j < 10; j++) bar(x + s * 2.661, 0.688 + j * 0.413, 1.011, 0.685, 0.018, c2)
    }
    box(x, 1.623, 0.506, 4.427, 3.239, 0.221, 0x846f60)
    arch(x, 3.221, 0.629, 2.247, 0.135, c, 0xa59685)
    arch(x - 0.37, 2.269, 0.665, 1.531, 0.143, 0x715e4f, 0x3e3431)
    box(x - 0.37, 1.16, 0.684, 3.062, 2.256, 0.066, 0x473532)
    for (let i = 0; i < 3; i++) box(x + 1.521 + i * 0.226, 1.56, 0.723, 0.114, 3.134, 0.043, 0xb5a796)
    for (let i = 0; i < 4; i++)
      box(x, 0.488 + i * 0.183, 0.754, 4.287 - 0.11 * i, 0.152, 0.045, 0x988a7c)
    arch(x, 3.221, 0.74, 2.196, 0.163, c2)
    arch(x, 3.221, 0.818, 2.206, 0.271, c)
    // Voussoirs frame a deep reveal, with ironwork set just outside it.
    for (let i = 0; i < 20; i++) {
      const inner = (j, d) => [
        x + 2.205 * Math.cos((pi * j) / 20),
        3.221 + 2.205 * Math.sin((pi * j) / 20),
        d,
      ]
      q(inner(i, 0.635), inner(i + 1, 0.635), inner(i + 1, 0.813), inner(i, 0.813), 0x90806e)
    }
    stencil(
      q,
      'SAN FRANCISCO',
      1.638,
      0.119,
      (u, v) => [x - u, 3.221 + Math.sqrt(2.333 ** 2 - u ** 2) + v, 0.853],
      0x746855,
    )
    for (const s of [-1, 1]) {
      const a = x + s * 2.637
      box(a, 6.172, 0.648, 0.427, 0.22, 0.432, c2)
      box(a, 6.319, 0.648, 0.322, 0.109, 0.316, c)
      for (let j = 0; j < 10; j++) {
        const bead = (i, u) => [
          a + u * Math.sin(pi * i * 0.2),
          6.461,
          0.648 + u * Math.cos(pi * i * 0.2),
        ]
        q(bead(j, 0.211), bead(j + 1, 0.211), [a, 6.721, 0.648], [a, 6.721, 0.648], c)
      }
    }
    for (let i = 0; i < 21; i++)
      lead(
        [x + 2.18 * Math.cos((pi * i) / 20), 3.221 + 2.18 * Math.sin((pi * i) / 20), 0.837],
        [x + 2.48 * Math.cos((pi * i) / 20), 3.221 + 2.48 * Math.sin((pi * i) / 20), 0.837],
        0.012,
        c2,
      )

    for (let j = -11; j <= 11; j++) {
      let a = x + j * 0.189
      box(a, 1.367, 0.935, 0.039, 2.555, 0.058, iron)
      q([a - 0.045, 2.637, 0.94], [a, 2.846, 0.94], [a + 0.045, 2.637, 0.94], [a, 2.59, 0.94], iron)
      if (j < 11)
        for (let k of [1, -1])
          lead([a, 2.252 - 0.185 * k, 0.957], [a + 0.189, 2.252 + 0.185 * k, 0.957], 0.029, iron)
    }
    for (let y of [0.321, 1.985, 2.481]) box(x, y, 0.926, 4.362, 0.062, 0.098, iron)
    for (let i = 0; i < 3; i++) box(x, 0.096 + i * 0.078, 1.21 - i * 0.148, 4.339, 0.121, 0.37, c)
    for (let y of [5.612, 5.746, 5.847]) box(x, y, 0.624, 6.479, 0.108, 0.712, y === 5.746 ? c2 : c)
    const glass = 0x26333d
    for (let k = -1; k <= 1; k++) {
      const a = x + k * 0.671,
        y = k ? 7.126 : 7.426
      box(a, (5.86 + y) / 2, 0.533, 0.588, y - 5.86, 0.213, glass)
      arch(a, y, 0.67, 0.291, 0.082, 0x8f6d55, glass, 0.287)
      box(a, 6.711, 0.661, 0.038, 1.718, 0.049, brown)
      for (let s of [-1, 1]) box(a + s * 0.305, (5.86 + y) / 2, 0.633, 0.086, y - 5.86, 0.181, 0x906650)
    }
    arch(x, 6.693, 0.697, 1.228, 0.105, 0x8e6e56, undefined, 0.553)
    for (let s of [-1, 1]) {
      box(x + s * 1.282, 6.258, 0.612, 0.098, 0.89, 0.211, 0x8e6e56)
      box(x + s * 2.654, 8.077, 0.587, 2.517, 0.129, 0.262, 0x9c795f)
    }
    for (let k = -1; k <= 1; k++) {
      const a = x + k * 1.674,
        base = k ? 9.347 : 9.982
      for (let i = 0; i < 12; i++) {
        const t = (n, b, r) => [
          a + r * Math.cos((pi * n) / 6),
          base + b,
          0.224 + r * Math.sin((pi * n) / 6),
        ]
        q(
          t(i, 0.253, 0.246),
          t(i + 1, 0.253, 0.246),
          t(i + 1, 0.531, 0.112),
          t(i, 0.531, 0.112),
          0x74614d,
        )
        q(
          t(i, 0.529, 0.113),
          t(i + 1, 0.529, 0.113),
          t(i + 1, 0.603, 0.028),
          t(i, 0.603, 0.028),
          0x514337,
        )
      }
      box(a, (base + 9.12) / 2, 0.062, 1.685, base - 9.12, 0.882, p.color)
      arch(a, base + 0.798, 0.429, 0.376, 0.254, 0xe2d0b6)
      for (let s of [-1, 1]) box(a + s * 0.477, base + 0.376, 0.201, 0.213, 0.852, 0.465, 0xe2d0b6)
      box(a, base + 0.712, 0.22, 0.068, 0.771, 0.066, iron)
      box(a, base + 0.391, 0.195, 0.269, 0.364, 0.296, 0x65503e)
      box(a, base + 0.262, 0.192, 0.458, 0.102, 0.466, 0x544539)
      box(a, base + 0.152, 0.212, 0.096, 0.191, 0.112, ink)
      box(a, base, 0.106, 1.397, 0.178, 0.886, 0xb7997a)
    }
    box(-L + 0.891, 1.93, 0.299, 1.744, 3.852, 0.263, 0xded9cf)
    for (let y of [1.48, 5.159, 8.018]) panes(-L + 1.658, y, 2.09, 1.473, 5, 3, brown, slate, 0.414)
    for (let i = 0; i < 13; i++) box(-L + 0.581 + i * 0.179, 1.443, 0.511, 0.038, 1.755, 0.058, brown)
    for (let i of [-1, 1]) box(L - 1.097 + i * 0.588, 1.437, 0.889, 0.044, 0.899, 0.047, 0x255b45)
    box(L - 1.097, 0.639, 0.578, 1.319, 1.026, 0.798, 0x255b45)
    box(L - 1.097, 1.898, 0.698, 1.48, 0.063, 1.242, 0x336b49, 0.134)
    for (let i = 0; i < 8; i++)
      box(L - 1.581 + i * 0.136, 1.264, 0.971, 0.111, 0.267, 0.121, [red, white, 0xefaf35][i % 3])
  }
}
