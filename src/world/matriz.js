import { random } from './path'
// Iglesia Matriz en la esquina opuesta al Banco Bisa. Coordenadas en metros.
// La catedral y el campanario se ven desde La Plata (92 y 93) y Mier (94–96).
const tau = Math.PI * 2,
  iron = 0x353433,
  chalk = 0xede5ce,
  red = 0x94412c,
  shadow = 0x212730,
  stone = 0xb3a082
export function cathedralPaint(id, { w, h, rect, text, c }) {
  const font = 'bold 100px Arial'
  if (id === 'fortaleza') {
    rect(0, 0, w, h, '#263d6d')
    rect(0, 0.01, w, 0.032, '#acb5bf')
    text('Banco Fortaleza', 2.215, 0.356, 0.496, '#ed6842', 3.381, font)
    for (let i = 0; i < 3; i++) rect(0.107 + 0.135 * i, 0.357, 0.107, 0.36, '#ebebde')
    rect(0.08, 0.71, 0.441, 0.098, '#ecebd9')
    return
  }
  if (id === 'optica') {
    rect(0, 0, w, h, '#eee5ca')
    text('ÓPTICA DE LA ROCHA', 1.52, 1.073, 0.343, '#383430', 2.928, font)
    text('Con clara visión del futuro', 1.5, 0.097, 0.204, '#524331', 2.91, 'italic 100px Georgia')
    c.fillStyle = '#22282c'
    c.beginPath()
    c.ellipse(1.49, 0.686, 0.535, 0.247, 0, 0, tau)
    c.fill()
    for (const [size, col] of [
      [0.302, '#ede6d0'],
      [0.151, '#181e20'],
      [0.061, 'white'],
    ]) {
      c.fillStyle = col
      c.beginPath()
      c.arc(1.493, 0.686, size, 0, tau)
      c.fill()
    }
  }
}
export function cathedral({ b, wire, quad, arch, surface }) {
  // El centro del campanario se retranquea para dejar el jardín en la esquina.
  const ox = 6.47,
    oz = -7.33
  const wall = (n, x, y, z) =>
    [
      [ox + x, y, oz + z],
      [ox - z, y, oz + x],
      [ox - x, y, oz - z],
      [ox + z, y, oz - x],
    ][n]
  const mass = (a, h, d, y, col) => b(ox, y, oz, a, h, d, col)
  const cap = (y, w, h, c) => mass(w, h, w, y, c)
  const section = (n, x, y, z, dx, dy, dz, c) => {
    const p = wall(n, x, y, z)
    b(...p, n % 2 ? dz : dx, dy, n % 2 ? dx : dz, c)
  }
  const rope = (n, p, q, t, col) => wire(wall(n, ...p), wall(n, ...q), t, col)
  cap(3.772, 5.22, 7.544, stone)
  for (const y of [0.65, 6.376, 7.42, 13.762, 19.731, 23.69]) {
    const w = y < 7 ? 5.45 : y < 14 ? 5.866 : 5.359
    cap(y - 0.213, w - 0.17, 0.185, 0xccb998)
    cap(y - 0.062, w, 0.11, 0xb3a080)
    cap(y + 0.122, w + 0.163, 0.274, 0xe0ceaa)
    cap(y + 0.286, w + 0.257, 0.087, 0xac9274)
  }
  for (let n = 0; n < 4; n++) {
    // Ashlars and joints are individual courses around each return.
    for (let j = 0; j < 14; j++) {
      for (let k = 0; k < 5; k++) {
        section(
          n,
          (k - 2) * 1.043,
          0.39 + j * 0.484,
          2.613,
          1.031,
          0.471,
          0.031,
          [0xad9b82, 0xbca98a, 0xb2a187, 0xb6a287][(j + k * n + k) % 4],
        )
      }
    }
    for (const [base, top, level, s, r] of [
      [7.71, 13.56, 10.874, 2.596, 1.129],
      [14.09, 19.56, 17.38, 2.31, 0.85],
    ]) {
      const thick = 0.659
      for (const k of [-1, 1]) {
        section(
          n,
          k * (s + r) * 0.5,
          (base + top) * 0.5,
          s - thick * 0.5,
          s - r,
          top - base,
          thick,
          stone,
        )
        section(
          n,
          k * (s - 0.379),
          (base + top) * 0.5,
          s + 0.068,
          0.413,
          top - base,
          0.226,
          0xc5ae8c,
        )
        section(n, k * (s - 0.379), base + 0.144, s + 0.129, 0.592, 0.291, 0.307, 0xd9c19a)
        section(n, k * (s - 0.379), top - 0.122, s + 0.131, 0.655, 0.238, 0.314, 0xddc399)
        section(
          n,
          k * (r + 0.131),
          (level + base) * 0.5,
          s + 0.031,
          0.261,
          level - base,
          0.109,
          0xb29a78,
        )
      }
      const arc = (j, rad, d) =>
        wall(n, rad * Math.cos((j * tau) / 40), level + rad * Math.sin((j * tau) / 40), d)
      for (let j = 0; j < 20; j++) {
        const a = arc(j, r, s),
          d = arc(j + 1, r, s)
        const ceiling = (k) => wall(n, r * Math.cos((k * tau) / 40), top, s)
        quad(a, d, ceiling(j + 1), ceiling(j), stone)
        quad(a, d, arc(j + 1, r, s - thick), arc(j, r, s - thick), 0x99805d)
        quad(
          arc(j, r, s + 0.092),
          arc(j + 0.986, r, s + 0.092),
          arc(j + 0.986, r + 0.262, s + 0.092),
          arc(j, r + 0.262, s + 0.092),
          j % 2 ? 0xc6af90 : 0xcbb591,
        )
      }
      section(n, 0, level + 0.087, s - 0.59, 2 * r + 0.03, 0.191, 0.162, 0x45382d)
      if (base < 10) {
        section(n, 0, base + 0.882, s + 0.037, r * 2, 0.134, 0.344, 0xdeccad)
        for (let i = -3; i <= 3; i++) {
          const x = i * 0.297
          section(n, x, base + 0.409, s, 0.107, 0.821, 0.156, 0xdbc69f)
          section(n, x, base + 0.313, s, 0.168, 0.267, 0.187, 0xc5b08c)
        }
      }
      const scale = base < 10 ? 1 : 0.722
      const bronze = [0x754f27, 0x846738, 0x654825, 0xa98652]
      const profile = [
        [0, 0.108],
        [0.226, 0.054],
        [0.373, -0.147],
        [0.41, -0.619],
        [0.487, -0.826],
        [0.596, -0.96],
        [0.584, -1.012],
        [0.46, -0.965],
        [0.245, -0.533],
        [0, -0.496],
      ]
      for (let i = 0; i < profile.length - 1; i++)
        for (let j = 0; j < 16; j++) {
          const p = (m, j) =>
            wall(
              n,
              Math.sin((tau * j) / 16) * profile[m][0] * scale,
              level + profile[m][1] * scale,
              s - 0.573 + Math.cos((tau * j) / 16) * profile[m][0] * scale,
            )
          quad(
            p(i, j),
            p(i + 1, j),
            p(i + 1, j + 1),
            p(i, j + 1),
            i > 5 ? 0x44351b : bronze[[1, 0, 1, 1, 3, 2][i]],
          )
        }
      section(n, 0, level - 0.924 * scale, s - 0.558, 0.076, 0.448, 0.074, iron)
      section(n, 0, level - 1.082 * scale, s - 0.558, 0.164, 0.149, 0.145, 0x392d20)
    }
  }
  cap(21.68, 4.511, 3.28, 0xc2ae8c)
  for (let n = 0; n < 4; n++) {
    const p = (a, r, d) => wall(n, Math.sin(a) * r, 21.622 + Math.cos(a) * r, d)
    for (let k = 0; k < 60; k++) {
      const a = (k * tau) / 60,
        g = ((k + 1) * tau) / 60
      quad(p(a, 0, 2.318), p(a, 1.131, 2.318), p(g, 1.131, 2.318), p(g, 0, 2.318), 0xfffdf5)
      quad(p(a, 1.123, 2.353), p(a, 1.199, 2.353), p(g, 1.199, 2.353), p(g, 1.123, 2.353), iron)
      const r = k % 5 ? 0.984 : 0.887
      quad(
        p(a - 0.016, r, 2.331),
        p(a + 0.016, r, 2.331),
        p(a + 0.016, 1.062, 2.331),
        p(a - 0.016, 1.062, 2.331),
        iron,
      )
    }
    for (const [a, l] of [
      [1.025, 0.795],
      [-0.96, 0.546],
    ]) {
      quad(
        p(a - 1.571, 0.057, 2.363),
        p(a + 0.012, l, 2.363),
        p(a - 0.012, l, 2.363),
        p(a + 1.571, 0.057, 2.363),
        iron,
      )
      wire(p(a, 0, 2.374), p(a, l, 2.374), 0.033, iron)
    }
    for (const k of [-1, 1]) {
      section(n, k * 1.991, 21.73, 2.281, 0.219, 3.596, 0.177, 0xd6c3a3)
      section(n, k * 2.311, 20.51, 2.462, 0.32, 0.223, 0.429, iron)
    }
    const hp = (j, k) =>
      wall(
        n,
        k * 2.38 * Math.cos((j * tau) / 40),
        24.026 + 2.54 * Math.sin((j * tau) / 40),
        2.38 * Math.cos((j * tau) / 40),
      )
    for (let j = 0; j < 10; j++) {
      quad(hp(j, -1), hp(j, 1), hp(j + 1, 1), hp(j + 1, -1), 0xf5f2e7)
      wire(hp(j, -1), hp(j + 1, -1), 0.056, 0xa7a29c)
    }
  }
  cap(27.201, 0.086, 1.678, iron)
  mass(0.792, 0.087, 0.079, 27.592, iron)
  // Jardín, rejas y columnas de la verja sobre un zócalo de piedra.
  for (const [x, z, dx, dz] of [
    [0.083, -6.191, 0.269, 12.38],
    [5.238, -0.17, 10.465, 0.255],
  ]) {
    b(x, 0.561, z, dx, 1.122, dz, stone)
    for (const y of [1.12, 1.259, 2.587])
      b(x, y, z, dx + 0.143, 0.082, dz + 0.143, y === 1.12 ? chalk : iron)
    for (let j = 0; j <= 66; j++) {
      const t = j / 66 - 0.5,
        xx = x + (dx > 1 ? dx * t : 0),
        zz = z + (dz > 1 ? dz * t : 0)
      if (j % 22 === 0) {
        b(xx, 1.342, zz, 0.374, 2.682, 0.37, 0xd3bc96)
        b(xx, 2.705, zz, 0.481, 0.168, 0.471, chalk)
      } else b(xx, 1.917, zz, 0.027, 1.633, 0.027, iron)
    }
  }
  b(3.121, 3.76, -2.04, 0.19, 7.448, 0.19, 0xc6d4cf)
  b(3.121, 6.249, -2.04, 3.137, 0.201, 0.194, 0xd1dad9)
  const r = random(438211)
  // La plaza es seca en agosto. Ramas desnudas y arbustos bajos tras las rejas.
  const leaf = [0x364128, 0x646136, 0x516134, 0x7b7d45, 0x52623b, 0x37462f]
  function bush(x, y, z, radius, n) {
    for (let i = 0; i < n; i++) {
      const a = r() * tau,
        t = 0.12 + r() * 0.87,
        f = Math.sqrt(1 - t * t)
      const dx = radius * (0.21 + r() * 0.732),
        cx = x + Math.cos(a) * f * dx,
        cz = z + Math.sin(a) * f * dx,
        cy = y + radius * t * (0.34 + r() * 0.72)
      const petal = (a, h) => [
        cx + Math.cos(a) * h * radius,
        cy + (r() - 0.45) * radius * 0.381,
        cz + Math.sin(a) * h * radius,
      ]
      const tint = leaf[Math.floor(r() * leaf.length)]
      const top = [cx, cy + radius * 0.233, cz]
      for (let k = 0; k < 3; k++)
        quad(top, petal(a + k * 2, 0.214), petal(a + (k + 1) * 2, 0.201), top, tint)
    }
  }
  for (let j = 0; j < 21; j++) {
    const x = j > 10 ? 0.989 : 0.91 + j * 0.877,
      z = j > 10 ? -1.24 - (j - 11) * 0.919 : -1.004
    bush(x, 0.484, z, 0.725 + r() * 0.361, 36)
  }
  for (const [x, z, h, bare] of [
    [1.48, -7.42, 4.82, false],
    [2.28, -3.56, 5.703, false],
    [6.23, -1.343, 9.855, true],
    [13.22, -0.971, 5.21, false],
  ]) {
    const bark = 0x564332
    const stem = [x + 0.06, h * 0.382, z]
    wire([x, 0.081, z], stem, 0.187, bark)
    for (let j = 0; j < 14; j++) {
      const a = j * 2.42,
        rad = (0.124 + r() * 0.213) * h
      const fork = [
        x + Math.cos(a) * rad * 0.49,
        h * (0.494 + r() * 0.199),
        z + Math.sin(a) * rad * 0.395,
      ]
      wire(stem, fork, 0.078, bark)
      for (let k = 0; k < 4; k++) {
        const a1 = a + (r() - 0.51) * 1.27
        const end = [
          x + Math.cos(a1) * rad,
          h * (0.666 + r() * 0.287),
          z + Math.sin(a1) * rad * 0.751,
        ]
        wire(fork, end, 0.026, 0x6c5b4b)
        if (bare) {
          for (let m = 0; m < 5; m++)
            wire(
              end,
              [end[0] + r() - 0.51, end[1] + r() * 0.772, end[2] + r() - 0.562],
              0.011,
              0x756145,
            )
        } else bush(...end, 0.591 + r() * 0.422, 18)
      }
    }
  }
  // Bóveda metálica detrás del edificio de tres plantas.
  b(19.47, 6.016, -12.404, 20.704, 12.032, 20.884, chalk)
  b(19.47, 12.074, -12.469, 21.489, 0.192, 21.86, 0xd5caad)
  const vault = (x, t) => [
    x,
    12.188 + 6.484 * Math.sin((t * tau) / 56),
    -12.542 + 9.928 * Math.cos((t * tau) / 56),
  ]
  for (let j = 0; j < 28; j++) {
    quad(
      vault(9.99, j),
      vault(29.23, j),
      vault(29.23, j + 1),
      vault(9.99, j + 1),
      j % 2 ? 0xd8d5c7 : 0xd4d2c6,
    )
    for (let k = 0; k < 2; k++) {
      const x = k ? 29.23 : 9.99
      quad([x, 12.12, -12.542], vault(x, j), vault(x, j + 1), [x, 12.12, -12.542], 0xe6dcc5)
    }
    for (let i = 0; i < 6; i++)
      wire(vault(10 + i * 3.824, j), vault(10 + i * 3.824, j + 1), 0.044, 0xb1ad9e)
  }
  for (let j = 0; j < 9; j++) {
    const x = 10.61 + j * 2.222
    for (const [y, r, c] of [
      [2.59, 0.923, stone],
      [7.055, 0.695, red],
      [10.479, 0.695, red],
    ]) {
      arch(x, y, -1.812, r, 0.204, c)
      const pane = (a, rad) => [x + Math.cos(a) * rad, y + Math.sin(a) * rad, -1.862]
      for (let k = 0; k < 10; k++) {
        quad(pane(0, 0), pane((k * tau) / 20, r), pane(((k + 1) * tau) / 20, r), pane(0, 0), shadow)
        if (k % 2 === 0) wire(pane(0, 0), pane((k * tau) / 20, r), 0.036, c)
      }
      b(x, y - 1.186, -1.912, 2 * r, 2.372, 0.178, shadow)
      for (let k = -1; k <= 1; k++)
        b(x + k * r * 0.618, y - 0.641, -1.835, 0.537 * r, 1.239, 0.091, 0x556369)
      for (const k of [-1, 1]) b(x + k * (r + 0.09), y - 1.138, -1.873, 0.21, 2.314, 0.306, c)
      if (y > 4) b(x, y - 1.818, -1.826, 2 * r, 0.979, 0.302, red)
      if (y > 8 && j >= 4 && j <= 7) {
        b(x, 8.061, -1.364, 2.28, 0.19, 1.22, red)
        b(x, 9.033, -0.81, 2.28, 0.073, 0.12, iron)
        for (let i = -6; i < 7; i++) b(x + i * 0.174, 8.529, -0.809, 0.031, 0.982, 0.036, iron)
      }
    }
    b(x, 11.781, -1.851, 0.248, 0.498, 0.605, stone)
  }
  // Edificio sobre La Plata, al norte del jardín.
  b(4.012, 4.144, -18.019, 8.031, 8.288, 12.342, 0xefe6d5)
  for (let j = 0; j < 2; j++) {
    const x = 2.123 + j * 3.759
    b(x, 5.964, -11.794, 1.965, 2.018, 0.164, 0x514d49)
    for (let i = -2; i <= 2; i++) b(x + i * 0.471, 5.953, -11.68, 0.069, 2.092, 0.092, 0xf6f5ec)
    for (const y of [4.925, 5.529, 6.388, 7.017]) b(x, y, -11.664, 2.055, 0.073, 0.128, 0xf8f2e9)
    b(x, 4.876, -11.54, 2.226, 0.17, 0.861, chalk)
    b(x, 5.656, -11.132, 2.14, 0.044, 0.06, 0xebede2)
    for (let i = -8; i <= 8; i++) b(x + i * 0.127, 5.229, -11.127, 0.026, 0.821, 0.031, chalk)
  }
  for (let k = 0; k < 4; k++) {
    const z = -13.452 - k * 2.835
    b(-0.01, 5.974, z, 0.073, 2.008, 1.639, shadow)
    b(-0.013, 1.685, z, 0.092, 3.143, 2.415, 0x26363f)
    for (const i of [-1, 0, 1]) b(-0.091, 5.967, z + i * 0.835, 0.19, 2.143, 0.143, chalk)
  }
  for (const h of [4.197, 7.446, 8.231]) b(-0.067, h, -17.938, 0.25, 0.182, 12.376, chalk)
  quad(
    [0, 8.197, -11.793],
    [8.042, 8.197, -11.793],
    [4.209, 9.748, -11.793],
    [4.031, 9.793, -11.793],
    chalk,
  )
  for (const k of [-1, 1]) {
    wire([4.122, 9.824, -11.763], [4.122 + k * 4.122, 8.226, -11.763], 0.089, 0x383c3e)
    wire([4.122, 9.376, -11.743], [4.122 + k * 3.358, 8.018, -11.743], 0.036, iron)
    wire([4.122 + k * 3.358, 8.018, -11.743], [4.122 + k * 3.358, 7.643, -11.743], 0.036, iron)
  }
  b(4.122, 7.642, -11.743, 6.728, 0.048, 0.029, iron)
  b(1.889, 1.602, -11.839, 2.709, 3.072, 0.179, shadow)
  b(1.897, 3.654, -11.692, 4.011, 1.296, 0.531, 0x293f66)
  surface('fortaleza', -0.097, 3.021, -11.401, 3.894, 4.271)
  b(-0.048, 3.657, -15.222, 0.313, 1.312, 7.51, 0x293f66)
  surface('fortaleza', -0.228, 3.051, -18.836, -0.228, 4.242, -11.664)
  // Red de cables tendidos desde el poste de la verja hacia ambas calles.
  const pole = [0.689, 10.597, 0.43],
    dark = 0x463626
  wire([0.689, 9.96, 0.43], [-4.095, 10.663, -0.25], 0.073, 0x807968)
  b(-4.095, 10.592, -0.25, 0.746, 0.141, 0.338, 0x726d5d)
  b(-4.095, 10.501, -0.25, 0.602, 0.052, 0.27, 0xf5f1ce)
  b(0.689, 5.548, 0.43, 0.163, 11.106, 0.163, 0x664232)
  for (const [x, y, z] of [
    [-12.074, 8.474, -14.942],
    [-12.719, 9.097, -3.403],
    [3.19, 8.481, 10.412],
    [20.47, 10.914, -1.88],
    [0.018, 8.188, -18.257],
  ]) {
    for (let i = 0; i < 4; i++) {
      const wirePoint = (t) => [
        pole[0] * (1 - t) + x * t,
        pole[1] * (1 - t) + y * t - 0.19 * i - (1.39 + i * 0.352) * t * (1 - t),
        pole[2] * (1 - t) + z * t + 0.091 * i * t,
      ]
      for (let j = 0; j < 6; j++) wire(wirePoint(j / 6), wirePoint((j + 1) / 6), 0.016, 0x322c29)
    }
  }
  // Semáforo con brazo curvado y luminaria de la calzada.
  const darkgreen = 0x204039
  b(-0.836, 2.312, -1.476, 0.098, 4.61, 0.096, darkgreen)
  for (const [x, y, z, dx, dy] of [
    [-0.84, 3.026, -1.211, 0.372, 1.089],
    [-4.684, 5.598, -1.458, 0.398, 1.113],
    [0.576, 2.675, 1.159, 0.32, 0.814],
  ]) {
    b(x, y, z, dx, dy, 0.297, 0x202a29)
    for (const sign of [-1, 1]) {
      const r = dy > 1 ? 3 : 2
      for (let j = 0; j < r; j++) {
        const yy = y + ((r - 1) / 2 - j) * 0.357
        for (let k = 0; k < 12; k++) {
          const p = (i, h) => [
            x + Math.cos((i * tau) / 12) * 0.139,
            yy + Math.sin((i * tau) / 12) * 0.139,
            z + sign * h,
          ]
          const center = [x, yy, z + sign * 0.167]
          quad(
            center,
            p(k, 0.167),
            p(k + 1, 0.167),
            center,
            r === 2 ? (j === 0 ? 0xf33a46 : 0x18322b) : [0x542a21, 0x554922, 0x29ee9e][j],
          )
          if (k < 6) quad(p(k, 0.167), p(k + 1, 0.167), p(k + 1, 0.337), p(k, 0.337), 0x272f2c)
        }
      }
    }
  }
  b(0.576, 1.186, 1.159, 0.073, 2.351, 0.071, darkgreen)
  for (let j = 0; j < 12; j++) {
    const a = (j) => [
      -2.374 + 1.544 * Math.cos((j * tau) / 48),
      4.6 + 1.546 * Math.sin((j * tau) / 48),
      -1.461,
    ]
    wire(a(j), a(j + 1), 0.084, darkgreen)
  }
  wire([-2.374, 6.146, -1.461], [-4.721, 6.146, -1.461], 0.081, darkgreen)
  b(-4.056, 5.806, -1.462, 0.786, 0.59, 0.196, 0x171f20)
  for (let i = 0; i < 7; i++)
    if (i !== 3 && i !== 4) {
      const [x, y] = [
        [0, 0.23],
        [0.105, 0.114],
        [0.105, -0.114],
        [0, -0.23],
        [-0.105, -0.114],
        [-0.105, 0.114],
        [0, 0],
      ][i]
      b(x - 3.862, y + 5.819, -1.344, i % 3 ? 0.025 : 0.214, i % 3 ? 0.204 : 0.03, 0.019, 0x57bf8a)
    }
  // Puesto con toldo en la esquina, entre el poste y el jardín.
  b(2.137, 1.635, 0.69, 1.63, 1.01, 0.204, 0x45442d)
  for (let k = 0; k < 5; k++) b(2.137, 1.173 + k * 0.209, 0.839, 1.633, 0.046, 0.328, 0x695741)
  b(2.137, 0.616, 0.561, 1.636, 1.111, 0.821, 0x2f4c42)
  for (let k = 0; k < 8; k++)
    for (let j = 0; j < 4; j++) {
      b(
        1.404 + k * 0.207,
        1.285 + j * 0.211,
        0.839,
        0.192,
        0.176,
        0.144,
        [0x994722, 0xc19228, 0xa9332e, 0x314960, 0x719259][(k + j * 3) % 5],
      )
    }
  for (const x of [1.359, 2.915]) b(x, 1.229, 0.654, 0.051, 2.372, 0.055, dark)
  for (let k = 0; k < 10; k++) {
    const p = (k) => [
      2.137 + 1.151 * Math.cos((k * tau) / 10),
      2.289,
      0.552 + 0.829 * Math.sin((k * tau) / 10),
    ]
    const tip = [2.137, 2.749, 0.552]
    quad(tip, p(k), p(k + 1), tip, k % 2 ? 0x45577e : 0x344573)
    wire(tip, p(k), 0.026, 0x9b9fc9)
  }
}
export function opticalStore({ b, surface, width, side }) {
  const pink = 0xbc7067
  b(width / 2, 4.32, 0.083, width, 8.639, 0.206, 0xf7e4d7)
  for (const [y, h] of [
    [0.303, 0.387],
    [3.511, 0.444],
    [4.008, 0.223],
    [7.473, 0.296],
    [8.454, 0.183],
  ])
    b(width / 2, y, 0.19, width, h, 0.27, pink)
  for (let k = 0; k <= 3; k++) {
    b((k * width) / 3, 4.304, 0.196, 0.274, 8.749, 0.384, pink)
    if (k === 3) continue
    const x = ((k + 0.5) * width) / 3
    b(x, 5.624, 0.211, 2.389, 1.862, 0.184, pink)
    for (const j of [-1, 1]) b(x + j * 0.527, 5.623, 0.281, 0.972, 1.489, 0.133, 0x344042)
    for (const y of [4.783, 5.996, 6.422]) b(x, y, 0.376, 2.15, 0.093, 0.117, chalk)
    b(x, 5.483, 0.375, 0.082, 1.394, 0.108, chalk)
    b(x, 1.812, 0.243, 2.569, 3.072, 0.142, 0xaba996)
    for (let j = 0; j < 27; j++) b(x, 0.376 + j * 0.11, 0.32, 2.534, 0.025, 0.049, 0xdbd6c9)
  }
  if (side) {
    b(width * 0.694, 3.681, 0.455, 4.595, 1.847, 0.563, 0x664132)
    surface('optica', width * 0.694 - 2.28, 2.787, 0.748, width * 0.694 + 2.28, 4.606)
  }
}
