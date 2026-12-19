import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { rotonda } from './esquinaCircular'
import { canchaRoyal } from './octubreNorteCancha'
import { cal, blanco, gris, hierro, oscuro, lados, rombo } from './octubreNortePiezas'

const azul = 0x21578c,
  pardo = 0x544132,
  rojo = 0xa9523c,
  coral = 0xc87256,
  verde = 0x45803e

function muroEntelRoyal(g, detalle) {
  const { W, H, box, panel, quad, label, band, ring } = g
  if (!detalle) {
    band(0.214, 0.257, 0.096, gris)
    band(H - 0.083, 0.118, 0.172, 0x948575)
    for (const f of [0.208, 0.681]) box(W * f, H / 2, 0.079, 0.174, H, 0.171, 0x3f497a)
    panel(W * 0.644, 1.228, 0.088, 0.917, 2.191, 0x6a3928, 'madera')
  }
  for (const [i, [a, b]] of [
    [0, 0.21],
    [0.21, 0.632],
    [0.687, 1],
  ].entries()) {
    const x = W * (a + (b - a) * (i === 1 ? 0.702 : 0.469))
    if (!detalle) {
      const y = i === 0 ? 0.441 : H - 0.057,
        s = i === 0 ? 1 : -1
      quad(
        [W * a, y, 0.035],
        [W * b, y, 0.035],
        [W * b, y + 0.224 * s, 0.035],
        [W * a, y + 1.574 * s, 0.035],
        0x53a5be,
      )
      ring(x, 1.971, 0.056, 0.021, 0.016, i === 1 ? 1.116 : 0.948, azul, 26)
    } else {
      const y = 1.964
      ring(x, y, 0.07, i === 1 ? 1.024 : 0.853, i === 1 ? 1.022 : 0.851, 0.029, 0x6298b4, 22)
      label('entel', x, y, 0.093, i === 1 ? 1.849 : 1.522, 0.492, cal)
      label('BOLIVIA', x, y - 0.338, 0.092, 0.706, 0.097, cal)
    }
  }
  if (detalle) {
    label('ORURO ROYAL', W * 0.336, 1.744, 0.085, 2.863, 0.33, 0x334c66)
    label('CLUB', W * 0.326, 1.336, 0.088, 1.421, 0.349, 0x334c66)
  }
}

function muralRoyal(g, detalle) {
  const { W, H, box, panel, ring, quad, line } = g
  if (!detalle) {
    box(W / 2, H - 0.063, 0.124, W, 0.137, 0.374, gris)
    for (let j = 0; j < W / 0.298; j++)
      box((j + 0.434) * 0.298, H + 0.037, -0.387, 0.119, 0.1, 1.386, 0x9e846c, -0.125)
    panel(W / 2, 1.598, 0.031, W, H - 0.269, 0x70a4b1, 'estuco')
    quad(
      [W * 0.31, 0.276, 0.064],
      [W * 0.724, 0.671, 0.064],
      [W, 2.494, 0.064],
      [W, 0.28, 0.064],
      0xd17d98,
    )
    return
  }
  for (let j = 0; j < 26; j++) {
    const x = W * g.r(),
      y = 1.58 + g.r() * 1.107
    rombo(g, x, y, 0.113, 0.135, 0.054, g.r() < 0.5 ? 0xc4cd76 : 0xd689a3)
  }
  for (const j of [0, 1]) {
    const x = W * (j ? 0.234 : 0.092)
    panel(x, 1.154, 0.073, 0.477, 0.538, j ? 0x85536e : 0x308057)
    for (const s of lados) {
      line(x + s * 0.149, 0.89, x + s * 0.186, 0.311, 0.069, 0.154, hierro)
      line(x + s * 0.198, 1.431, x + s * 0.276, 0.995, 0.081, 0.117, oscuro)
    }
    ring(x, 1.696, 0.067, 0.012, 0.012, 0.206, 0xe1dbbc)
    line(x - 0.11, 1.742, x + 0.136, 1.694, 0.084, 0.071, hierro)
  }
  for (let j = 0; j < 9; j++) {
    const a = W * (0.352 + 0.063 * j),
      h = 1.557 + 0.437 * Math.sin(0.927 * j)
    g.arch(a, 1.156, 0.076, 0.371, h - 0.611, 0.118, j % 2 ? 0xa5d6e9 : 0xece5cd, null, 8, 0)
    line(a - 0.29, 1.181, a + 0.411, 0.821, 0.08, 0.124, j % 2 ? 0x5e96c0 : 0xd9dbe3)
  }
}

// Sede de una sola planta. La puerta se retranquea respecto de los
// machones de los tres vanos. Dos jambas giran hacia el patio.
function sedeRoyal(g, detalle) {
  const { W, H, box, panel, label, quad } = g
  const inicio = W * 0.098
  if (!detalle) {
    box((W + inicio) / 2, H / 2, -4.456, W - inicio, H, 8.935, coral)
    box((W + inicio) / 2, 0.379, 0.014, W - inicio, 0.587, 0.198, rojo)
    box((W + inicio) / 2, H - 0.191, 0.121, W - inicio, 0.201, 0.382, 0x7e4934)
    box((W + inicio) / 2, H - 0.299, 0.129, W - inicio, 0.084, 0.445, cal)
    box((W + inicio) / 2, H + 0.394, -2.12, W - inicio + 0.125, 0.121, 5.226, 0xd3c8ae, -0.192)
    box((W + inicio) / 2, H + 0.391, -6.875, W - inicio + 0.117, 0.123, 4.765, 0x8c7668, 0.202)
    box((W + inicio) / 2, H + 0.926, -4.634, W - inicio + 0.212, 0.109, 0.157, gris)
    box(W * 0.049, 0.377, 0.031, inicio, 0.537, 0.192, gris)
    box(W * 0.051, 2.018, 0.012, 0.111, 3.694, 0.109, hierro)
    for (const f of [0.097, 0.237, 0.327, 0.452, 0.579, 0.654, 0.736, 0.829, 0.941, 0.99]) {
      box(W * f, 1.959, 0.054, 0.151, 3.718, 0.219, 0xab553d)
      box(W * f - 0.046, 1.982, 0.171, 0.029, 2.567, 0.029, cal)
    }
    for (const x of [W * 0.311, W * 0.667, W * 0.91]) {
      const b = W * 0.041
      quad(
        [x - b, 0.644, 0.174],
        [x + b, 0.644, 0.394],
        [x + b, 3.142, 0.394],
        [x - b, 3.142, 0.174],
        coral,
      )
      box(x + b, 1.878, 0.202, 0.13, 2.697, 0.419, rojo)
    }
    const x = W * 0.384
    panel(x, 1.651, 0.081, 1.33, 3.067, 0x342625)
    panel(x, 1.426, 0.099, 0.992, 2.151, 0xd0cbb2)
    box(x, 0.219, 0.229, 1.527, 0.209, 0.611, gris)
    box(x + 1.06, 1.713, 0.612, 0.057, 2.918, 0.944, hierro)
  } else {
    rejas(g, W * 0.052, 1.977, 0.097, inicio - 0.11, 2.737, hierro)
    for (const [s, a] of [
      ['ORURO', 0.165],
      ['ROYAL', 0.384],
      ['CLUB', 0.579],
    ])
      label(s, W * a, 3.475, 0.259, 1.712, 0.33, cal)
    for (const j of [0, 1]) {
      const x = W * 0.384,
        y = 1.818 - j * 0.863
      g.ring(x, y, 0.124, 0.286, 0.353, 0.021, hierro)
      label(j ? 'FÚTBOL' : 'ORURO ROYAL', x, y + 0.379, 0.133, 0.889, 0.078, oscuro)
      g.line(x - 0.224, y + 0.214, x + 0.192, y - 0.188, 0.143, 0.027, hierro)
      for (const s of [-1, 0, 1]) panel(x + s * 0.134, y, 0.147, 0.05, 0.475, hierro)
      if (j === 0)
        for (const s of lados)
          g.line(
            x + s * 0.401,
            y - 0.191,
            x + s * 0.148,
            y - 0.417,
            0.149,
            0.066,
            s > 0 ? verde : rojo,
          )
    }
    for (let j = 0; j < W / 0.296; j++)
      box((j + 0.431) * 0.296, H + 0.039, 0.239, 0.103, 0.078, 0.633, 0xa79885, -0.188)
    const t = g.plano(W * 0.384 + 0.632, 0.106, W * 0.384 + 0.98, 1.041)
    rejas(t, t.W / 2, 1.65, 0.026, t.W, 2.881, hierro)
  }
  for (const [i, f] of [0.171, 0.576, 0.779].entries()) {
    const x = W * f,
      b = W * 0.085
    ventana(g, detalle, x, 2.344, b, 1.461, 0x643428, 'visillo', 0.058, 3)
    if (detalle) {
      g.frame(x, 2.344, 0.17, b + 0.193, 1.579, cal, 0.05, 0.118)
      rejas(g, x, 2.344, 0.201, b + 0.121, 1.539, 0x6d3329)
      if (i === 1)
        for (const s of lados)
          g.flag(x + s * 0.281 - 0.079, 2.562, 0.166, 0.239, 0.398, [0xbc3528, 0xe5b63d, verde])
    }
  }
}

function carroRoyal(g, x, d, color) {
  const { box, quad } = g
  box(x, 0.665, d, 1.77, 0.562, 4.039, color)
  box(x, 1.067, d - 0.133, 1.674, 0.289, 2.775, color)
  box(x, 1.519, d - 0.164, 1.483, 0.086, 2.036, color)
  for (const s of lados) {
    const a = d + s * 1.38 - 0.135,
      b = d + s * 1.016 - 0.164
    quad(
      [x - 0.834, 0.994, a],
      [x + 0.834, 0.994, a],
      [x + 0.741, 1.49, b],
      [x - 0.741, 1.49, b],
      0x3d4949,
    )
    for (const k of lados) {
      box(x + k * 0.538, 0.704, d + s * 2.033, 0.417, 0.198, 0.06, s > 0 ? cal : 0x994333)
      const t = g.plano(x + s * 0.86, d + 1.396 * s, x + s * 0.86, d - 1.396 * s)
      if (k === 1)
        for (const h of lados)
          t.ring(1.396 + h * 1.298, 0.478, 0.043, 0.041, 0.064, 0.257, 0x262729)
    }
    quad(
      [x + s * 0.85, 1.005, d - 1.513],
      [x + s * 0.85, 1.005, d + 1.242],
      [x + s * 0.75, 1.46, d + 0.819],
      [x + s * 0.75, 1.46, d - 1.137],
      0x42474a,
    )
    box(x, 0.503, d + s * 2.047, 1.761, 0.123, 0.073, 0x414441)
  }
}

function puestoRoyal(g, detalle, x, c, ancho = 1.583, d = 0.516) {
  if (!detalle) {
    g.box(x, 1.103, d, ancho, 1.886, 0.981, c)
    g.box(x, 2.072, d, ancho + 0.132, 0.119, 1.139, c, -0.097)
    g.box(x, 1.296, d + 0.493, ancho + 0.056, 0.127, 0.109, c)
    return
  }
  for (let j = 0; j < 11; j++)
    g.box(x + ancho * (j - 5) * 0.086, 1.076, d + 0.501, 0.043, 1.728, 0.062, c)
  for (const s of lados)
    g.ring(x + s * ancho * 0.401, 0.226, d + 0.512, 0.074, 0.074, 0.043, hierro)
}

function rejaRoyal(g, detalle, a, b, pilas = true) {
  const { box, panel } = g,
    n = Math.max(1, Math.ceil((b - a) / 4.193))
  if (!detalle) {
    box((a + b) / 2, 0.358, -0.037, b - a, 0.509, 0.217, gris)
    if (pilas)
      for (let i = 0; i <= n; i++)
        box(a + ((b - a) * i) / n, 1.328, -0.047, 0.187, 2.428, 0.239, 0xc6bba1)
    for (const h of [0.724, 2.31, 2.527]) box((a + b) / 2, h, -0.051, b - a, 0.048, 0.044, pardo)
  } else {
    const count = Math.round((b - a) / 0.154)
    for (let i = 0; i < count; i++) {
      const x = a + ((b - a) * (i + 0.5)) / count
      panel(x, 1.637, -0.024, 0.029, 2.172, pardo)
      rombo(g, x, 2.723, 0.067, 0.19, -0.019, pardo)
    }
  }
}

const vallaBase = 3.127,
  vallaH = 3.857
function lienzoBNB(g, detalle, b) {
  const { box, panel } = g
  if (!detalle) {
    box(b / 2, vallaBase + vallaH / 2, -0.109, b, vallaH, 0.134, 0xe5e2d6)
    for (const y of [vallaBase, vallaBase + vallaH]) box(b / 2, y, -0.074, b, 0.057, 0.17, 0x7c7368)
    return
  }
  const n = Math.max(1, Math.round(b / 1.072))
  for (let i = 0; i < n; i++) panel((b * i) / n, 5.054, -0.034, 0.042, vallaH, 0xcdbfac)
  for (const y of [3.531, 4.662, 5.712, 6.551]) panel(b / 2, y, -0.031, b, 0.037, 0xd1c6b2)
}

function curvaBNB(g, detalle) {
  const { punto, pasos, paño } = rotonda(g)
  const letra = (texto, centro, separacion, y, h, c, d = 0.035) => {
    for (const [i, t] of [...texto].entries()) {
      const j = centro + (i - (texto.length - 1) / 2) * separacion
      const a = g.plano(...punto(j - separacion * 0.495, d), ...punto(j + separacion * 0.495, d))
      a.label(t, a.W / 2, y, 0.01, a.W * 0.935, h, c)
    }
  }
  for (let i = 0; i < pasos; i++) {
    const t = paño(i)
    rejaRoyal(t, detalle, 0, t.W, i % 5 === 0)
    lienzoBNB(t, detalle, t.W + 0.032)
    if (!detalle) {
      if (i % 4 === 0) t.box(0.034, 3.516, -0.221, 0.079, 6.918, 0.087, 0x827a6d)
      if (i > 0 && i < 11)
        t.panel(
          t.W / 2,
          6.533,
          0.002,
          t.W + 0.008,
          0.901,
          i === 1 || i === 10 ? 0x286d3a : 0x609843,
        )
    }
  }
  if (!detalle) return
  letra('LIBERTAD ES VIVIR EN', 6, 0.269, 6.738, 0.277, cal)
  letra('CASA PROPIA', 6, 0.341, 6.362, 0.281, cal)
  letra('SIN APORTE PROPIO', 6, 0.343, 5.703, 0.314, verde)
  letra('100', 5.245, 1.512, 4.478, 1.577, 0x569043, 0.101)
  const porcentaje = g.plano(...punto(7.51, 0.096), ...punto(9.02, 0.096))
  const mitad = porcentaje.W / 2
  porcentaje.line(mitad - 0.394, 3.978, mitad + 0.387, 4.95, 0.113, 0.127, verde)
  for (const s of lados)
    porcentaje.ring(mitad + s * 0.257, 4.47 - s * 0.289, 0.087, 0.102, 0.113, 0.098, verde)
  letra('FINANCIAMIENTO', 6, 0.456, 3.467, 0.397, verde)
}

// Figuras dibujadas en las tintas de la lona. La imagen del interior
// del marco repite las dos siluetas principales con un solo color.
function familiaBNB(g, detalle, b) {
  const { quad, panel, ring, line, label } = g
  const a = b * 0.294,
    c = b * 0.532
  if (!detalle) {
    quad(
      [a - 1.238, 3.148, -0.006],
      [a + 0.684, 3.148, -0.006],
      [a + 0.37, 4.861, -0.006],
      [a - 0.397, 4.821, -0.006],
      0x92a963,
    )
    quad(
      [c - 0.616, 3.154, -0.008],
      [c + 1, 3.154, -0.008],
      [c + 0.466, 5.464, -0.008],
      [c - 0.676, 5.497, -0.008],
      0x4b8b9b,
    )
    ring(c - 0.11, 5.563, -0.002, 0.017, 0.282, 0.612, 0x40332a, 15)
    panel(b - 1.043, 3.913, 0.004, 2.067, 1.544, 0x408b5a)
    return
  }
  for (const [x, y, r] of [
    [a, 5.22, 0.524],
    [c, 5.834, 0.494],
  ]) {
    ring(x - 0.073, y + 0.176, 0.022, 0.099, 0.152, r, 0x4c392c, 16)
    ring(x, y, 0.027, 0.007, 0.06, r * 0.855, 0xd2a275, 16)
    for (const s of lados) {
      ring(x + s * 0.176, y + 0.046, 0.052, 0.016, 0.014, 0.022, 0x4b382d, 8)
      line(x + s * 0.15, y - 0.151, x, y - 0.232, 0.054, 0.043, 0xaa5840)
    }
  }
  const x = b * 0.702,
    y = 6.033
  for (const s of lados) {
    line(c + s * 0.389, 5.29, x + s * 0.627, 5.898 + s * 0.363, 0.057, 0.288, 0xd4aa7b)
    line(c + s * 0.376, 5.353, c + s * 0.59, 5.418, 0.061, 0.354, 0x789380)
  }
  line(x - 0.717, y - 0.398, x + 0.717, y + 0.398, 0.066, 1.128, 0x354940)
  line(x - 0.611, y - 0.336, x + 0.611, y + 0.336, 0.071, 0.931, cal)
  for (const s of lados) {
    ring(x + s * 0.171, y + s * 0.132, 0.095, 0.018, 0.019, 0.111, 0x707f6b)
    panel(x + s * 0.171, y + s * 0.132 - 0.178, 0.094, 0.213, 0.186, 0x899480)
  }
  label('Fundado en 1872', b - 1.057, 4.289, 0.052, 1.68, 0.123, cal)
  label('BNB', b - 1.039, 3.699, 0.051, 1.938, 0.796, blanco)
}

function parqueoBNBNorte(g, detalle) {
  const { W, p, box, panel, label } = g
  if (p.curva) {
    curvaBNB(g, detalle)
    return
  }
  if (p.calle !== '6 DE OCTUBRE') {
    rejaRoyal(g, detalle, 0, W)
    lienzoBNB(g, detalle, W)
    for (const [f, c, b] of [
      [0.217, 0xe7a232, 1.502],
      [0.487, 0x265987, 2.222],
      [0.767, 0xe3a02c, 1.568],
    ])
      puestoRoyal(g, detalle, W * f, c, b)
    if (!detalle) {
      for (const f of [0.084, 0.574, 0.948]) box(W * f, 3.567, -0.214, 0.074, 6.941, 0.088, hierro)
    } else {
      const x = W * 0.367
      label('BNB', x - 0.832, 4.454, 0.021, 0.806, 0.245, verde)
      label('TU VIVIENDA', x, 3.92, 0.023, 3.177, 0.569, 0x286442)
      panel(x, 3.336, 0.031, 3.272, 0.249, verde)
      label('SOCIAL', x + 0.551, 3.344, 0.051, 1.514, 0.225, cal)
      for (const s of lados)
        g.line(x + 0.462, 5.002, x + 0.496 + s * 0.527, 4.319, 0.042, 0.095, verde)
    }
    return
  }
  canchaRoyal(g, detalle)
  const b = 7.524
  lienzoBNB(g, detalle, b)
  familiaBNB(g, detalle, b)
  rejaRoyal(g, detalle, 0, W - 4.482)
  if (!detalle) {
    box(W - 2.226, 0.22, -0.129, 4.468, 0.183, 0.122, gris)
    for (const x of [0.412, 4.414, b, b + 3.628]) box(x, 3.562, -0.217, 0.08, 6.981, 0.08, 0x796952)
    for (const y of [vallaBase, vallaBase + vallaH])
      box(b + 1.818, y, -0.16, 3.647, 0.077, 0.077, hierro)
    for (let j = 0; j < 4; j++) box(b + j * 0.908, 5.061, -0.158, 0.039, 3.871, 0.069, hierro)
    box(W * 0.531, 0.154, -15.924, W + 5.924, 0.042, 31.786, 0xb6a998)
    box(W + 3.916, 0.157, -24.201, 14.7, 0.053, 17.591, 0xad9b87)
    // Cubierta de calamina de una de las hileras de coches.
    box(W * 0.499, 2.782, -22.574, W * 0.718, 0.124, 4.885, 0xb0ab9f, -0.069)
    for (let i = 0; i < 4; i++)
      for (const s of lados)
        box(W * (0.157 + i * 0.224), 1.426, -22.576 + s * 2.122, 0.154, 2.606, 0.131, 0x6e6561)
    for (const [x, d, c] of [
      [1.365, -10.824, 0x345394],
      [4.219, -11.243, 0xd0c6b9],
      [7.131, -11.045, 0x4e4e45],
      [11.574, -10.752, 0xd5d4c4],
      [4.321, -22.673, 0xa29c98],
      [9.761, -22.311, 0x393d47],
      [14.78, -22.541, 0xc14338],
    ])
      carroRoyal(g, x, d, c)
  } else {
    rejas(g, W - 2.252, 1.304, -0.096, 4.481, 2.308, hierro)
    panel(W - 2.269, 2.648, -0.075, 3.728, 0.406, verde)
    label('PARQUEO POR MESES', W - 2.261, 2.648, -0.052, 3.485, 0.243, cal)
    for (let j = 0; j < 7; j++) box(0.102 + j * 2.817, 0.189, -10.813, 0.091, 0.022, 5.121, cal)
  }
  for (const [x, c, b] of [
    [0.866, 0x22649b, 1.53],
    [5.558, 0x318fb3, 1.73],
    [14.446, 0xd49045, 1.831],
    [16.38, 0x256698, 1.761],
  ])
    puestoRoyal(g, detalle, x, c, b)
}

export const oruroRoyal = { muroEntelRoyal, muralRoyal, sedeRoyal, parqueoBNBNorte }
