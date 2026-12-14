// Galerías de Presidente Montes. Se reconocen dos campañas de obra desde la
// plaza. Los primeros arcos de Adolfo Mier dejan a la vista la cantería.
// El resto tiene arquivoltas de yeso blanco y ménsulas pareadas.
const stone = 0xa59a83,
  white = 0xf5ecd9,
  ivory = 0xe6dcca,
  gray = 0xa5aaa0,
  steel = 0x353537
const pi = Math.PI
const D = 3.59
// One additional opening at the north end. Its return on Mier is recessed
// relative to the face of the outer piers. Collisions use the same distances.
export const northBay = 3.43
export const returnWall = northBay - 0.061
export const arcadeScale = 1.115
const red = 0xc41f34,
  yellow = 0xf5bc20,
  green = 0x0b7054
const flag = [red, yellow, green]
const warm = [0x61404a, 0x753740, 0x8a4246, 0x3f4952, 0x473c47, 0x5c4341]
const cold = [0x737778, 0x989995, 0xa19890, 0x565f61, 0x6a6b70]
const rand = (n) => {
  const v = Math.sin(n * 163.227) * 39771
  return v - Math.floor(v)
}

// Shaded rear wall of the colonnade, seen between the free-standing pillars.
export function arcadePaint(c) {
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  const line = (x, y, u, v, tone, n = 1) => {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.strokeStyle = tone
    c.lineWidth = n
    c.stroke()
  }
  const gradient = (x, y, u, v, ...tones) => {
    const g = c.createLinearGradient(x, y, u, v)
    tones.forEach((t, i) => g.addColorStop(i / (tones.length - 1), t))
    return g
  }
  c.save()
  c.beginPath()
  c.rect(0, 0, 512, 512)
  c.clip()
  rect(0, 0, 512, 512, gradient(0, 237, 0, 512, '#6a6863', '#a09f91', '#b8b4a2', '#999381'))
  rect(0, 439, 512, 73, '#645b50')
  rect(0, 440, 512, 4, '#443d36')
  for (let i = 0; i < 4; i++) {
    const x = 64 + i * 128
    for (const [r, tone] of [
      [51, '#6a6052'],
      [49, '#e4dbc8'],
      [44, '#958576'],
      [42, '#373331'],
    ]) {
      c.beginPath()
      c.ellipse(x, 355, r, r * 1.2, 0, pi, 2 * pi)
      c.fillStyle = tone
      c.fill()
      rect(x - r, 354, 2 * r, 160, tone)
    }
    rect(x - 41, 351, 82, 6, '#c6bca9')
    for (let k = 0; k < 8; k++) {
      const a = (pi * k) / 7
      line(x, 352, x + 41 * Math.cos(a), 352 - 49 * Math.sin(a), '#b2a795', 1.3)
    }
    c.beginPath()
    c.ellipse(x, 352, 15, 17, 0, pi, 2 * pi)
    c.strokeStyle = '#bbb09b'
    c.stroke()
    for (const s of [-1, 1]) {
      const a = x + s * 21
      rect(a - 20, 359, 40, 150, i % 2 ? '#c4bbaa' : '#534332')
      for (let j = 0; j < 5; j++)
        for (let k = 0; k < 2; k++) {
          const b = 364 + 29 * j,
            z = a - 17 + 18 * k
          rect(z, b, 16, 26, i % 2 ? '#8a847b' : '#2b2929')
          rect(
            z + 1,
            b + 1,
            14,
            24,
            gradient(
              z,
              b,
              z + 12,
              b + 22,
              ...(i % 2 ? ['#777775', '#e3dcd0'] : ['#333a3c', '#576568']),
            ),
          )
          line(z, b + 26, z + 16, b + 26, i % 2 ? '#fbedd5' : '#947962')
        }
    }
    rect(x - 4, 425, 2, 13, '#47331f')
    rect(x + 3, 425, 2, 13, '#47331f')
    rect(x - 8, 425, 16, 2, '#d5a963')
    rect(x - 41, 356, 82, 41, gradient(x, 356, x, 397, '#190e0c98', '#13151d00'))
  }
  for (let j = 0; j < 3600; j++)
    rect(
      rand(j) * 512,
      257 + rand(9 * j) * 256,
      rand(j + 44) * 1.4,
      rand(j + 71) * 4,
      j % 2 ? '#3c312718' : '#fffed418',
    )
  rect(0, 219, 512, 186, gradient(0, 219, 0, 405, '#1e1a18ac', '#201b1812'))
  rect(0, 475, 512, 37, gradient(0, 475, 0, 512, '#100f1300', '#100f1357'))
  c.restore()
}

// Curves use short strips to preserve the depth of the reveals at grazing angles.
function ribbon(q, a, b, w, c) {
  const vx = b[0] - a[0],
    vy = b[1] - a[1],
    k = (w * 0.5) / Math.hypot(vx, vy)
  const edge = (p, s) => [p[0] - vy * k * s, p[1] + vx * k * s, p[2]]
  q(edge(a, -1), edge(b, -1), edge(b, 1), edge(a, 1), c)
}
function loop(q, x, y, d, rx, ry, stroke, c, n = 12, angle = 2 * pi) {
  const p = (j, r) => [
    x + (rx + r) * Math.cos((j * angle) / n),
    y + (ry + r) * Math.sin((j * angle) / n),
    d,
  ]
  for (let j = 0; j < n; j++) q(p(j, 0), p(j + 1, 0), p(j + 1, stroke), p(j, stroke), c)
}
function arch(q, x, y, d, r, h, width, depth, c, n = 18, wedges = false) {
  const p = (j, t, z) => [
    x + (r + t) * Math.cos((j * pi) / n),
    y + (h + t) * Math.sin((j * pi) / n),
    z,
  ]
  for (let j = 0; j < n; j++) {
    const hue = wedges ? [0xa69b86, 0xab9e8a, 0xa49986, 0xb3a58f][j % 4] : c
    q(p(j, 0, d), p(j + 1, 0, d), p(j + 1, width, d), p(j, width, d), hue)
    if (depth > 0.008)
      q(
        p(j, 0, d),
        p(j + 1, 0, d),
        p(j + 1, 0, d - depth),
        p(j, 0, d - depth),
        wedges ? 0xd9d2bf : c,
      )
    if (wedges)
      q(
        p(j, 0.008, d + 0.005),
        p(j + 0.024, 0.008, d + 0.005),
        p(j + 0.024, width, d + 0.005),
        p(j, width, d + 0.005),
        0x796c5b,
      )
  }
}
function face(q, a, b, d, width, height, color) {
  q(
    [a - width / 2, b, d],
    [a + width / 2, b, d],
    [a + width / 2, b + height, d],
    [a - width / 2, b + height, d],
    color,
  )
}
function roundPillar(q, a, z, b, h, r, R, col, n = 10) {
  const p = (k, y, t) => [a + t * Math.cos((2 * pi * k) / n), y, z + t * Math.sin((2 * pi * k) / n)]
  for (let j = 0; j < n; j++) q(p(j, b, r), p(j + 1, b, r), p(j + 1, b + h, R), p(j, b + h, R), col)
}
function pier(box, q, a, d, square) {
  const hue = square ? 0x938673 : 0x8e816f
  if (square) {
    box(a, 1.601, d, 0.614, 2.985, 0.597, hue)
    for (let k = 0; k < 6; k++) box(a, 0.413 + k * 0.486, d, 0.622, 0.015, 0.613, 0x716554)
  } else {
    roundPillar(q, a, d, 0.381, 2.519, 0.189, 0.158, hue, 14)
    roundPillar(q, a, d, 0.217, 0.213, 0.23, 0.184, 0x675c4d)
    roundPillar(q, a, d, 2.851, 0.119, 0.161, 0.239, 0x998b76)
    roundPillar(q, a, d, 2.794, 0.035, 0.188, 0.188, 0x756759)
  }
  const w = square ? 0.641 : 0.458
  for (const [y, t, s, c] of [
    [0.204, 0.161, 0.087, 0x6e6251],
    [0.318, 0.071, 0.035, 0x746753],
    [2.987, 0.084, 0.025, 0x806f5a],
    [3.057, 0.062, 0.082, 0xad9f87],
    [3.12, 0.062, 0.142, stone],
    [3.177, 0.052, 0.169, 0xbdb299],
  ]) {
    box(a, y, d, w + s, t, w + s, c)
  }
}
function lower(box, q, x, w, d, exposed) {
  const r = w * 0.5 - 0.226,
    h = 1.425,
    b = 3.177
  const p = (k, u, y, z) => [
    x + u * Math.cos((k * pi) / 18),
    y ?? b + h * Math.sin((k * pi) / 18),
    z,
  ]
  for (let k = 0; k < 18; k++) {
    const col = exposed ? stone : 0xb5b6a1
    q(p(k, r, null, d), p(k + 1, r, null, d), p(k + 1, r, 5.11, d), p(k, r, 5.11, d), col)
    q(
      p(k, r, null, d - 0.448),
      p(k + 1, r, null, d - 0.448),
      p(k + 1, r, 5.071, d - 0.448),
      p(k, r, 5.071, d - 0.448),
      0xb6ae98,
    )
  }
  for (const s of [-1, 1])
    box(x + s * (r + 0.113), 4.141, d - 0.227, 0.234, 1.928, 0.45, exposed ? stone : 0xb5b6a1)
  arch(q, x, b, d + 0.039, r, h, 0.232, 0.495, exposed ? stone : white, 17, exposed)
  if (exposed) {
    for (const y of [4.847, 4.988]) face(q, x, y, d + 0.009, w, 0.011, 0x857664)
  } else {
    box(x, b + h + 0.127, d + 0.023, 0.262, 0.264, 0.121, white)
    for (const s of [-1, 1]) {
      const a = x + s * w * 0.349
      box(a, 4.779, d + 0.136, 0.233, 0.302, 0.398, ivory)
      box(a, 4.911, d + 0.182, 0.334, 0.137, 0.531, white)
      box(a, 4.671, d + 0.091, 0.193, 0.184, 0.24, 0xdbcdb5)
      for (let k = 0; k < 4; k++)
        box(a, 4.649 + k * 0.055, d + 0.224 + 0.042 * k, 0.23, 0.036, 0.12, white)
    }
  }
}

// Four narrow lights, a fan of coloured glass, radial leadwork and curtain folds.
function upperBay(box, q, x, w, d, exposed, phase, covered = false, stoneRail = false) {
  const r = w * 0.385,
    y = 7.516,
    h = 1.108,
    b = 5.293
  const colors = exposed ? warm : cold
  const pane = (a, v, z) => [x + a * r, v, z + d]
  const p = (a, f, z) => pane(f * Math.cos(a), y + h * f * Math.sin(a), z)
  face(q, x, b, d + 0.014, 2 * r, y - b, 0x2e3137)
  for (let i = 0; i < 10; i++) {
    const a = (i * pi) / 10,
      t = a + pi / 10
    q(
      p(a, 0, 0.025),
      p(a, 1, 0.025),
      p(t, 1, 0.025),
      p(t, 0.016, 0.025),
      colors[(i + phase) % colors.length],
    )
    ribbon(q, p(a, 0.107, 0.053), p(a, 1, 0.053), 0.024, ivory)
    if (exposed) {
      ribbon(q, p(a, 0.672, 0.053), p((t + a) * 0.5, 0.963, 0.053), 0.019, ivory)
      ribbon(q, p((t + a) * 0.5, 0.963, 0.053), p(t, 0.672, 0.053), 0.019, ivory)
    }
  }
  loop(q, x, y, d + 0.061, 0.026, 0.028, 0.128, ivory, 10, pi)
  arch(q, x, y, d + 0.212, r, h, 0.151, 0.218, white)
  arch(q, x, y, d + 0.256, r + 0.097, h + 0.097, 0.039, 0.061, ivory)
  arch(q, x, y, d + 0.141, r + 0.153, h + 0.153, 0.047, 0.139, ivory)
  box(x, y - 0.049, d + 0.105, 2 * r + 0.211, 0.121, 0.212, white)
  for (let j = 0; j < 4; j++) {
    const a = x + (j - 1.5) * r * 0.491,
      wr = r * 0.211
    const c = colors[(phase + j) % colors.length]
    face(q, a, b, d + 0.032, wr * 2, 1.849, c)
    for (let k = 0; k < 6; k++) {
      const u = a + wr * ((k + 0.5) / 3 - 1)
      const top = y - 0.239 - 0.065 * Math.abs(k - 2.5)
      const bot = exposed ? b + 1.09 * Math.cos(k * 0.34) ** 2 : b
      face(
        q,
        u,
        bot,
        d + 0.044,
        wr * 0.282,
        top - bot,
        exposed ? [0x662838, 0x522a36, 0x773d47][k % 3] : [0xaea69a, 0x847e75, 0xa69f91][k % 3],
      )
    }
    const fan = (k, v) => [
      a + wr * Math.cos((k * pi) / 9),
      v ?? y - 0.396 + 0.236 * Math.sin((k * pi) / 9),
      d + 0.054,
    ]
    for (let k = 0; k < 9; k++)
      q(fan(k), fan(k + 1), fan(k + 1, y - 0.099), fan(k, y - 0.099), white)
    for (const s of [-1, 1]) {
      const end = a + s * wr
      face(q, end, b, d + 0.059, 0.032, 1.889, ivory)
    }
  }
  for (let j = 0; j < 5; j++)
    box(x + (j - 2) * r * 0.491, y - 1.176, d + 0.072, 0.074, 2.101, 0.111, white)
  for (const s of [-1, 1]) {
    const a = x + s * (r + 0.082)
    box(a, 6.407, d + 0.083, 0.154, 2.219, 0.178, ivory)
    box(a, y, d + 0.143, 0.324, 0.107, 0.267, white)
    box(a, y - 0.098, d + 0.091, 0.269, 0.093, 0.196, ivory)
  }
  box(x, 8.762, d + 0.117, 0.189, 0.192, 0.231, white)
  if (stoneRail) return
  // Delicate return rail, with double loops visible above and below the bunting.
  box(x, 5.138, d + 0.241, w - 0.04, 0.123, 0.624, ivory)
  for (const y of [5.219, 6.063]) box(x, y, d + 0.539, w - 0.139, 0.038, 0.054, white)
  for (let j = 0; j < 11; j++) {
    const a = x + ((j - 5) * (w - 0.223)) / 11
    face(q, a, 5.235, d + 0.535, 0.022, 0.837, ivory)
    for (const s of [-1, 1]) {
      const y = 5.631 + s * 0.261
      if (!covered) loop(q, a, y, d + 0.551, 0.086, 0.152, 0.015, white, 10)
    }
  }
}

function topRail(box, q, L, h, d, warmSide) {
  for (const [y, thick, dep, c] of [
    [9.11, 0.087, 0.121, ivory],
    [9.218, 0.123, 0.194, white],
    [9.392, 0.226, 0.112, 0xbfb6a0],
    [9.556, 0.101, 0.231, ivory],
    [9.693, 0.204, 0.322, white],
    [9.832, 0.079, 0.387, 0xddcdb8],
  ]) {
    box(0, y, d * 0.5 + dep * 0.5, L + 0.011, thick, d + dep, c)
  }
  for (let j = 0; j < 26; j++)
    box(((j - 12.5) * L) / 26, 9.469, d + 0.185, 0.117, 0.159, 0.211, ivory)
  if (warmSide) {
    for (const y of [9.886, 10.466]) box(0, y, d - 0.026, L, 0.095, 0.284, ivory)
    for (let k = 0; k < 4; k++) {
      const a = L * (k / 4 - 0.375)
      box(a - L * 0.119, 10.17, d - 0.026, 0.239, 0.592, 0.26, gray)
      for (let j = 0; j < 10; j++) {
        const u = a + (j - 4.5) * L * 0.021
        for (const [y, r, t] of [
          [9.925, 0.063, 0.09],
          [10.016, 0.084, 0.045],
          [10.202, 0.045, 0.039],
          [10.278, 0.039, 0.07],
        ]) {
          const H = y < 10 ? 0.092 : y < 10.1 ? 0.188 : y < 10.26 ? 0.078 : 0.136
          for (const s of [-1, 1]) {
            const z = d + (s === 1 ? 0.061 : -0.097)
            q([u - r, y, z], [u + r, y, z], [u + t, y + H, z], [u - t, y + H, z], ivory)
          }
        }
      }
    }
  } else {
    box(0, h + 0.312, d - 0.049, L, 0.604, 0.25, gray)
    box(0, h + 0.623, d - 0.049, L, 0.124, 0.334, ivory)
  }
}

function wrapping(q, w, L) {
  const Mier = w.m < 2313,
    Bolivar = w.m > 2376
  const length = L + (Mier ? northBay - 1.584 : 0)
  const panel = (u, j) => {
    const a = L * 0.5 + 0.05 - (length + 0.1) * u
    const envelope = Math.sin(pi * u)
    const wave = 2.59 * a + 0.83 * j
    const tail = Bolivar ? Math.max(0, 1 - 9 * u) : 0
    return [
      a,
      6.044 -
        0.31 * j +
        (0.051 * Math.sin(a * 1.634) + 0.023 * Math.sin(wave)) * envelope -
        tail * 0.346,
      4.047 + (0.038 * Math.sin(wave) + 0.033 * Math.cos(a * 1.281)) * envelope,
    ]
  }
  const n = Math.ceil(length / 0.147)
  for (let k = 0; k < n; k++)
    for (let j = 0; j < 3; j++)
      q(
        panel(k / n, j),
        panel((k + 1) / n, j),
        panel((k + 1) / n, j + 1),
        panel(k / n, j + 1),
        flag[j],
      )
  if (Mier) {
    const a = -L * 0.5 - northBay + 1.638
    // Small embroidered shield in the centre of the yellow band.
    const x = a + 2.69
    const b = 5.575
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const v = x + s * (0.146 + j * 0.036)
        q(
          [x, b - 0.074, 4.134],
          [v, b + 0.136 - j * 0.063, 4.134],
          [v, b + 0.039 - j * 0.064, 4.134],
          [x, b - 0.116, 4.134],
          flag[j],
        )
      }
      q(
        [x, b + 0.117, 4.142],
        [x + s * 0.178, b + 0.193, 4.142],
        [x + s * 0.079, b + 0.085, 4.142],
        [x, b + 0.081, 4.142],
        0x5d3921,
      )
    }
    loop(q, x, b, 4.151, 0.001, 0.001, 0.116, 0x3e606e)
    loop(q, x, b, 4.154, 0.113, 0.112, 0.028, 0x9d722b)
    loop(q, x, b, 4.158, 0.011, 0.013, 0.052, 0xc69b43)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 5; k++) {
        const p = (t, v) => [a + t * 0.029, 5.913 - 0.317 * j + v * 0.053 + t * 0.011, 4.082]
        q(
          p(k, 2),
          p(k + 1, 2),
          p(k + 1, -2),
          p(k, -2),
          [0x8e5931, 0xc2a443, 0x426562, 0x9c862d, 0x7b493f][k],
        )
      }
  }
}
function newsstand(box, q, a, w, seed) {
  // Mesas con faldón, revistas en escalera y pliegues en el toldo.
  const palette = [0xc79c5d, 0xd6ccb8, 0x87375a, 0x32617b, 0x4e6650, 0xb25938, 0xbba885]
  const tarp = [0x173773, 0x213b79, 0x1e3261, 0x1b3968, 0x1a3476][seed % 5]
  const shade = seed < 5 || (seed > 17 && seed < 24) ? 0xc44929 : 0xa31c21
  const empty = [2, 5, 18, 26].includes(seed)
  const timber = seed === 21 || seed === 20
  const W = w * 0.698
  if (timber) {
    for (let j = 0; j < 7; j++) {
      const x = a + (j - 3) * 0.283,
        t = 1.187 + rand(seed * 6 + j) * 0.629,
        base = 0.159
      const col = j % 2 ? 0xb8976b : 0xb29773
      q(
        [x - 0.133, base, 0.745],
        [x + 0.133, base, 0.745],
        [x + 0.048, t, 0.173],
        [x - 0.216, t, 0.173],
        col,
      )
      ribbon(q, [x - 0.128, 0.291, 0.689], [x - 0.205, t, 0.182], 0.019, 0x856345)
    }
    return
  }
  if (empty) {
    for (const s of [-1, 1]) {
      box(a + s * W * 0.497, 1.193, 0.262, 0.034, 2.161, 0.046, ivory)
      for (const y of [0.419, 1.16, 1.74])
        box(a + s * W * 0.491, y, 0.563, 0.033, 0.035, 0.677, ivory)
      box(a + s * W * 0.491, 0.686, 0.895, 0.042, 1.071, 0.047, ivory)
    }
    box(a, 2.27, 0.262, W, 0.039, 0.049, ivory)
    box(a, 0.582, 0.883, W, 0.063, 0.042, steel)
    return
  }
  box(a, 0.558, 0.615, W, 0.837, 0.983, tarp)
  box(a, 1.003, 0.615, W + 0.066, 0.064, 1.011, 0x735038)
  for (let j = 0; j < 14; j++) {
    const p = (k, t) => [
      a + W * (k / 14 - 0.5),
      0.952 - 0.731 * t + 0.052 * Math.sin(k) * t,
      1.133 + 0.044 * Math.sin(k * 2.35 + seed) * t,
    ]
    q(p(j, 0), p(j + 1, 0), p(j + 1, 1), p(j, 1), tarp)
  }
  for (const s of [-1, 1]) box(a + s * (W * 0.5 - 0.037), 1.245, 0.277, 0.028, 2.204, 0.039, steel)
  const roof = (k, v) => [
    a + (W + 0.061) * (k / 12 - 0.5),
    2.422 - v * 0.197 - 0.052 * Math.sin((pi * k) / 12),
    0.262 + v,
  ]
  const open = seed % 4 === 1 || seed === 27
  if (open) box(a, 2.329, 0.269, W, 0.037, 0.043, steel)
  for (let k = 0; k < (open ? 0 : 12); k++) {
    const edge = (j) => [roof(j, 1)[0], roof(j, 1)[1] - 0.166 + 0.027 * Math.sin(j), 1.27]
    q(roof(k, 0), roof(k + 1, 0), roof(k + 1, 1), roof(k, 1), shade)
    q(roof(k, 1), roof(k + 1, 1), edge(k + 1), edge(k), shade)
  }
  for (let j = 0; j < 3; j++) {
    const depth = 1.082 - 0.239 * j,
      y = 1.042 + 0.161 * j
    box(a, y, depth - 0.113, W, 0.055, 0.249, 0x8c633d)
    for (let k = 0; k < 9; k++) {
      const x = a + W * ((k + 0.5) / 9 - 0.5),
        z = depth + 0.075,
        n = seed * 41 + k * 173 + j * 48
      const p = (u, v) => [x + (W * u) / 9, y + 0.044 + v * 0.224, z - v * 0.127]
      q(p(-0.469, 0), p(0.469, 0), p(0.469, 1), p(-0.469, 1), palette[Math.floor(rand(n) * 7)])
      face(q, x, y + 0.176, z - 0.061, W * 0.077, 0.022, 0xe9dcc1)
      face(q, x, y + 0.094, z - 0.019, W * 0.046, 0.067, palette[(n + 3) % 7])
      for (const f of [0, 0.054])
        q(
          p(-0.421, 0.814 + f),
          p(0.378, 0.814 + f),
          p(0.378, 0.855 + f),
          p(-0.421, 0.855 + f),
          0xe9d7a5,
        )
      if (!open && j === 2) {
        box(x, 1.778, 0.327, W * 0.099, 0.52, 0.061, palette[(n + seed) % 7])
        face(q, x, 1.906, 0.367, W * 0.085, 0.043, 0xe2dcc5)
        face(q, x, 1.705, 0.369, W * 0.062, 0.125, palette[n % 7])
      }
    }
  }
}

function traffic(box, q, a, y, z, stop = false) {
  const dark = 0x303938
  box(a, y, z, 0.372, 0.994, 0.317, 0x51564f)
  for (let j = 0; j < 3; j++) {
    const b = y + 0.305 - j * 0.309
    for (let k = 0; k < 14; k++) {
      const p = (u, r, v) => [
        a + r * Math.cos((u * 2 * pi) / 14),
        b + r * Math.sin((u * 2 * pi) / 14),
        z + v,
      ]
      q(p(k, 0.14, 0.163), p(k + 1, 0.14, 0.163), p(k + 1, 0.14, 0.271), p(k, 0.14, 0.271), dark)
      q(
        p(k, 0.122, 0.174),
        p(k + 1, 0.122, 0.174),
        p(k + 1, 0.001, 0.174),
        p(k, 0.001, 0.174),
        (stop ? [0xda4835, 0x58472f, 0x214536] : [0x562b2b, 0x58472f, 0x58eca8])[j],
      )
      if (k < 7)
        q(
          p(k, 0.141, 0.271),
          p(k + 1, 0.141, 0.271),
          p(k + 1, 0.143, 0.463),
          p(k, 0.143, 0.463),
          dark,
        )
    }
    loop(q, a, b, z + 0.268, 0.122, 0.122, 0.021, dark, 14)
    if (j === (stop ? 0 : 2))
      loop(q, a, b, z + 0.178, 0.044, 0.044, 0.015, stop ? 0xff825e : 0x9dffd5, 11)
  }
  box(a, y + 0.47, z, 0.406, 0.083, 0.338, dark)
  box(a, y, z - 0.273, 0.082, 0.085, 0.38, dark)
}
function northCorner(box, q, L, h, d) {
  const x = -(L + northBay) * 0.5
  const a = x - northBay * 0.5
  const localBox = (u, y, f, w, t, z, c) => box(x + u, y, f, w, t, z, c)
  const offset = ([u, y, f]) => [x + u, y, f]
  const localQuad = (u, v, w, z, c) => q(offset(u), offset(v), offset(w), offset(z), c)
  box(x, 7.446, d / 2, northBay, 4.866, d, gray)
  box(x, 5.067, 1.817, northBay, 0.143, 3.69, ivory)
  box(x, 5.211, 1.84, northBay, 0.1, 3.836, white)
  box(x - 0.639, 0.063, 1.816, northBay + 1.27, 0.138, 3.856, 0x8f877f)
  for (let k = 0; k < 8; k++) {
    for (let j = 0; j < 6; j++)
      box(
        a - 1.284 + (k + 0.5) * 0.592,
        0.135,
        0.277 + 0.592 * j,
        0.583,
        0.007,
        0.586,
        k < 2 ? 0xaeaa9e : 0x948f85,
      )
  }
  box(a - 1.35, 0.075, 1.838, 0.184, 0.14, 3.786, 0xc3b8a6)
  pier(box, q, a, d, true)
  lower(box, q, x, northBay, D, true)
  upperBay(box, q, x, northBay, d, true, 4)
  topRail(localBox, localQuad, northBay, h, d, true)
  endBay(box, q, L + northBay * 2, -1)
  // The recessed entrance has a dark glazed double door and fanlight,
  // visible through the first arch from the intersection looking west.
  box(x, 2.512, -0.962, northBay, 5.024, 1.988, 0xa39a83)
  box(x, 1.578, 0.065, 2.117, 3.127, 0.171, 0x39332e)
  for (const s of [-1, 1]) {
    const u = x + s * 0.49
    box(u, 1.132, 0.172, 0.901, 1.909, 0.093, 0x382c24)
    box(u, 2.4, 0.171, 0.869, 0.766, 0.091, 0x252e2d)
    for (let i = 0; i < 4; i++) box(u, 1.164 + 0.205 * i, 0.221, 0.753, 0.164, 0.014, 0x4c3a2c)
    box(u - s * 0.281, 1.321, 0.251, 0.044, 0.365, 0.056, 0xdcb77d)
    box(x + s * 1.108, 1.684, 0.127, 0.151, 3.108, 0.171, ivory)
    box(x + s * 1.097, 3.096, 0.185, 0.293, 0.102, 0.197, white)
  }
  for (let i = 0; i < 16; i++) {
    const arc = (k) => [
      x + 1.017 * Math.cos((k * pi) / 16),
      3.08 + 0.805 * Math.sin((k * pi) / 16),
      0.105,
    ]
    q([x, 3.077, 0.105], arc(i), arc(i + 1), [x + 0.01, 3.078, 0.105], 0x322f2c)
    if (i % 2 === 0) ribbon(q, [x, 3.081, 0.131], [arc(i)[0], arc(i)[1], 0.131], 0.03, ivory)
  }
  arch(q, x, 3.079, 0.217, 1.017, 0.802, 0.144, 0.116, ivory)
  box(x, 3.056, 0.157, 2.138, 0.102, 0.166, ivory)
  // Enamel sign on the return pier. The corner of the side balcony
  // has a pair of gooseneck lamps just above the semaphore.
  box(a + 0.435, 3.177, 3.705, 0.589, 0.34, 0.089, 0xe3a933)
  for (let j = 0; j < 3; j++) face(q, a + 0.444, 3.071 + 0.071 * j, 3.756, 0.394, 0.027, 0x514333)
  for (const y of [6.333, 6.885]) {
    box(a - 0.263, y, 3.568, 0.502, 0.052, 0.057, 0x716b57)
    box(a - 0.471, y + 0.072, 3.558, 0.132, 0.182, 0.151, 0x504e41)
    box(a - 0.471, y + 0.024, 3.646, 0.101, 0.073, 0.044, 0xffedbb)
  }
}
function endBay(box, q, L, s) {
  const side = (p) => [s * (L / 2 + p[2]), p[1], 1.752 - s * p[0]]
  const sidebox = (x, y, z, w, h, depth, c) => box(...side([x, y, z]), depth, h, w, c)
  const sidequad = (a, b, c, d, hue) => q(side(a), side(b), side(c), side(d), hue)
  const old = s === -1
  lower(sidebox, sidequad, 0, 3.108, 0.074, old)
  const a = s * (L * 0.5 - 0.042)
  pier(box, q, a, 0.212, true)
  for (const v of [-1, 1])
    sidebox(v * 1.63, 4.113, -0.132, 0.205, 1.911, 0.419, old ? stone : 0xb5b6a1)
  upperBay(sidebox, sidequad, 0, 3.098, 0.019, old, 2)
  for (const [y, h, d] of [
    [5.088, 0.144, 0.288],
    [5.21, 0.072, 0.24],
    [9.12, 0.116, 0.153],
    [9.243, 0.135, 0.176],
    [9.523, 0.141, 0.233],
    [9.692, 0.163, 0.322],
    [9.821, 0.1, 0.378],
  ]) {
    sidebox(0, y, d * 0.382, 3.52, h, d * 1.21, white)
  }
  if (old) {
    traffic(sidebox, sidequad, 1.664, 3.196, 0.554, true)
    traffic(box, q, -L * 0.5 + northBay + 0.804, 3.077, 3.971)
    box(-L * 0.5 + northBay + 0.363, 3.077, 3.734, 0.811, 0.062, 0.081, steel)
    sidebox(-1.532, 3.966, 0.109, 0.461, 0.373, 0.076, 0x29444b)
    for (let j = 0; j < 4; j++)
      sidebox(-1.532, 3.868 + j * 0.044, 0.152, 0.344, 0.012, 0.011, 0xa9a288)
    for (const s of [-1, 1]) {
      const x = L * -0.439 + s * 0.316
      box(x, 3.172, 0.086, 0.552, 0.331, 0.098, s === 1 ? 0x2d4149 : 0xc28a3c)
      for (let j = 0; j < 3; j++)
        face(q, x, 3.069 + j * 0.074, 0.148, 0.411, 0.023, s === 1 ? 0xb1a581 : 0x533c2b)
    }
    // Cables grapados al borde bajo del balcón.
    for (let u = 0; u < 5; u++) {
      const p = (k, v) => [
        -L * 0.5 - 0.39 + 0.003 * u - v,
        5.174 + 0.025 * u - 0.133 * Math.sin((k * pi) / 13),
        3.783 - 0.839 * k,
      ]
      for (let j = 0; j < 13; j++) q(p(j, 0), p(j + 1, 0), p(j + 1, 0.016), p(j, 0.016), 0x312c26)
    }
    box(-L * 0.5 + 0.352, 11.68, 3.266, 0.052, 3.589, 0.051, 0x88887d)
    roundPillar(q, -L * 0.5 + 0.352, 3.266, 13.442, 0.116, 0.084, 0.014, 0xb98d45)
  } else {
    traffic(sidebox, sidequad, -1.832, 3.094, 0.382)
  }
}

function lateral(w, rawBox, rawQuad) {
  const L = w.width,
    mier = w.u > 0
  const reach = w.front.mierReturn ? returnWall : 0
  const box = (a, b, d, u, h, z, c) => rawBox(a, b, d + reach, u, h, z, c)
  const move = ([a, b, d]) => [a, b, d + reach]
  const q = (a, b, c, d, t) => rawQuad(move(a), move(b), move(c), move(d), t)
  if (reach) {
    rawBox(0, 4.91, reach * 0.492, L, 9.82, reach * 1.021, 0xb3b099)
    // Bring the sidewalk forward with the side elevation. Keep the lane
    // open between the curb and the opposite bank.
    rawBox(0, 0.061, reach + 0.144, L, 0.141, 2.602, 0x968e83)
    for (let k = 0; k < 19; k++) {
      const a = L * ((k + 0.5) / 19 - 0.5)
      rawBox(a, 0.073, reach + 1.387, L / 19 - 0.012, 0.143, 0.183, 0xb8ad98)
      for (let j = 0; j < 2; j++)
        rawBox(a, 0.14, reach + 0.468 + j * 0.544, L / 19 - 0.011, 0.012, 0.533, 0xb4aea5)
    }
  }
  const hue = mier ? 0xc4bca9 : 0xc9c6b6
  box(0, 4.962, 0.048, L, 9.699, 0.183, hue)
  box(0, 0.66, 0.146, L, 1.095, 0.173, 0x6a6b67)
  box(0, 1.201, 0.178, L, 0.091, 0.228, 0x565854)
  for (const [y, t, d] of [
    [5.126, 0.13, 0.33],
    [5.293, 0.088, 0.27],
    [9.136, 0.072, 0.212],
    [9.39, 0.146, 0.294],
    [9.651, 0.203, 0.492],
    [9.796, 0.137, 0.56],
  ]) {
    box(0, y, d / 2, L, t, d, ivory)
  }
  box(0, 9.976, 0.061, L, 0.338, 0.316, hue)
  for (let j = 0; j < 4; j++) {
    const a = L * ((j + 0.5) / 4 - 0.5)

    const bolivar = !mier && w.m > 2395 && w.m < 2415
    upperBay(box, q, a, L * 0.25, 0.162, false, j, bolivar, bolivar)
    if (bolivar) {
      // Balusters visible over the blind return wall on Bolívar.
      box(a, 5.409, 0.386, 2.481, 0.143, 0.657, ivory)
      box(a, 6.273, 0.513, 2.441, 0.177, 0.374, ivory)
      box(a, 6.393, 0.527, 2.513, 0.071, 0.429, white)
      for (let k = 0; k < 8; k++) {
        const x = a + (k - 3.5) * 0.286
        for (let m = 0; m < 6; m++) {
          const r = [0.089, 0.075, 0.1, 0.061, 0.047, 0.073, 0.094]
          const at = (j, y, g) => [
            x + g * Math.cos((j * pi) / 5),
            5.474 + 0.119 * y,
            0.534 + g * Math.sin((j * pi) / 5),
          ]
          for (let j = 0; j < 5; j++)
            q(
              at(j, m, r[m]),
              at(j + 1, m, r[m]),
              at(j + 1, m + 1, r[m + 1]),
              at(j, m + 1, r[m + 1]),
              ivory,
            )
        }
      }
      if (j === 0 || j === 2) {
        const hue = 0xf5efdf
        box(a, 2.927, 0.196, 1.263, 2.143, 0.124, hue)
        box(a, 2.952, 0.266, 1.114, 2.069, 0.042, 0x47433f)
        box(a, 2.176, 0.299, 1.06, 0.491, 0.042, 0x7e6056)
        for (let i = -4; i <= 4; i++) box(a + 0.119 * i, 2.976, 0.338, 0.019, 2.072, 0.024, hue)
        for (let i = -2; i <= 2; i++) box(a, 2.971 + i * 0.354, 0.351, 1.151, 0.021, 0.022, hue)
        box(a, 1.875, 0.321, 1.318, 0.099, 0.358, hue)
        box(a, 4.049, 0.252, 1.303, 0.107, 0.311, hue)
      }
    }
    const door = (j === 0 && mier) || (j === 3 && !mier)
    if (door) {
      box(a, 2.027, 0.155, 1.532, 3.887, 0.127, 0x5b4434)
      for (let k = 0; k < 4; k++) {
        const x = a + (k - 1.5) * 0.354
        box(x, 2.237, 0.227, 0.312, 3.323, 0.053, 0x74543c)
        box(x, 2.714, 0.261, 0.278, 1.811, 0.041, 0x353b40)
        box(x, 0.932, 0.264, 0.264, 0.871, 0.044, 0x63412f)
      }
      box(a, 4.062, 0.223, 1.781, 0.154, 0.411, ivory)
    } else {
      box(a, 2.971, 0.153, 1.298, 2.172, 0.078, 0xaaa08e)
      box(a, 2.972, 0.178, 1.117, 2.016, 0.04, 0xb6ae9d)
      box(a, 1.842, 0.188, 1.401, 0.126, 0.33, ivory)
    }
    for (const s of [-1, 1]) {
      box(a + s * 0.746, 4.881, 0.219, 0.194, 0.334, 0.427, ivory)
      box(a + s * 0.746, 4.988, 0.304, 0.272, 0.164, 0.519, white)
      box(a + s * 0.746, 4.745, 0.171, 0.151, 0.127, 0.241, 0xd3c7ac)
      for (let n = 1; n < 5; n++)
        box(a + s * 0.746, 4.682 + 0.066 * n, 0.302 + n * 0.032, 0.18, 0.029, 0.069, white)
    }
    if (mier && w.x > -1060) {
      const z = 0.365
      box(a - 0.991, 5.077, z, 0.054, 0.286, 0.152, steel)
      box(a - 0.991, 5.046, z + 0.157, 0.124, 0.143, 0.223, 0x3c3430)
      box(a - 0.991, 5.036, z + 0.286, 0.079, 0.098, 0.066, 0xede1ab)
    }
  }
  for (let k = 0; k < 3; k++) {
    const color = k === 0 ? 0x928879 : 0xa59783
    for (let j = 0; j < 15; j++) {
      const x = L * ((j + 0.5) / 15 - 0.5)
      box(x, 9.493 - 0.061 * k, 0.207 - 0.02 * k, 0.124 + 0.03 * k, 0.064, 0.32 - 0.041 * k, color)
    }
  }
}

export function recova(w, p, rawBox, rawQuad) {
  const scale = p.arcade || p.mierReturn ? arcadeScale : 1
  const box = (a, b, d, u, h, z, c) => rawBox(a, b * scale, d, u, h * scale, z, c)
  const rise = ([a, b, d]) => [a, b * scale, d]
  const q = (a, b, c, d, t) => rawQuad(rise(a), rise(b), rise(c), rise(d), t)
  if (!p.arcade) return lateral(w, box, q)
  const L = w.width,
    h = p.h / scale,
    width = L / 4,
    d = D - 0.217
  const first = w.m < 2313,
    last = w.m > 2376
  const front = w.m < 2326
  box(0, 7.446, d / 2, L + 0.016, 4.866, d, gray)
  box(0, 5.067, 1.817, L, 0.143, 3.69, ivory)
  box(0, 5.211, 1.84, L, 0.1, 3.836, white)
  box(0, 0.064, D * 0.509, L, 0.133, D * 1.032, 0x97938b)
  for (let j = 0; j < 6; j++) box(0, 0.133, 0.26 + j * 0.592, L, 0.004, 0.014, 0x625d58)
  for (let j = 0; j < 17; j++)
    box(((j - 8) * L) / 17, 0.134, D * 0.507, 0.014, 0.004, D * 1.014, 0x68645f)
  for (let j = 0; j < 4; j++) {
    const a = L * ((j + 0.5) / 4 - 0.5)
    const n = 4 * Math.round((w.m - 2306) / 12.5) + j
    const exposed = n < 6
    const edge = a - width / 2
    pier(box, q, edge, D - 0.216, n === 0 || n === 6)
    lower(box, q, a, width, D, exposed)
    upperBay(box, q, a, width, d, exposed, n % 5, n >= 6 && n !== 27)
    if (n > 0 && n % 5 !== 4 && n !== 13) newsstand(box, q, a, width, n)
    // Vanos de servicio y paños ciegos del muro interior.
    if ([1, 5, 7, 9, 11, 14, 17, 19, 20, 22, 25, 27].includes(n)) {
      const wash = n < 6 ? 0xc7bdab : 0xbab19d
      box(a, 2.527, 0.026, width - 0.022, 4.95, 0.071, wash)
      box(a, 0.641, 0.073, width - 0.022, 1.079, 0.072, n < 6 ? 0x695a51 : 0x505451)
      box(a, 1.188, 0.089, width, 0.059, 0.165, 0x88806f)
      if (n % 3 === 2 || (n % 3 === 1 && n > 8)) {
        box(a, 2.329, 0.081, 1.255, 1.94, 0.089, 0x504947)
        for (let j = -5; j <= 5; j++) box(a + j * 0.116, 2.31, 0.151, 0.022, 2.03, 0.027, ivory)
        for (let j = -3; j <= 3; j++) box(a, 2.312 + j * 0.257, 0.154, 1.229, 0.02, 0.022, ivory)
      }
    }
    if (!exposed) {
      box(edge, 6.378, d + 0.068, 0.151, 2.296, 0.152, 0x9e9e90)
      box(edge, 7.661, d + 0.072, 0.322, 0.153, 0.223, white)
      box(edge, 7.859, d + 0.174, 0.066, 0.286, 0.118, steel)
      box(edge, 7.878, d + 0.253, 0.102, 0.164, 0.108, 0xf4d69e)
    }
    if (n % 3 === 1) {
      box(a, 4.883, 2, 0.51, 0.064, 0.111, steel)
      box(a, 4.844, 2, 0.454, 0.021, 0.096, 0xefddad)
    }
  }
  topRail(box, q, L, h, d, front)
  wrapping(q, w, L)
  if (first) northCorner(box, q, L, h, d)
  if (last) {
    pier(box, q, L * 0.5, D - 0.216, true)
    endBay(box, q, L, 1)
  }
  if (p.main) {
    for (let s of [-1, 1]) {
      const a = L * 0.14 * s
      box(a, 8.61, 3.782, 0.045, 5.233, 0.054, 0x605d57)
      for (let k = 0; k < 18; k++)
        for (let j = 0; j < 3; j++) {
          const p = (u, v) => [
            a + s * u * 0.083,
            11.207 - 0.237 * v - 0.019 * u,
            3.82 + 0.118 * Math.sin(u * 0.463 + v * 0.394),
          ]
          q(p(k, j), p(k + 1, j), p(k + 1, j + 1), p(k, j + 1), s === 1 ? red : flag[j])
        }
    }
  }
}
