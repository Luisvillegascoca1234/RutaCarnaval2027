import { rotonda } from './esquinaCircular'
import { seto } from './edificiosPagador'
import { cal, blanco, hierro, gris, piedra, lados, vidrios } from './octubreNortePiezas'

const roca = 0xb68659,
  miel = 0xe6bd80
const burdeos = 0x89352b,
  metal = 0x36322a,
  bistre = 0x64513c,
  piedraClara = 0xd3c1a4

function tapiaHogar(g, detalle, a, b, puntas = true) {
  const { box, panel, quad, r, line } = g
  const n = Math.max(1, Math.round((b - a) / 4.442)),
    paso = (b - a) / n
  if (!detalle) {
    box((a + b) / 2, 1.386, -0.157, b - a, 2.622, 0.378, roca)
    box((a + b) / 2, 0.214, -0.046, b - a, 0.201, 0.28, gris)
    box((a + b) / 2, 2.723, -0.049, b - a, 0.131, 0.382, piedraClara)
    if (puntas) box((a + b) / 2, 2.837, -0.052, b - a, 0.041, 0.045, metal)
  }
  for (let i = 0; i <= n; i++) {
    const x = a + 0.086 + ((b - a - 0.172) * i) / n
    if (!detalle) {
      box(x, 1.921, -0.078, 0.247, 3.603, 0.361, gris)
      box(x, 3.732, -0.08, 0.311, 0.096, 0.382, piedra)
    }
    if (i === n) break
    const l = a + i * paso
    if (!detalle) {
      panel(l + paso / 2, 1.47, 0.059, paso - 0.221, 2.285, 0xe2b785, 'piedra')
      continue
    }
    // El muro está aplacado con piezas irregulares de cantería en ocre,
    // tabaco y arena. Se conservan las juntas de mortero entre ellas.
    const m = 8
    const fila = (j) =>
      Array.from({ length: m + 1 }, (_, k) => [
        l + 0.139 + ((paso - 0.278) * (k === 0 || k === m ? k : k + r() * 0.49 - 0.245)) / m,
        0.329 + (2.264 * (j === 0 || j === 5 ? j : j + 0.537 * r() - 0.269)) / 5,
      ])
    let f = fila(0)
    for (let j = 1; j <= 5; j++) {
      const t = fila(j)
      for (let k = 0; k < m; k++) {
        const x0 = (f[k][0] + t[k + 1][0]) / 2,
          y0 = (f[k][1] + t[k + 1][1]) / 2
        const vertice = ([x, y]) => [x0 + (x - x0) * 0.933, y0 + (y - y0) * 0.94, 0.071]
        const c = [0xcb9c6a, 0xc59c73, 0xd6ab74, 0xc7995d, 0xbf8c53, 0xaa805d][Math.floor(r() * 6)]
        quad(vertice(f[k]), vertice(f[k + 1]), vertice(t[k + 1]), vertice(t[k]), c)
      }
      f = t
    }
    if (!puntas) continue
    const v = (k) => [
      l + 0.114 + ((paso - 0.228) * k) / 22,
      3.019 + 0.392 * (1 - Math.abs(1 - (2 * k) / 22)),
    ]
    for (let k = 0; k < 22; k++) {
      const [x, y] = v(k)
      line(x, y, ...v(k + 1), -0.024, 0.052, metal)
      panel(x, (y + 2.953) / 2, -0.021, 0.031, y - 2.579, metal)
      quad(
        [x - 0.055, y + 0.158, -0.012],
        [x, y + 0.281, -0.012],
        [x + 0.055, y + 0.158, -0.012],
        [x, y + 0.101, -0.012],
        metal,
      )
    }
  }
}

function portalHogar(g, detalle, x, b, modo) {
  const { panel, box, label, line } = g
  const entrada = modo === 2,
    templo = modo === 1
  const fondo = 0x302e27
  if (!detalle) {
    for (const s of lados) {
      box(x + (s * b) / 2, 1.932, -0.059, 0.276, 3.732, 0.338, gris)
      box(x + (s * b) / 2, 3.815, -0.054, 0.38, 0.119, 0.411, piedra)
    }
    const alto = entrada ? 3.083 : 0.968
    panel(x, 0.161 + alto / 2, -0.08, b - 0.237, alto, metal)
    if (!entrada) {
      box(x, 1.832, -0.202, b - 0.254, 3.342, 0.061, 0x2c332e)
    }
    if (templo) box(x, 3.324, -0.091, b - 0.224, 0.277, 0.099, fondo)
    if (entrada) {
      box(x, 4.393, -0.281, b + 2.177, 1.044, 1.609, burdeos)
      box(x, 3.892, -0.263, b + 2.179, 0.116, 1.727, 0x823124)
    }
  } else {
    const m = Math.round(b / 0.147)
    for (let j = 0; j <= m; j++) {
      const x0 = x - b / 2 + 0.112 + ((b - 0.224) * j) / m
      const c = 1 - Math.abs((j * 2) / m - 1)
      const h = entrada ? 3.844 : 3.332 + 0.421 * c
      panel(x0, 0.189 + h / 2, 0.033, 0.037, h, metal)
      if (!entrada) {
        g.round(x0, h + 0.091, h + 0.278, 0.027, 0.054, hierro, 0.004, 4)
        if (j === m) break
        for (let k = 0; k < 4; k++) {
          const y = h - 0.622 * k
          line(x0, y, x0 + b / m, y + (j < m / 2 ? 0.037 : -0.037), 0.055, 0.044, metal)
        }
      }
    }
    if (entrada) {
      for (let j = -20; j <= 20; j++)
        box(x + j * 0.133, 4.391, 0.546, 0.033, 1.013, 0.057, 0x70291f)
      panel(x, 3.247, 0.058, b - 0.151, 0.843, metal)
      label('HOGAR', x, 3.471, 0.091, b * 0.482, 0.228, 0xe5b55a)
      label('LA SAGRADA FAMILIA', x, 3.105, 0.091, b * 0.868, 0.198, 0xf6cd6e)
      for (const s of lados) {
        panel(x + b * 0.535 * s, 2.597, 0.134, 0.228, 0.139, piedraClara)
        label('4758', x + b * 0.535 * s, 2.601, 0.156, 0.194, 0.068, metal)
      }
    }
    if (templo) {
      label('HOGAR LA SAGRADA FAMILIA', x, 3.388, 0.087, b * 0.788, 0.09, 0xdaaf5a)
      for (const s of lados)
        for (let j = 0; j < 6; j++) {
          const tramo = (i) => [
            x + (s * (b * 0.5 + 0.116) * i) / 6,
            3.731 + 0.346 * Math.pow((6 - i) / 6, 2),
          ]
          const [a, y] = tramo(j),
            [c, h] = tramo(j + 1)
          g.quad([a, y, -0.46], [c, h, -0.46], [c, h, 0.334], [a, y, 0.334], piedraClara)
          line(a, y, c, h, 0.334, 0.126, gris)
        }
    }
  }
}

export function muroHogarNorte(g, detalle) {
  if (!g.p.curva) {
    tapiaHogar(g, detalle, 0, g.W)
    return
  }
  const { losa, pasos, punto } = rotonda(g)
  if (!detalle) {
    losa(0.142, 2.568, 0.03, roca)
    losa(0.133, 0.208, 0.067, gris)
    losa(2.686, 0.103, 0.102, piedraClara)
  } else {
    for (let j = 0; j < pasos; j++) {
      const t = g.plano(...punto(j, 0.051), ...punto(j + 1, 0.051))
      t.panel(t.W / 2, 1.507, 0.012, t.W + 0.014, 2.336, 0xe2b17c, 'piedra')
      t.band(2.88, 0.04, 0.027, metal)
      for (let k = 0; k < 3; k++) {
        const a = (t.W * (k + 0.5)) / 3
        const h = 3.233 + 0.239 * (1 - Math.cos(((j + k / 3) * 4 * Math.PI) / pasos))
        t.panel(a, (h + 2.781) / 2, 0.025, 0.031, h - 2.781, metal)
        t.round(a, h, h + 0.123, 0.019, 0.043, metal, 0.003, 4)
        t.line(a - t.W / 6, h - 0.113, a + t.W / 6, h - 0.115, 0.025, 0.042, metal)
      }
    }
    const [x, d] = punto(6, 0.015)
    g.box(x, 1.899, d, 0.241, 3.576, 0.327, gris)
    g.box(x, 3.681, d, 0.328, 0.092, 0.379, piedra)
  }
}

function campanil(g, detalle, x, d) {
  const { box, round, quad } = g
  if (!detalle) {
    for (const s of lados) {
      const a = x + s * 0.814
      quad(
        [a - s * 0.669, 0.174, d + 0.788],
        [a, 0.174, d + 0.788],
        [a, 11.083, d + 0.077],
        [a - s * 0.133, 11.083, d + 0.077],
        miel,
      )
      quad(
        [a, 0.174, d + 0.788],
        [a, 0.174, d - 1.037],
        [a, 11.083, d - 0.207],
        [a, 11.083, d + 0.077],
        piedraClara,
      )
      box(a, 5.226, d - 0.092, 0.133, 10.263, 0.391, miel)
    }
    box(x, 3.083, d - 0.406, 1.58, 6.136, 0.424, miel)
    for (const [y, t] of [
      [5.869, -0.144],
      [8.319, 0.112],
      [10.461, -0.152],
    ]) {
      box(x, y, d, 2.387, 0.173, 2.331, cal, t)
      box(x, y - 0.095, d, 2.213, 0.087, 2.163, bistre, t)
    }
    box(x, 11.283, d, 0.094, 2.224, 0.092, metal)
    box(x, 11.621, d, 1.369, 0.08, 0.096, metal)
  }
  // Dos campanas superpuestas, con yugo, labio y badajo.
  for (const [y, s] of [
    [7.857, 1],
    [9.963, 0.8],
  ]) {
    const bronce = 0x856239
    if (!detalle) {
      box(x, y, d, 1.739, 0.163, 0.178, bistre)
      round(x, y - 0.749 * s, y - 0.109 * s, d, 0.364 * s, bronce, 0.224 * s, 12)
      round(x, y - 0.917 * s, y - 0.741 * s, d, 0.471 * s, bronce, 0.361 * s, 12)
    } else {
      round(x, y - 0.975 * s, y - 0.902 * s, d, 0.478 * s, 0xb1995c, 0.485 * s, 12)
      round(x, y - 1.144 * s, y - 0.787 * s, d, 0.061, hierro, 0.036, 7)
      box(x, y - 0.163, d, 0.076, 0.398, 0.074, metal)
    }
  }
}

function nave(g, detalle, x) {
  const { box, quad, panel, line } = g
  const d = -4.606,
    alero = 8.711,
    techo = 13.487,
    ancho = 5.343
  const c = 0xe6b776,
    granito = 0xd09f69
  if (!detalle) {
    box(x, alero / 2, d - 9.351, ancho * 2, alero, 18.702, c)
    quad([x - ancho, alero, d], [x + ancho, alero, d], [x, techo, d], [x, techo, d], c)
    for (const s of lados) {
      const a = x + s * ancho
      quad(
        [a, alero, d - 18.71],
        [a, alero, d + 0.081],
        [x, techo, d + 0.081],
        [x, techo, d - 18.71],
        burdeos,
      )
      line(a, alero - 0.144, x, techo, d + 0.109, 0.482, burdeos)
      const b = x + s * 2.061
      line(b, techo - 1.801, a, alero - 0.171, d + 0.154, 1.079, burdeos)
      box(x + s * (ancho + 2.743), 3.358, d - 9.662, 5.526, 6.719, 18.893, miel)
      quad(
        [a, 8.371, d - 0.15],
        [a + s * 5.598, 6.655, d - 0.15],
        [a + s * 5.598, 6.655, d - 18.69],
        [a, 8.371, d - 18.69],
        burdeos,
      )
      quad(
        [a, 6.674, d - 0.223],
        [a + s * 5.518, 6.674, d - 0.223],
        [a, 8.402, d - 0.223],
        [a, 8.402, d - 0.223],
        miel,
      )
      line(a, 8.354, a + s * 5.639, 6.621, d - 0.111, 0.137, piedraClara)
      panel(x + s * 3.979, 3.755, d + 0.067, 1.902, 4.375, granito, 'piedra')
      g.frame(x + s * 3.979, 3.755, d + 0.149, 1.907, 4.369, cal, 0.109, 0.172)
      panel(x + s * 8.571, 3.761, d - 0.184, 3.022, 4.326, granito, 'piedra')
      g.frame(x + s * 8.571, 3.761, d - 0.058, 3.053, 4.359, cal, 0.109, 0.197)
      for (let i = 0; i < 2; i++) {
        const p = x + s * (5.771 + 0.677 * i)
        panel(p, 3.82, d - 0.188, 0.588, 4.207, 0x899ca4, 'espejo')
        g.frame(p, 3.82, d - 0.04, 0.622, 4.279, cal, 0.111, 0.193)
      }
    }
    box(x, 9.831, d + 0.068, 0.109, 3.679, 0.126, cal)
    box(x, 10.476, d + 0.067, 2.35, 0.113, 0.143, cal)
    box(x, 1.843, d + 0.052, 3.833, 3.433, 0.339, 0x5d422c)
    // El vano se estrecha hacia el remate, que acaba en dos pendientes.
    const puntos = [
      [-1.586, 3.464],
      [-0.911, 7.137],
      [0, 7.719],
      [0.911, 7.137],
      [1.586, 3.464],
    ]
    for (let i = 1; i < puntos.length; i++) {
      const [a, y] = puntos[i - 1],
        [b, h] = puntos[i]
      line(x + a, y, x + b, h, d + 0.267, 0.139, blanco)
      quad(
        [x, 3.459, d + 0.194],
        [x + a, y, d + 0.194],
        [x + b, h, d + 0.194],
        [x, 3.459, d + 0.194],
        0x304855,
      )
    }
  } else {
    for (let j = 0; j < 5; j++) {
      const b = 1.552 - 0.121 * j,
        y = 3.671 + 0.696 * j
      panel(x, y, d + 0.236, 2 * b, 0.05, metal)
      for (const s of lados) panel(x + s * 6.149, y - 0.926, d - 0.119, 1.314, 0.047, metal)
    }
    for (const s of [-1, 0, 1]) panel(x + s * 0.473, 5.398, d + 0.229, 0.053, 3.746, hierro)
    for (const s of lados)
      for (let k = 0; k < 5; k++) {
        const a = x + s * (2.242 + 0.119 * k)
        panel(a, 3.267, d + 0.118, 0.037, 5.371, cal)
      }
  }
  campanil(g, detalle, x - 10.622, d + 0.922)
}

function alaHogar(g, detalle, niveles, n, d = 0) {
  const { W, box, panel } = g,
    paso = W / n
  if (!detalle) {
    box(W / 2, niveles * 1.66, d - 2.831, W, niveles * 3.317, 5.66, miel)
    box(W / 2, niveles * 3.31, d - 0.116, W + 0.062, 0.807, 0.526, burdeos)
    box(W / 2, niveles * 3.31 - 0.411, d + 0.071, W + 0.149, 0.079, 0.268, cal)
  } else {
    const m = Math.round(W / 0.138)
    for (let j = 0; j < m; j++)
      panel(((j + 0.5) * W) / m, niveles * 3.31, d + 0.164, 0.028, 0.801, 0x62281d)
  }
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * paso
    for (let k = 0; k < niveles; k++) {
      const y = 2.154 + 3.306 * k
      vidrios(g, detalle, x, y, paso - 0.616, 1.677, d + 0.043, 0x8f735d, true, 4, 0x643325)
      if (detalle) {
        g.frame(x, y, d + 0.198, paso - 0.589, 1.707, blanco, 0.081, 0.232)
        if (!k)
          for (let i = 0; i < 18; i++)
            panel(x + ((i - 8.5) * (paso - 0.634)) / 18, y, d + 0.127, 0.026, 1.687, metal)
      }
    }
  }
}

function habitaciones(g, detalle) {
  const { W, box, panel } = g
  const x = W - 0.352,
    izq = x - 18.761,
    d = -4.221
  if (!detalle) {
    box(x - 10.091, 5.427, d - 6.312, 19.699, 10.878, 9.38, miel)
    box(x - 10.159, 10.786, d - 6.136, 20.121, 0.751, 9.803, burdeos)
    box(x - 17.412, 6.145, d - 9.556, 3.995, 12.298, 4.46, miel)
    box(x - 17.412, 12.352, d - 9.555, 4.121, 0.219, 4.54, burdeos)
    box(x - 10.915, 3.48, d - 0.043, 13.551, 6.891, 2.037, miel)
    box(x - 10.49, 6.897, d - 0.218, 14.271, 0.724, 2.74, burdeos)
    box(x - 2.279, 3.386, d - 0.949, 4.46, 6.645, 3.018, miel)
    box(x - 2.279, 6.819, d - 0.911, 4.638, 0.861, 3.115, burdeos)
    box(62.361, 2.306, -5.767, 7.733, 4.711, 5.623, miel)
    box(62.332, 4.667, -5.353, 7.946, 0.491, 6.563, burdeos)
    box(64.891, 4.174, -1.931, 4.924, 0.237, 3.526, 0x74241e)
    panel(64.724, 1.837, -2.911, 3.321, 3.473, 0x583e30, 'madera')
  }
  alaHogar(g.plano(izq, d - 1.338, x, d - 1.338), detalle, 3, 5)
  alaHogar(g.plano(izq + 0.348, d + 1.031, x - 4.294, d + 1.031), detalle, 2, 3)
  alaHogar(g.plano(x, d - 0.163, x, d - 8.966), detalle, 3, 3)
  const t = g.plano(x - 4.158, d + 1.051, x, d + 0.032)
  if (!detalle) {
    t.band(3.507, 6.886, 0.166, miel, -0.163)
    t.band(6.821, 0.822, 0.182, 0xaf6744, -0.087)
    t.panel(0.646, 3.605, 0.044, 0.989, 4.808, 0xcba47b, 'piedra')
    t.frame(0.667, 3.584, 0.118, 1.021, 4.58, cal, 0.125, 0.158)
    for (const y of [2.404, 5.072]) t.panel(0.65, y, 0.056, 0.932, 1.508, 0x715c44, 'visillo')
  } else t.railing(2.137, 7.202, -0.107, 4.241, 0.41, cal)
}

function patioHogar(g, detalle) {
  const { box, panel } = g
  if (!detalle) {
    box(20.467, 2.135, -15.289, 40.938, 4.262, 5.5, 0xe4bb81)
    box(6.577, 1.883, -7.167, 13.13, 3.814, 11.325, miel)
    box(6.657, 3.817, -7.167, 13.378, 0.185, 11.553, 0xbbb2a8, -0.091)
    box(26.227, 3.604, -8.431, 6.527, 7.229, 4.813, miel)
    box(24.579, 7.332, -8.441, 9.899, 0.226, 4.93, 0xe3c893)
    for (let i = 0; i < 3; i++) box(19.913 + i * 1.323, 3.671, -6.221, 0.246, 7.32, 0.263, cal)
    box(26.136, 5.859, -5.999, 1.138, 2.267, 0.086, burdeos)
    box(27.205, 7.797, -7.337, 0.375, 1.396, 0.361, gris)
    g.round(25.733, 7.421, 8.927, -8.271, 0.577, hierro, 0.473, 10)
    box(32.341, 4.176, -7.733, 5.804, 0.157, 2.543, burdeos, -0.272)
    box(17.617, 3.956, -8.249, 6.095, 0.128, 4.676, 0xa64b37)
    box(20.424, 3.815, -6.968, 9.648, 0.116, 3.977, 0xba583d, -0.21)
    for (let j = 0; j < 9; j++)
      panel(3.457 + j * 4.143, 2.231, -12.517, 2.905, 2.143, 0xa18266, 'visillo')
  } else {
    for (let j = 0; j < 22; j++)
      box(29.581 + 0.263 * j, 4.251, -7.733, 0.045, 0.075, 2.519, 0xcd9762, -0.272)
    g.railing(22.424, 3.574, -5.899, 9.193, 0.916, metal)
    seto(g, 0.718, 19.558, -1.47, 3.862)
  }
}

export function hogarNorte(g, detalle) {
  const { W, box, panel, line } = g
  if (!detalle) box(W / 2, 0.069, -8.724, W, 0.173, 17.449, 0xa29787)
  const tramos = [
    [0, 20.904],
    [25.284, 48.954],
    [52.289, 63.186],
    [66.532, W],
  ]
  for (const [i, [a, b]] of tramos.entries()) tapiaHogar(g, detalle, a, b, i !== 2)
  portalHogar(g, detalle, 23.094, 4.381, 0)
  portalHogar(g, detalle, 50.622, 3.329, 1)
  portalHogar(g, detalle, 64.859, 3.35, 2)
  patioHogar(g, detalle)
  nave(g, detalle, 50.622)
  habitaciones(g, detalle)
  if (detalle) {
    // Restos de pintura sobre la piedra, sin reproducir datos personales.
    for (const [a, b] of [
      [0.75, 6.616],
      [9.13, 17.17],
      [26.105, 35.356],
      [40.117, 47.268],
      [52.84, 60.71],
      [74.175, 79.683],
    ]) {
      for (let j = 0; j < 4; j++) {
        const x = a + (b - a) * (0.103 + j * 0.255),
          y = 0.824 + g.r() * 0.977
        const c = g.r() < 0.5 ? 0x496261 : 0x61433b
        for (let i = 0; i < 6; i++)
          line(
            x + i * 0.132,
            y + 0.237 * g.r(),
            x + 0.137 * i + 0.257 * (g.r() - 0.5),
            y + 0.171 + g.r() * 0.303,
            0.111,
            0.031,
            c,
          )
        if (j % 2 === 1) g.ring(x + 0.765, y + 0.155, 0.114, 0.119, 0.135, 0.033, c, 8)
        else line(x - 0.184, y - 0.067, x + 0.999, y + 0.116 * g.r(), 0.11, 0.029, c)
      }
    }
    panel(39.802, 1.291, 0.109, 0.544, 0.756, 0xcca33f)
    g.grille(39.802, 1.291, 0.147, 0.538, 0.747, 0.128, metal)
    g.frame(39.802, 1.291, 0.17, 0.558, 0.763, metal, 0.058, 0.087)
  }
}
