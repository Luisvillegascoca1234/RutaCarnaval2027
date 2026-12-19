import { rejas, seto } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  hierro,
  piedra,
  lados,
  puertaVieja,
  vidrios,
} from './octubreNortePiezas'

const blancoHueso = 0xecebe7,
  vino = 0x8c4131,
  oliva = 0x3e6950

// Planta de la casa de reuniones según el perímetro de OSM 375802764.
// Aproximadamente 13,6 × 33,5 m con el acceso lateral en el muro sur.
function temploLiraNorte(g, detalle) {
  const { W, box, panel, line, quad } = g
  const x = W * 0.431,
    d = -5.316,
    fondo = 32.416,
    r = 6.683
  const y = 6.082,
    h = 7.687
  if (!detalle) {
    box(W * 0.5, 0.159, -8.651, W, 0.172, 17.352, 0xc1b9ac)
    box(x, 3.091, d - fondo / 2, r * 2, y, fondo, blancoHueso)
    box(x + r + 1.832, 2.619, d - 15.352, 3.673, 5.117, 9.731, cal)
    box(x + r + 1.921, 5.287, d - 15.352, 4.026, 0.196, 9.901, gris)
    box(x, 1.442, d + 0.039, r * 2, 0.402, 0.121, 0xbbada0)
    for (const s of lados) {
      const a = x + s * r
      const cima = [x, h, d + 0.731]
      quad([a, y, d + 0.731], [a, y, d - fondo], [x, h, d - fondo], cima, 0xbebfbc)
      quad(
        [x, y, d + 0.016],
        [x + s * r, y, d + 0.016],
        [x, h, d + 0.016],
        [x, h, d + 0.016],
        blancoHueso,
      )
      line(x, h, a, y, d + 0.766, 0.485, blanco)
      line(x, h - 0.22, a, y - 0.22, d + 0.818, 0.04, 0xaba395)
      box(a, 3.033, d - fondo / 2, 0.189, 5.95, fondo + 0.161, blancoHueso)
      box(a, 6.004, d - fondo * 0.5, 0.488, 0.299, fondo + 1.532, blanco)
      box(x + s * 3.456, 3.96, d + 0.046, 5.339, 2.522, 0.079, blanco)
      box(x + s * 0.619, 4.135, d + 0.336, 0.226, 7.431, 1.093, blanco)
      box(x + s * 0.878, 3.691, d + 0.175, 0.311, 7.174, 0.413, blancoHueso)
    }
    panel(x, 4.127, d + 0.168, 1.326, 7.764, 0xbda68b, 'piedra')
    box(x, 0.969, d + 0.263, 1.062, 1.624, 0.267, 0xbfa991)
    for (const s of lados) {
      const a = x + s * 0.167
      box(a, 6.207, d + 0.58, 0.121, 5.834, 0.156, 0x795b40)
      box(a, 9.307, d + 0.58, 0.071, 1.756, 0.078, 0x948776)
    }
    box(x, 7.802, d + 0.413, 0.086, 6.354, 0.104, 0x66533b)
    const t = g.plano(x + r, d, x + r, d - fondo)
    for (let i = 0; i < 8; i++)
      t.panel(2.149 + 3.719 * i, 3.512, 0.117, 1.116, 2.117, 0xd7cec4, 'visillo')
    box(x + r + 0.031, 2.611, d - 4.871, 0.311, 4.733, 3.898, cal)
    box(x + r + 0.509, 4.456, d - 4.881, 1.459, 0.121, 4.053, gris)
    box(x + r + 1.203, 2.251, d - 4.892, 0.247, 4.379, 0.274, blanco)
    box(x, 0.262, -2.144, r * 1.529, 0.131, 2.997, 0x939476)
    box(x + r + 0.521, 0.269, -2.646, 3.561, 0.141, 4.477, 0xb5a89a)
    for (const [a, b] of [
      [0, 1.612],
      [W - 2.04, W],
    ]) {
      box((a + b) / 2, 1.421, -0.119, b - a, 2.581, 0.312, blanco)
      box((a + b) / 2, 2.694, -0.112, b - a + 0.061, 0.099, 0.398, gris)
    }
    for (const [a, b] of [
      [1.586, 10.577],
      [11.729, 15.472],
    ]) {
      box((a + b) / 2, 0.558, -0.109, b - a, 0.836, 0.272, blanco)
      box((a + b) / 2, 0.951, -0.086, b - a, 0.142, 0.316, vino)
    }
    for (const a of [1.649, 6.147, 10.489, 11.787, 15.471, 16.955, W - 2.094]) {
      box(a, 1.379, -0.074, 0.286, 2.606, 0.347, cal)
      box(a, 2.704, -0.074, 0.38, 0.084, 0.408, gris)
    }
    box(9.312, 2.697, -0.108, 18.586, 0.107, 0.293, cal)
    box(12.037, 2.523, 0.127, 0.404, 0.115, 0.086, 0x244032)
  } else {
    for (const [a, b] of [
      [1.776, 10.37],
      [11.894, 15.338],
    ]) {
      rejas(g, (a + b) / 2, 1.815, -0.006, b - a, 1.676, 0xb6b3a7)
      const n = Math.round((b - a) / 0.268)
      for (let j = 0; j < n; j++)
        g.ring(a + ((j + 0.5) * (b - a)) / n, 1.247, 0.05, 0.104, 0.114, 0.016, cal, 8)
    }
    for (const [a, b] of [
      [10.611, 11.671],
      [15.576, 16.855],
      [17.064, W - 2.186],
    ]) {
      rejas(g, (a + b) / 2, 1.436, -0.068, b - a, 2.54, cal)
      g.frame((a + b) / 2, 1.436, 0.014, b - a, 2.515, cal, 0.051, 0.074)
    }
    seto(g, 3.304, 12.046, -1.849, 0.731)
    g.panel(12.037, 2.521, 0.181, 0.299, 0.029, blanco)
  }
}

function verdeIglesiaNorte(g, detalle) {
  const { W, H, box, band, panel } = g
  if (!detalle) {
    for (let j = 0; j < 6; j++)
      panel((W * (j + 0.5)) / 6, 1.462, 0.019, W / 6, 2.666, 0xaba592, 'cemento')
    band(2.938, 0.423, 0.241, oliva)
    band(H - 0.298, 0.241, 0.689, oliva)
    band(H - 0.098, 0.115, 0.773, 0xbeb89d)
    box(W * 0.185, 4.633, 0.36, W * 0.345, 2.971, 0.744, 0xdad1b9)
    box(W * 0.341, 4.684, 0.35, W * 0.136, 2.89, 0.842, blancoHueso)
    box(W * 0.614, H + 0.458, -1.343, 0.838, 1.121, 0.742, piedra)
    box(W * 0.614, H + 1.049, -1.344, 1.024, 0.14, 0.919, gris)
    for (const a of [0.441, 0.51, 0.73, 0.821, 0.876]) {
      panel(W * a, 4.721, 0.063, 0.556, 2.741, 0xbcb7a9, 'visillo')
      g.frame(W * a, 4.721, 0.111, 0.548, 2.707, 0x4a4c38, 0.066, 0.113)
    }
    for (const s of lados)
      box(W / 2 + s * (W / 2 - 0.115), 3.418, 0.068, 0.107, 6.421, 0.151, oliva)
  }
  puertaVieja(g, detalle, W * 0.094, 1.191, 2.543, 0x9a582e)
  for (const a of [0.595, 0.819, 0.159, 0.346]) {
    const bajo = a > 0.5,
      x = W * a,
      y = bajo ? 1.446 : 4.637,
      b = bajo ? 3.222 : 2.868
    vidrios(g, detalle, x, y, b, 2.457, bajo ? 0.074 : 0.802, 0xe0ddd0, true, 4, oliva)
    if (bajo && detalle) g.grille(x, y, 0.183, b, 2.443, 0.239, oliva)
  }
  if (detalle) {
    rejas(g, W * 0.096, 1.427, 0.205, 1.784, 2.433, oliva)
    g.box(W * 0.139, 5.746, 0.873, 1.598, 0.064, 0.11, gris)
    for (let j = 0; j < 3; j++)
      panel(W * 0.139, 5.596 - 0.181 * j, 0.957, 1.586, 0.182, [0xcd3033, 0xf1ca2d, 0x327948][j])
  }
}

function modasLira(g, detalle) {
  const { W, H, panel, box, line, label, band } = g
  const grisClaro = 0xbcb5a8,
    marron = 0x7d6445
  if (!detalle) {
    for (let j = 0; j < 6; j++)
      panel((W * (j + 0.5)) / 6, 2.095, 0.037, W / 6, 3.915, 0xc6b291, 'piedra')
    panel(W * 0.657, 1.913, 0.062, 3.094, 3.489, 0xe4e3db, 'cochera')
    for (const s of lados) box(W * 0.657 + s * 1.621, 1.945, 0.115, 0.163, 3.617, 0.359, grisClaro)
    box(W * 0.398, 4.036, 0.44, W * 0.802, 0.579, 1.472, grisClaro)
    band(H - 0.304, 0.24, 0.692, cal)
    for (const x of [W - 0.186, 0.15]) box(x, H / 2, 0.09, 0.132, H, 0.139, vino)
    for (let j = 0; j < 4; j++)
      box(W * (0.301 + j * 0.211), 7.31, 0.098, 0.05, 5.861, 0.074, grisClaro)
  }
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 2; k++) {
      const y = 5.853 + 3.093 * k,
        b = W * 0.196,
        x = W * (0.146 + j * 0.239)
      if (!detalle) {
        for (let i = 0; i < 3; i++) {
          const a = x + ((i - 1) * b) / 3
          panel(a, y, 0.057, b / 3 - 0.13, 1.407, 0x947b62, 'visillo')
          panel(a, y + 0.473, 0.112, b / 3 - 0.12, 0.037, marron)
        }
        box(x, y - 0.771, 0.134, b + 0.15, 0.102, 0.241, marron)
      } else {
        for (let i = 0; i < 6; i++) panel(x + ((i - 2.5) * b) / 6, y, 0.104, 0.042, 1.358, marron)
      }
    }
  for (const f of [0.839, 0.932])
    for (const y of [2.318, 5.825, 8.908]) {
      const x = W * f
      if (!detalle) {
        panel(x, y, 0.081, 0.547, 1.473, 0xb9b7a5, 'verde')
        box(x, y - 0.786, 0.12, 0.663, 0.097, 0.22, marron)
      } else {
        for (let j = 0; j < 7; j++) panel(x, y + 0.183 * (j - 3), 0.108, 0.555, 0.029, blanco)
        for (const s of lados) panel(x + s * 0.095, y, 0.107, 0.021, 1.473, blanco)
      }
    }
  for (const [j, f] of [0.147, 0.396].entries()) {
    const x = W * f
    if (!detalle) {
      panel(x, 1.558, 0.072, 3.021, 2.843, 0x949189, 'cortinaMetal')
      box(x, 0.239, 0.393, 3.241, 0.188, 0.694, gris)
    } else {
      panel(x, 2.012, 0.086, 2.552, 0.746, 0xba8c44)
      label('PRENDAS DE MODA', x, 1.245, 0.111, 2.559, 0.245, 0x302823)
      for (const s of lados) line(x + s * 1.307, 1.701, x + s * 0.856, 2.353, 0.097, 0.084, marron)
      if (!j) panel(x, 0.571, 0.12, 0.322, 0.363, 0xaf6864, 'afiches')
    }
  }
  if (!detalle) {
    // Marquesina de lona cerrada con frente redondeado.
    for (let i = 0; i < 7; i++) {
      const t = (i * Math.PI) / 14,
        u = t + Math.PI / 14
      const pt = (x, a) => [x, 2.771 + 0.67 * Math.cos(a), 0.411 + 1.31 * Math.sin(a)]
      g.quad(pt(0.346, t), pt(W * 0.544, t), pt(W * 0.544, u), pt(0.346, u), 0xc7bfb1)
    }
    box(W * 0.283, 2.709, 1.721, W * 0.525, 0.159, 0.065, 0xcac0b3)
  }
  if (detalle)
    for (let i = 0; i < 12; i++) panel(0.481 + i * 0.717, 2.706, 1.762, 0.019, 0.166, gris)
}

function anuncioYork(g, detalle, a, b, modo) {
  const { box, label, panel, ring } = g,
    centro = (a + b) / 2,
    w = b - a,
    y = 4.888,
    d = 0.348
  const lima = 0xb5cd59,
    azul = 0x283d66
  if (!detalle) {
    box(centro, y, d - 0.132, w, 3.096, 0.264, modo === 2 ? 0x586e9c : lima)
    box(centro, y - 1.539, d - 0.143, w, 0.089, 0.328, hierro)
    box(centro, y + 1.507, d - 0.157, w, 0.071, 0.226, gris)
    const n = Math.ceil(w / 1.363)
    for (let i = 0; i < n; i++)
      box(a + 0.167 + (i * w) / n, 5.575, 0.044, 0.045, 1.583, 0.067, hierro)
    return
  }
  if (modo === 0) {
    panel(a + w * 0.814, y, d + 0.032, w * 0.368, 3.069, blanco)
    ring(a + w * 0.635, y, d + 0.037, 0.097, 1.19, 0.377, blanco)
    label('SOMOS UNA', a + w * 0.297, y + 0.467, d + 0.074, w * 0.333, 0.229, azul)
    label('GRAN FAMILIA', a + w * 0.294, y + 0.072, d + 0.073, w * 0.466, 0.354, azul)
    label('NOS COMUNICAMOS ASÍ', a + w * 0.294, y - 0.296, d + 0.072, w * 0.494, 0.199, azul)
    label('VIVA', a + w * 0.801, y + 0.073, d + 0.067, w * 0.294, 0.593, 0x83ae39)
    label('estás vivo', a + w * 0.803, y - 0.411, d + 0.071, w * 0.216, 0.13, azul)
  } else if (modo === 1) {
    // Ilustración simplificada de los cuatro integrantes de la campaña.
    for (let i = 0; i < 4; i++) {
      const x = a + ((i + 0.5) * w) / 4
      const c = [0x40344b, 0xa22b34, 0x557166, 0x3c6290][i],
        h = y + 0.423 + 0.254 * Math.sin(i + 0.1)
      g.quad(
        [x - 0.746, y - 1.461, d + 0.061 + i * 0.004],
        [x + 0.771, y - 1.451, d + 0.061 + i * 0.004],
        [x + 0.379, h - 0.273, d + 0.061 + i * 0.004],
        [x - 0.39, h - 0.271, d + 0.061 + i * 0.004],
        c,
      )
      ring(x, h, d + 0.091, 0.002, 0.002, 0.391, 0xba8062)
      g.arch(x, h + 0.072, d + 0.121, 0.423, 0.309, 0.029, c, c, 10, 0.012)
      panel(x - 0.027, h + 0.051, d + 0.148, 0.653, 0.109, 0x242631)
    }
    label('BROS', centro, y - 0.76, d + 0.166, w * 0.906, 1.199, blanco)
  } else {
    label('AMIGOS', centro, y + 0.262, d + 0.073, w * 0.727, 0.344, blanco)
    label('VIVA', centro, y - 0.198, d + 0.075, w * 0.608, 0.287, lima)
  }
}

function yorkNorte(g, detalle) {
  const { W, H, p, box, panel, band } = g,
    seis = p.calle === '6 DE OCTUBRE'
  if (!detalle) {
    for (let k = 0; k < Math.ceil(W / 0.813); k++)
      panel(0.158 + k * 0.798, H * 0.5, 0.017, 0.039, H - 0.093, cal)
    band(2.614, 0.079, 0.046, cal)
    band(H - 0.072, 0.143, 0.194, gris)
    band(0.256, 0.227, 0.079, gris)
  }
  if (p.ochava || seis) {
    const f = p.ochava ? 0.5 : 0.812
    const x = W * f
    if (!detalle) {
      panel(x, 1.559, 0.066, 2.013, 1.998, 0xb8a09b, 'abarrotes')
      g.frame(x, 1.553, 0.137, 2.111, 2.032, blanco, 0.073, 0.12)
    } else {
      g.grille(x, 1.561, 0.176, 2.018, 2.013, 0.205, 0x5c3728)
      rejas(g, x, 1.559, 0.181, 2.017, 1.994, 0x7c4d34)
    }
    if (!p.ochava) {
      const a = W * 0.249
      puertaVieja(g, detalle, a, 1.703, 2.632, blanco)
      if (!detalle) {
        box(a, 2.97, 0.384, 2.199, 0.424, 0.782, 0x9a2d2d)
        box(a, 3.221, 0.265, 2.068, 0.176, 0.582, 0x89332e)
        box(0.553, 1.655, 0.127, 0.497, 1.761, 0.236, gris)
        panel(0.553, 1.661, 0.256, 0.429, 1.295, 0xbab6b0, 'afiches')
      } else g.label('York', a, 2.939, 0.791, 0.946, 0.197, blanco)
    }
    anuncioYork(g, detalle, -0.123, W + (p.ochava ? 0.117 : -0.335), p.ochava ? 1 : 0)
    return
  }
  // A lo largo de la calle Lira se ven los tramos de la nave, con
  // sus vanos altos y pequeños y dos portones a ras de la calle.
  const n = Math.max(3, Math.round(W / 3.656))
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.5)) / n
    if (!detalle) {
      box(x - W / (2 * n) + 0.124, 2.716, 0.141, 0.247, 4.911, 0.337, 0xe9e3d4)
      if (i === 1 || i === 3) panel(x, 1.627, 0.086, 2.722, 2.971, 0xd9d6c9, 'cochera')
      else panel(x, 2.461, 0.094, 2.031, 0.615, 0xc3c0ae, 'cortina')
    }
  }
  anuncioYork(g, detalle, W - 4.241, W + 0.101, 2)
}

export const casasIglesia = { temploLiraNorte, verdeIglesiaNorte, modasLira, yorkNorte }
