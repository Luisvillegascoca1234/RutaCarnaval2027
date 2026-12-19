import { ventana, balcon } from './carpinteria'
import {
  cal,
  gris,
  oscuro,
  hierro,
  piedra,
  lados,
  revestir,
  puertaVieja,
  vidrios,
} from './octubreNortePiezas'

const nogal = 0x67352b,
  pardo = 0x705446,
  arena = 0xbeaf97

// El mirador aún tiene las fajas de ladrillo, losas y antepechos sin
// revocar. Los aleros rematan por separado el cuerpo central y los dos lados.
function obraDentistaNorte(g, detalle) {
  const { W, H, box, panel } = g,
    centro = W * 0.562,
    b = W * 0.246,
    a = centro - b / 2,
    v = centro + b / 2
  if (!detalle) {
    revestir(g, 3.544, 0x988d7c, 'cemento')
    for (const x of [a, v]) {
      box(x, 1.887, 0.146, 0.305, 3.755, 0.334, 0x948b79)
      box(x, 6.846, 0.062, 0.163, 6.816, 0.176, cal)
    }
    for (let i = 0; i < 3; i++)
      box(centro, 0.194 + 0.115 * i, 0.347 - i * 0.111, b - 0.276, 0.122, 0.549 - 0.157 * i, piedra)
    for (const [x, b, c] of [
      [a * 0.668, 1.726, 0x979895],
      [(W + v) * 0.5, 1.948, 0x864734],
    ]) {
      panel(x, 1.586, 0.073, b, 2.683, c, 'cortinaMetal')
      panel(x, 3.149, 0.076, b, 0.346, 0x988982, 'cristal')
      g.frame(x, 1.652, 0.178, b + 0.183, 2.872, x < centro ? cal : gris, 0.137, 0.187)
    }
  }
  puertaVieja(g, detalle, W * 0.119, 1.236, 2.993, 0x945b2d)
  puertaVieja(g, detalle, centro, b - 0.333, 3.235, 0x9f6630)
  const paño = (t, d, hojas) => {
    if (!detalle) {
      for (const y of [3.872, 7.152]) {
        t.band(y, 0.951, 0.149, gris, d)
        t.band(y + 0.483, 0.102, 0.197, 0xc1ac87, d)
      }
      t.band(10.031, 0.987, 0.144, gris, d)
      t.panel(t.W / 2, 10.077, d + 0.154, t.W, 0.692, 0xc27859, 'ladrillo')
      t.band(H - 0.294, 0.166, 0.516, 0xa7967d, d - 0.114)
      t.band(H - 0.072, 0.174, 0.416, 0x7c6251, d - 0.122)
    } else {
      for (let j = 0; j < hojas; j++)
        t.box(((j + 0.5) * t.W) / hojas, H - 0.389, d + 0.134, 0.073, 0.092, 0.566, 0x796549)
      t.panel(t.W / 2, 5.318, d + 0.109, t.W, 0.056, pardo)
      for (let j = 0; j <= hojas; j++)
        t.panel((t.W * j) / hojas, 4.984, d + 0.131, 0.035, 0.701, pardo)
    }
    vidrios(t, detalle, t.W / 2, 5.553, t.W, 2.314, d + 0.026, 0xc6b193, false, hojas, 0x574942)
    vidrios(t, detalle, t.W / 2, 8.626, t.W, 1.841, d + 0.026, 0xb3aa97, true, hojas, 0x49413c)
  }
  for (const [l, r] of [
    [0, a],
    [v, W],
  ]) {
    const t = g.plano(l, 0.636, r, 0.636)
    paño(t, 0, Math.round((r - l) / 0.731))
    if (!detalle) {
      for (const y of [3.533, 6.864, H - 0.322]) t.band(y, 0.256, 0.942, arena, -0.777)
      for (const p of [0.096, t.W - 0.098]) t.box(p, 6.896, -0.216, 0.183, 6.831, 0.721, gris)
    }
  }
  const pt = (i) => [
    centro - b * 0.5 * Math.cos((Math.PI * i) / 8),
    0.282 + 0.562 * Math.sin((Math.PI * i) / 8),
  ]
  for (let i = 0; i < 8; i++) {
    const t = g.plano(...pt(i), ...pt(i + 1))
    paño(t, 0, 1)
    if (!detalle) for (const y of [3.561, 6.877, H - 0.276]) t.band(y, 0.259, 0.654, arena, -0.551)
  }
}

// A continuación del consultorio hay dos viviendas de adobe sin pintar.
// Comparten altura y antepechos, pero el color de la carpintería cambia.
function dentalLira(g, detalle) {
  const { W, H, panel, band, label, box, frame } = g
  if (H < 8) {
    const col = 0xa38c73
    if (!detalle) {
      revestir(g, 0.862, 0xa2856b)
      band(3.416, 0.791, 0.422, 0xb2a693)
      band(3.854, 0.117, 0.495, 0x9c8b75)
      box(W * 0.765, 3.759, 0.177, W * 0.469, 0.428, 0.412, col)
    }
    for (const i of [0, 1]) {
      const x = W * (0.236 + i * 0.511)
      ventana(g, detalle, x, 5.502, W * 0.403, 1.515, 0x75473a, 'visillo', 0.396, 5)
      if (!detalle) box(x, 5.613, 0.171, W * 0.489, 3.53, 0.364, i ? 0xa49c90 : 0xb4aa97)
    }
    ventana(g, detalle, W * 0.194, 1.912, 2.337, 1.785, cal, 'cristal')
    if (detalle) g.grille(W * 0.194, 1.912, 0.153, 2.337, 1.785, 0.332, cal)
    puertaVieja(g, detalle, W * 0.543, 1.117, 2.674, cal)
    puertaVieja(g, detalle, W * 0.821, 1.119, 2.731, nogal)
    if (!detalle) panel(W * 0.925, 1.886, 0.072, 0.362, 1.511, 0x857359, 'malla')
    return
  }
  const consultorio = W * 0.314,
    tono = 0x9a7560
  if (!detalle) {
    revestir(g, 3.112, tono, 'azulejos')
    box(W * 0.77, 1.652, 0.056, W * 0.401, 3.011, 0.074, 0xe0ceb3)
    panel(consultorio, 2.029, 0.065, 1.795, 1.426, 0xd4c6a7)
    band(3.147, 0.167, 0.861, 0xc2b59d)
    band(H - 0.102, 0.196, 1.122, pardo)
  } else {
    label('CLÍNICA DENTAL', consultorio, 2.341, 0.089, 1.717, 0.163, 0x2d724c)
    label('ATENCIÓN', consultorio, 1.986, 0.09, 1.229, 0.112, 0x2d724c)
    g.grille(consultorio, 2.023, 0.148, 1.802, 1.437, 0.391, hierro)
    frame(consultorio, 2.023, 0.154, 1.795, 1.439, nogal)
    label('LIMPIEZA', W * 0.772, 2.863, 0.121, 2.164, 0.183, 0xa94435)
    for (const s of lados)
      for (const [j, k] of [...'FRAZADAS'].entries())
        label(k, W * 0.77 + 1.525 * s, 2.425 - 0.227 * j, 0.108, 0.108, 0.153, 0x97532f)
  }
  for (const [x, b] of [
    [0.094, 1.162],
    [0.5, 1.072],
    [0.77, 2.583],
  ])
    puertaVieja(g, detalle, W * x, b, 2.594, oscuro, 0.104, 4)
  for (const y of [4.569, 7.382]) {
    const b = W * 0.427
    if (!detalle) {
      box(W / 2, y - 0.764, 0.353, b, 1.01, 0.81, 0xc3baac)
      box(W / 2, y - 0.724, 0.782, b * 0.318, 1.136, 0.134, 0xae9481)
      box(W / 2, y + 0.575, 0.192, b - 0.216, 1.632, 0.459, 0x9d9b8b)
    }
    vidrios(g, detalle, W / 2, y + 0.518, b, 1.69, 0.727, 0xbcb8ae, true, 6, 0x584c3d)
    for (const s of lados) {
      const x = W / 2 + s * W * 0.36
      const t = g.plano(
        W / 2 + (s * b) / 2,
        0.329 - s * 0.389,
        W / 2 + (s * b) / 2,
        0.329 + s * 0.389,
      )
      vidrios(t, detalle, t.W / 2, y + 0.518, t.W, 1.69, 0, 0xc5bfb8, true, 2, hierro)
      ventana(g, detalle, x, y, 1.583, 2.12, 0x714a2f, 'visillo', 0.048, 3)
      balcon(g, detalle, x, y - 1.117, W * 0.265, 0xbab29d, false, 0.782)
    }
  }
}

export const dentalNorte = { dentalLira, obraDentistaNorte }
