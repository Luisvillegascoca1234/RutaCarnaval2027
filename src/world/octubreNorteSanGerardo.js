import { rejas, seto } from './edificiosPagador'
import { cal, oscuro, gris, hierro, lados, kiosco } from './octubreNortePiezas'
import { cespedVivo } from './jardinFachada'

const verde = 0x275347,
  bordo = 0x734132,
  piedra = 0xafa18c,
  teja = 0xaf6243
const crema = 0xe7d4b0,
  moldura = 0xd4b993,
  pavimento = 0xb7ac9d
const { abs, cos, sin, PI } = Math

// Faldón con remates de media caña. Las líneas de las tejas siguen
// la pendiente y se acortan al acercarse a las limatesas.
export function tejado(g, detalle, a, b, y, d, f, h, limatesa) {
  const { quad, box } = g
  const l = a + limatesa,
    r = b - limatesa,
    cumbre = d - f
  if (!detalle) {
    quad([a, y, d], [b, y, d], [r, y + h, cumbre], [l, y + h, cumbre], teja)
    quad([a, y, d - 2 * f], [b, y, d - 2 * f], [r, y + h, cumbre], [l, y + h, cumbre], 0x8f5036)
    for (const [x, X] of [
      [a, l],
      [b, r],
    ])
      quad([x, y, d], [x, y, d - 2 * f], [X, y + h, cumbre], [X, y + h, cumbre], 0xa95e42)
    box((a + b) / 2, y + h, cumbre, r - l + 0.18, 0.151, 0.168, teja)
    box((a + b) / 2, y - 0.051, d - 0.093, b - a, 0.136, 0.171, 0x78503c)
    return
  }
  const n = Math.ceil((b - a) / 0.217)
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * (b - a)) / n,
      k = Math.min(1, (x - a) / limatesa, (b - x) / limatesa)
    const t = Math.max(0.05, k)
    box(
      x,
      y + h * t * 0.5 + 0.009,
      d - f * t * 0.5,
      0.077,
      0.076,
      Math.hypot(h, f) * t + 0.083,
      0xc77c55,
      -Math.atan2(h, f),
    )
    if (f < 2.5) g.ring(x, y - 0.042, d + 0.029, 0.051, 0.054, 0.023, 0xc1825b, 8)
  }
  for (let i = 1; i < f / 0.357; i++) {
    const k = (i * 0.357) / f
    box((a + b) / 2, y + h * k + 0.013, d - k * f, b - a - 2 * k * limatesa, 0.037, 0.047, 0x88482f)
  }
}

function columna(g, x, d, y, h, r) {
  const { round, box } = g
  round(x, y, y + h, d, r, cal, r * 0.877, 10)
  for (const [v, k] of [
    [y, 1.575],
    [y + 0.139, 1.184],
    [y + h - 0.131, 1.167],
    [y + h - 0.06, 1.416],
  ]) {
    round(x, v, v + 0.081, d, k * r, verde, k * r, 10)
  }
  box(x, y + 0.052, d, r * 3, 0.097, r * 3, verde)
}

function jardinMaterno(g, detalle) {
  const { W, box, panel } = g,
    x = 0.424 * W
  if (!detalle) {
    box(W / 2, 0.135, -2.577, W, 0.182, 5.163, pavimento)
    box(x, 0.704, -0.036, 1.773, 1.121, 0.083, bordo)
    for (const s of lados) {
      const ancho = s < 0 ? x - 2.081 : W - x - 2.081
      const a = s < 0 ? 0 : x + 2.081,
        n = s < 0 ? 3 : 4
      box(a + ancho / 2, 0.586, -0.165, ancho, 1.044, 0.353, 0x928471)
      box(a + ancho / 2, 1.062, -0.122, ancho, 0.095, 0.429, 0x897864)
      box(a + ancho / 2, 0.239, -1.842, ancho, 0.067, 3.077, 0x89835c)
      cespedVivo(g, a, a + ancho, -0.36, -3.37, 0.265, 0x89835c, 0.265, a + ancho > W - 1 ? 0.8 : 0)
      for (let j = 0; j <= n; j++) {
        const p = a + 0.192 + ((ancho - 0.384) * j) / n
        box(p, 1.81, -0.146, 0.349, 1.689, 0.377, cal)
        for (const y of [1.147, 2.602]) box(p, y, -0.144, 0.407, 0.097, 0.415, verde)
        box(p, 2.687, -0.144, 0.331, 0.093, 0.343, 0x397057)
        box(p, 2.751, -0.144, 0.199, 0.055, 0.218, verde)
      }
      const t = x + s * 1.782
      box(t, 1.587, -0.236, 0.617, 2.882, 0.69, 0x887c6a)
      box(t, 2.955, -0.163, 0.768, 0.214, 0.831, 0x766b5d)
      box(x + 1.206 * s, 0.588, -0.179, 0.563, 1.063, 0.523, 0x84725e)
      columna(g, x + s * 1.149, -0.128, 1.091, 1.888, 0.168)
      box(x + s * 0.89, 1.489, -0.016, 0.079, 2.652, 0.108, bordo)
    }
    box(x, 3.087, -0.105, 4.562, 0.238, 1.607, 0x785039)
  } else {
    for (const s of lados) {
      const ancho = s < 0 ? x - 2.081 : W - x - 2.081,
        a = s < 0 ? 0 : x + 2.081,
        n = Math.ceil(ancho / 2.146)
      for (let j = 0; j < n; j++)
        panel(a + ((j + 0.5) * ancho) / n, 0.571, 0.031, ancho / n, 1.033, 0xa4937e, 'piedra')
      rejas(g, a + ancho / 2, 1.839, -0.052, ancho, 1.589, verde)
      seto(g, a + 0.325, a + ancho - 0.372, -1.328, 1.832)
    }
    rejas(g, x, 2.084, 0.016, 1.754, 1.718, bordo)
    box(x, 1.544, 0.034, 0.066, 2.787, 0.054, bordo)
  }
  tejado(g, detalle, x - 2.609, x + 2.609, 3.214, 1.038, 1.57, 0.867, 1.023)
  kiosco(g, detalle, W * 0.255, 0.378, 0x275347, 0x417c77)
  kiosco(g, detalle, W * 0.568, 0.382, 0x397363, 0x325e76)
}

function galeriaMaterno(g, detalle) {
  const { W, H, box, panel, arch } = g
  const d = -4.7,
    frente = d - 1.733,
    n = 7,
    paso = W / n
  if (!detalle) {
    box(W / 2, H * 0.5, frente - 3.409, W, H, 6.818, cal)
    box(W / 2, 0.374, d - 0.885, W, 0.468, 2.397, verde)
    box(W / 2, 0.588, d - 0.926, W, 0.129, 2.43, 0xcdbfa9)
    box(W / 2, H - 0.433, d - 0.948, W, 0.826, 2.542, cal)
    box(W / 2, H - 0.073, d - 0.962, W, 0.165, 2.777, verde)
    box(W / 2, 1.057, frente + 0.075, W, 0.746, 0.153, verde)
    for (let j = 0; j <= n; j++) {
      const a = 0.143 + ((W - 0.286) * j) / n
      if (j !== 0 && j !== n) {
        for (const s of lados) columna(g, a + 0.237 * s, d, 0.665, H - 1.493, 0.153)
      } else columna(g, a, d, 0.665, H - 1.493, 0.166)
    }
    for (let j = 0; j < 3; j++)
      box(W * 0.424, 0.26 + 0.124 * j, d + 1.709 - 0.392 * j, 3.161, 0.157, 0.426, pavimento)
  }
  for (let j = 0; j < n; j++) {
    const x = paso * (j + 0.5),
      puerta = j === 2 || j === 5,
      y = puerta ? 0.709 : 1.433
    if (!detalle) {
      panel(
        x,
        (3.686 + y) / 2,
        frente + 0.108,
        1.561,
        3.69 - y,
        bordo,
        puerta ? 'porton' : 'visillo',
      )
      arch(x, 3.693, frente + 0.212, 0.78, 0.324, 0.09, bordo, oscuro, 14, 0.082)
    } else {
      rejas(g, x, (3.643 + y) / 2, frente + 0.205, 1.573, 3.69 - y, bordo)
      for (const s of lados)
        box(x + s * 0.818, (3.686 + y) / 2, frente + 0.157, 0.09, 3.69 - y, 0.142, bordo)
      panel(x, 3.721, frente + 0.226, 1.583, 0.137, bordo)
    }
  }
  tejado(g, detalle, -0.19, W + 0.188, H, d + 0.692, 4.851, 2.16, 1.971)
  jardinMaterno(g, detalle)
}

// Capilla lateral con alas acanaladas, escalera ancha y una cruz de
// cemento recortada en la parte alta.
function capillaGerardo(g, detalle) {
  const { W, H, box, panel, frame, band } = g
  const x = W / 2,
    ala = W * 0.218
  if (!detalle) {
    band(0.495, 0.864, 0.343, 0xb79c77)
    box(x, H - 0.111, 0.286, W - 2 * ala + 0.445, 0.188, 0.714, moldura)
    box(x, H + 0.328, 0.191, 0.162, 0.849, 0.217, crema)
    box(x, H + 0.416, 0.191, 0.761, 0.177, 0.223, crema)
    box(x, 2.019, 0.247, 2.742, 2.749, 0.367, 0x8d4838)
    box(x, 3.66, 0.438, W - 2 * ala, 0.168, 1.034, 0xbda37b)
    for (let i = 0; i < 4; i++)
      box(x, 0.167 + i * 0.131, 1.123 - i * 0.251, W - 0.427, 0.166, 0.347, pavimento)
  }
  for (const s of lados) {
    const a = x + s * (W - ala) * 0.5
    if (!detalle) {
      box(a, H * 0.48, 0.337, ala, H * 0.958, 0.715, crema)
      box(a, H * 0.952, 0.337, ala + 0.212, 0.175, 0.898, moldura)
    }
    for (let j = -1; j <= 1; j++) {
      const t = a + j * ala * 0.267
      if (!detalle) {
        panel(t, 5.046, 0.701, 0.272, 7.83, 0xc9ae86)
        panel(t, 2.145, 0.732, 0.217, 2.399, oscuro, 'cristal')
      } else {
        frame(t, 5.046, 0.751, 0.276, 7.821, 0xe1c99f, 0.063, 0.06)
        for (let k = 0; k < 4; k++) panel(t, 1.348 + k * 0.506, 0.781, 0.227, 0.028, hierro)
      }
    }
  }
  for (let j = -1; j <= 1; j++) {
    const alto = j ? 4.632 : 5.338,
      y = j ? 6.217 : 6.426
    const a = x + j * 1.309
    if (!detalle) {
      panel(a, y, 0.041, 0.56, alto, 0x3b3230)
      panel(a, y, 0.06, 0.439, alto - 0.069, 0x9d7656, 'cristal')
      frame(a, y, 0.159, 0.583, alto + 0.053, 0xc7a878, 0.093, 0.132)
    } else for (let k = -2; k <= 2; k++) panel(a, y + k * 0.894, 0.106, 0.458, 0.058, hierro)
  }
  if (detalle) {
    frame(x, 2.022, 0.521, 2.788, 2.822, 0x6c5744, 0.176, 0.372)
    box(x, 2.034, 0.46, 0.04, 2.807, 0.066, bordo)
    for (const s of lados) {
      panel(x + s * 2.113, 2.244, 0.074, 0.709, 1.161, cal, 'afiches')
      frame(x + s * 2.113, 2.244, 0.102, 0.734, 1.178, 0x6e523a, 0.075, 0.058)
      box(x + s * 0.214, 1.584, 0.479, 0.034, 0.299, 0.055, 0xc3aa68)
    }
  }
}

function reloj(g, detalle, y) {
  const { W, ring, panel, line } = g,
    x = W / 2,
    r = W * 0.29
  if (!detalle) {
    ring(x, y, 0.054, 0.002, 0.002, r + 0.072, 0xf2ead4, 36)
    ring(x, y, 0.074, r, r, 0.081, 0x494236, 36)
    for (let i = 0; i < 12; i++) {
      const a = (PI * i) / 6
      line(
        x + 0.754 * r * sin(a),
        y + 0.754 * r * cos(a),
        x + 0.98 * r * sin(a),
        y + 0.98 * r * cos(a),
        0.086,
        0.105,
        hierro,
      )
    }
    line(x, y, x + 0.697 * r, y + 0.364 * r, 0.101, 0.082, hierro)
    line(x, y, x - 0.379 * r, y + 0.327 * r, 0.104, 0.114, hierro)
    ring(x, y, 0.123, 0.002, 0.002, 0.094, hierro, 12)
  } else {
    for (let i = 0; i < 60; i++)
      if (i % 5)
        panel(
          x + 0.932 * r * sin((i * PI) / 30),
          y + 0.932 * r * cos((i * PI) / 30),
          0.083,
          0.029,
          0.031,
          oscuro,
        )
  }
}

function campanario(g, detalle, a, b) {
  const { box, plano } = g,
    x = (a + b) / 2,
    t = b - a,
    d = -0.093,
    f = 4.847,
    H = 32.193
  const caras = [
    plano(a, d, b, d),
    plano(a, d - f, a, d),
    plano(b, d, b, d - f),
    plano(b, d - f, a, d - f),
  ]
  if (!detalle) {
    box(x, H / 2, d - f / 2, t, H, f, 0xe5cfaa)
    box(x, H - 0.078, d - f / 2, t + 0.878, 0.216, f + 0.778, 0xd3b383)
    box(x, H - 0.239, d - f / 2, t + 0.424, 0.158, f + 0.475, 0xf3dcad)
    box(x, H + 0.076, d - f / 2, t + 1.052, 0.095, f + 0.892, 0x97634b)
    for (const s of lados) box(x + s * (t / 2 - 0.083), 15.92, d, 0.128, 31.592, 0.121, 0xe9d6b0)
  }
  for (const [j, c] of caras.entries()) {
    const x = c.W * 0.5,
      y = 30.414
    reloj(c, detalle, 27.442)
    if (!detalle) {
      c.panel(x, y, 0.041, c.W * 0.706, 2.121, 0x372f28)
      for (let k = -2; k <= 2; k++)
        c.box(x, y + k * 0.423, 0.153, c.W * 0.726, 0.142, 0.357, 0x695844, -0.069)
      if (j === 0 || j === 2)
        for (let k = 0; k < 6; k++) {
          const a = j === 0 ? x + 0.494 : x + 0.422,
            y = 8.812 + k * 3.113
          c.panel(a, y, 0.018, 0.483, 1.127, 0x594835)
          c.panel(a, y, 0.04, 0.37, 0.973, 0x83a7a9, 'cristal')
          c.frame(a, y, 0.086, 0.487, 1.141, 0xd1b38c, 0.071, 0.088)
        }
    } else
      for (let k = -1; k <= 1; k++) c.panel(x + k * c.W * 0.195, y, 0.07, 0.072, 2.072, 0x725235)
  }
  if (!detalle) {
    box(x - 0.309, 5.539, 0.046, 0.073, 2.312, 0.093, hierro)
    box(x - 0.309, 6.341, 0.772, 0.076, 0.062, 1.429, hierro)
    g.lamp(x - 0.308, 5.619, 1.493)
  } else {
    const r = g.plano(x - 0.309, 0.011, x - 0.309, 1.496)
    r.line(0.109, 5.791, 1.243, 6.331, 0.012, 0.057, hierro)
    for (let i = 0; i < 3; i++)
      r.ring(
        0.279 + i * 0.257,
        6.072 + i * 0.071,
        0.02,
        0.099,
        0.168 - i * 0.033,
        0.019,
        hierro,
        10,
      )
  }
}

function vitral(g, detalle, x, a, b, d) {
  const { panel, frame } = g
  const alto = b - a,
    ancho = 1.078
  const colores = [
    0x23516b, 0x784741, 0x2d6c8a, 0x3a6076, 0xbd8d45, 0x235477, 0x2d5c51, 0x45547a, 0x325485,
  ]
  if (!detalle) {
    panel(x, (a + b) / 2, d, ancho, alto, 0x20343d)
    frame(x, (a + b) / 2, d + 0.231, ancho, alto, 0xbfa886, 0.058, 0.237)
    for (let k = 0; k < 10; k++) {
      const y = a + (alto * (k + 0.5)) / 10
      panel(x, y, d + 0.017, 0.924, alto / 10 - 0.059, colores[(2 * k + 1) % 9], 'cristal')
    }
  } else {
    for (let k = 0; k < 28; k++)
      for (let i = -2; i <= 2; i++) {
        const color = colores[((k + 3) * (i + 3) + i * i + Math.round(x)) % colores.length]
        panel(
          x + i * 0.177,
          a + (alto * (k + 0.5)) / 28,
          d + 0.037,
          0.155,
          alto / 28 - 0.026,
          color,
        )
      }
    for (let i = 0; i <= 14; i++) panel(x, a + (alto * i) / 14, d + 0.081, 0.966, 0.049, 0x332824)
  }
}

function atrio(g, detalle, b) {
  const { W, panel, box } = g,
    a = W * 0.21,
    c = (a + b) / 2
  const h = 4.157
  if (!detalle) {
    box(a * 0.5, h * 0.5, -0.287, a, h, 0.648, piedra)
    box((W + b) / 2, h * 0.5, -0.286, W - b, h, 0.713, piedra)
    box(W / 2, h - 0.136, -0.142, W, 0.229, 0.731, 0x8a7865)
    box(c + 0.015, h - 0.571, -0.206, b - a, 0.714, 0.32, 0x635845)
    box(c, 2.159, -1.557, b - a, 3.867, 0.285, 0x60442d)
    for (let i = 0; i < 3; i++)
      panel(
        a + ((i + 0.5) * (b - a)) / 3,
        2.103,
        -1.391,
        (b - a) / 3 - 0.136,
        2.935,
        0x7c4d2f,
        'porton',
      )
    for (let i = 0; i < 4; i++)
      box(c, 0.217 + i * 0.158, -0.316 * i - 0.104, b - a, 0.188, 0.324, pavimento)
    panel(W * 0.884, 1.711, 0.089, 1.253, 3.164, 0x433a30, 'porton')
    box(c, 3.908, -1.021, b - a, 0.128, 1.961, gris)
  }
  if (detalle) {
    for (const [l, r] of [
      [0, a],
      [b, W],
    ]) {
      const n = Math.ceil((r - l) / 1.196)
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < n; i++) {
          const x = l + ((r - l) * (i + 0.5)) / n,
            y = 0.441 + j * 0.616
          if (l === b && abs(x - W * 0.884) < 0.926 && j < 5) continue
          const w = (r - l) / n
          panel(x, y, 0.087, w - 0.027, 0.589, 0xccbea0, 'piedra')
        }
    }
    g.frame(W * 0.884, 1.716, 0.191, 1.283, 3.157, 0xc9b490, 0.146, 0.129)
    g.lamp(a * 0.419, 3.164, 0.154)
    for (let k = 0; k < 7; k++) {
      const x = a + ((k + 0.5) * (b - a)) / 7
      rejas(g, x, 1.955, 0.043, (b - a) / 7, 3.69, hierro)
      box(x + (b - a) / 14, 1.893, 0.067, 0.072, 3.498, 0.103, hierro)
      panel(x, 3.274, 0.084, (b - a) / 7, 0.107, hierro)
      for (let j = 0; j < 3; j++) panel(x, 0.344 + j * 0.174, 0.082, (b - a) / 7, 0.067, hierro)
      g.grille(x, 3.565, 0.101, (b - a) / 7, 0.381, 0.54, hierro)
    }
    for (let j = 0; j < 4; j++)
      panel(a * 0.48 + j * 0.707, 3.603, 0.096, 0.683, 0.436, 0xafa28f, 'cristal')
  }
}

// La trama de pequeños mosaicos de la vereda forma las letras al
// mirarlas desde la calzada, delante del portón del atrio.
function mosaico(g, detalle) {
  const { W, box, quad } = g
  const letras = {
    S: [7, 4, 7, 1, 7],
    A: [2, 5, 7, 5, 5],
    N: [5, 7, 7, 7, 5],
    G: [7, 4, 5, 5, 7],
    E: [7, 4, 7, 4, 7],
    R: [7, 5, 6, 5, 5],
    D: [6, 5, 5, 5, 6],
    O: [2, 5, 5, 5, 2],
  }
  if (!detalle) {
    box(W / 2, 0.122, 1.361, W, 0.011, 2.681, 0xb47967)
    return
  }
  const celda = (x, d, w, f, y, color) =>
    quad([x, y, d], [x + w, y, d], [x + w, y, d + f], [x, y, d + f], color)
  for (let i = 0; i < 17; i++) celda(0.067, 0.062 + i * 0.151, W - 0.134, 0.008, 0.133, 0xca9480)
  for (let i = 0; i < Math.floor(W / 0.126); i++)
    celda(0.057 + i * 0.126, 0, 0.008, 2.657, 0.133, 0xcf9580)
  for (const [j, s] of [...'SAN GERARDO'].entries()) {
    const glifo = letras[s]
    if (!glifo) continue
    for (let k = 0; k < 5; k++)
      for (let t = 0; t < 3; t++)
        if (glifo[k] & (4 >> t)) {
          celda(W * 0.179 + j * 0.998 + t * 0.243, 0.732 + k * 0.241, 0.239, 0.236, 0.15, 0xe4d6bd)
        }
  }
}

function iglesiaGerardo(g, detalle) {
  const { W, H, box } = g
  const a = W * 0.727,
    b = W - 0.072,
    d = -2.214
  if (!detalle) {
    box(W * 0.5, H * 0.5, d - 6.924, W, H, 13.839, 0xe3cfa9)
    box(W / 2, 0.133, -1.328, W, 0.234, 2.672, pavimento)
    box(1.583, H - 4.382, d + 0.697, 0.172, 4.912, 0.169, hierro)
    box(1.583, H - 3.223, d + 0.713, 1.771, 0.157, 0.172, hierro)
    box(1.563, (H + 3.885) / 2, d + 0.19, 3.419, H - 3.885, 0.414, 0xd6c099)
    for (let k = 0; k < 3; k++) {
      const j = W * (0.308 + k * 0.143),
        y = H + (1 - abs(k - 1)) * 0.607
      box(j, (y + 4.057) * 0.5, d + 0.231, 2.571, y - 4.057, 0.513, 0xe9d8ba)
      box(j, y, d + 0.251, 2.713, 0.154, 0.587, 0xc1a886)
    }
  }
  for (let k = 0; k < 3; k++)
    vitral(
      g,
      detalle,
      W * (0.293 + k * 0.143),
      4.023,
      H - 0.194 + (1 - abs(k - 1)) * 0.614,
      d + 0.529,
    )
  campanario(g, detalle, a, b)
  atrio(g, detalle, a + 0.232)
  mosaico(g, detalle)
  kiosco(g, detalle, W * 0.955, 0.419, 0x2d5075, 0x295b92)
}

export const edificiosSanGerardo = { galeriaMaterno, capillaGerardo, iglesiaGerardo }
