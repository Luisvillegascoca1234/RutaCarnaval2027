import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  gris,
  hierro,
  pino,
  lados,
  puertaVieja,
  revestir,
  vidrios,
} from './octubreNortePiezas'

const madera = 0x8e492e,
  cerezo = 0x672f2a,
  miel = 0xba7d3b,
  sombra = 0x3e352c

function bloques(g, detalle, y0, y1, c, d = 0.037) {
  const n = Math.max(2, Math.round(g.W / 0.631)),
    m = Math.max(2, Math.round((y1 - y0) / 0.368)),
    b = g.W / n
  if (!detalle) {
    g.panel(g.W / 2, (y0 + y1) / 2, d - 0.019, g.W, y1 - y0, 0xc0ac95)
    return
  }
  for (let k = 0; k < m; k++)
    for (let i = 0; i < n + (k % 2); i++) {
      const a = Math.max(0, (i - (k % 2) * 0.5) * b),
        r = Math.min(g.W, a + b * (i === 0 && k % 2 ? 0.5 : 1))
      g.panel(
        (a + r) / 2,
        y0 + ((k + 0.5) * (y1 - y0)) / m,
        d,
        r - a - 0.024,
        (y1 - y0) / m - 0.031,
        c[(k + i * 3) % c.length],
        'piedra',
      )
    }
}

function canteraVasquez(g, detalle) {
  const { W, H, p, band, panel } = g
  bloques(g, detalle, 0.149, 1.827, [0xaf7458, 0xb97862, 0xb8836e, 0x996451, 0xb07960])
  if (!detalle) {
    band(H - 0.132, 0.146, 0.236, 0xb28e75)
    band(1.805, 0.067, 0.088, gris)
  }
  if (p.ochava) {
    ventana(g, detalle, W * 0.5, 2.518, W * 0.521, 1.306, 0x613c2d, 'visillo', 0.037, 3)
    if (detalle) rejas(g, W * 0.5, 2.518, 0.178, W * 0.517, 1.283, hierro)
    return
  }
  if (p.calle === 'VÁSQUEZ') puertaVieja(g, detalle, W * 0.637, 1.423, 3.063, 0x6f3927, 0.086, 3)
  const n = p.calle === 'VÁSQUEZ' ? 3 : Math.max(2, Math.round(W / 4.351))
  for (let i = 0; i < n; i++) {
    const x =
        p.calle === 'VÁSQUEZ' ? [0.192, 0.544, 0.804][i] * W : ((i + 1.024) * W) / (n + 0.377),
      b = i === 0 ? 0.944 : 1.244
    ventana(g, detalle, x, 2.512, b, 1.285, 0x613c2d, 'visillo', 0.037, 3)
    if (detalle) {
      rejas(g, x, 2.512, 0.178, b, 1.257, hierro)
      for (const s of lados) panel(x, 2.519 + s * 0.244, 0.191, b, 0.041, hierro)
    }
  }
  if (detalle) {
    for (let j = 0; j < 6; j++)
      for (let k = 0; k < 7; k++) {
        const x = 0.22 + (j * W) / 6 + k * 0.174,
          y = 0.672 + g.r() * 0.732
        g.line(x, y, x + g.r() * 0.288, y + 0.293, 0.089, 0.033, k % 3 ? 0x684938 : 0x644e4a)
      }
  }
}

function medianeraOblitas(g, detalle) {
  const { W, H, panel, box } = g
  if (!detalle) {
    const f = g.plano(0, 0, W * 0.671, 0)
    revestir(f, H, 0xb9ada0, 'cemento')
    f.band(H - 0.068, 0.084, 0.121, 0x9c7856)
    tapon(g, W * 0.186, W * 0.248, H - 0.223)
    box(W * 0.173, 3.064, -8.373, W * 0.407, 6.149, 6.547, 0x9ebbaa)
    box(W * 0.173, 6.097, -8.373, W * 0.412, 0.154, 6.706, 0x83a594)
    for (let j = 0; j < 2; j++)
      panel(W * (0.126 + j * 0.142), 4.532, -5.031, 1.575, 1.11, 0x726052, 'visillo')
    box(W * 0.842, 1.619, 0.045, W * 0.255, 2.988, 0.103, 0x856041)
    panel(W * 0.838, 1.617, 0.099, W * 0.241, 2.952, 0xd2a97f, 'metal')
    box(W * 0.854, 3.722, -1.541, W * 0.267, 0.109, 4.399, gris, -0.196)
    box(W * 0.854, 3.411, 0.429, W * 0.253, 0.156, 0.15, sombra)
    // Primera crujía sin acabado, con armaduras por encima de la última losa.
    const x = W * 0.849,
      d = -8.273,
      a = W * 0.622
    for (let j = 0; j < 3; j++) {
      const y = 3.019 * (j + 1)
      box(x, y, d, a, 0.205, 6.913, gris)
      for (let i = 0; i < 4; i++) {
        const p = x + (i / 3 - 0.5) * (a - 0.217)
        box(p, y - 1.14, d + 3.319, 0.264, 3.697, 0.26, gris)
        if (j === 2) {
          box(p, y + 0.693, d + 3.319, 0.172, 1.419, 0.164, gris)
          for (const s of lados)
            box(p + s * 0.067, y + 1.731, d + 3.319, 0.021, 0.915, 0.035, 0x564336)
        }
      }
      box(x, y - 1.551, d - 1.325, a, 2.917, 3.633, 0xb07258)
      for (let i = 0; i < 3; i++) {
        const t = x + ((i - 1) * a) / 3
        panel(t, y - 1.446, d + 0.566, a / 3, 2.796, 0xbc7959, 'ladrillo')
        panel(t, y - 1.714, d + 0.571, 2.417, 1.714, 0x574131)
        if (i !== 1) panel(t, y - 1.444, d + 3.406, a / 3 - 0.297, 2.793, 0xb96a45, 'ladrillo')
      }
    }
  } else {
    for (let i = 0; i < 32; i++) {
      const x = W * (0.715 + (i * 0.246) / 32)
      panel(x, 1.617, 0.115, 0.027, 2.933, i < 9 ? 0x5b5750 : 0x84573e)
      box(x, 3.722, -1.541, 0.047, 0.076, 4.417, cal, -0.196)
    }
    for (let j = 0; j < 6; j++) {
      const x = W * (0.443 + j * 0.024)
      g.line(x, 0.953, x + 0.234, 1.522, 0.112, 0.043, hierro)
      g.line(x + 0.234, 1.522, x + 0.331, 0.97, 0.111, 0.031, hierro)
    }
    box(W * 0.557, 2.097, 0.107, 0.361, 0.443, 0.232, gris)
    g.grille(W * 0.557, 2.085, 0.276, 0.343, 0.457, 0.091, hierro)
    box(W * 0.557, 4.461, 0.066, 0.034, 4.697, 0.041, hierro)
  }
  puertaVieja(g, detalle, W * 0.661, 1.042, 2.674, 0x61372b, 0.057, 4)
}

function tapon(g, x, b, h) {
  g.box(x, h / 2 + 0.107, 0.061, b, h, 0.122, 0x35302e)
  g.box(x, h / 2 + 0.107, 0.143, 0.048, h, 0.076, 0x665142)
  g.box(x + 0.191, 1.259, 0.161, 0.059, 0.122, 0.044, 0xb19461)
}

function arcosOblitas(g, detalle) {
  const { W, H, panel, box, arch, ring, line } = g
  if (!detalle) {
    revestir(g, 0.384, gris)
    g.band(H - 0.145, 0.199, 0.172, 0xc7b7a2)
    box(W / 2, H - 0.052, -3.593, W + 0.238, 0.115, 8.45, 0xe4dfd3, -0.087)
  } else {
    for (let i = 0; i < W / 0.157; i++)
      box(i * 0.157, H - 0.011, -0.241, 0.074, 0.063, 1.691, cal, -0.087)
    panel(0.376, 0.791, 0.086, 0.336, 0.719, 0xa79c88)
    g.grille(0.376, 0.791, 0.097, 0.327, 0.711, 0.127, hierro)
  }
  for (const [i, f] of [0.151, 0.399, 0.641, 0.854].entries()) {
    const puerta = i === 2,
      x = W * f,
      b = puerta ? 1.113 : 1.374,
      y = 2.297,
      lo = puerta ? 0.39 : 1.037
    if (!detalle) {
      panel(
        x,
        (y + lo) / 2,
        0.039,
        b,
        y - lo,
        puerta ? 0x8d5a37 : 0xbda994,
        puerta ? 'madera' : 'visillo',
      )
      arch(x, y, 0.089, b / 2, b / 2, 0.117, madera, puerta ? 0x724734 : 0x756756, 16, 0.065)
      for (const s of lados)
        box(x + s * (b / 2 + 0.036), (y + lo) / 2, 0.059, 0.084, y - lo, 0.119, madera)
      box(x, lo - 0.046, 0.122, b + 0.188, 0.104, 0.239, puerta ? gris : madera)
      if (puerta) box(x, 0.217, 0.263, b + 0.163, 0.207, 0.551, gris)
    } else {
      panel(x, (y + b / 2 + lo) / 2, 0.111, 0.056, y + b / 2 - lo, cerezo)
      if (puerta) {
        for (let j = -5; j <= 5; j++) {
          const alto = y + (b / 2) * Math.sqrt(1 - (j / 5.5) ** 2)
          panel(x + (j * b) / 11, (alto + lo) / 2, 0.111, 0.031, alto - lo, 0x553a2a)
        }
        box(x + b * 0.347, 1.25, 0.147, 0.055, 0.106, 0.044, 0xe3b657)
      } else {
        for (const s of lados)
          for (let j = 0; j < 4; j++) {
            const a = x + s * (0.187 + 0.105 * j),
              h = y + 0.54 - j * 0.29
            line(x + s * 0.022, lo + 0.025, a, h, 0.131, 0.021, hierro)
            ring(a - s * 0.078, h, 0.136, 0.081, 0.093, 0.017, hierro, 10)
            if (j !== 3) line(a, h, a + s * 0.17, h + 0.254, 0.13, 0.017, hierro)
          }
      }
    }
  }
}

function casaMielOblitas(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    revestir(g, 3.876, 0xe9dfcc, 'baldosa')
    g.band(2.92, 0.078, 0.071, 0xb49a74)
    g.band(H - 0.079, 0.076, 0.095, gris)
    box(W * 0.579, 4.958, 0.068, 0.053, 4.028, 0.067, gris)
    box(W * 0.166, 2.996, 0.144, 0.141, 0.154, 0.144, 0xa1896b)
  } else {
    for (let j = 0; j < 42; j++)
      panel(W * (0.013 + j / 42), 2.922, 0.091, 0.062, 0.044, j % 2 ? 0x60342a : cal)
  }
  for (const f of [0.194, 0.814]) {
    ventana(g, detalle, W * f, 2.085, 2.04, 1.441, miel, 'visillo', 0.059, 3)
    ventana(g, detalle, W * f, 4.838, 2.013, 1.357, miel, 'visillo', 0.055, 3)
    if (detalle) {
      for (let j = -5; j <= 5; j++) panel(W * f + j * 0.187, 2.085, 0.165, 0.029, 1.457, 0x9a7348)
      for (let j = -2; j <= 2; j++) panel(W * f, 2.085 + j * 0.278, 0.166, 2.043, 0.042, 0xb08a61)
    }
  }
  ventana(g, detalle, W * 0.487, 4.83, 0.602, 1.326, miel, 'visillo')
  if (!detalle) {
    panel(W * 0.493, 1.479, 0.058, 1.333, 2.45, miel, 'madera')
    box(W * 0.493, 0.184, 0.144, 1.601, 0.134, 0.402, gris)
  } else {
    for (let j = -6; j <= 6; j++) panel(W * 0.493 + 0.096 * j, 1.478, 0.093, 0.029, 2.446, 0x8a5a31)
    box(W * 0.474, 1.439, 0.143, 0.067, 0.261, 0.071, 0xe7c081)
  }
}

function tallasOblitas(g, detalle) {
  const { W, H, box, panel, quad, line } = g
  const rosa = 0xca8e83,
    crema = 0xecc8a1
  bloques(g, detalle, 0.128, 1.259, [0x80382f, 0x874835, 0x7e4030])
  for (const [f, b] of [
    [0.167, 0.207],
    [0.705, 0.373],
  ]) {
    const x = W * f,
      t = W * b
    if (!detalle) {
      panel(x, (H + 1.199) / 2, 0.083, t, H - 1.199, crema, 'estuco')
      for (const s of lados)
        box(x + (s * t) / 2, (H + 1.197) / 2, 0.089, 0.034, H - 1.181, 0.104, cal)
    } else {
      // Florones del enlucido, dos paños y cenefas repetidas.
      const y = H - 1.179,
        a = 0.431
      for (let j = 0; j < 8; j++) {
        const p = (i) => [
          x + a * Math.cos(0.7854 * i + 0.393),
          y + 0.537 * Math.sin(0.7854 * i + 0.393),
        ]
        const [u, v] = p(j),
          [r, t] = p(j + 1)
        quad([x, y, 0.091], [u, v, 0.091], [r, t, 0.091], [x, y, 0.091], rosa)
        line(u, v, r, t, 0.102, 0.035, cal)
      }
    }
    const luz = t - 0.314
    puertaVieja(g, detalle, x, luz, 2.718, miel, 0.121, 3)
    if (!detalle) {
      box(x, 3.26, 0.204, t + 0.166, 0.121, 0.693, cerezo, -0.153)
      box(x, 3.166, 0.075, t, 0.096, 0.293, crema)
    } else
      for (let i = 0; i < t / 0.154; i++)
        box(x - t / 2 + i * 0.154, 3.282, 0.204, 0.053, 0.062, 0.711, 0xa05d45, -0.153)
  }
  for (const [a, b] of [
    [0, 0.064],
    [0.275, 0.517],
    [0.896, 1],
  ]) {
    const x = (W * (a + b)) / 2,
      w = W * (b - a)
    if (!detalle) {
      panel(x, (H + 1.237) / 2, 0.043, w, H - 1.237, rosa)
      box(x, H - 0.933, 0.079, w, 0.116, 0.261, crema)
    } else {
      for (let i = 0; i < Math.floor(w / 0.224); i++)
        for (let j = 0; j < 18; j++)
          panel(a * W + 0.147 + i * 0.224, 1.421 + j * 0.232, 0.058, 0.04, 0.047, 0xf1c8af)
    }
  }
  ventana(g, detalle, W * 0.37, 2.231, 0.769, 1.346, cal, 'visillo', 0.092, 3)
  if (detalle) rejas(g, W * 0.37, 2.231, 0.202, 0.742, 1.336, hierro)
  if (!detalle) g.band(H - 0.051, 0.085, 0.233, 0xc2a087)
}

function barroOblitas(g, detalle) {
  const { W, H, panel, box, band } = g
  if (!detalle) {
    revestir(g, 0.948, 0xc3a57c, 'piedra')
    band(0.961, 0.069, 0.041, cal)
    band(3.785, 0.176, 0.084, 0x9d8d78)
    band(H - 0.068, 0.167, 0.493, 0xe4d2b7)
    panel(W * 0.171, 1.863, 0.065, 1.306, 3.079, cerezo, 'madera')
    panel(W * 0.171, 3.101, 0.077, 1.282, 0.508, 0x644b40, 'cristal')
    box(W * 0.171, 0.201, 0.197, 1.498, 0.148, 0.491, gris)
  } else {
    for (let j = -5; j <= 5; j++) panel(W * 0.171 + j * 0.107, 1.611, 0.103, 0.031, 2.593, 0x51271f)
    box(W - 0.181, 3.177, 0.173, 0.089, 6.208, 0.084, 0xaaa299)
    rejas(g, W * 0.697, 2.168, 0.182, 1.343, 2.249, cerezo)
    for (let k = -3; k <= 3; k++) panel(W * 0.697, 2.168 + k * 0.291, 0.19, 1.365, 0.047, cerezo)
  }
  ventana(g, detalle, W * 0.697, 2.168, 1.381, 2.247, cerezo, 'visillo', 0.055)
  for (const f of [0.246, 0.722])
    ventana(g, detalle, W * f, 5.249, 2.289, 1.378, 0x593525, 'visillo', 0.039, 4)
}

export function espigas(g, detalle, x, b, h, c, d = 0.102) {
  const { panel, line } = g
  if (!detalle) {
    panel(x, h / 2 + 0.151, d, b, h, c)
    g.frame(x, h / 2 + 0.151, d + 0.069, b, h, c, 0.093, 0.137)
  } else {
    for (let j = -8; j <= 12; j++)
      for (const s of lados) {
        const y = 0.19 + (h * j) / 13
        const a = Math.max(0, 0.17 - y),
          e = Math.min(b * 0.5, h + 0.113 - y)
        if (a >= e) continue
        line(x + s * a, y + a, x + s * e, y + e, d + 0.022, 0.023, sombra)
      }
    panel(x, 0.159 + h / 2, d + 0.055, 0.039, h, c)
    for (const s of lados) g.box(x + 0.089 * s, 1.207, d + 0.103, 0.042, 0.167, 0.051, 0xb29b6b)
  }
}

function azulejoOblitas(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    g.band(H - 0.112, 0.121, 0.48, 0xb79f80)
    g.band(H - 0.228, 0.176, 0.262, 0xd6c6a5)
    revestir(g, 3.046, 0xeae3d7, 'baldosa', 1.282, 0.046)
    revestir(g, 1.315, 0x944026, 'azulejos')
    box(W * 0.857, 1.677, 0.077, 0.183, 3.07, 0.174, 0x944026)
  }
  ventana(g, detalle, W * 0.205, 2.255, 0.814, 1.786, 0xf3eadb, 'visillo', 0.079, 2)
  if (detalle) rejas(g, W * 0.205, 2.255, 0.212, 0.847, 1.822, hierro)
  for (const f of [0.191, 0.487, 0.813])
    ventana(g, detalle, W * f, 5.083, 1.602, 1.249, cal, 'visillo', 0.044, 3)
  espigas(g, detalle, W * 0.721, W * 0.236, 2.931, 0xc78b4b)
  puertaVieja(g, detalle, W * 0.924, 1.029, 2.698, pino, 0.111, 3)
  if (detalle) {
    panel(W * 0.724, 2.222, 0.144, 0.295, 0.391, cal)
    g.label('E', W * 0.724, 2.226, 0.158, 0.179, 0.176, hierro)
    g.ring(W * 0.724, 2.226, 0.165, 0.11, 0.116, 0.022, cerezo)
    g.line(W * 0.713, 2.348, W * 0.735, 2.119, 0.173, 0.021, cerezo)
  }
}

function grisOblitas(g, detalle) {
  const { W, H, panel, box } = g
  bloques(g, detalle, 0.126, 0.983, [0xb5a690, 0x8a7866, 0xb09a7b])
  if (!detalle) {
    g.band(H - 0.102, 0.173, 0.21, 0xb69d83)
    g.band(0.99, 0.091, 0.092, gris)
    box(W * 0.574, 5.196, 0.076, 0.036, 3.242, 0.053, gris)
  }
  for (const f of [0.183, 0.471, 0.747])
    ventana(g, detalle, W * f, 4.84, 1.853, 1.145, cal, 'visillo', 0.066, 4)
  const c = 0x8d9290
  for (const [f, b, j] of [
    [0.183, 0.247, 4],
    [0.446, 0.121, 2],
  ]) {
    const x = W * f,
      w = W * b
    if (!detalle) {
      panel(x, 1.49, 0.074, w, 2.681, c)
      g.frame(x, 1.49, 0.132, w, 2.681, cal, 0.041, 0.138)
    } else {
      for (let i = 0; i < j; i++)
        for (let k = 0; k < 4; k++)
          g.frame(
            x + w * ((i + 0.5) / j - 0.5),
            0.506 + k * 0.653,
            0.116,
            w / j - 0.1,
            0.547,
            0x767b7a,
            0.03,
            0.036,
          )
      box(x + 0.116, 1.594, 0.148, 0.118, 0.032, 0.071, 0x423b37)
    }
  }
  ventana(g, detalle, W * 0.768, 2.097, 1.873, 1.435, c, 'visillo', 0.074, 4)
  if (detalle) {
    for (let k = -4; k <= 4; k++) panel(W * 0.768, 2.097 + k * 0.149, 0.221, 1.87, 0.047, c)
    box(W * 0.568, 1.085, 0.167, 0.331, 0.602, 0.332, cal)
    g.grille(W * 0.568, 1.083, 0.341, 0.367, 0.591, 0.122, hierro)
  }
}

function cosmosOblitas(g, detalle) {
  const { W, H, panel, box, band } = g
  const marfil = 0xf4eddf,
    teja = 0x80302b,
    bronce = 0x9c7641
  const corte = W * 0.469
  if (!detalle) {
    revestir(g, 3.58, 0x3c3434, 'azulejos')
    band(2.483, 0.085, 0.055, 0xbaab8d)
    band(3.658, 0.194, 0.263, marfil)
    band(H - 0.069, 0.128, 0.283, teja)
    box(corte / 2, H + 1.49, -3.783, corte, 2.982, 7.599, marfil)
    box(corte / 2, H + 2.948, -3.716, corte + 0.11, 0.126, 8.148, teja)
    box(W * 0.943, 7.038, 0.114, W * 0.114, H - 3.512, 0.237, marfil)
    box(W * 0.943, H - 0.078, 0.208, W * 0.114, 0.138, 0.252, teja)
    for (const f of [0.028, 0.23, 0.342, 0.423, 0.469, 0.719, 0.843, 0.891]) {
      const h = f < 0.45 ? 9.566 : 6.573
      box(W * f, 3.881 + h / 2, f > 0.89 ? 0.312 : 0.137, 0.157, h, 0.182, teja)
      box(W * f, 3.834 + h, f > 0.89 ? 0.316 : 0.146, 0.217, 0.077, 0.245, 0x723229)
    }
    panel(W * 0.129, 3.083, 0.067, W * 0.219, 0.827, 0x8b725d, 'cristal')
    panel(W * 0.389, 3.073, 0.076, W * 0.084, 0.898, 0x9c8977, 'visillo')
  } else {
    for (let k = -3; k <= 3; k++) panel(W * 0.129 + k * 0.36, 3.083, 0.099, 0.047, 0.811, cerezo)
    for (const s of lados) panel(W * 0.129, 3.083 + s * 0.159, 0.111, W * 0.215, 0.041, cerezo)
  }
  espigas(g, detalle, W * 0.129, W * 0.211, 2.435, 0x654035)
  puertaVieja(g, detalle, W * 0.289, 1.063, 3.177, 0x653b2a, 0.113, 4)
  for (const [f, b, h] of [
    [0.142, 0.162, 1.328],
    [0.382, 0.068, 0.752],
    [0.59, 0.212, 1.312],
    [0.946, 0.099, 1.347],
  ]) {
    for (const y of f > 0.45 ? [5.744, 8.58] : [5.744, 8.58, 11.52]) {
      const d = f > 0.9 ? 0.274 : 0.074
      vidrios(g, detalle, W * f, y, W * b, h, d, 0xcab89e, true, b < 0.1 ? 2 : 4, bronce)
      if (!detalle) {
        box(W * f, y - h / 2 - 0.057, d + 0.024, W * b + 0.066, 0.099, 0.165, teja)
        box(W * f, y + h / 2 + 0.043, d + 0.031, W * b + 0.061, 0.082, 0.129, bronce)
      }
    }
  }
  for (const [f, b] of [
    [0.596, 0.243],
    [0.915, 0.169],
  ]) {
    const x = W * f,
      w = W * b
    vidrios(g, detalle, x, 1.981, w, 1.946, 0.119, 0x9d8971, false, 3, 0xb3a18f)
    if (!detalle) {
      box(x, 0.971, 0.123, w + 0.118, 0.092, 0.227, gris)
      panel(x, 3.155, 0.148, w + 0.098, 0.328, 0xd7cbb9, 'metal')
    } else g.frame(x, 1.983, 0.215, w, 1.94, 0xa39787, 0.045, 0.117)
  }
}

export const casasOblitasNorte = {
  canteraVasquez,
  medianeraOblitas,
  arcosOblitas,
  casaMielOblitas,
  tallasOblitas,
  barroOblitas,
  azulejoOblitas,
  grisOblitas,
  cosmosOblitas,
}
