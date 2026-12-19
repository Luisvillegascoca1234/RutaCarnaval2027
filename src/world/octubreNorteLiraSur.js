import { rotonda } from './esquinaCircular'
import { rejas } from './edificiosPagador'
import { muroHogarNorte } from './octubreNorteHogar'
import { cal, blanco, gris, hierro, lados, vidrios, revestir } from './octubreNortePiezas'

const marfil = 0xe9c791,
  piedra = 0xdeb688,
  vino = 0x8c392b,
  marco = 0x5c392c,
  acero = 0x363533

function vanoBajo(g, detalle, x, b) {
  vidrios(g, detalle, x, 1.933, b, 1.346, 0.085, 0x745745, true, 3, marco)
  if (!detalle) g.box(x, 1.223, 0.116, b + 0.189, 0.083, 0.218, gris)
  else {
    rejas(g, x, 1.938, 0.177, b, 1.369, acero)
    g.panel(x, 2.207, 0.18, b, 0.043, acero)
  }
}

function esquinaHogarLira(g, detalle) {
  const { W, H, p, band } = g
  if (p.curva) {
    const { punto, pasos, losa } = rotonda(g)
    if (!detalle) {
      losa(0.126, H - 0.169, 0, marfil)
      losa(0.123, 1.096, 0.007, gris)
      losa(H - 0.132, 0.129, 0.29, vino)
      losa(H - 0.228, 0.099, 0.196, 0xc99471)
    }
    for (let j = 0; j < pasos; j += 4) {
      const t = g.plano(...punto(j, 0.119), ...punto(j + 4, 0.119))
      vanoBajo(t, detalle, t.W / 2, t.W * 0.739)
      if (!detalle)
        for (let k = j; k < j + 4; k++) {
          const u = g.plano(...punto(k, 0.041), ...punto(k + 1, 0.041))
          u.panel(u.W / 2, 0.691, 0.013, u.W, 1.048, 0xd7b28a, 'piedra')
        }
    }
    return
  }
  if (!detalle) {
    revestir(g, 2.848, 0xdab282)
    band(0.223, 0.182, 0.099, gris)
    band(H - 0.132, 0.132, 0.29, vino)
    band(H - 0.228, 0.099, 0.196, 0xc99471)
    g.frame(W * 0.614, 3.818, 0.027, W * 0.444, 1.198, marfil, 0.19, 0.07)
    g.box(W / 2, H + 0.065, -3.589, W, 0.144, 7.949, gris, 0.063)
  }
  for (const f of [0.195, 0.503, 0.813]) vanoBajo(g, detalle, W * f, W * 0.238)
}

function pintadas(g, inicio, fin, d) {
  const cantidad = Math.ceil((fin - inicio) / 3.907)
  for (let i = 0; i < cantidad; i++) {
    const x = inicio + ((0.133 + i) * (fin - inicio)) / cantidad,
      y = 0.508 + 0.794 * g.r()
    const c = [0x625951, 0x5f6770, 0x467681, 0x433b37][Math.floor(g.r() * 4)]
    for (let j = 0; j < 6; j++) {
      const a = x + j * 0.259,
        h = y + 0.133 * g.r(),
        r = 0.238 + 0.373 * g.r()
      g.line(a, h, a - 0.131 + 0.232 * g.r(), h + r, d, 0.029, c)
      if (j % 2 === 0) g.line(a - 0.027, h + 0.363, a + 0.183, h + 0.469 * g.r(), d, 0.032, c)
      else g.ring(a + 0.114, h + r / 2, d, 0.097, r * 0.437, 0.022, c, 7)
    }
    if (i % 3 === 1) g.line(x - 0.21, y - 0.028, x + 1.797, y + 0.052, d, 0.03, c)
  }
}

function patioHogarLira(g, detalle) {
  const { W, box, panel } = g
  muroHogarNorte(g, detalle)
  if (!detalle) {
    // Detrás de la reja se ven los pabellones bajos y el depósito del patio.
    box(W / 2, 1.939, -9.443, W, 3.842, 8.812, marfil)
    box(W / 2, 3.877, -9.406, W, 0.165, 9.332, 0x8d9187, -0.097)
    for (let i = 0; i < 9; i++)
      panel(((i + 0.5) * W) / 9, 2.211, -4.987, 2.102, 1.513, 0x876e5d, 'visillo')
    for (const s of lados)
      for (const a of lados)
        box(W * 0.768 + s * 1.197, 5.324, -8.686 + a * 1.279, 0.191, 3.321, 0.201, marfil)
    box(W * 0.768, 7.582, -8.686, 2.682, 1.611, 2.806, marfil)
    box(W * 0.768, 8.421, -8.686, 2.834, 0.132, 2.945, gris)
    box(W * 0.108, 3.598, -6.275, W * 0.214, 7.171, 7.305, marfil)
    box(W * 0.108, 7.18, -6.275, W * 0.219, 0.287, 7.675, vino)
    for (let i = 0; i < 3; i++)
      panel((i + 0.5) * W * 0.069, 5.372, -2.605, 1.482, 1.654, 0x96755a, 'visillo')
  } else {
    pintadas(g, 1.969, W - 0.155, 0.125)
    g.label('JESÚS TE AMA', 1.601, 1.861, 0.135, 2.5, 0.212, 0x447d82)
  }
}

// El signo del Hogar es de varilla doblada, sin placa de fondo. Se trazan
// los pliegues, las aureolas y el bastón en dos planos de hierro y sombra.
function sagradaFamilia(g) {
  const { W, line, ring, label } = g
  const rótulo = 'HOGAR DE ANCIANOS'
  for (const [i, c] of [...rótulo].entries()) {
    if (c === ' ') continue
    const y = 10.982 - i * 0.411
    label(c, W * 0.123 + 0.021, y - 0.067, 0.041, 0.29, 0.341, 0xac8a68)
    label(c, W * 0.123, y, 0.137, 0.287, 0.339, hierro)
  }
  const trazos = [
    [
      [0.222, 6.314],
      [0.239, 11.176],
      [0.304, 10.988],
      [0.226, 10.764],
    ],
    [
      [0.435, 10.46],
      [0.371, 10.833],
      [0.303, 10.517],
      [0.278, 9.159],
      [0.226, 8.915],
      [0.274, 8.667],
      [0.332, 9.032],
      [0.349, 8.421],
      [0.317, 7.312],
      [0.371, 6.703],
      [0.524, 6.481],
      [0.512, 8.287],
    ],
    [
      [0.374, 9.779],
      [0.316, 9.214],
      [0.271, 9.356],
      [0.283, 9.963],
    ],
    [
      [0.398, 10.358],
      [0.418, 9.392],
      [0.523, 9.001],
      [0.503, 8.025],
    ],
    [
      [0.305, 8.51],
      [0.412, 7.396],
      [0.439, 6.581],
      [0.437, 6.287],
      [0.478, 6.238],
      [0.494, 6.477],
    ],
    [
      [0.337, 7.054],
      [0.373, 6.331],
      [0.349, 6.176],
      [0.415, 6.167],
    ],
    [
      [0.626, 10.098],
      [0.669, 10.58],
      [0.735, 10.449],
      [0.881, 9.694],
      [0.85, 9.086],
      [0.803, 8.728],
      [0.886, 7.382],
      [0.81, 6.479],
      [0.602, 6.238],
      [0.526, 6.488],
      [0.646, 7.642],
      [0.697, 8.523],
    ],
    [
      [0.718, 10.342],
      [0.682, 9.647],
      [0.602, 9.087],
      [0.568, 8.552],
      [0.613, 8.438],
      [0.737, 9.102],
      [0.791, 9.802],
    ],
    [
      [0.814, 10.076],
      [0.786, 9.132],
      [0.715, 8.662],
      [0.629, 7.04],
      [0.581, 6.483],
    ],
    [
      [0.636, 7.635],
      [0.788, 7.248],
      [0.706, 7.973],
      [0.794, 6.759],
      [0.687, 6.437],
      [0.714, 6.897],
    ],
    [
      [0.481, 8.787],
      [0.37, 8.801],
      [0.356, 8.525],
      [0.423, 8.313],
      [0.434, 7.793],
      [0.559, 7.346],
      [0.574, 7.761],
      [0.519, 8.072],
      [0.602, 8.448],
      [0.577, 8.758],
      [0.536, 8.433],
      [0.512, 8.568],
    ],
    [
      [0.524, 9.836],
      [0.632, 9.359],
      [0.599, 8.991],
      [0.483, 8.331],
      [0.424, 8.532],
      [0.505, 9.044],
      [0.532, 9.666],
    ],
    [
      [0.396, 10.189],
      [0.418, 9.987],
      [0.474, 9.842],
      [0.527, 10.351],
    ],
    [
      [0.584, 9.823],
      [0.641, 9.628],
      [0.682, 9.986],
      [0.593, 10.074],
      [0.57, 9.966],
    ],
  ]
  for (const [d, c, s] of [
    [0.051, 0xb9986f, -0.055],
    [0.131, hierro, 0],
  ]) {
    for (const [x, y, r, h] of [
      [0.442, 10.49, 0.124, 0.681],
      [0.449, 10.429, 0.069, 0.405],
      [0.61, 9.974, 0.107, 0.574],
      [0.61, 9.913, 0.062, 0.344],
      [0.449, 8.977, 0.071, 0.323],
      [0.449, 8.973, 0.044, 0.215],
    ]) {
      ring(x * W, y + s, d, r * W, h, 0.044, c, 16)
    }
    for (const t of trazos)
      for (let j = 1; j < t.length; j++)
        line(t[j - 1][0] * W, t[j - 1][1] + s, t[j][0] * W, t[j][1] + s, d, 0.041, c)
  }
}

function ventanal(g, detalle, x, y, b, h, d, barra = false) {
  vidrios(g, detalle, x, y, b, h, d, 0x907361, true, 4, marco)
  if (!detalle) {
    g.box(x, y - h / 2 - 0.05, d + 0.036, b + 0.06, 0.083, 0.145, gris)
  } else {
    if (barra) rejas(g, x, y, d + 0.091, b, h, acero)
    for (const s of lados) g.panel(x + s * b * 0.48, y, d + 0.046, 0.053, h, marco)
  }
}

function ejeVertical(g, detalle, x, b, d, vuelo) {
  const base = vuelo ? 5.024 : 2.179,
    cima = 13.481
  if (!detalle) {
    g.frame(x, (base + cima) / 2, d + 0.241, b, cima - base, blanco, 0.132, 0.277)
    for (let j = 0; j < 3; j++) g.panel(x, 4.447 + j * 3.271, d + 0.043, b, 1.534, piedra, 'piedra')
  }
  for (let j = 0; j < 4; j++) {
    const y = 2.951 + j * 3.278,
      v = j === 0 ? 0 : d
    if (!j && vuelo && !detalle) g.frame(x, y, 0.261, b, 1.547, blanco, 0.132, 0.289)
    ventanal(g, detalle, x, y, b, 1.523, v + 0.083, j === 0)
  }
}

function ejeCorto(g, detalle, x, b) {
  const { frame, panel } = g
  for (let j = 0; j < 4; j++) {
    const y = 3.186 + j * 3.269
    if (!detalle) {
      frame(x, y, 0.238, b, 1.123, blanco, 0.125, 0.267)
      panel(x, y, 0.086, b * 0.137, 1.126, piedra, 'piedra')
    }
    for (const s of lados)
      ventanal(g, detalle, x + b * 0.283 * s, y, b * 0.434, 1.121, 0.091, j === 0)
  }
}

function pabellonLira(g, detalle) {
  const { W, H, box, panel } = g
  const a = W * 0.069,
    v = 0.814,
    b = W * 0.043
  const t = g.plano(0, -2.276, a, 0)
  if (!detalle) {
    box((W + a) / 2, H / 2, -5.297, W - a, H, 10.59, marfil)
    box(a / 2, H / 2, -6.446, a, H, 8.3, marfil)
    t.box(t.W / 2, H / 2, -1.343, t.W, H, 2.696, marfil)
    t.band(H - 0.137, 0.699, 0.482, vino)
    t.band(4.049, 0.058, 0.071, 0xb39470)
    for (let j = 0; j < 3; j++)
      t.panel(((j + 0.5) * t.W) / 3, 2.083, 0.036, t.W / 3, 3.873, piedra, 'piedra')
    const f = g.plano(a, 0, W, 0)
    revestir(f, 4.047, piedra, 'piedra', 0.324, 0.029, 2.897)
    f.band(0.241, 0.221, 0.066, gris)
    f.band(H - 0.163, 0.761, 0.428, vino)
    f.band(H - 0.576, 0.11, 0.369, cal)
    f.band(10.737, 0.065, 0.043, 0xc6a572)
    // Los dos cuerpos sobre ménsulas sobresalen hasta el borde de la cornisa.
    for (const par of [
      [0.144, 0.324],
      [0.63, 0.81],
    ]) {
      const x = (W * (par[0] + par[1])) / 2,
        w = W * (par[1] - par[0])
      box(x, (4.039 + H) / 2, v / 2 - 0.02, w, H - 4.039, v + 0.039, marfil)
      box(x, H - 0.148, v / 2, w + 0.224, 0.741, v + 0.799, vino)
      box(x, H - 0.561, v / 2, w + 0.331, 0.084, v + 0.711, cal)
      box(x, 4.18, v / 2, w + 0.031, 0.277, v + 0.122, piedra)
      box(x, 10.745, v, w, 0.074, 0.151, 0xd2af7c)
      for (let j = -2; j <= 2; j++)
        box(x + j * w * 0.239, 4.01, v / 2, 0.133, 0.212, v + 0.044, cal)
      for (const s of lados)
        box(x + s * w * 0.349, 9.286, v + 0.061, 0.102, 10.196, 0.144, 0xe7c58d)
    }
    const c = g.plano(W * 0.455, 0.018, W * 0.558, 0.018)
    for (let j = 0; j < 4; j++)
      revestir(c, 3.844 + 3.467 * j, piedra, 'piedra', 0.327 + 3.467 * j, 0.036, 2.714)
  } else {
    sagradaFamilia(t)
    const n = Math.round((W - a) / 0.149)
    for (let j = 0; j < n; j++) {
      const x = a + ((j + 0.5) * (W - a)) / n
      const alto = (x / W > 0.144 && x / W < 0.324) || (x / W > 0.63 && x / W < 0.81)
      panel(x, H - 0.151, alto ? v + 0.406 : 0.449, 0.031, 0.736, 0x63271f)
    }
    pintadas(g, a + 0.431, W - 0.568, 0.111)
    for (const f of [0.133, 0.327, 0.566, 0.863])
      box(W * f, 9.168, 0.152, 0.081, 10.137, 0.123, 0xe5c793)
  }
  for (const f of [0.103, 0.202, 0.279, 0.429, 0.597, 0.678, 0.757, 0.891, 0.959]) {
    ejeVertical(
      g,
      detalle,
      W * f,
      b,
      (f > 0.14 && f < 0.324) || (f > 0.63 && f < 0.81) ? v : 0,
      (f > 0.14 && f < 0.324) || (f > 0.63 && f < 0.81),
    )
  }
  ejeCorto(g, detalle, W * 0.369, W * 0.061)
  ejeCorto(g, detalle, W * 0.84, W * 0.049)
  for (let j = 0; j < 7; j++) {
    const x = W * 0.525,
      y = 2.973 + j * 1.694
    const h = j === 0 ? 1.514 : 1.158
    vidrios(g, detalle, x, y, W * 0.054, h, 0.113, 0x736d61, false, 5, acero)
    if (!detalle) box(x, y - h / 2 - 0.048, 0.133, W * 0.055, 0.084, 0.126, gris)
    else if (j < 2) rejas(g, x, y, 0.198, W * 0.054, h, acero)
  }
}

export const edificiosLiraSur = { esquinaHogarLira, patioHogarLira, pabellonLira }
