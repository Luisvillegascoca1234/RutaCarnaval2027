import { rotonda } from './esquinaCircular'
import { lados, cal } from './octubreNortePiezas'
import { ocreRotonda, altoRotonda } from './octubreSurTrazado'

const { cos, sin, PI } = Math
const vino = 0x963d3f,
  malva = 0xb46b75,
  sombra = 0x805158,
  rosa = 0xbd7683,
  canteria = 0xb4a99c
const hierro = 0x38333a,
  negro = 0x29252a,
  bronce = 0xc8ab69,
  vidrio = 0x353340

// Dos ramas apuntadas con intradós, del arranque de la ventana a la clave.
function ojiva(g, x, y, d, r, h, marco, c, relleno, fondo = 0.082) {
  const { quad } = g
  for (const s of lados) {
    const p = (i, t = 0, z = d) => {
      const a = i / 9
      return [x + s * (r + t) * (1 - a * a), y + (h + t) * (1.43 * a - 0.43 * a * a), z]
    }
    for (let i = 0; i < 9; i++) {
      if (relleno != null)
        quad(
          [x, y, d - fondo],
          p(i, 0, d - fondo),
          p(i + 1, 0, d - fondo),
          [x, y, d - fondo],
          relleno,
        )
      quad(p(i), p(i + 1), p(i + 1, marco), p(i, marco), c)
      if (fondo) quad(p(i, 0, d - fondo), p(i), p(i + 1), p(i + 1, 0, d - fondo), c)
    }
  }
}

function disco(g, x, y, d, r, color) {
  const p = (i) => [x + r * cos((PI * i) / 12), y + r * sin((PI * i) / 12), d]
  for (let i = 0; i < 24; i += 2) g.quad([x, y, d], p(i), p(i + 1), p(i + 2), color)
}

function ojo(g, detalle, x, y, d, r, torre = false) {
  const { ring, panel } = g
  if (!detalle) {
    disco(g, x, y, d, r + 0.028, negro)
    disco(g, x, y, d + 0.007, r * 0.782, torre ? 0x716654 : 0x2f303d)
    ring(x, y, d + 0.016, r * 0.835, r * 0.835, r * 0.165, vino, 24)
    ring(x, y, d + 0.024, r, r, r * 0.207, malva, 24)
  } else {
    panel(x, y, d + 0.019, r * 1.64, 0.036, hierro)
    panel(x, y, d + 0.019, 0.036, r * 1.639, hierro)
    if (torre)
      for (let j = 0; j < 8; j++) {
        let a = (PI * j) / 4
        g.line(x, y, x + r * 0.757 * cos(a), y + r * 0.757 * sin(a), d + 0.022, 0.024, bronce)
      }
  }
}

// El zócalo de los laterales cambia de piedra a un revoque rugoso.
// Aparejo en hiladas alternadas, también en las jambas de la puerta.
function sillar(g, detalle, a, b, lo, hi, d, n = 4) {
  const h = (hi - lo) / n,
    w = b - a
  if (!detalle) {
    g.box((a + b) / 2, (lo + hi) / 2, d - 0.092, w, hi - lo, 0.184, canteria)
    const total = Math.ceil(w / 2.33)
    for (let j = 0; j < total; j++)
      g.panel(
        a + ((j + 0.5) * w) / total,
        (lo + hi) / 2,
        d + 0.007,
        w / total,
        hi - lo,
        0xd8d1c4,
        'piedra',
      )
    return
  }
  const paso = Math.min(1.08, w / Math.max(1, Math.round(w / 0.887)))
  for (let j = 0; j < n; j++) {
    g.panel(a + w / 2, lo + j * h, d + 0.017, w, 0.022, 0x866f65)
    for (let x = a + (j % 2 ? 0.5 : 1) * paso; x < b - 0.04; x += paso)
      g.panel(x, lo + (j + 0.5) * h, d + 0.018, 0.02, h, 0x886f64)
  }
}

export function rotondaCurva(g, detalle) {
  const { punto, losa } = rotonda(g),
    H = g.H
  if (!detalle) {
    losa(0.12, 1.438, 0.076, canteria)
    losa(1.558, 2.44, 0.012, rosa)
    losa(3.998, H - 4.12, 0, ocreRotonda)
    losa(H - 0.362, 0.081, 0.108, sombra)
    losa(H - 0.281, 0.253, 0.142, malva)
    losa(H - 0.028, 0.109, 0.175, 0xbd8686)
    losa(H + 0.081, 0.125, 0, 0xe0b47c)
  }
  for (const i of [3, 9]) {
    const pared = g.plano(...punto(i - 1.618), ...punto(i + 1.618))
    ojo(pared, detalle, pared.W / 2, 7.038, 0.129, 0.473)
  }
  const p = g.plano(...punto(5.39), ...punto(6.61))
  if (!detalle) {
    p.box(p.W / 2, 6.066, 0.075, 0.633, 9.039, 0.243, malva)
    p.box(p.W / 2, H - 0.122, 0.121, 0.728, 0.324, 0.282, sombra)
    p.box(p.W / 2, H + 0.011, 0.132, 0.771, 0.126, 0.301, rosa)
  }
  if (detalle)
    for (let j = 0; j < 12; j++) {
      const m = g.plano(...punto(j, 0.078), ...punto(j + 1, 0.078))
      for (let k = 1; k <= 3; k++) {
        m.panel(m.W / 2, 0.12 + k * 0.3595, 0.012, m.W, 0.021, 0x7f6f63)
        if (j % 2 === k % 2) m.panel(0, 0.299 + (k - 1) * 0.3595, 0.013, 0.016, 0.3595, 0x7f6f63)
      }
    }
}

function gradas(g) {
  const a = g.W / 2
  // Los peldaños se abren en abanico. Cada borde tiene huella superior,
  // contrahuella y un pequeño bocel que recoge la sombra del sol.
  for (let j = 0; j < 8; j++) {
    const y = 0.116 + j * 0.182
    const p = (t, u, r = 0) => {
      const f = t / 30,
        b = 4.482 - 0.278 * j + r
      return [a + b * cos(f * PI), y + u, (3.081 - 0.316 * j + r) * sin(f * PI)]
    }
    for (let i = 0; i < 30; i++) {
      const l = p(i, 0.182, 0.035),
        r = p(i + 1, 0.182, 0.035)
      g.quad(p(i, 0), p(i + 1, 0), p(i + 1, 0.141), p(i, 0.141), j % 3 ? 0xa6746b : 0x97675e)
      g.quad(p(i, 0.14, 0.035), p(i + 1, 0.14, 0.035), r, l, 0xb79083)
      g.quad([a, y + 0.182, 0], l, r, [a, y + 0.182, 0], j % 2 ? 0xb08274 : 0xad7b6f)
    }
  }
}

function portal(g, detalle) {
  const { W, box, panel, line, quad } = g,
    x = W / 2
  const base = 1.572,
    b = 2.749,
    cima = 5.199
  if (!detalle) {
    gradas(g)
    box(x, (base + cima) / 2, 0.078, b, cima - base, 0.161, negro)
    box(x, 5.26, 0.151, b + 0.217, 0.232, 0.193, vino)
    for (const s of lados) {
      const a = x + s * (b / 2 + 0.091)
      box(a, 5.739, 0.179, 0.183, 0.837, 0.241, vino)
      box(a + s * 0.575, 7.938, 0.049, 0.592, 5.417, 0.213, malva)
      box(a + s * 0.575, 10.449, 0.122, 0.685, 0.27, 0.281, sombra)
    }
    panel(x, 5.738, 0.089, b, 0.864, 0x30344b)
    ojiva(g, x, 6.138, 0.249, b / 2, 1.764, 0.174, vino, 0x393c55, 0.163)
    box(x, 8.009, 0.17, 0.307, 0.417, 0.201, vino)
  }
  for (const s of lados) {
    const col = x + s * (b / 2 + 0.369)
    sillar(g, detalle, col - 0.35, col + 0.35, 1.539, 5.215, 0.293, 10)
    const ala = x + s * (b / 2 + 0.927)
    sillar(g, detalle, ala - 0.236, ala + 0.236, 1.516, 5.214, 0.179, 10)
    if (!detalle) continue
    const hoja = x + (s * b) / 4
    // Hojas negras con doble cruz de latón y varillas de altura creciente.
    g.frame(hoja, 2.702, 0.211, 1.004, 1.931, bronce, 0.036, 0.025)
    panel(hoja + s * 0.274, 3.365, 0.214, 0.037, 0.347, bronce)
    panel(hoja + s * 0.274, 3.417, 0.214, 0.207, 0.037, bronce)
    for (let j = 0; j < 9; j++) {
      const h = 0.927 + 0.094 * j
      panel(hoja + s * (0.341 - j * 0.085), 1.753 + h / 2, 0.209, 0.02, h, bronce)
    }
    const dy = 4.503
    for (const h of [-1, 1]) {
      panel(hoja, dy + h * 0.132, 0.218, 0.934, 0.032, bronce)
      panel(hoja + h * 0.132, dy, 0.218, 0.032, 0.953, bronce)
      panel(hoja, dy + h * 0.635, 0.219, b / 2, 0.032, bronce)
      for (const q of lados) {
        line(
          hoja + q * 0.132,
          dy + h * 0.132,
          hoja + q * 0.668,
          dy + h * 0.635,
          0.221,
          0.028,
          bronce,
        )
        panel(hoja + q * 0.132, dy + h * 0.541, 0.222, 0.028, 0.196, bronce)
        panel(hoja + q * 0.573, dy + h * 0.132, 0.222, 0.212, 0.029, bronce)
      }
    }
    const lampara = x + s * 2.508
    box(lampara - 0.24 * s, 5.127, 0.237, 0.625, 0.042, 0.063, 0x55575a)
    g.round(lampara, 5.011, 5.184, 0.241, 0.186, 0xd4d3bd, 0.128)
    g.round(lampara, 5.184, 5.336, 0.241, 0.181, 0x778280, 0.069)
  }
  if (!detalle) return
  panel(x, 3.385, 0.217, 0.047, 3.624, bronce)
  panel(x, 4.073, 0.212, b, 0.028, bronce)
  panel(x, 5.305, 0.271, b + 0.21, 0.032, 0xcb6051)
  for (const [i, r] of [1.318, 1.061, 0.746, 0.367].entries()) {
    const h = 1.637 - i * 0.302
    ojiva(
      g,
      x,
      6.112,
      0.121 + 0.009 * i,
      r,
      h,
      0.041,
      i === 3 ? 0x9f5b56 : 0x984943,
      i === 2 ? 0x396756 : i === 3 ? 0xe8e1de : null,
      0.005,
    )
    if (i >= 2) panel(x, 5.735, 0.13 + 0.009 * i, 2 * r, 0.75, i === 2 ? 0x396756 : 0xe8e1de)
    for (const s of lados) panel(x + s * r, 5.733, 0.163, 0.041, 0.761, 0x9f5452)
  }
  for (const s of lados) {
    for (const [a, y, b, z] of [
      [0.239, 6.617, 1.032, 7.191],
      [0.62, 6.39, 1.276, 6.654],
      [0.327, 5.88, 1.352, 5.88],
    ])
      line(x + s * a, y, x + s * b, z, 0.162, 0.034, 0xb65f56)
    quad(
      [x + s * 0.25, 6.081, 0.166],
      [x + s * 0.188, 6.3, 0.166],
      [x, 6.453, 0.166],
      [x, 6.081, 0.166],
      0xeee3d6,
    )
  }
  panel(x, 6.568, 0.177, 0.037, 2.399, 0xb2665d)
}

function epigrafe(g, texto, y, ancho, salto, h) {
  const paso = ancho / texto.length
  for (let j = 0; j < texto.length; j++) {
    const a = j + 0.5 - texto.length / 2,
      x = g.W / 2 + a * paso,
      k = y - salto * ((a * 2) / texto.length) ** 2
    if (texto[j] === ' ') continue
    g.label(texto[j], x + 0.012, k - 0.014, 0.042, paso * 0.98, h, 0xb8874b)
    g.label(texto[j], x, k, 0.051, paso * 0.95, h, 0x553324)
  }
}

export function frenteRotonda(g, detalle) {
  const { W, H, band } = g
  if (!detalle) {
    band(1.961, 3.788, 0.037, rosa)
    band(H - 0.323, 0.083, 0.108, sombra)
    band(H - 0.154, 0.263, 0.142, malva)
    band(H + 0.028, 0.106, 0.175, 0xbd8686)
    band(H + 0.141, 0.119, 0.019, 0xe0b47c)
    g.box(W / 2, H - 0.177, -3.814, W + 0.51, 0.356, 7.669, ocreRotonda)
  } else {
    epigrafe(g, 'SEÑOR DE LA PACIENCIA', 9.935, 3.347, 0.167, 0.224)
    epigrafe(g, 'SANTUARIO DE LA VIRGEN DE FÁTIMA', 9.477, 3.432, 0.846, 0.185)
    g.label('LA ROTONDA', W / 2, 8.665, 0.051, 1.859, 0.237, 0x593022)
  }
  portal(g, detalle)
  torre(g, detalle)
}

function campanas(g, detalle, frente) {
  const { W, panel, box, band } = g,
    x = W / 2
  if (!detalle) {
    for (const a of [0.183, W - 0.183]) box(a, 15.458, 0.043, 0.419, 9.915, 0.224, malva)
    band(15.437, 0.429, 0.142, malva)
    band(20.354, 0.178, 0.186, sombra)
    band(20.476, 0.119, 0.23, rosa)
    for (let j = -1; j <= 1; j++) {
      const a = x + j * 1.108
      panel(a, 17.123, 0.013, 0.653, 1.386, 0x322d2b)
      for (const s of lados) box(a + s * 0.385, 17.124, 0.062, 0.12, 1.391, 0.11, malva)
      ojiva(g, a, 17.807, 0.126, 0.326, 0.523, 0.113, malva, 0x2d2727, 0.104)
      box(a, 16.416, 0.084, 0.877, 0.119, 0.169, sombra)
    }
  }
  ojo(g, detalle, x, 19.173, 0.045, 0.411, true)
  if (!frente) {
    if (!detalle) {
      ojiva(g, x, 12.805, 0.094, 1.684, 2.183, 0.122, sombra, null, 0.063)
      for (const s of lados) box(x + s * 1.725, 11.74, 0.032, 0.195, 2.207, 0.146, sombra)
      for (let i = -1; i <= 1; i++) panel(x + i * 0.849, 11.177, 0.032, 0.651, 1.19, 0x523838)
      band(11.826, 0.208, 0.148, malva)
    }
    return
  }
  // Cruz con paloma y dos arquivoltas claras sobre el vano central.
  if (!detalle) {
    g.arch(x, 13.239, 0.168, 1.857, 1.84, 0.079, cal, null, 16, 0.079)
    g.arch(x, 13.261, 0.181, 0.864, 0.831, 0.069, cal, null, 14, 0.093)
    for (const s of lados) box(x + s * 0.887, 11.986, 0.131, 0.079, 2.62, 0.061, cal)
    panel(x, 12.752, 0.082, 0.238, 3.69, 0x3c3431)
    box(x, 11.338, 0.198, 0.162, 1.223, 0.173, cal)
    box(x, 11.891, 0.223, 0.551, 0.131, 0.184, cal)
    g.round(x, 11.48, 11.676, 0.203, 0.383, cal, 0.497)
    g.round(x, 11.645, 11.79, 0.203, 0.517, cal, 0.282)
  } else {
    g.ring(x, 14.584, 0.208, 0.324, 0.383, 0.043, cal)
    g.panel(x, 13.169, 0.222, 0.049, 2.746, cal)
    g.round(x, 14.009, 14.533, 0.243, 0.046, cal, 0.136)
    for (const s of lados) {
      g.quad(
        [x, 14.307, 0.263],
        [x + s * 0.355, 14.429, 0.269],
        [x + s * 0.903, 14.127, 0.268],
        [x + s * 0.289, 14.182, 0.267],
        cal,
      )
      for (let j = 1; j <= 5; j++) {
        const a = x + s * j * 0.118
        g.line(a, 14.289 - j * 0.013, a + s * 0.135, 14.039 + 0.017 * j, 0.271, 0.045, cal)
      }
    }
  }
}

function torre(g, detalle) {
  const x = g.W / 2,
    f = -0.754,
    b = 4.554
  const esquinas = [
    [x - b / 2, f],
    [x + b / 2, f],
    [x + b / 2, f - b],
    [x - b / 2, f - b],
  ]
  if (!detalle) {
    g.box(x, 15.401, f - b / 2, b, 9.898, b, 0xe4ad6a)
    for (const s of lados) {
      const u = x + (s * b) / 2
      g.box(u + s * 0.676, 11.222, f - 1.274, 1.576, 1.419, 0.616, malva)
      for (const t of lados) {
        const y = f - 1.274 + t * 0.308
        g.quad([u, 11.928, y], [u + s * 1.448, 11.928, y], [u, 15.511, y], [u, 15.511, y], 0xd79b60)
        g.quad(
          [u + s * 1.397, 11.928, y],
          [u + s * 1.547, 11.928, y],
          [u, 15.724, y],
          [u, 15.417, y],
          malva,
        )
      }
      g.quad(
        [u + s * 1.547, 11.928, f - 0.966],
        [u + s * 1.547, 11.928, f - 1.582],
        [u, 15.724, f - 1.582],
        [u, 15.724, f - 0.966],
        malva,
      )
      for (let j = 0; j < 2; j++)
        g.panel(u + s * (0.426 + 0.624 * j), 11.195, f - 0.948, 0.427, 0.946, 0x563338)
    }
  }
  for (let j = 0; j < 4; j++) {
    const a = esquinas[j],
      c = esquinas[(j + 1) % 4]
    campanas(g.plano(...a, ...c), detalle, j === 0)
    if (!detalle) {
      const cuspide = [x, 25.874, f - b / 2]
      g.quad(
        [a[0], 20.534, a[1]],
        [c[0], 20.534, c[1]],
        cuspide,
        cuspide,
        j % 2 ? 0x826e76 : 0xa18d98,
      )
    }
  }
  if (!detalle) {
    g.box(x, 26.621, f - b / 2, 0.061, 1.756, 0.061, negro)
    g.box(x, 26.874, f - b / 2, 1.425, 0.052, 0.052, negro)
  }
}

// Los hierros de las ventanas laterales forman picos y pequeñas volutas.
// Quedan por delante del vidrio oscuro, sin atravesar las jambas.
function lanceta(g, detalle, x, y, h, r, resalte = false) {
  const { box, panel, line } = g
  const base = y + h,
    d = 0.142,
    c = 0x724541
  if (!detalle) {
    panel(x, y + h / 2, 0.031, r * 2, h, vidrio)
    ojiva(g, x, base, d, r, 1.033, 0.158, 0xd4c3aa, 0x322f37, 0.109)
    for (const s of lados) box(x + s * (r + 0.092), y + h / 2, 0.061, 0.171, h, 0.166, 0xd6c6b1)
    if (resalte) ojiva(g, x, base, d + 0.061, r + 0.189, 1.256, 0.081, 0xf1dec0, null, 0.061)
    box(x, y - 0.079, 0.101, r * 2 + 0.42, 0.149, 0.213, 0xac9e90)
    return
  }
  for (let j = -3; j <= 3; j++) {
    const a = j / 3,
      t = Math.sqrt(1 - Math.abs(a)),
      f = h + 0.976 * (1.43 * t - 0.43 * t * t)
    panel(x + r * a, y + f / 2, 0.122, 0.024, f, c)
  }
  const filas = Math.round(h / 0.7)
  for (let i = 0; i <= filas; i++) panel(x, y + (i * h) / filas, 0.135, r * 2, 0.037, c)
  for (const s of lados) {
    for (let i = 0; i < 3; i++) {
      const a = x + s * r * 0.744,
        v = y + (0.173 + i * 0.31) * h
      g.ring(a, v, 0.147, 0.076, 0.11, 0.021, c, 10)
      line(a - s * 0.078, v, a + s * 0.209, v + 0.391, 0.138, 0.025, c)
    }
    line(x, base + 0.912, x + s * r * 0.783, base, 0.145, 0.047, c)
  }
}

function puertaLateral(g, detalle, x) {
  const { panel, frame, box, line, ring } = g
  const cedro = 0x6e3933
  if (!detalle) {
    box(x, 1.885, 0.122, 1.873, 3.557, 0.174, cedro)
    for (let j = 0; j < 3; j++)
      frame(x, 1.985, 0.251 - j * 0.051, 1.89 + 0.236 * j, 3.575 + 0.19 * j, 0xe8d5b3, 0.129, 0.169)
    box(x, 4.171, 0.181, 2.872, 0.127, 0.382, 0xc7ac93)
    ojiva(g, x, 4.262, 0.232, 1.084, 1.235, 0.249, 0xf1ddbe, vidrio, 0.131)
    ojiva(g, x, 4.262, 0.186, 1.427, 1.545, 0.131, 0xdbcbad, null, 0.107)
    return
  }
  for (const s of lados) {
    const a = x + s * 0.464
    panel(a, 2.367, 0.219, 0.384, 1.976, 0x34343b)
    frame(a, 2.286, 0.253, 0.408, 2.029, 0x522d21, 0.061, 0.06)
    ojiva(g, a, 3.314, 0.261, 0.197, 0.203, 0.046, cedro, 0x352e32, 0.037)
    for (let j = 0; j < 4; j++) {
      const y = 1.565 + j * 0.414
      for (const k of lados) {
        ring(a + k * 0.077, y, 0.266, 0.069, 0.082, 0.017, 0xab7655, 8)
        line(a + k * 0.141, y, a - k * 0.132, y + 0.307, 0.269, 0.017, 0x986549)
      }
    }
    frame(a, 0.832, 0.273, 0.581, 0.684, 0x90503b, 0.052, 0.071)
    g.quad(
      [a - 0.281, 1.142, 0.273],
      [a + 0.281, 1.142, 0.273],
      [a, 0.832, 0.315],
      [a, 0.832, 0.315],
      0xa58269,
    )
    box(x + s * 0.082, 1.282, 0.286, 0.054, 0.194, 0.096, bronce)
    for (let i = 1; i < 4; i++)
      line(x, 4.246, x + s * i * 0.245, 5.356 - i * 0.217, 0.221, 0.056, cedro)
  }
  box(x, 1.942, 0.244, 0.091, 3.49, 0.076, 0x512c27)
}

function desconchon(g, x, y, rx, ry, n) {
  const borde = []
  for (let i = 0; i < n; i++) {
    const f = (2 * PI * i) / n,
      k = 0.717 + 0.352 * g.r()
    borde.push([x + rx * cos(f) * k, y + ry * sin(f) * k, 0.021])
  }
  for (let i = 0; i < n; i++) {
    const a = borde[i],
      b = borde[(i + 1) % n]
    g.quad([x, y, 0.021], a, b, [x, y, 0.021], 0xb7aa96)
    if (i % 4 !== 1) g.line(a[0], a[1], b[0], b[1], 0.027, 0.024, 0x998773)
  }
  // Filas cortas de ladrillo visibles bajo las capas de revoco.
  if (ry < 0.7) return
  for (let k = -3; k <= 3; k++) {
    const w = rx * (0.4 + 0.227 * g.r()),
      f = y + k * 0.151
    g.panel(x, f, 0.029, w * 2, 0.137, k % 3 ? 0xbaa395 : 0xbaa18a)
    g.panel(x, f - 0.067, 0.03, w * 2, 0.016, 0x9a887b)
    for (let a = x - w + (k % 2 ? 0.17 : 0.366); a < x + w - 0.03; a += 0.443)
      g.panel(a, f, 0.031, 0.018, 0.134, 0x9f8a78)
  }
}

function coronamiento(g, detalle, a, b) {
  const lo = Math.min(a, b),
    w = Math.abs(a - b),
    h = altoRotonda
  if (!detalle) {
    g.box(lo + w / 2, h + 0.019, 0.127, w, 0.17, 0.262, 0xbaa997)
    g.box(lo + w / 2, h + 0.852, 0.072, w, 0.124, 0.174, 0xcabea7)
    g.box(lo + w / 2, h + 0.735, 0.046, w, 0.103, 0.154, 0x9f907c)
    for (const x of [a, b]) {
      g.box(x, h + 0.381, 0.067, 0.457, 1.047, 0.271, 0xb9a68d)
      g.quad(
        [x - 0.228, h + 0.898, 0.189],
        [x + 0.228, h + 0.898, 0.189],
        [x, h + 1.237, 0.189],
        [x, h + 1.237, 0.189],
        0xc8b69f,
      )
    }
  }
  const n = Math.round(w / 0.366)
  for (let j = 1; j < n; j++) {
    const x = lo + (j * w) / n
    if (!detalle) g.round(x, h + 0.153, h + 0.702, 0.068, 0.072, 0xcdbc9e, 0.079, 6)
    else g.round(x, h + 0.21, h + 0.454, 0.068, 0.126, 0xc3af99, 0.071, 6)
  }
}

export function naveRotonda(g, detalle) {
  const { W, H, p, band, box } = g,
    este = p.calle === 'TARIJA'
  const x = (t) => (este ? W - t : t)
  const n = p.extremo ? (este ? 3 : 6) : 3
  const paso = W / n
  if (!detalle) {
    if (este) sillar(g, detalle, 0, W, 0.127, 1.731, 0.112, 4)
    else band(1.192, 2.131, 0.018, 0x9e907c)
    band(H - 0.081, 0.162, 0.179, 0xa69481)
    band(H - 0.217, 0.116, 0.115, 0x9e775d)
    box(W / 2, H - 0.092, -3.269, W + 0.043, 0.186, 6.531, 0xb89778)
    // El ancho de la nave aumenta después del quiebre de Tarija.
    // Las dos vertientes coinciden en la línea media de los tres
    // cortes transversales, a la entrada, en el quiebre y al fondo.
    const tramos = este
      ? p.extremo
        ? [
            [0, 0.455, 6.664],
            [W, W + 0.455, 6.699],
          ]
        : [
            [0, 0.186, 6.229],
            [W, W + 0.176, 6.677],
          ]
      : [
          [0, -0.469, 6.214],
          [19.684, 19.204, 6.662],
          [W, W - 0.479, 6.697],
        ]
    const cima = ([, a, h]) => [x(a), H + 1.62, -h]
    for (let j = 1; j < tramos.length; j++) {
      const l = tramos[j - 1],
        r = tramos[j]
      const a = cima(l),
        b = cima(r)
      g.quad([x(l[0]), H, -0.337], [x(r[0]), H, -0.337], b, a, este ? 0x93665a : 0x875d52)
      if (!este) {
        const caballete = g.plano(a[0], a[2], b[0], b[2])
        caballete.box(caballete.W / 2, H + 1.617, 0, caballete.W + 0.142, 0.142, 0.302, 0x885646)
      }
      if (p.extremo && j === tramos.length - 1)
        g.quad([x(W), H, -0.338], b, [b[0], H, b[2]], [x(W), H, -0.338], 0x947765)
    }
  } else if (este) sillar(g, detalle, 0, W, 0.127, 1.731, 0.112, 4)
  for (let j = 0; j < n; j++) {
    const i = j + Math.round(p.desde / (W / n)),
      ultimo = p.extremo && j === n - 1
    const a = x((j + 0.5) * paso)
    if (!este && j === n - 2) puertaLateral(g, detalle, a)
    else
      lanceta(
        g,
        detalle,
        a,
        ultimo ? 1.645 : 1.941,
        ultimo ? 4.136 : 4.418,
        ultimo ? 0.744 : 0.546,
        ultimo,
      )
    const t = x(j * paso + 0.249)
    if (!detalle) {
      const c = i === 0 ? rosa : i < 4 ? 0xb48879 : 0xb29a84
      box(t, (H + 1.58) / 2, 0.082, 0.501, H - 1.58, 0.207, c)
      box(t, H - 0.153, 0.128, 0.652, 0.344, 0.317, sombra)
      box(t, H + 0.008, 0.163, 0.711, 0.096, 0.349, c)
      box(t, 0.852, 0.133, 0.581, 1.532, 0.277, canteria)
      if (!este && (ultimo || j === n - 2))
        box(t + 0.754, H / 2, 0.062, 0.312, H - 0.27, 0.218, 0xb5a690)
    } else {
      if (i > 0) desconchon(g, a + 1.078, 8.773 - (i % 3) * 0.238, 1.271, 0.856 + 0.126 * i, 18)
      if (i % 3 !== 0) desconchon(g, a - 1.728, 4.933, 0.783, 1.088, 16)
      if (i % 2 === 0) desconchon(g, t, 4.566, 0.198, 1.836, 14)
      if (i === 2 || i === 4) {
        box(t + 0.388, H * 0.499, 0.226, 0.076, H - 0.323, 0.084, 0x7e8883)
        for (let k = 1; k < 6; k++) box(t + 0.388, 1.79 * k, 0.226, 0.094, 0.057, 0.113, 0x616360)
      }
      if (este && i < 3)
        for (let k = 0; k < 6; k++) {
          const d = t - 1.162 - 0.24 * k
          const y = 0.665 + 0.722 * g.r()
          g.line(d, y, d - 0.146, y + 0.225, 0.147, 0.038, 0x727277)
          if (k % 2) g.line(d, y, d + 0.064, y + 0.332, 0.149, 0.037, 0x615b5f)
        }
    }
  }
  if (p.extremo) coronamiento(g, detalle, x(W - paso), x(W - 0.128))
}
