import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  hierro,
  oscuro,
  lados,
  vidrios,
  revestir,
  puertaVieja,
} from './octubreNortePiezas'

const guindo = 0x914032,
  roble = 0x734631,
  alabastro = 0xece1ce

function franjaRoyal(g, detalle) {
  const { W, H, panel, box, band, quad } = g
  if (!detalle) {
    revestir(g, H, 0xe8a36f, 'ladrillo', 5.681, 0.086)
    band(5.746, 0.427, 0.175, 0xbaa28b)
    band(H - 0.163, 0.16, 0.413, 0x764b32)
    for (const [a, b, y, f] of [
      [0, 0.148, 2.794, 2.794],
      [0.148, 0.201, 2.794, 3.651],
      [0.201, 0.359, 3.651, 3.651],
      [0.359, 0.403, 3.651, 4.11],
      [0.321, 0.443, 1.814, 1.814],
      [0.443, 0.503, 1.814, 2.524],
      [0.503, 0.637, 2.524, 2.524],
      [0.637, 0.69, 2.524, 2.889],
      [0.69, 0.864, 2.889, 2.889],
      [0.864, 1, 2.889, 4.075],
    ])
      quad(
        [a * W, y - 0.17, 0.045],
        [b * W, f - 0.17, 0.045],
        [b * W, f + 0.173, 0.045],
        [a * W, y + 0.173, 0.045],
        guindo,
      )
    for (const [a, b] of [
      [0, 0.04],
      [0.316, 0.372],
      [0.942, 1],
    ])
      panel((W * (a + b)) / 2, 4.633, 0.058, W * (b - a), 1.391, 0x295692)
    for (const [a, b] of [
      [0.177, 0.252],
      [0.611, 0.166],
    ]) {
      panel(a * W, 1.432, 0.065, b * W, 2.582, 0x9c6745, 'madera')
      g.frame(a * W, 1.432, 0.141, b * W, 2.584, roble, 0.059, 0.151)
    }
    panel(W * 0.848, 2.076, 0.082, W * 0.14, 1.053, 0xb29876, 'visillo')
    box(W * 0.495, 7.912, 0.077, 0.113, 2.325, 0.137, 0xb6987c)
  } else {
    for (let i = 0; i < 2; i++) {
      const x = i ? W * 0.611 : W * 0.177,
        b = i ? W * 0.166 : W * 0.252
      for (let j = -4; j <= 4; j++) panel(x + j * b * 0.109, 1.453, 0.098, 0.025, 2.502, roble)
    }
    rejas(g, W * 0.849, 2.07, 0.344, W * 0.139, 1.092, oscuro)
    for (let j = -3; j <= 3; j++) {
      const a = W * (0.85 + 0.021 * j)
      const t = g.plano(a, 0.331, a, 0.058)
      t.line(0, 1.513, 0.265, 1.145, 0, 0.026, hierro)
    }
  }
  for (const [f, b] of [
    [0.178, 0.253],
    [0.65, 0.551],
  ])
    ventana(g, detalle, W * f, 4.599, W * b, 1.266, roble, 'visillo', 0.071, Math.round(b * 19))
  for (const f of [0.16, 0.736])
    ventana(
      g,
      detalle,
      W * f,
      7.801,
      W * 0.193,
      1.152,
      roble,
      f < 0.2 ? 'cortina' : 'cristal',
      0.151,
      4,
    )
}

// Frente estrecho de Discomanía. El antepecho de azulejo y el espejo de
// la primera planta doblan con radio corto hacia la medianera sur.
function discoRoyal(g, detalle) {
  const { W, H, box, panel, band, line } = g
  if (!detalle) {
    revestir(g, 3.598, 0x97513a, 'azulejos')
    panel(W / 2, 1.736, 0.057, W * 0.652, 3.164, 0x5f675b, 'espejo')
    for (const y of [3.657, 6.784, 9.732]) {
      box(W * 0.448, y, 0.232, W * 0.895, 0.846, 0.513, alabastro)
      panel(W * 0.448, y, 0.506, W * 0.895, 0.812, 0xf4ddc4, 'azulejos')
    }
    g.arch(W / 2, H - 0.014, 0.507, W / 2, 1.181, 0.112, 0xc1492c, 0xe58d4f, 21, 0.142)
    band(H - 0.084, 0.146, 0.587, 0x805f49)
  } else {
    for (let j = 0; j < 4; j++) {
      const a = W * (0.251 + j * 0.166),
        b = W * 0.164,
        c = j < 2 ? cal : 0xb47636
      g.frame(a, 1.68, 0.147, b, 3.014, c, 0.059, 0.142)
      for (let k = 0; k < 5; k++) panel(a, 0.873 + k * 0.516, 0.164, b, 0.032, c)
      for (const s of lados) line(a, 2.368, a + s * b * 0.473, 2.897, 0.162, 0.081, c)
      line(a - b * 0.453, 1.385, a + b * 0.449, 1.921, 0.172, 0.095, c)
    }
    panel(W * 0.321, 1.842, 0.227, 0.541, 0.356, blanco)
    g.label('GARAJE', W * 0.317, 1.885, 0.244, 0.501, 0.092, guindo)
    for (let j = 1; j < 6; j++) {
      const f = (j * Math.PI) / 6
      line(
        W / 2,
        H - 0.032,
        W / 2 + W * 0.5 * Math.cos(f),
        H + 1.181 * Math.sin(f),
        0.604,
        0.049,
        0xa64a32,
      )
    }
  }
  const r = 0.453,
    ancho = W - r
  for (let i = 0; i < 3; i++) {
    const y = 5.221 + 3.041 * i,
      h = i ? 2.044 : 2.254
    vidrios(
      g,
      detalle,
      ancho / 2,
      y,
      ancho,
      h,
      0.487,
      i ? 0xbba69a : 0x80b9d8,
      i !== 0,
      5,
      i ? cal : hierro,
    )
    if (detalle && i)
      for (let j = -2; j <= 2; j++) panel(ancho / 2, y + j * 0.349, 0.564, ancho, 0.043, cal)
    for (let j = 0; j < 5; j++) {
      const p = (k) => [
        ancho + r * Math.sin((k * Math.PI) / 10),
        0.048 + r * Math.cos((k * Math.PI) / 10),
      ]
      const t = g.plano(...p(j), ...p(j + 1))
      if (!detalle) {
        t.box(t.W / 2, y - 0.002, -0.113, t.W + 0.018, 3.047, 0.232, alabastro)
        t.panel(t.W / 2, y, 0.012, t.W + 0.012, h, 0x86b9d6, 'espejo')
      } else if (i > 0)
        for (let k = -2; k <= 2; k++) t.panel(t.W / 2, y + k * 0.349, 0.031, t.W, 0.043, cal)
    }
  }
  if (detalle) {
    const x = W * 0.417
    box(x, 4.815, 0.754, W * 0.676, 1.075, 0.112, 0x4a3362)
    panel(x, 4.812, 0.821, W * 0.667, 1.056, 0xc6b3a3, 'afiches')
    g.label('SONIDO', x, 5.127, 0.843, 1.389, 0.216, blanco)
    for (const [j, c] of [...'DISCOMANIA'].entries()) {
      const a = x + (j - 4.5) * W * 0.063
      g.label(c, a, 4.671, 0.85, 0.278, 0.435, cal)
      g.label(
        c,
        a + 0.021,
        4.687,
        0.858,
        0.239,
        0.359,
        [0xba3b67, 0x3d75ab, 0xe7c03f, 0x659c67][j % 4],
      )
    }
    g.flag(W * 0.365, 5.649, 0.514, 0.777, 0.503, [0xb52929, 0xf4ca39, 0x418054])
  }
}

function heladosRoyal(g, detalle) {
  const { W, H, panel, band, box, label } = g
  if (!detalle) {
    revestir(g, 0.742, 0x977f68)
    band(H - 0.127, 0.135, 0.466, 0xb1aaa2)
    panel(W * 0.688, 1.421, 0.047, W * 0.176, 2.563, 0x332c23)
    panel(W * 0.688, 1.449, 0.058, W * 0.167, 2.346, 0x69574c, 'abarrotes')
    for (const [f, c, b] of [
      [0.626, 0x2155a9, 1.297],
      [0.791, 0xbd2727, 0.74],
    ]) {
      box(W * f, 0.698, 0.518, b, 0.965, 0.83, c)
      box(W * f, 1.196, 0.518, b + 0.048, 0.089, 0.87, f > 0.7 ? cal : 0x277ba9)
      box(W * f, 1.432, 0.303, b, 0.469, 0.14, c)
    }
  } else {
    panel(W * 0.626, 0.718, 0.958, 1.253, 0.825, 0xefe062)
    panel(W * 0.626, 0.629, 0.97, 0.771, 0.624, 0xc69268, 'gastronomia')
    label('Delizia', W * 0.626, 0.905, 0.987, 0.664, 0.207, guindo)
    panel(W * 0.791, 1.34, 0.837, 0.658, 0.446, 0xffecce, 'gastronomia')
    for (const f of [0.18, 0.512, 0.712]) {
      const c = [0xd04c37, 0x35826f, 0xf3c748]
      for (const j of [0, 1, 2])
        g.ring(W * f + j * 0.073, H - 0.746 - j * 0.132, 0.09, 0.083, 0.1, 0.073, c[j])
    }
  }
  puertaVieja(g, detalle, W * 0.124, 0.897, 2.465, guindo)
  ventana(g, detalle, W * 0.315, 2.042, 1.417, 1.247, roble, 'cortina', 0.059, 3)
  if (detalle) rejas(g, W * 0.315, 2.042, 0.213, 1.447, 1.289, hierro)
}

function vidrioRoyal(g, detalle) {
  const { W, H, band, box, panel, line } = g
  const dorado = 0xa38755
  if (!detalle) {
    revestir(g, 3.787, 0xeee4cc, 'azulejos')
    for (const [f, b] of [
      [0.097, 0.038],
      [0.274, 0.252],
      [0.469, 0.039],
      [0.718, 0.309],
    ]) {
      panel(W * f, 1.781, 0.047, W * b, 3.061, 0xd7cbb5, 'espejo')
      g.frame(W * f, 1.781, 0.074, W * b, 3.061, dorado, 0.053, 0.051)
    }
    panel(W / 2, 3.561, 0.073, W - 0.636, 0.703, 0xc4c5ba, 'espejo')
    for (let j = 0; j < 3; j++) {
      const y = 4.327 + j * 3.308
      band(y, 0.927, 0.973, alabastro)
      band(y + 0.412, 0.085, 1.054, 0xc8a57b)
      band(y - 0.083, 0.038, 0.985, 0xb3a590)
    }
    band(H - 0.061, 0.152, 0.973, 0xcaaa82)
  } else {
    for (const f of [0.097, 0.274, 0.469, 0.628, 0.818]) {
      const x = W * f
      box(x, 3.808, 0.554, 0.151, 0.116, 0.142, dorado)
      g.round(x, 3.731, 3.812, 0.553, 0.064, cal, 0.082)
    }
    panel(W * 0.274, 1.757, 0.08, 0.039, 2.984, dorado)
    for (const s of lados)
      line(W * 0.274 + s * 0.087, 1.322, W * 0.274 + s * 0.046, 1.605, 0.106, 0.036, cal)
    panel(W * 0.72, 0.485, 0.123, W * 0.306, 0.48, dorado)
    for (let j = 0; j < 12; j++) {
      const a = W * (0.565 + j * 0.028)
      box(a, 1.649, 0.102, 0.055, 2.701, 0.061, dorado)
      if (j === 3 || j === 8)
        line(a, 2.394, a + (j === 3 ? -0.739 : 0.739), 1.791, 0.133, 0.126, dorado)
    }
    panel(W * 0.716, 2.792, 0.136, W * 0.321, 0.087, dorado)
    box(W * 0.927, 1.254, 0.072, 0.461, 0.929, 0.083, gris)
  }
  for (let j = 0; j < 3; j++) {
    const y = 5.969 + j * 3.297
    vidrios(g, detalle, W / 2, y, W - 0.196, 2.408, 0.934, 0x99908b, true, 11, hierro)
    for (const s of lados) {
      const x = W * (0.5 + s * 0.496)
      const t = g.plano(x, 0.483 + s * 0.464, x, 0.483 - s * 0.464)
      vidrios(t, detalle, 0.464, y, 0.928, 2.393, 0.032, 0x978575, true, 1, hierro)
    }
    if (!detalle) box(W / 2, y + 0.132, 0.942, W, 0.033, 0.045, 0x937d5d)
  }
}

export const casasDisco = { franjaRoyal, discoRoyal, heladosRoyal, vidrioRoyal }
