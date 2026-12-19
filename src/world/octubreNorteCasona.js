import { rotonda } from './esquinaCircular'
import { rejas, seto } from './edificiosPagador'
import { cal, piedra, gris, lados, vidrios } from './octubreNortePiezas'

const blancoRoto = 0xeae1cf,
  brocal = 0xb2a391,
  metal = 0x413e36

function vanoCasona(g, detalle, x, y, b, d = 0, conRejas = true, h = 1.57) {
  vidrios(g, detalle, x, y, b, h, d + 0.057, 0x9a9284, false, conRejas ? 4 : 3, metal)
  if (!detalle) {
    g.box(x, y - h / 2 - 0.072, d + 0.072, b + 0.196, 0.127, 0.182, brocal)
    for (const s of lados) g.box(x + s * (b / 2 + 0.037), y, d + 0.061, 0.067, h, 0.117, blancoRoto)
  } else if (conRejas) {
    for (let k = -3; k <= 3; k++) g.panel(x, y + k * 0.204, d + 0.136, b, 0.037, cal)
    for (const s of lados) g.panel(x + s * b * 0.278, y, d + 0.138, 0.039, h, cal)
  }
}

function respiraderos(g, x, y, d) {
  for (let i = 0; i < 4; i++) g.panel(x + (i - 1.5) * 0.241, y, d, 0.116, 0.137, 0x574434)
}

function zocaloCasona(g, detalle, alto, d = 0) {
  const n = Math.round(g.W / 1.622)
  if (!detalle) {
    g.band(alto / 2, alto, 0.078, 0xb8aa98, d)
    g.band(alto, 0.083, 0.117, gris, d)
  } else {
    for (let j = 0; j < n; j++) {
      const x = (g.W * (0.5 + j)) / n
      g.panel(
        x,
        0.145 + (alto - 0.17) / 2,
        d + 0.086,
        g.W / n - 0.021,
        alto - 0.17,
        0xe2dbd1,
        'cemento',
      )
    }
  }
}

function casonaLiraNorte(g, detalle) {
  const { W, H, box, panel, band, p } = g
  const lateral = p.calle !== '6 DE OCTUBRE',
    alta = H > 7
  if (p.curva) {
    const { losa, pasos, punto } = rotonda(g)
    if (!detalle) {
      losa(0.111, H - 0.117, 0, blancoRoto)
      losa(0.127, 1.137, 0.073, 0xb8aa98)
      losa(3.042, 0.133, 0.634, blancoRoto)
      losa(H - 0.066, 0.099, 0.128, cal)
    }
    for (let i = 0; i < pasos; i += 4) {
      const t = g.plano(...punto(i, 0.111), ...punto(i + 4, 0.111))
      vanoCasona(t, detalle, t.W / 2, 2.056, t.W - 0.136, 0, true, 1.567)
    }
    return
  }
  zocaloCasona(g, detalle, 1.098)
  if (!detalle) {
    band(H - 0.081, 0.182, 0.206, cal)
    if (alta) band(H - 1.132, 0.129, 0.179, 0xd7cab0)
    if (lateral && alta) {
      box(1.787, 3.439, 0.437, 3.584, 0.964, 1.019, blancoRoto)
      box(1.787, 5.966, 0.417, 3.584, 0.153, 1.185, cal)
    }
  }
  if (p.calle === 'SARGENTO FLORES') {
    const x = W * 0.546,
      y = 2.077,
      b = 3,
      h = 1.587
    if (!detalle) {
      panel(W * 0.116, 1.48, 0.114, 0.793, 2.692, 0x695446, 'madera')
      panel(x, y, 0.084, b, h, 0xaf9884, 'espejo')
      box(x, y - h / 2 - 0.046, 0.117, b + 0.206, 0.127, 0.245, brocal)
      box(W - 0.891, 3.109, 0.278, 1.781, 0.133, 0.695, blancoRoto)
    } else {
      g.frame(x, y, 0.153, b, h, cal, 0.076, 0.088)
      for (let i = 1; i < 6; i++) panel(x + b * (i / 6 - 0.5), y, 0.146, 0.039, h, cal)
      for (let i = 1; i < 4; i++) panel(x, y + h * (i / 4 - 0.5), 0.152, b, 0.053, cal)
    }
    return
  }
  const n = lateral ? Math.round(W / 3.271) : alta ? 1 : 2
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.5)) / n
    if (lateral && !alta) {
      if (!detalle && i === 0) panel(x, 1.518, 0.103, 1.079, 2.757, 0x8c7358, 'madera')
      continue
    }
    vanoCasona(g, detalle, x, 2.077, lateral ? 1.851 : 2.429)
    if (alta) {
      vanoCasona(g, detalle, x, 5.198, 1.932, 0, false, 1.56)
      if (detalle && i % 2 === 0) respiraderos(g, x, H - 1.846, 0.069)
    }
  }
  if (detalle && !alta && !lateral) {
    panel(W * 0.449, 3.149, 0.059, 0.671, 0.491, 0x417393)
    g.label('6 DE OCTUBRE', W * 0.449, 3.143, 0.081, 0.607, 0.091, cal)
    for (let j = 0; j < 11; j++)
      g.line(
        W * 0.653 + j * 0.083,
        1.606 + 0.161 * Math.sin(j),
        W * 0.663 + j * 0.093,
        1.719 + 0.141 * Math.cos(j),
        0.069,
        0.041,
        metal,
      )
  }
}

// Entrada de jardín, zaguán y balcón trapezoidal. El muro retranqueado
// nace en el volumen de la medianera y acompaña la curva hasta calle Lira.
function jardinCasonaLira(g, detalle) {
  const { W, H, box, panel } = g
  const d = -1.817,
    a = W * 0.284,
    b = W * 0.623
  if (!detalle) {
    box(W / 2, H / 2, d - 3.265, W, H, 6.526, blancoRoto)
    box((a + b) / 2, 4.457, d - 1.831, b - a, 8.996, 4.592, blancoRoto)
    box(W * 0.14, 4.219, d - 1.374, a, 8.479, 3.572, 0xd6c49f)
    box(W / 2, H - 0.079, d + 0.206, W, 0.133, 0.663, cal)
    box((a + b) / 2, H + 0.577, d + 0.471, b - a + 0.192, 0.161, 0.19, cal)
    box((a + b) / 2, H - 0.496, d + 0.468, b - a, 0.161, 0.231, cal)
    box(W * 0.144, 3.574, d + 0.635, a, 0.981, 1.472, blancoRoto)
    box(W * 0.146, 6.166, d + 0.711, a, 0.144, 1.772, cal)
    box((W + b) / 2, 3.524, d + 0.37, W - b, 0.927, 1.382, blancoRoto)
    box((W + b) / 2, 5.958, d + 0.494, W - b, 0.163, 1.444, cal)
    box(W / 2, 0.138, d / 2, W, 0.228, -d, 0x8b875e)
    for (const x of [0.181, a - 0.117, b - 0.104])
      box(x, 1.831, d + 0.448, 0.247, 3.521, 0.284, blancoRoto)
    panel(W * 0.472, 1.587, d + 0.519, 1.421, 2.827, 0x483c33, 'madera')
  } else {
    respiraderos(g, (a + b) / 2, H - 1.196, d + 0.486)
    respiraderos(g, (W + b) / 2, H - 1.487, d + 0.077)
    seto(g, 0.294, W * 0.419, -0.88, 1.637)
    seto(g, W * 0.634, W - 0.218, -0.588, 1.453)
  }
  for (const x of [W * 0.137, W * 0.704, W * 0.896])
    vanoCasona(g, detalle, x, 1.796, 1.639, d + 0.512)
  for (const [x, y, b, v] of [
    [W * 0.144, 5.153, 1.218, d + 0.516],
    [W * 0.456, 5.272, 1.873, d + 0.518],
    [W * 0.776, 4.911, 1.054, d + 0.108],
    [W * 0.916, 4.911, 1.047, d + 0.108],
  ]) {
    vanoCasona(g, detalle, x, y, b, v, false, 1.409)
  }
  const x = W * 0.532,
    luz = 0.714
  for (const [a, b] of [
    [0, x - luz],
    [x + luz, W],
  ]) {
    const n = Math.round((b - a) / 2.131)
    if (!detalle) {
      box((a + b) / 2, 0.616, -0.158, b - a, 0.961, 0.371, brocal)
      box((a + b) / 2, 1.107, -0.081, b - a, 0.089, 0.344, piedra)
      for (let i = 0; i <= n; i++) {
        const p = a + 0.149 + ((b - a - 0.299) * i) / n
        box(p, 1.677, -0.094, 0.344, 1.163, 0.347, blancoRoto)
        box(p, 2.262, -0.094, 0.426, 0.085, 0.405, piedra)
      }
      for (const y of [1.357, 1.661, 1.956]) box((a + b) / 2, y, -0.038, b - a, 0.064, 0.062, cal)
    } else
      for (let i = 0; i < n; i++)
        panel(
          a + ((i + 0.5) * (b - a)) / n,
          0.583,
          0.036,
          (b - a) / n - 0.025,
          0.905,
          0xd1ccba,
          'cemento',
        )
  }
  if (!detalle) box(x, 0.571, -0.087, 1.437, 0.764, 0.116, metal)
  else rejas(g, x, 1.543, -0.025, 1.414, 1.287, metal)
}

function esquinaCasonaLira(g, detalle) {
  const { losa, pasos, punto } = rotonda(g)
  if (!detalle) {
    losa(0.109, 0.954, 0.015, brocal)
    losa(1.063, 0.107, 0.068, piedra)
    for (let k = 0; k < 3; k++) losa(1.302 + 0.307 * k, 0.052, 0, cal)
    losa(1.111, 7.258, -1.732, blancoRoto)
    losa(3.059, 0.934, -0.751, blancoRoto)
    losa(5.881, 0.158, -0.589, blancoRoto)
    losa(7.146, 0.102, -1.582, cal)
    losa(8.227, 0.12, -1.538, cal)
  }
  for (let i = 0; i < pasos; i += 4) {
    const t = g.plano(...punto(i, -1.593), ...punto(i + 4, -1.593))
    vanoCasona(t, detalle, t.W / 2, 1.843, t.W - 0.173, 0, true, 1.513)
    vanoCasona(t, detalle, t.W / 2, 4.93, t.W - 0.137, 0, false, 1.392)
    const f = g.plano(...punto(i, -0.462), ...punto(i + 4, -0.462))
    if (!detalle) {
      const [x, d] = punto(i, -0.101)
      g.box(x, 1.703, d, 0.317, 1.147, 0.308, cal)
      g.box(x, 2.239, d, 0.374, 0.092, 0.381, piedra)
    } else seto(f, 0, f.W, -0.207, 1.661)
  }
}

export const casasPatrimonialesLira = { casonaLiraNorte, jardinCasonaLira, esquinaCasonaLira }
