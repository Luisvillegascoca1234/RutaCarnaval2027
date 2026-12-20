import { bolivarTree } from './bolivarTree'
// Bolívar entre Presidente Montes y Camacho. Los centros de manzana se
// expresan en metros de ruta. Los retornos comparten la cornisa del frente.
import { stencil } from './bolivar'
import { random } from './path'

const police = 0x5d7954,
  rose = 0xe9dad3,
  ochre = 0xe9a25e,
  white = 0xf3ead8
const fronts = [
  [2417.26, 'boutique', 8.42, 0xf2f0ea],
  [2429.5, 'viva', 7.36, 0xe8dbce],
  [2441.73, 'porvenir', 7.36, 0xde9f92],
  [2453.96, 'ibex', 3.82, 0xf2eee4, 'zinc'],
  [2466.19, 'maukas', 5.36, rose],
  [2478.43, 'maukasB', 5.36, rose],
  [2484.68, 'maukasSide', 5.36, rose],
  [2420.22, 'felcc', 8.21, police],
  [2431.89, 'felccB', 8.21, police],
  [2443.55, 'fan', 5.64, police, 'tile'],
  [2455.22, 'command', 5.64, police, 'tile'],
  [2466.88, 'niche', 5.64, police, 'tile'],
  [2478.55, 'bars', 5.64, police, 'tile'],
  [2484.32, 'policeSide', 5.64, police, 'tile'],
  [2494.84, 'academiaSide', 10.75, ochre],
  [2502.87, 'academia', 10.75, ochre],
  [2513.95, 'mustardEast', 7.21, 0xe1b95b],
  [2519.75, 'mustard', 7.21, 0xe2b75d],
  [2529.8, 'music', 4.14, 0xc7b79b, 'tile'],
  [2541, 'terraza', 6.92, 0xeacda7],
  [2549.3, 'buildingA', 25.72, 0x969184],
  [2557.05, 'buildingB', 25.72, 0x969184],
  [2566.95, 'buildingC', 25.72, 0x969184],
  [2576.77, 'highstreet', 33.95, 0xeeeae2],
  [2579.67, 'highstreetB', 33.95, 0xeeeae2],
  [2495.37, 'zincSide', 3.67, 0xe5c993, 'zinc'],
  [2500.27, 'zinc', 3.67, 0xe5c993, 'zinc'],
  [2510.42, 'zincB', 3.67, 0xe5c993, 'zinc'],
  [2521.3, 'cedar', 3.77, 0xf2eadc, 'zinc'],
  [2534.05, 'redTile', 7.42, 0xeee6d9],
  [2547.9, 'cream', 7.21, 0xeae4db],
  [2557.95, 'warehouse', 4.09, 0xd6caab, 'zinc'],
  [2565.55, 'loft', 7.36, 0xd9af98],
  [2575.2, 'flatCorner', 4.51, 0xe4d8b5],
  [2580.68, 'flatCornerSide', 4.51, 0xe4d8b5],
  [2590.33, 'instituteSide', 7.18, 0xf0d1b3],
  [2593.88, 'institute', 7.18, 0xf0d1b3],
  [2591.25, 'altoSide', 5.37, 0xe3e3d8],
  [2599.85, 'alto', 5.37, 0xe3e3d8],
]
export function vasquezProfile(w) {
  if (w.m < 2415 || w.m > 2600 || w.dist > 13) return
  const item = fronts.find(([m]) => Math.abs(w.m - m) < 0.061)
  if (!item) return
  const [, facade, h, color, roof = 'flat'] = item
  // Los locales identificados en las vistas tienen letreros propios.
  const centerStudy = color === police ? (h > 7 ? 9 : 10) : h < 6 ? 10 : h > 20 ? 3 : 9
  return { centerStudy, facade, h, color, roof, plainRoof: true, vasquez: true }
}
export function vasquezDetail({ w, profile, box, quad }) {
  const { facade: id, color, h: H } = profile
  const L = w.width,
    s = L / 2,
    r = random(w.seed)
  const dark = 0x363031,
    iron = 0x56544e,
    glass = 0x4a4c50,
    brown = 0x723e30,
    peach = 0xb57365,
    stone = 0x9a9085,
    blue = 0x1e488b
  const b = (x, y, W, h, c, d = 0.225, z = 0.143) => box(-x, y, d - z * 0.5, W, h, z, c)
  const p = (x, y, W, h, c, d = 0.266) => {
    const v = -x + W * 0.5,
      u = -x - W * 0.5,
      k = y - h * 0.5,
      t = y + h * 0.5
    quad([v, k, d], [u, k, d], [u, t, d], [v, t, d], c)
  }
  const band = (y, h, c, d = 0.224) => b(0, y, L, h, c, d, d + 0.03)
  const label = (x, y, W, h, txt, c, ink, d = 0.375) => {
    b(x, y, W, h, c, d, 0.077)
    stencil(
      quad,
      txt,
      W * 0.867,
      Math.min(h * 0.571, (W * 1.132) / txt.length),
      (a, t) => [-x - a, y + t, d + 0.009],
      ink,
    )
  }
  function flag(x, y, W, h, c, txt, ink) {
    b(x, y, 0.108, h, c, W + 0.168, W)
    for (const a of [-1, 1]) {
      stencil(
        quad,
        txt,
        W * 0.869,
        Math.min(h * 0.471, (W * 1.138) / txt.length),
        (u, v) => [-x + a * 0.062, y + v, 0.172 + W / 2 + u * a],
        ink,
      )
      b(x, y + a * h * 0.481, 0.128, 0.041, iron, W + 0.176, W + 0.032)
    }
  }
  function arch(x, y, R, h, t, c, d = 0.341, back = 0.199) {
    const pt = (k, g, z) => [
      -x + (R + g) * Math.cos((k * Math.PI) / 20),
      y + (h + g) * Math.sin((k * Math.PI) / 20),
      z,
    ]
    for (let k = 0; k < 20; k++) {
      quad(pt(k, 0, d), pt(k + 1, 0, d), pt(k + 1, t, d), pt(k, t, d), c)
      quad(pt(k, 0, back), pt(k + 1, 0, back), pt(k + 1, 0, d), pt(k, 0, d), 0x9c8c73)
      quad(pt(k, t, back), pt(k + 1, t, back), pt(k + 1, t, d), pt(k, t, d), c)
    }
  }
  function lunette(x, y, W, h, c, d = 0.25) {
    const pt = (k) => [
      -x + W * 0.5 * Math.cos((k * Math.PI) / 18),
      y + h * Math.sin((k * Math.PI) / 18),
      d,
    ]
    for (let i = 0; i < 18; i++) quad([-x, y, d], pt(i), pt(i + 1), [-x, y, d], c)
  }
  function opening(x, y, W, h, n, trim = iron, shade = glass, d = 0.232) {
    b(x, y, W + 0.136, h + 0.18, trim, d, 0.147)
    const u = W / n
    for (let j = 0; j < n; j++) {
      const a = x + (j + 0.5 - n * 0.5) * u
      p(a, y, u - 0.043, h, j % 2 ? shade : 0x424142, d + 0.009)
      if (r() < 0.74)
        for (let k = 0; k < 4; k++)
          p(
            a + u * (-0.35 + 0.082 * k),
            y,
            u * 0.076,
            h - 0.034,
            [0x857972, 0x646263, 0x948a82, 0x7b7067][k],
            d + 0.015,
          )
      p(a, y + h * 0.231, u, 0.048, trim, d + 0.022)
    }
    b(x, y - h / 2 - 0.054, W + 0.216, 0.087, trim, d + 0.133, 0.254)
  }
  function bars(x, y, W, h, metal, d = 0.309, m = 7, n = 4) {
    for (let j = 0; j < m; j++) p(x + W * ((j + 0.5) / m - 0.5), y, 0.024, h, metal, d)
    for (let j = 0; j < n; j++) p(x, y + h * ((j + 0.5) / n - 0.5), W, 0.033, metal, d + 0.006)
  }
  function door(x, W, h, c = brown, glassTop = false, d = 0.264) {
    const n = Math.max(2, Math.round(W / 0.541))
    b(x, h / 2 + 0.112, W + 0.129, h + 0.081, dark, d - 0.03, 0.138)
    p(x, h / 2 + 0.111, W, h, c, d)
    for (let i = 0; i < n; i++) {
      const a = x + W * ((i + 0.5) / n - 0.5)
      for (let j = 0; j < 4; j++) {
        const k = 0.117 + (h * (j + 0.5)) / 4
        p(a, k, W / n - 0.054, h / 4 - 0.027, 0x453029, d + 0.008)
        p(a, k, W / n - 0.09, h / 4 - 0.061, j > 1 && glassTop ? glass : c, d + 0.012)
        if (j < 2 || !glassTop) {
          p(a, k, W / n - 0.144, h / 4 - 0.128, 0x3a211c, d + 0.018)
          p(a, k - 0.017, W / n - 0.16, h / 4 - 0.156, c, d + 0.022)
        }
      }
    }
    b(x + 0.053, 1.178, 0.036, 0.214, 0xbf9767, d + 0.082, 0.084)
  }
  function pebbles(x, y, W, h, c, d) {
    for (let j = 0; j < 73; j++) {
      const a = x + (r() - 0.5) * W,
        k = y + (r() - 0.5) * h
      p(a, k, 0.013 + r() * 0.106, 0.012 + r() * 0.049, c, d)
    }
  }
  function roof(y, c, depth = 1.113) {
    const count = Math.ceil(L / 0.167)
    for (let i = 0; i < count; i++)
      box(
        s - ((i + 0.5) * L) / count,
        y,
        -depth * 0.19,
        L / count + 0.003,
        0.064 + (i % 2) * 0.025,
        depth * 1.537,
        i % 2 ? c : 0xa49e95,
        -0.184,
      )
    b(0, y - 0.194, L, 0.092, 0x888379, depth * 0.57, 0.113)
    for (let i = 0; i < 8; i++)
      b(L * ((i + 0.5) / 8 - 0.5), y - 0.243, 0.108, 0.097, 0x665445, depth * 0.431, depth * 0.412)
  }
  // Thin elements at street level need only a pair of triangles.
  function stroke(x, y, X, Y, t, c, d) {
    const q = t / (2 * (Math.hypot(X - x, Y - y) || 1))
    const dx = (Y - y) * q,
      dy = (X - x) * q
    quad([-x - dx, y - dy, d], [-X - dx, Y - dy, d], [-X + dx, Y + dy, d], [-x + dx, y + dy, d], c)
  }
  function pipe(x, top, c = 0x756c60, d = 0.433) {
    b(x, top * 0.5, 0.088, top, c, d, 0.097)
    p(x - 0.031, top * 0.5, 0.011, top, 0xafa99e, d + 0.003)
    for (let y = 0.632; y < top; y += 1.968) b(x, y, 0.129, 0.054, iron, d + 0.02, 0.167)
  }
  function cable(y, drop, d, n = 1) {
    for (let j = 0; j < n; j++) {
      const at = (k) => y + j * 0.067 - (drop + j * 0.024) * Math.sin((k * Math.PI) / 8)
      for (let i = 0; i < 8; i++)
        stroke(
          ((i - 4) * L) / 8,
          at(i),
          ((i - 3) * L) / 8,
          at(i + 1),
          0.016,
          0x393535,
          d + 0.009 * j,
        )
    }
  }
  function tricolor(x, y, d) {
    b(x, y - 0.687, 0.038, 2.381, iron, d, 0.043)
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 12; i++) {
        const pt = (a, t) => [
          -x - a * 0.104,
          y - 0.291 * t - 0.019 * a + 0.091 * Math.sin(a * 0.62),
          d + 0.213 * Math.sin(0.64 * a - 0.17 * t),
        ]
        quad(
          pt(i, j),
          pt(i + 1, j),
          pt(i + 1, j + 1),
          pt(i, j + 1),
          [0xc82931, 0xebb423, 0x2f7242][j],
        )
      }
  }
  function wear(x, y, radius, h, c, d, n = 28) {
    for (let i = 0; i < n; i++) {
      const a = x + (r() - 0.5) * radius,
        t = y + r() * h,
        rw = 0.023 + 0.078 * r()
      stroke(a, t, a + rw, t + rw * (r() - 0.5), 0.01 + 0.046 * r(), c, d)
    }
  }

  b(0, H / 2, L, H, color, 0.086, 0.117)
  band(0.31, 0.408, 0x867769, 0.146)
  band(H - 0.063, 0.134, white, 0.318)
  if (color === police) {
    const trim = 0xede2bf,
      metal = 0xe8e4d7,
      tall = H > 7
    const shelf = tall ? 3.824 : 4.291
    band(shelf, 0.127, trim, 0.268)
    band(shelf - 0.092, 0.044, 0xbaad91, 0.211)
    band(shelf + 0.077, 0.043, 0xffedd4, 0.31)
    band(H - 0.206, 0.071, 0xc8b792, 0.234)
    band(0.334, 0.445, 0x4f4c48, 0.188)
    band(0.595, 0.048, 0x847e6d, 0.199)
    cable(shelf + 0.222, 0.197, 0.334, tall ? 3 : 1)
    if (id !== 'policeSide') cable(H - 0.358, 0.347, 0.286, 2)
    for (let j = 0; j < 8; j++) {
      const a = L * ((j + 0.5) / 8 - 0.5)
      wear(a, 0.551, 0.728, 0.575, 0x938b74, 0.201, 9)
      wear(a, 0.667, 0.678, 0.837, 0xb9aa92, 0.143, 8)
      if (j % 3 === 0) {
        stroke(a, 4.155, a + 0.121, 3.677, 0.019, 0x45483c, 0.132)
        stroke(a + 0.121, 3.677, a - 0.041, 3.348, 0.014, 0x43473e, 0.132)
      }
    }
    if (tall) {
      const first = id === 'felcc'
      for (let i = 0; i < 4; i++) {
        const x = ((i - 1.5) * L) / 4,
          isEntrance = i === 1 && first
        const W = first ? 1.744 : 1.581
        b(x, 5.81, W + 0.534, 2.599, trim, 0.142, 0.078)
        b(x, 6.811, W + 0.626, 0.127, 0xdfd0b2, 0.229, 0.181)
        opening(x, 5.29, W, 1.49, first ? 3 : 2, 0xdbc99e, i === 2 ? 0x654841 : 0x677282, 0.193)
        for (const dx of [-1, 1]) {
          p(x + dx * W * 0.363, 5.275, 0.038, 1.461, metal, 0.245)
          b(x + dx * (W * 0.5 + 0.096), 5.351, 0.059, 1.77, trim, 0.278, 0.149)
        }
        b(x, 4.483, W + 0.312, 0.097, 0xd4bd8c, 0.329, 0.257)
        if (isEntrance) {
          b(x, 1.87, 3.062, 3.721, trim, 0.227, 0.181)
          p(x, 1.671, 2.354, 3.176, 0x2e2927, 0.244)
          b(x, 3.31, 2.488, 0.143, 0x275038, 0.343, 0.217)
          for (const side of [-1, 1]) {
            const a = x + side * 1.322
            b(a, 1.755, 0.294, 3.278, trim, 0.429, 0.331)
            b(a, 0.328, 0.327, 0.456, 0x615751, 0.482, 0.329)
            b(a, 3.373, 0.42, 0.083, trim, 0.458, 0.222)
          }
          // Two open door leaves with a green half-wall behind the threshold.
          quad(
            [-x + 0.692, 0.203, 0.249],
            [-x + 1.168, 0.171, 0.426],
            [-x + 1.168, 3.201, 0.426],
            [-x + 0.692, 2.833, 0.249],
            0x624131,
          )
          p(x - 0.221, 1.389, 1.256, 2.277, 0x42645b, 0.257)
          p(x - 0.221, 1.163, 1.211, 1.847, 0x25473e, 0.269)
          for (let j = 0; j < 3; j++) p(x - 0.221, 2.142 + j * 0.111, 1.197, 0.054, 0x587670, 0.281)
          door(x + 0.918, 0.524, 2.973, 0x603c2e, false, 0.317)
          for (let j = 0; j < 2; j++)
            b(x, 0.164 + j * 0.105, 2.592, 0.122, 0x908675, 0.739 - j * 0.191, 0.554 - j * 0.193)
          b(x + 1.883, 2.008, 0.796, 0.87, 0xdacaa4, 0.278, 0.19)
          p(x + 1.883, 2.01, 0.712, 0.802, 0x385981, 0.287)
          for (let j = 0; j < 4; j++) p(x + 1.883, 1.727 + j * 0.114, 0.59, 0.036, trim, 0.293)
          const a = x - 1.373
          b(a, 4.502, 0.185, 3.141, 0x38604e, 1.272, 1.108)
          for (const side of [-1, 1])
            for (const [j, ch] of [...'FELCC'].entries()) {
              const y = 5.722 - j * 0.605
              b(a + side * 0.097, y, 0.016, 0.571, 0xe8e3d3, 1.236, 1.013)
              stencil(
                quad,
                ch,
                0.594,
                0.428,
                (u, v) => [-a + 0.115 * side, y + v, 0.726 + u * side],
                0x24513e,
              )
            }
        } else {
          b(x, 1.921, 2.335, 3.741, trim, 0.188, 0.127)
          b(x, 1.621, 1.785, 2.856, 0xa49781, 0.212)
          p(x, 1.602, 1.674, 2.834, metal, 0.221)
          p(x, 2.069, 1.61, 1.76, 0x393b37, 0.228)
          p(x + 0.438, 2.134, 0.679, 1.525, 0x565755, 0.231)
          for (let k = -3; k <= 3; k++) p(x + 0.204 * k, 0.698, 0.154, 0.779, 0xb9b4ab, 0.24)
          bars(x, 2.029, 1.664, 1.837, metal, 0.263, 12, 4)
          b(x, 1.62, 0.067, 2.854, metal, 0.288, 0.046)
          for (let a of [-0.939, 0.939]) b(x + a, 1.452, 0.103, 2.957, trim, 0.311, 0.184)
          wear(x, 0.155, 1.638, 0.344, 0x8f7d68, 0.297, 18)
          b(x, 0.141, 1.936, 0.07, 0x877b6e, 0.521, 0.402)
        }
      }
      const a = first ? s - 0.345 : -s + 0.322
      pipe(a, H - 0.097, 0x52463a, 0.4)
      b(a, 4.005, 0.216, 0.312, 0x958980, 0.454, 0.193)
      if (first) pipe(-s + 1.021, H + 0.323, 0x843728, 0.923)
      return
    }
    if (id === 'policeSide') {
      door(-2.47, 2.78, 2.924, 0xb4aea0)
      p(-2.474, 3.261, 2.189, 0.246, 0x3f5740)
      b(-s + 1.672, 6.086, 3.334, 2.568, 0xd1c2a9, 0.78, 0.836)
      for (let i = 0; i < 3; i++) {
        const a = -s + 0.522 + 1.133 * i
        p(a, 6.586, 0.365, 0.105, dark, 0.791)
        box(-a, 4.549, 0.42, 0.087, 0.079, 0.974, trim, -0.778)
      }
      wear(-s + 1.512, 1.317, 2.544, 0.516, 0xc6bba4, 0.137, 37)
      return
    }
    if (id === 'bars' || id === 'command') {
      // Zócalo revestido en ladrillo/piedra cálida y bandera tricolor en la fachada policial oeste.
      band(0.58, 1.12, 0xb88b62, 0.205)
      if (id === 'bars') tricolor(1.8, 3.45, 0.42)
    }
    if (id === 'bars') {
      b(-s + 0.713, 6.09, 1.426, 2.581, 0xd1c2a9, 0.78, 0.823)
      p(-s + 0.716, 6.596, 0.361, 0.098, dark, 0.802)
      box(s - 0.728, 4.558, 0.408, 0.083, 0.081, 0.91, trim, -0.769)
    }
    const bays =
      id === 'command'
        ? [-4.409, -1.322, 3.524]
        : id === 'bars'
          ? [-3.392, -0.235, 2.863]
          : [-4.299, -1.399, 1.515, 4.383]
    for (const [k, x] of bays.entries()) {
      const h = 2.607,
        closed = id === 'niche' || (id === 'command' && k === 0),
        side = id === 'bars'
      if (id === 'command' && k === 2) {
        b(x, 2.717, 3.24, 5.416, police, 0.214)
        p(x, 1.411, 2.212, 2.577, 0x342f29, 0.246)
        p(x + 0.429, 1.498, 1.227, 2.171, 0x706d65, 0.259)
        p(x + 0.264, 1.349, 0.542, 1.672, 0x24282b, 0.27)
        door(x - 0.758, 0.535, 2.249, 0x432e26, false, 0.298)
        lunette(x, 2.659, 2.261, 0.864, trim, 0.273)
        arch(x, 2.654, 1.109, 0.834, 0.245, trim, 0.442)
        for (const dir of [-1, 1]) {
          b(x + 1.398 * dir, 2.417, 0.474, 4.823, trim, 0.398, 0.314)
          b(x + 1.406 * dir, 2.583, 0.602, 0.124, trim, 0.461, 0.321)
          p(x + 1.395 * dir, 3.362, 0.063, 2.564, police, 0.409)
          for (let j = 0; j < 4; j++)
            b(
              x + 1.406 * dir,
              2.44 + j * 0.068,
              0.574 + j * 0.023,
              0.047,
              0xe3d4b6,
              0.423 + j * 0.026,
              0.308,
            )
        }
        for (const [j, y] of [4.774, 4.903, 5.039].entries())
          b(x, y, 3.552 + j * 0.167, 0.138, trim, 0.472 + j * 0.067, 0.479)
        b(x, 3.554, 0.28, 0.435, trim, 0.499, 0.24)
        b(x, 2.641, 0.244, 0.107, 0x34404b, 0.416, 0.083)
        b(x, 0.163, 2.324, 0.123, stone, 0.637, 0.582)
        for (let i = 0; i < 7; i++) {
          const y = 5.383 - i * 0.389
          b(x - 0.958, y, 0.104, 0.38, 0xe0d8c7, 1.088, 0.919)
          for (let dir of [-1, 1])
            stencil(
              quad,
              'POLICIA'[i],
              0.449,
              0.29,
              (u, v) => [-x + 0.958 + dir * 0.062, y + v, 0.635 + u * dir],
              dark,
            )
        }
        continue
      }
      const base = side ? 1.039 : 0.144

      if (closed) {
        p(x, (h + base) / 2, 1.398, h - base, trim, 0.119)
        lunette(x, h, 1.398, 0.849, trim, 0.119)
        arch(x, h, 0.697, 0.848, 0.095, police, 0.284, 0.116)
        wear(x, 0.343, 1.257, 0.866, 0xc5b496, 0.145, 14)
        for (const dir of [-1, 1])
          b(x + 0.724 * dir, (h + base) / 2, 0.071, h - base, police, 0.236)
      } else {
        b(x, (h + base) / 2, 1.761, h - base, trim, 0.224)
        p(x, (h + base) / 2, 1.244, h - base, glass, 0.241)
        lunette(x, h, 1.243, 0.673, side ? trim : 0x504337, 0.242)
        arch(x, h, 0.621, 0.673, 0.243, trim, 0.255)
        for (let sign of [-1, 1])
          b(x + 0.759 * sign, (base + h) / 2, 0.226, h - base, trim, 0.302, 0.164)
        if (!side) {
          for (let j = 0; j < 9; j++) {
            const t = ((j + 0.5) * Math.PI) / 9
            const X = -x + 0.62 * Math.cos(t),
              Y = h + 0.657 * Math.sin(t)
            quad([-x, h, 0.27], [X, Y, 0.27], [X + 0.024, Y, 0.27], [-x + 0.021, h, 0.27], metal)
            const pt = (i, g) => [
              -x + 0.416 * Math.cos(t) + Math.cos((i * Math.PI) / 6) * g,
              h + 0.425 * Math.sin(t) + Math.sin((i * Math.PI) / 6) * g,
              0.279,
            ]
            for (let i = 0; i < 12; i++)
              quad(pt(i, 0.075), pt(i + 1, 0.075), pt(i + 1, 0.088), pt(i, 0.088), metal)
          }
          p(x, 0.672, 1.238, 1.057, 0xc1bcb4, 0.249)
        }
        bars(x, (h + base) / 2, 1.244, h - base, metal, 0.277, side ? 5 : 11, side ? 12 : 6)
        if (!side) {
          for (let k = -3; k <= 3; k++) p(x + k * 0.154, 0.687, 0.121, 0.873, 0xaba998, 0.27)
          b(x, 1.413, 0.051, 2.435, 0xd3cec2, 0.325, 0.053)
        } else
          for (let k = 0; k < 12; k++)
            b(x, base + 0.071 + k * 0.127, 1.232, 0.031, metal, 0.321, 0.052)
        b(x, h, 1.266, 0.073, metal, 0.302, 0.061)
        b(x, base, 1.407, 0.096, trim, 0.311, 0.245)
      }
    }
    return
  }
  if (id === 'boutique') {
    cable(4.312, 0.242, 0.375, 4)
    pipe(-s + 0.047, 8.128)
    pipe(s - 0.095, 8.171)
    bolivarTree(quad, 3.576, 1.387, 774)
    bolivarTree(quad, -2.813, 1.372, 981)
    band(7.715, 0.227, 0xddd6c5, 0.411)
    band(7.959, 0.106, 0xf6ecde, 0.498)
    for (let i = 0; i < 19; i++) b((i - 9) * 0.627, 7.608, 0.127, 0.346, white, 0.329, 0.227)
    const x = -3.763
    opening(x, 5.912, 2.303, 1.43, 4, 0x747672)
    p(x, 1.884, 1.393, 2.386, 0x4e2a24, 0.141)
    lunette(x, 3.077, 1.397, 0.64, 0x341f1c, 0.145)
    arch(x, 3.077, 0.703, 0.64, 0.127, white, 0.27, 0.142)
    for (let j = 0; j < 5; j++)
      b(x, 0.164 + j * 0.127, 1.438, 0.136, 0xbb785b, 0.682 - 0.1 * j, 0.61 - 0.1 * j)
    for (const x of [-0.48, 1.782]) opening(x, 5.973, 1.987, 1.426, 4, 0xa09e92)
    for (const x of [-1.836, 2.896]) {
      p(x, 1.863, 0.641, 2.298, 0x30201c, 0.146)
      lunette(x, 3.004, 0.647, 0.311, 0x30201c, 0.148)
    }
    for (const y of [1.024, 2.837]) {
      b(0.519, y, 2.295, 1.283, 0x352f29)
      p(0.519, y, 2.187, 1.15, 0x452d32, 0.24)
      for (let k = 0; k < 4; k++) {
        const a = -0.293 + k * 0.526
        p(a, y - 0.117, 0.368, 0.574, [0x954450, 0x868f9e, 0x314563, 0xbd9d99][k], 0.252)
        p(a, y + 0.198, 0.228, 0.167, 0xd2aea1, 0.256)
      }
    }

    // Clothes displayed on both shelves, with a central magenta fascia.
    for (let i = 0; i < 5; i++) {
      const x = -0.376 + i * 0.445,
        shade = [0xb35371, 0x3c5990, 0xb59b8c, 0xc3797b, 0x477a8c][i]
      for (let y of [0.956, 2.683]) {
        const pt = (u, v) => [-x - u, y + v, 0.279]
        quad(pt(-0.159, 0.322), pt(0.159, 0.322), pt(0.111, -0.047), pt(-0.111, -0.047), shade)
        quad(pt(-0.111, -0.044), pt(0.111, -0.044), pt(0.189, -0.376), pt(-0.189, -0.376), shade)
        p(x, y - 0.039, 0.238, 0.039, white, 0.285)
        p(x, y + 0.346, 0.103, 0.172, 0xdabb9d, 0.288)
      }
    }
    label(0.521, 3.369, 2.182, 0.393, 'BOUTIQUE', 0x743349, white, 0.372)
    for (const x of [-0.618, 0.523, 1.666]) b(x, 1.95, 0.048, 3.185, 0x6c5648, 0.332, 0.162)
    for (const y of [0.377, 1.729, 2.178]) b(0.519, y, 2.339, 0.087, 0x635048, 0.339, 0.227)
    door(4.482, 1.137, 2.736, brown, true)
    stallfront(5.33, s, 'VIVA', 0x95ae37)
    return
  }
  function stallfront(a, end, title, c) {
    const x = (end + a) / 2,
      W = end - a
    b(x, 1.827, W, 3.494, c, 0.178)
    p(x, 2.229, W * 0.89, 1.873, 0x35363b, 0.215)
    for (let j = 0; j < 5; j++)
      for (let k = 0; k < 4; k++)
        p(
          a + W * (0.131 + 0.181 * j),
          1.491 + k * 0.302,
          W * 0.143,
          0.242,
          [0xb47c45, 0x3b559a, 0x90a956, 0xb3ab86, 0xe1c498][(j + k * 3) % 5],
          0.233,
        )
    if (W > 1.1) {
      label(x, 2.935, W * 0.856, 0.552, title, white, c)
      for (let k = 0; k < 6; k++) {
        const col = [0x9a5d4b, 0xe3d579, 0xc36c55, 0x6d7591, 0xe8daa7, 0xdcad7b][k]
        p(x + W * (k - 2.5) * 0.128, 1.887, W * 0.111, 0.173, col, 0.243)
      }
      for (let side of [-1, 1]) b(x + side * W * 0.457, 1.989, 0.091, 2.477, 0xd0c5b8, 0.311, 0.174)
    }
    b(x, 1.334, W * 0.931, 0.118, white, 0.443, 0.273)
  }
  if (id === 'viva' || id === 'porvenir') {
    cable(4.182, 0.336, 0.734, 5)
    cable(5.146, 0.263, 0.774, 2)
    cable(6.967, 0.274, 0.281)
    pipe(s - 0.246, 7.277, 0x785443)
    const a = id === 'viva' ? 0.145 : -s,
      W = s - a
    if (a > 0) {
      tricolor(-3.212, 5.133, 1.029)
      b(-3.212, 3.737, 0.067, 0.06, brown, 1.021, 1.021)
      for (let j = 0; j < 21; j++) p(-s + 0.181 + 0.286 * j, 5.476, 0.027, 1.824, white, 0.276)
      stallfront(-s, -2.198, 'VIVA', 0x97b640)
      stallfront(-2.197, a, 'TIGO', blue)
      door(-0.963, 1.174, 2.65, 0x734637, true, 0.323)
      opening((a - s) / 2, 5.584, a + s - 0.464, 1.984, 8, brown, 0x979481)
      b((a - s) / 2, 3.433, a + s, 0.169, peach, 0.613, 0.621)
      b((a - s) / 2, 6.756, a + s, 0.132, peach, 0.476, 0.481)
    }
    b(a + W / 2, 5.279, W, 4.093, 0xd79a92, 0.143)
    b(a + W / 2, 1.702, W, 3.321, 0x827b71, 0.182)
    const n = Math.floor(W / 0.436)
    for (let i = 0; i < 11; i++)
      for (let j = 0; j < n; j++)
        p(
          a + ((j + 0.5) * W) / n,
          0.248 + i * 0.296,
          W / n - 0.014,
          0.281,
          [0xadaca4, 0xa4a49c, 0xa9a7a1][Math.floor(r() * 3)],
          0.195,
        )
    b(a + W / 2, 3.404, W, 0.227, 0xd4c391, 0.552, 0.558)
    const xs = a > 0 ? [2.595] : [-4.487, 0.394, 4.461]
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i],
        W = i === 2 ? 1.67 : 2.384
      opening(x, 5.227, W, 1.633, 4, 0xd5d1b9, 0x5a747a)
      b(x, 6.106, W + 0.158, 0.26, 0xdcc582, 0.324)
      b(x, 3.998, W + 0.133, 0.855, 0xc7b5a6, 0.275)
      for (let k = 0; k < 9; k++)
        for (let j = 0; j < 8; j++)
          p(
            x + W * ((j + 0.5) / 8 - 0.5),
            3.648 + k * 0.089,
            W / 8 - 0.019,
            0.076,
            k % 2 ? 0xa56357 : 0xb2776c,
            0.28,
          )
      if (i === 1) {
        b(x, 1.562, 2.516, 2.879, iron, 0.224)
        for (let k = 0; k < 32; k++) p(x, 0.23 + 0.086 * k, 2.425, 0.06, 0x706d69, 0.241)
      } else {
        b(x, 1.693, W, 3.014, 0x241f1b, 0.261)
        if (i === 2) door(x - 0.267, 1.066, 2.804)
        else {
          p(x - 0.703, 1.571, 0.513, 2.699, 0x5d4137, 0.275)
          p(x + 0.216, 1.812, 1.296, 2.239, 0x725548, 0.269)
          p(x + 0.267, 1.68, 1.151, 1.441, 0x3e3731, 0.274)
          for (let k = 0; k < 6; k++) p(x + 0.241, 1.412 + k * 0.163, 1.014, 0.038, 0xb28a5e, 0.282)
          b(x + 0.345, 0.704, 1.464, 1.082, 0xba9978, 0.372, 0.124)
          b(x + 0.345, 1.214, 1.533, 0.099, 0xe0c7a4, 0.436, 0.189)
          p(x + 0.71, 0.703, 0.726, 1.056, 0x85735d, 0.279)
        }
      }
    }
    if (a > 0) {
      label(2.618, 3.098, 2.611, 0.816, 'HAIER', 0x9cb6ca, blue, 0.413)
      label(2.618, 2.746, 2.611, 0.215, 'PORVENIR', blue, white, 0.424)
    } else {
      flag(-5.36, 4.821, 1.588, 0.749, 0x362822, 'WESTERN UNION', 0xecc344)
      for (const y of [4.514, 5.121]) b(-5.361, y, 0.115, 0.025, 0xe1b53d, 1.758, 1.552)
      b(-5.361, 4.402, 0.054, 1.883, iron, 0.454, 0.298)
      for (let i = 0; i < 7; i++)
        stroke(-1.832, 5.964, 1.411, 5.983 + i * 0.053, 0.017, iron, 0.476)
      for (const x of [2.67, 3.74]) label(x, 2.486, 0.527, 0.659, 'DOLU', white, 0xa63931)
    }
    return
  }
  if (id === 'ibex') {
    roof(H + 0.117, 0x739190)
    cable(3.621, 0.296, 0.788, 4)
    pipe(-s + 1.537, 3.759, 0x464841)
    pipe(0.528, 3.789, 0x8c9491)
    for (let i = 0; i < 4; i++) {
      const h = 4.628 - 0.892 * i
      stroke(-s, h + 1.213, s, h, 0.018, 0x433834, 0.973)
    }
    for (let i = 0; i < 2; i++) {
      const a = i ? s : -s
      quad(
        [a, 3.811, -0.017],
        [a, 3.811, -6.916],
        [a, 5.535, -6.916],
        [a, 5.247, -0.017],
        i ? 0x765438 : 0x855c4b,
      )
      for (let j = 0; j < 23; j++) {
        const d = -0.058 - j * 0.277
        const y = 4.132 + r() * 0.937
        quad([a, y, d], [a, y, d - 0.261], [a, y + 0.083, d - 0.261], [a, y + 0.083, d], 0x987456)
      }
    }
    b(-3.291, 1.567, 2.176, 2.798, 0x704936)
    opening(-3.268, 2.199, 1.851, 1.336, 3, 0x6a462e, 0x39363b)
    label(-5.068, 2.414, 1.731, 1.026, 'IBEX', 0xb77868, white)
    door(2.591, 1.219, 2.364, 0x6d4733)
    b(2.577, 2.611, 1.308, 0.419, brown, 0.172)

    label(-5.076, 2.171, 1.628, 0.234, 'ENCOMIENDAS', 0xb77868, white, 0.397)
    const at = (i, r, dx) => [
      0.296 + dx,
      2.858 + r * Math.cos((i * Math.PI) / 12),
      0.864 + r * Math.sin((i * Math.PI) / 12),
    ]
    for (let i = 0; i < 24; i++) {
      quad(
        at(i, 0.461, -0.082),
        at(i + 1, 0.461, -0.082),
        at(i + 1, 0.461, 0.082),
        at(i, 0.461, 0.082),
        0x3f625f,
      )
      for (const side of [-1, 1])
        quad(
          at(i, 0.461, side * 0.082),
          at(i + 1, 0.461, side * 0.082),
          at(i + 1, 0, side * 0.082),
          at(i, 0, side * 0.082),
          0xe7d8aa,
        )
    }
    for (let side of [-1, 1])
      for (const [i, t] of ['ENCOMIENDAS', 'GIROS'].entries())
        stencil(
          quad,
          t,
          i ? 0.41 : 0.712,
          0.105,
          (u, v) => [0.296 + side * 0.093, 3.012 - i * 0.313 + v, 0.864 + side * u],
          0x41675e,
        )
    b(-0.295, 2.856, 0.137, 0.075, iron, 0.457, 0.37)
    pebbles(0, 0.991, L, 1.612, 0xbba996, 0.165)
    return
  }
  if (id.startsWith('maukas')) {
    cable(3.732, 0.295, 0.486, 4)
    cable(4.856, 0.233, 0.398, 2)
    b(s - 0.267, 3.715, 0.139, 0.152, iron, 0.524, 0.488)
    const side = id.endsWith('Side'),
      panel = 0xa9695d
    band(4.529, 1.597, 0xcf8f80)
    band(5.247, 0.071, 0x874c43, 0.384)
    band(3.771, 0.062, 0xe9c9b6, 0.357)
    band(0.416, 0.62, panel)
    band(3.644, 0.131, white, 0.331)
    for (const k of [1.263, 2.297, 3.333]) band(k, 0.028, panel, 0.183)
    const doors = side
      ? [-4.546, 1.613]
      : id === 'maukas'
        ? [-4.814, -1.708, 3.777]
        : [-3.934, -0.208, 4.061]
    for (const [i, x] of doors.entries()) {
      const height = side && i === 0 ? 1.521 : 2.855,
        base = side && i === 0 ? 0.913 : 0.142
      b(x, base + height / 2, 1.956, height + 0.36, panel, 0.258, 0.251)
      if (side && i === 0) {
        p(x, 1.72, 1.704, 1.383, brown, 0.279)
        for (let j = 0; j < 4; j++) p(x + (j - 1.5) * 0.416, 1.719, 0.351, 1.277, 0x784039, 0.286)
      } else {
        door(x, 1.474, 2.615, 0x6f382e, i !== 1 || id === 'maukas', 0.308)
        p(x, 2.931, 1.466, 0.308, dark, 0.314)
        for (let j = 0; j < 6; j++) p(x + 0.239 * (j - 2.5), 2.941, 0.028, 0.311, brown, 0.322)
      }
    }
    if (id === 'maukas') {
      // Letrero vertical BIO FARMA verde/azul visible en Bolívar hacia Washington en 2022.
      const bx = 3.25
      b(bx, 3.65, 0.16, 2.85, 0x268b4d, 0.92, 0.78)
      b(bx, 4.68, 0.17, 0.82, 0x1673b8, 0.92, 0.78)
      for (const side of [-1, 1]) {
        for (const [j, ch] of [...'BIOFARMA'].entries())
          stencil(
            quad,
            ch,
            0.34,
            0.24,
            (u, v) => [-bx + 0.095 * side, 4.92 - j * 0.33 + v, 0.92 + u * side],
            white,
          )
      }
      flag(1.974, 3.196, 0.887, 1.123, 0x22201e, 'MAUKAS', 0xd3a774)
      for (const a of [-1, 1])
        stencil(
          quad,
          'BODEGA',
          0.634,
          0.112,
          (u, v) => [-1.974 + 0.064 * a, 2.91 + v, 0.611 + u * a],
          0xdcbea9,
        )
    }
    if (id === 'maukasB') {
      pipe(s - 0.237, H - 0.071, 0x655944)
      const a = -0.269
      b(a, 4.474, 0.237, 0.213, 0x734338, 0.291, 0.109)
      for (let j = 0; j < 5; j++) p(a, 4.408 + j * 0.031, 0.207, 0.013, 0x413233, 0.297)
      for (let j = 0; j < 6; j++)
        stroke(-s, 4.331 + j * 0.123, s, 3.719 + j * 0.031, 0.012, 0x373432, 0.663)
      b(1.551, 1.732, 0.504, 0.418, iron)
      bars(1.551, 1.737, 0.474, 0.388, 0x9e9289, 0.252, 5, 5)
    }
    return
  }

  const cream = 0xe7e1ce
  if (id === 'mustard' || id === 'mustardEast') {
    const east = id === 'mustardEast'
    band(6.994, 0.096, 0x8f4637, 0.249)
    band(0.249, 0.273, 0x944e42, 0.133)
    cable(6.47, 0.342, 0.378, 3)
    pipe(s - 0.116, 6.989, 0x746659, 0.272)
    const windows = east ? [-2.19, 0.047, 2.109] : [-1.324, 1.34]
    for (let x of windows) {
      opening(x, 5.347, 1.054, 1.131, 2, 0x6e3c2d, 0x434754, 0.155)
      b(x, 4.709, 1.347, 0.127, 0x8e4a3b, 0.364, 0.289)
      if (east && x > 2) {
        door(x, 1.163, 2.641, 0x763e2d)
        bars(x, 1.478, 1.272, 2.704, 0x39383a, 0.345, 8, 1)
        for (let j = 0; j < 8; j++)
          stroke(x - 0.573 + j * 0.139, 1.968, x - 0.386 + j * 0.139, 2.479, 0.021, iron, 0.358)
        continue
      }
      if (!east && x < 0) {
        door(x, 1.273, 2.752, 0x594b36)
        p(x, 1.508, 1.129, 2.671, 0x756545, 0.304)
        b(x + 0.977, 1.936, 0.453, 0.583, iron, 0.263, 0.232)
        p(x + 0.978, 1.933, 0.299, 0.395, dark, 0.268)
        continue
      }
      opening(x, 1.939, 1.261, 1.383, 2, 0x604437, 0x4d5146, 0.188)
      b(x, 1.183, 1.638, 0.081, 0x924230, 0.339, 0.321)
      for (let j = -2; j < 6; j++)
        for (let dir of [-1, 1]) {
          const k = j < 0 ? -0.573 : -0.574 + j * 0.216,
            top = j < 0 ? 1.52 : 1.342
          const off = dir > 0 ? 0 : 0.317
          stroke(x + k + off, top, x + k + 0.317 - off, top + 0.621, 0.02, iron, 0.262)
          stroke(x + k + off, top + 0.621, x + k + 0.317 - off, top + 1.181, 0.02, iron, 0.262)
        }
    }
    if (east) {
      b(-1.121, 3.708, 4.037, 1.402, 0xa3332d, 0.277, 0.175)
      for (let i = 0; i < 2; i++) {
        const text = i ? 'SINDICAL' : 'INDEPENDENCIA'
        stencil(
          quad,
          text,
          2.591 - i * 0.578,
          0.267,
          (u, v) => [0.896 - u, 3.896 - 0.372 * i + v, 0.287],
          white,
        )
      }
      lunette(-2.617, 3.685, 0.846, 0.415, white, 0.285)
      p(-2.617, 3.505, 0.833, 0.361, white, 0.29)
      for (let j = 0; j < 7; j++)
        stroke(-2.974 + j * 0.081, 3.492, -2.844 + j * 0.079, 3.837, 0.021, 0x73583c, 0.293)
    }
    return
  }
  if (id.startsWith('academia')) {
    const side = id === 'academiaSide',
      corner = id === 'academia'

    band(0.891, 0.707, 0xc67a42, 0.126)
    cable(6.744, 0.319, 0.396, 3)
    cable(3.774, 0.135, 0.416)
    if (side) bolivarTree(quad, -0.593, 1.226, 454)
    const col = (x, y, h, r, d, c) => {
      for (let k = 0; k < 10; k++) {
        const at = (i, g, a) => [
          -x + g * Math.cos((i * Math.PI) / 10),
          a,
          d + g * Math.sin((i * Math.PI) / 10),
        ]
        quad(
          at(k, r, y),
          at(k + 1, r, y),
          at(k + 1, r * 0.903, y + h),
          at(k, r * 0.903, y + h),
          k < 5 ? c : 0xd6cbb8,
        )
      }
      for (const h0 of [0, h - 0.195, h - 0.079])
        b(x, y + h0, r * 2.626, 0.128, c, d + r * 1.128, r * 2.087)
    }
    const pediment = (x, y, W, h = 0.383) => {
      for (const e of [-1, 1]) {
        const side = x + W * 0.5 * e
        quad(
          [-side, y, 0.331],
          [-x, y + h, 0.331],
          [-x, y + h + 0.104, 0.331],
          [-side, y + 0.104, 0.331],
          cream,
        )
        quad([-side, y, 0.33], [-x, y + h, 0.33], [-x, y + h, 0.091], [-side, y, 0.091], 0x9a8c75)
        quad(
          [-side, y + 0.104, 0.331],
          [-x, y + h + 0.104, 0.331],
          [-x, y + h + 0.104, 0.09],
          [-side, y + 0.104, 0.09],
          cream,
        )
      }
      b(x, y, W, 0.09, cream, 0.351, 0.286)
    }
    for (const y of [3.442, 6.992, 10.421]) {
      band(y, 0.097, cream, 0.351)
      band(y + 0.089, 0.052, 0xbca993, 0.311)
      band(y + 0.161, 0.129, cream, 0.419)
    }
    band(0.383, 0.519, 0x796b5b)
    const xs = corner
      ? [-6.298, -3.307, -0.262, 3.645, 6.518]
      : side
        ? [-4.58, -1.471, 1.518, 4.846]
        : [-1.449, 1.591]
    for (const [i, x] of xs.entries()) {
      if (i < xs.length - 1) col((x + xs[i + 1]) * 0.5, 0.641, 9.715, 0.107, 0.154, cream)
      for (let row = 0; row < 3; row++) {
        const y = 1.794 + row * 3.49
        if (corner && i === 3 && row === 0) {
          door(x, 1.389, 2.603, 0xa06c3d)
          for (let j = 0; j < 3; j++)
            b(x, 0.169 + j * 0.111, 1.918, 0.112, 0x847365, 0.767 - 0.15 * j, 0.681 - 0.16 * j)
          b(x, 2.473, 1.453, 0.113, brown, 0.31, 0.172)
          for (let j = 0; j < 3; j++)
            b(x, 2.71 + j * 0.072, 2.242 + j * 0.127, 0.058, cream, 0.487 + j * 0.037, 0.451)
          for (const dir of [-1, 1]) {
            col(x + 0.951 * dir, 0.156, 2.549, 0.159, 0.258, cream)
            b(x + 0.951 * dir, 2.62, 0.491, 0.238, cream, 0.486, 0.471)
            for (const side of [-1, 1])
              for (let j = 0; j < 16; j++) {
                const pt = (k) => [
                  x + 0.951 * dir + side * (0.133 + (0.109 * Math.cos(k * 0.61) * k) / 16),
                  2.504 + (0.112 * Math.sin(k * 0.61) * k) / 16,
                ]
                stroke(...pt(j), ...pt(j + 1), 0.025, 0xf1e6d3, 0.514)
              }
            for (let k = 0; k < 4; k++)
              b(
                x + 0.951 * dir,
                0.173 + k * 0.069,
                0.498 - 0.031 * k,
                0.057,
                cream,
                0.501 - k * 0.014,
                0.483,
              )
          }
          pediment(x, 2.806, 2.541, 0.463)
          label(x + 1.521, 2.292, 0.568, 0.177, 'BOLIVAR', 0x263a4b, white)
          continue
        }
        const W = row === 0 ? 1.34 : row === 1 ? 1.439 : 1.267
        b(x, y, W + 0.364, 1.972, cream, 0.173, 0.164)
        opening(x, y, W, 1.676, 2, 0x5c3527, 0x655855, 0.247)
        for (const h of [-0.263, 0.267]) p(x, y + h, W, 0.062, 0x52291b, 0.277)
        for (const d of [-1, 1]) b(x + d * (W * 0.5 + 0.106), y, 0.147, 1.833, cream, 0.314, 0.131)
        b(x, y - 0.929, W + 0.539, 0.149, cream, 0.385, 0.383)
        if (!row) bars(x, y, W, 1.672, 0x593a32, 0.304, 7, 11)
        if (!row && !side) {
          pediment(x, y + 0.947, W + 0.546, 0.294)
          pediment(x, y + 1.009, W + 0.414, 0.292)
        }
        for (const side of [-1, 1]) {
          b(x + side * (W * 0.5 + 0.103), y - 0.823, 0.193, 0.27, cream, 0.327, 0.106)
          b(x + side * (W * 0.5 + 0.103), y + 0.79, 0.193, 0.219, cream, 0.327, 0.106)
        }
      }
    }
    if (corner) {
      // Cuerpo curvo en la esquina. El vano de madera, sus balaustres
      // y el vuelo de ambos balcones giran alrededor del mismo centro.
      const at = (j, y, d) => [
        -s - d * Math.sin((j * Math.PI) / 36),
        y,
        d * Math.cos((j * Math.PI) / 36),
      ]
      const strip = (i, k, y, h, d, c) =>
        quad(at(i, y, d), at(k, y, d), at(k, y + h, d), at(i, y + h, d), c)
      const wrap = (y, h, d, c) => {
        for (const j of [0, 18])
          quad(at(j, y, d), at(j, y + h, d), at(j, y + h, -0.06), at(j, y, -0.06), c)
        for (let j = 0; j < 18; j++) {
          strip(j, j + 1, y, h, d, c)
          for (const t of [y, y + h])
            quad(at(j, t, d), at(j + 1, t, d), at(j + 1, t, 0.053), at(j, t, 0.053), c)
        }
      }

      wrap(0.136, H - 0.158, 0.822, color)
      for (let j = 0; j < 3; j++) wrap(0.126 + 0.088 * j, 0.099, 1.381 - 0.182 * j, stone)
      for (let j = 0; j < 4; j++) wrap(3.083 + j * 0.079, 0.072, 1.016 + j * 0.063, cream)
      pipe(s - 0.319, 10.293, 0xd0c8b9, 0.389)
      for (let k = 0; k < 3; k++)
        stroke(s - 0.863, 4.411 + k * 0.066, s, 5.331 + k * 0.074, 0.036, 0x443638, 0.449)
      for (const a of [0, 18]) {
        const [x, , z] = at(a, 0, 0.799)
        col(-x, 0.234, 2.931, 0.136, z, cream)
        box(x, 6.873, z, 0.111, 6.843, 0.116, cream)
        for (const y of [4.423, 7.966]) {
          const [u, , t] = at(a, 0, 1.067)
          box(u, y, t, a ? 0.59 : 0.105, 0.123, a ? 0.105 : 0.59, cream)
          box(u, y - 0.429, t, 0.083, 0.83, 0.083, cream)
        }
      }
      for (let i = 0; i < 14; i++)
        strip(i + 2, i + 3, 0.256, 2.584, 0.845, i % 3 === 1 ? 0x95704a : 0x704329)
      for (let i = 0; i < 5; i++)
        for (let k = 0; k < 4; k++)
          strip(2.11 + k * 3.42, 5.131 + k * 3.42, 1.669 + i * 0.219, 0.164, 0.853, 0x413c35)
      for (let j = 0; j < 4; j++) wrap(3.056 + j * 0.071, 0.046, 0.899 + j * 0.043, cream)
      for (const y of [3.46, 6.992]) {
        wrap(y - 0.141, 0.267, 1.375, color)
        wrap(y, 0.142, 1.416, cream)
        for (let j = 0; j < 18; j++)
          strip(j, j + 1, y + 0.196, 2.497, 0.853, j % 3 === 0 ? 0x663c2d : 0x474749)
        for (const y0 of [0.911, 1.617, 2.24]) wrap(y + y0, 0.073, 0.914, 0x623429)
        for (let i = 0; i <= 10; i++) {
          const [x, , z] = at(i * 1.8, 0, 1.309)
          box(x, y + 0.524, z, 0.085, 0.837, 0.085, cream)
          for (const [a, g] of [
            [0.204, 0.146],
            [0.393, 0.135],
            [0.493, 0.118],
            [0.826, 0.112],
          ])
            box(x, y + a, z, g, 0.093, g, cream)
        }
        wrap(y + 0.971, 0.144, 1.433, cream)
        wrap(y + 2.691, 0.149, 0.994, cream)
      }
      wrap(H - 0.291, 0.241, 1.148, cream)
    }
    return
  }
  if (id.startsWith('zinc')) {
    cable(3.368, 0.156, 0.437, 3)
    pipe(-s + 0.103, H - 0.138)
    const side = id === 'zincSide',
      portal = id === 'zincB'
    band(0.898, 1.649, 0xc6b394, 0.176)
    roof(H + 0.198, portal ? 0xb77e73 : 0xbcb9ad, 1.315)
    for (const x of side ? [-3.461, 4.379] : portal ? [1.414] : [-3.117, 3.922]) {
      b(x, 1.981, 1.48, 2.124, 0x645348, 0.228)
      for (const a of [-1, 1]) {
        p(x + a * 0.348, 1.891, 0.651, 1.725, 0x797972, 0.243)
        p(x + a * 0.348, 2.967, 0.651, 0.416, 0x44342a, 0.241)
      }
      if (!side) bars(x, 1.94, 1.369, 1.791, 0x73777a, 0.31, 8, 3)
    }
    if (!portal) door(side ? -0.212 : 1.221, 1.33, 2.784, 0x8c8579)
    else {
      const x = -3.005
      door(x, 1.848, 2.683, 0x837e76)
      for (const e of [-1, 1]) {
        b(x + 1.033 * e, 1.461, 0.314, 2.873, 0xc6b9a2, 0.434, 0.437)
        for (const a of [2.433, 2.551, 2.622])
          b(x + 1.033 * e, a, 0.489, 0.087, cream, 0.491, 0.461)
      }
      lunette(x, 2.672, 1.716, 0.63, 0x736652, 0.292)
      arch(x, 2.629, 0.884, 0.72, 0.243, cream, 0.474)
      lunette(x, 3.523, 2.446, 1.049, stone, 0.342)
      arch(x, 3.56, 1.124, 1.006, 0.137, white, 0.743)
      arch(x, 3.61, 1.237, 1.121, 0.113, 0xa96442, 0.818, 0.193)
      for (let j = 0; j < 18; j++)
        b(
          x + 1.246 * Math.cos((j * Math.PI) / 17),
          3.63 + 1.153 * Math.sin((j * Math.PI) / 17),
          0.108,
          0.081,
          0xc67b55,
          0.881,
          0.898,
        )
    }
    return
  }
  if (id === 'cedar') {
    roof(H + 0.081, 0x918c85)
    cable(3.517, 0.311, 0.672, 3)
    pipe(-s + 0.191, H - 0.145)
    pipe(s - 0.346, H - 0.137)
    wear(-2.221, 0.512, 5.293, 1.221, 0xd4c9bb, 0.147)
    door(-0.91, 1.247, 2.491, 0xbe8b5d)
    door(4.121, 2.449, 2.717, 0x854635)
    opening(1.312, 1.738, 1.249, 1.548, 2, 0x5b3a25)
    for (const x of [-0.91, 1.312]) {
      b(x, 2.912, 1.367, 0.583, brown)
      for (let i = 0; i < 5; i++) p(x + (i - 2) * 0.266, 2.963, 0.232, 0.391, 0x31261e)
    }
    b(0.191, 1.913, 0.274, 0.324, iron, 0.263)
    pebbles(-3.387, 0.674, 3.694, 0.991, 0xa6978d, 0.16)
    return
  }
  if (id === 'redTile') {
    band(2.163, 4.103, 0xd98b87)
    for (let i = 0; i < 32; i++)
      for (let j = 0; j < 10; j++)
        p(
          L * ((i + 0.5) / 32 - 0.5),
          0.347 + j * 0.416,
          L / 32 - 0.014,
          0.403,
          j < 2 ? 0x252527 : [0x952f38, 0x9d3e42, 0xa03b3e][Math.floor(r() * 3)],
          0.244,
        )
    for (const x of [-5.103, -0.151, 4.312]) {
      door(x, 1.788, 2.86, 0x894738)
      opening(x, 5.685, 1.377, 2.407, 3, 0x508085)
      b(x, 4.459, 1.902, 0.129, iron, 0.697, 0.677)
      for (let i = -5; i <= 5; i++) b(x + i * 0.166, 4.926, 0.019, 0.938, iron, 0.658, 0.025)
      b(x, 5.387, 1.877, 0.047, iron, 0.663, 0.056)
    }
    cable(4.739, 0.427, 0.526, 4)
    label(-4.398, 3.328, 2.768, 1.143, 'L HEXAGONE', 0x172331, white)
    p(-4.398, 3.004, 2.413, 0.032, white, 0.388)
    for (const x of [-5.103, -0.151, 4.312]) {
      b(x, 6.956, 1.594, 0.159, 0xaea995, 0.261, 0.227)
      for (const sign of [-1, 1]) {
        b(x + sign * 0.752, 5.803, 0.106, 2.258, 0xaea793, 0.274, 0.157)
        box(-x + sign * 0.885, 5.368, 0.376, 0.044, 0.048, 0.519, iron)
      }
      for (let k = 0; k < 10; k++) {
        const a = x + (k - 4.5) * 0.167
        stroke(a, 4.709, a + 0.082, 4.831, 0.016, iron, 0.678)
        stroke(a + 0.082, 4.831, a + 0.157, 4.709, 0.016, iron, 0.678)
      }
    }
    for (const x of [-2.838, 1.778]) {
      box(s + 0.055, 5.776, x - 3.931, 0.127, 1.271, 1.066, 0x6f8584)
      for (let j = 0; j < 5; j++)
        box(s + 0.123, 5.768, x - 3.931 + (j - 2) * 0.216, 0.038, 1.222, 0.032, 0x434a49)
    }
    band(4.262, 0.14, iron, 0.346)
    return
  }
  if (id === 'music') {
    roof(H + 0.02, 0xb67253)
    cable(3.617, 0.411, 0.538, 2)
    pipe(s - 0.115, 4.056)
    for (let i = 0; i < 76; i++) {
      box(
        ((i - 37.5) * L) / 76,
        4.137,
        -0.396,
        0.131,
        0.11,
        2.299,
        i % 4 ? 0xab7956 : 0xcf9971,
        -0.216,
      )
    }
    wear(-2.452, 0.57, 7.157, 1.997, 0x9d7e62, 0.254, 116)
    b(s - 1.461, 1.681, 2.784, 3.201, 0xb38870)
    door(s - 1.326, 1.378, 2.487, 0x752d2d)
    for (let k = 0; k < 13; k++)
      box(
        -s + 2.543 - 0.186 * k,
        2.979,
        0.534,
        0.189,
        k % 2 ? 0.157 : 0.12,
        1.094,
        0x807972,
        -0.264,
      )
    flag(s - 0.313, 4.616, 2.612, 1.289, 0x7b211f, 'WM', white)
    door(0.794, 0.977, 2.491, 0x965831)
    b(-1.093, 1.48, 1.374, 2.789, 0x2d2d2d)
    for (let k = 0; k < 12; k++)
      for (const v of [-1, 1])
        quad(
          [1.723 - k * 0.109, 0.12, 0.266],
          [1.696 - k * 0.109, 0.12, 0.266],
          [1.696 - k * 0.109 + 0.224 * v, 2.851, 0.266],
          [1.723 - k * 0.109 + 0.224 * v, 2.851, 0.266],
          iron,
        )
    b(-3.807, 1.561, 2.51, 2.833, 0x4d8094)

    for (let j = 0; j < 2; j++) {
      const x = -4.434 + j * 1.235
      lunette(x, 2.186, 1.064, 0.572, white, 0.272)
      label(x, 2.17, 1.059, 0.522, 'PIL', white, blue, 0.288)
    }
    label(-3.813, 1.247, 2.103, 0.844, 'PIL', blue, white, 0.286)
    wear(-3.789, 0.622, 2.277, 1.671, 0xc19e79, 0.312, 113)
    pebbles(-3.697, 1.719, 6.64, 3.167, 0xb09b87, 0.315)
    return
  }
  if (['buildingA', 'buildingB', 'buildingC'].includes(id)) {
    const a = id === 'buildingA',
      n = id === 'buildingC' ? 4 : a ? 3 : 2
    const span = L / n
    cable(4.053, 0.193, 0.597, 2)
    if (a) {
      // Side elevation of the unfinished tower, seen from the WM sign.
      const x = s + 0.089
      box(x, 13.551, -3.693, 0.156, 24.269, 7.487, 0x969181)
      for (let j = 0; j < 7; j++) {
        const y = 1.814 + 3.604 * j
        box(x + 0.088, y + 1.559, -3.626, 0.082, 0.124, 7.011, 0xa9a396)
        for (let k = 0; k < 2; k++) {
          const z = -1.373 - k * 3.728
          box(x + 0.097, y + 0.325, z, 0.075, 1.284, 1.934, 0x4c443a)
          box(x + 0.129, y + 0.945, z, 0.061, 0.114, 1.971, 0xa69579)
          for (let i = 0; i < 3; i++)
            box(x + 0.13, y + 0.787, z + (i - 1) * 0.547, 0.059, 0.145, 0.062, 0x6f6357)
          if (!k)
            quad(
              [x + 0.146, y - 0.315, z - 0.963],
              [x + 0.146, y - 0.315, z + 0.966],
              [x + 0.146, y + 0.241, z + 0.966],
              [x + 0.146, y - 0.285, z - 0.963],
              0x716754,
            )
        }
      }
    }
    band(2.041, 3.843, 0x998470)
    for (let j = 0; j < 7; j++) {
      const y = 0.197 + j * 3.604
      for (let k = 0; k < n; k++) {
        const x = (k + 0.5) * span - s,
          solid = (a && k === 0) || j === 0
        b(x, y + 1.489, span - 0.203, 2.946, solid ? 0x9a9487 : 0x413c35, 0.201)
        if (!solid) {
          const red = j < 3 || k + j === 4
          const h = red ? 2.417 : 1.221
          b(x, y + h * 0.5, span - 0.191, h, red ? 0xae6248 : 0x999286, 0.318)
          if (red)
            for (let i = 0; i < 15; i++)
              p(x, y + 0.084 + i * 0.158, span - 0.207, 0.013, 0xc09877, 0.327)
          else p(x - 0.435, y + 2.105, 0.087, 1.714, 0x867765, 0.237)
        }
        b(x - span / 2 + 0.117, y + 1.731, 0.263, 3.597, 0xaaa498, 0.436, 0.452)
      }
      band(y + 0.049, 0.358, 0xb5ae9f, 0.468)
    }
    if (id === 'buildingA') {
      b(0.593, 2.908, 7.615, 5.638, 0xf0e6d4, 0.49, 0.506)
      opening(0.591, 4.423, 6.307, 2.281, 8, brown, glass, 0.56)
      for (const x of [-1.471, 0.574, 2.637]) door(x, 1.728, 2.81, 0x8b3933, false, 0.564)
    }
    if (id === 'buildingC') {
      door(1.178, 3.617, 3.012, 0x636458, false, 0.467)
      for (let i = 0; i < 51; i++) {
        const x = ((i - 25) * L) / 51
        if (Math.abs(x - 1.178) < 1.918) continue
        const h = 2.947 + r() * 0.217
        b(x, h / 2 + 0.096, L / 51 - 0.009, h, i % 3 ? 0x897b69 : 0x726b62, 0.504, 0.141)
        p(x - 0.057, h / 2 + 0.117, 0.029, h, 0xac9d89, 0.51)
      }
    }
    return
  }

  if (id.startsWith('highstreet')) {
    const side = id === 'highstreetB'
    const n = side ? 3 : 2,
      step = L / n
    band(2.237, 4.356, 0xa85d53)
    cable(4.925, 0.183, 1.013, 4)
    const edge = side ? s : -s
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * step - s
      const D = (side && i === 2) || (!side && i === 0) ? 0.951 : 0.412
      b(x, 1.896, step - 0.405, 2.672, 0x372a2a, 0.329, 0.141)
      p(x, 1.788, step - 0.571, 1.923, 0x3e3435, 0.347)
      b(x, 2.714, step - 0.429, 0.65, 0x72523e, 0.448, 0.318)
      for (let j = 0; j < 9; j++) {
        const y = 4.263 + j * 3.237
        const v = j > 1 ? 0x304254 : 0x52443b
        b(x, y + 1.581, step - 0.019, 3.152, 0xeee8db, D, D + 0.015)
        b(x, y + 1.544, step - 0.136, 2.332, v, D + 0.024, 0.142)
        for (let k = 0; k < 4; k++) {
          const a = x + step * (k - 1.5) * 0.233
          p(
            a,
            y + 1.553,
            0.231 * step - 0.031,
            2.231,
            (k + j) % 3 ? v : j < 2 ? 0x624e3c : 0x3b4e5d,
            D + 0.042,
          )
          p(a, y + 1.649, 0.237 * step, 0.028, 0x273541, D + 0.051)
        }
        b(x, y + 0.312, step, 0.342, 0xe5e2d8, D + 0.123, D + 0.103)
        b(x, y + 2.865, step, 0.178, white, D + 0.114, D + 0.099)
      }
    }
    if (side) {
      // Slab and glazing turn over the cut corner on Camacho.
      for (let j = 0; j < 9; j++) {
        const y = 4.263 + j * 3.237
        const pt = (i, a, r) => [-edge - r * i, a, r * (1 - i)]
        for (const [row, h, d, col] of [
          [0, 0.487, 1.084, white],
          [0.487, 2.296, 0.995, j < 2 ? 0x52443c : 0x354456],
          [2.783, 0.454, 1.08, white],
        ])
          quad(
            pt(0, y + row, d),
            pt(1, y + row, d),
            pt(1, y + row + h, d),
            pt(0, y + row + h, d),
            col,
          )
      }
      label(2.431, 3.582, 5.779, 0.736, 'PIZZA', 0x262528, 0xbf4334, 0.661)
      for (let i = 0; i < 3; i++) {
        const x = 2.543 + i * 1.356
        b(x, 0.322, 0.305, 0.449, stone, 1.181, 0.279)
        b(x, 0.573, 0.314, 0.059, 0xb5ae9d, 1.192, 0.305)
      }
    } else {
      b(-0.481, 3.639, L - 0.993, 0.746, 0x272729, 0.581, 0.396)
      for (let x of [-0.473, 2.092]) b(x, 1.876, 0.652, 3.432, 0xb1ada5, 0.421, 0.396)
    }
    return
  }

  if (id.startsWith('alto')) {
    band(4.391, 0.152, 0xcbb598, 0.483)
    band(4.213, 0.089, 0xcbb598, 0.371)
    const main = id === 'alto'
    for (const x of main ? [-7.3, -1.829, 1.229, 3.847] : [-3.454, 0.121, 3.874]) {
      opening(x, 2.191, 1.232, 2.001, 2, brown)
      bars(x, 2.191, 1.237, 2.011, 0x382e2d, 0.319, 9, 8)
    }
    if (main) {
      const x = -4.432
      door(x, 1.622, 2.667, 0xad723f)
      p(x, 3.052, 1.622, 0.427, dark, 0.22)
      bars(x, 3.055, 1.622, 0.424, brown, 0.247, 6, 1)
      b(x, 5.746, 2.638, 3.115, color, 0.184, 0.75)
      opening(x, 5.736, 1.428, 2.45, 2, brown, glass, 0.31)
      lunette(x, 7.212, 1.488, 0.738, color, 0.189)
      arch(x, 7.189, 0.753, 0.73, 0.173, 0xaa7554, 0.386)
      for (const v of [-1, 1]) b(x + v * 1.086, 7.27, 0.639, 0.189, 0xbe9279, 0.413, 0.922)
      door(6.939, 3.184, 3.219, 0x8b5c3b)
      pebbles(1.163, 0.585, 6.399, 0.742, stone, 0.171)
    }
    return
  }
  if (id.startsWith('flatCorner')) {
    band(0.462, 0.662, 0x784e42)
    band(3.446, 0.175, 0xb8a98f, 0.378)
    for (const x of [-L * 0.338, L * 0.341]) {
      opening(x, 1.959, 1.774, 1.689, 3, iron)
      bars(x, 1.959, 1.758, 1.714, iron, 0.352, 9, 4)
    }
    door(0.168, 1.454, 2.451)
    return
  }
  if (id === 'institute' || id === 'instituteSide') {
    const side = id === 'instituteSide'
    for (const x of [-L * 0.257, L * 0.257]) {
      for (const y of [1.862, 5.476]) {
        opening(x, y, L * 0.401, 1.766, 5, 0x864935)
        if (y < 2) bars(x, y, L * 0.401, 1.786, iron, 0.306, 20, 7)
      }
      b(x - L * 0.22, 3.697, 0.449, 5.624, peach, 0.267, 0.263)
    }
    if (!side) {
      b(1.598, 3.792, 3.193, 1.491, 0xd8c5a7, 0.383, 0.047)
      b(0.121, 3.457, 0.079, 6.896, 0x837970, 0.447, 0.099)
      b(-1.722, 3.64, 3.131, 6.932, 0xd1ad87, 0.446, 0.451)
      door(-1.71, 2.787, 2.627, 0x733f33, false, 0.501)
      b(-1.742, 4.943, 3.139, 3.994, 0x935742, 0.946, 1.023)
      b(-1.741, 3.457, 3.142, 1.043, 0xcbac8c, 1.083, 0.414)
      opening(-1.748, 5.358, 2.936, 2.616, 7, 0x954e36, glass, 1.141)
      for (let j = 0; j < 71; j++)
        p(-3.186 + j * 0.041, 5.34, 0.014, 2.576, j % 3 ? 0xa19781 : 0x928675, 1.167)
      roof(7.224, 0x9d8c75)
    } else door(3.619, 1.43, 2.65)
    return
  }
  if (id === 'warehouse') {
    roof(H + 0.063, 0xaa8f77)
    door(0.578, 3.77, 3.244, 0x6b5246)
    pebbles(-1.441, 1.599, 2.648, 2.277, stone, 0.193)
    return
  }
  const narrow = id === 'mustard'
  for (let j = 0; j < (L > 9 ? 3 : 2); j++) {
    const x = L * ((j + 0.5) / (L > 9 ? 3 : 2) - 0.5)
    if (j === 0 && !narrow) door(x, 1.992, 2.843, brown, true)
    else {
      opening(x, 1.816, 1.831, 1.694, 3, brown)
      bars(x, 1.816, 1.831, 1.694, iron, 0.317, 6, 9)
    }
    opening(x, 5.266, narrow ? 1.263 : 2.259, 1.579, narrow ? 2 : 4, brown)
  }
  if (!narrow) band(3.47, 0.197, cream, 0.418)
}
