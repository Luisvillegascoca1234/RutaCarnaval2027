import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  hierro,
  pino,
  vino,
  rojo,
  lados,
  puertaVieja,
  revestir,
} from './octubreNortePiezas'

const nogal = 0x5e382a,
  piedra = 0xa68e74

// Modillones de la cornisa y ménsulas del balcón largo. Las cabezas
// sobresalen más que los pies y repiten el corte de la tabla del alero.
export function mensula(g, x, y, d, h, b) {
  const { box, panel } = g
  box(x, y - h * 0.451, d * 0.247, b * 0.745, h * 0.902, d * 0.504, nogal)
  for (let i = 0; i < 4; i++)
    box(
      x,
      y - h * 0.139 - i * h * 0.167,
      d * (0.461 - 0.056 * i),
      b * (1 - 0.072 * i),
      h * 0.19,
      d * (0.911 - i * 0.11),
      i % 2 === 0 ? 0x754738 : nogal,
    )
  box(x, y - h * 0.897, d * 0.232, b * 0.819, h * 0.173, d * 0.493, 0x744937)
  panel(x, y - h * 0.407, d * 0.866, b * 0.213, h * 0.361, 0x493020)
}

function snackOblitas(g, detalle) {
  const { W, H, p, box, panel, label, band } = g
  const frente = p.calle === '6 DE OCTUBRE' && !p.ochava
  const n = p.ochava ? 1 : frente ? 5 : Math.max(2, Math.round(W / 2.509)),
    paso = W / n
  if (!detalle) {
    revestir(g, 1.267, 0xb4a690)
    band(1.236, 0.118, 0.045, 0xa3937a)
    band(4.233, 0.161, 0.189, nogal)
    band(7.305, 0.193, 0.126, 0x8e583e)
    band(H - 0.232, 0.223, 0.493, nogal)
    band(H - 0.072, 0.115, 0.672, 0x674332)
    band(H - 0.337, 0.045, 0.57, 0x90674f)
    if (frente) box(W * 0.461, 4.212, 0.349, paso * 3.361, 0.161, 0.788, nogal)
  } else if (frente) {
    const a = W * 0.461,
      k = paso * 3.361
    g.railing(a, 4.286, 0.722, k, 0.934, 0x483630, true)
    for (const s of lados) {
      const x = a + (s * k) / 2,
        t = g.plano(x, 0.372 - 0.337 * s, x, 0.372 + 0.337 * s)
      t.railing(t.W / 2, 4.286, 0.031, t.W, 0.934, 0x483630)
    }
  }
  for (let j = 0; j < n; j++) {
    const x = paso * (j + 0.5),
      b = Math.min(1.286, paso * 0.594)
    const ventanaBaja = (frente && (j === 0 || j === 4)) || (!p.ochava && !frente && j % 2)
    const y = ventanaBaja ? 2.28 : 1.746,
      h = ventanaBaja ? 1.953 : 3.124
    ventana(g, detalle, x, 5.804, b, 2.904, nogal, 'visillo', 0.055, 3)
    if (!detalle) {
      for (const s of lados) {
        box(x + s * (b / 2 + 0.143), 5.83, 0.089, 0.214, 3.105, 0.24, cal)
        box(x + s * (b / 2 + 0.141), 7.23, 0.115, 0.287, 0.218, 0.322, 0x865333)
      }
      panel(x, y, 0.073, b, h, 0x745b51, 'cortinaMetal')
      panel(x, 3.157, 0.089, b, 0.243, 0x3b2c28, 'cristal')
      g.frame(x, y, 0.117, b, h, 0x826754, 0.091, 0.13)
      g.quad(
        [x - 0.089, 3.366, 0.11],
        [x + 0.089, 3.366, 0.11],
        [x + 0.214, 4.117, 0.11],
        [x - 0.224, 4.117, 0.11],
        nogal,
      )
    } else {
      for (const s of lados) {
        mensula(g, x + s * paso * 0.397, H - 0.336, 0.486, 0.736, 0.228)
        if (p.ochava || (frente && j < 4))
          mensula(g, x + s * 0.814, 4.106, p.ochava ? 0.379 : 0.652, 0.706, 0.207)
      }
      if (!frente) g.railing(x, 4.345, 0.319, b + 0.299, 0.907, hierro)
    }
  }
  if (!detalle) return
  if (p.ochava) {
    const x = W / 2
    box(x, 4.907, 0.293, W * 0.907, 0.997, 0.175, rojo)
    panel(W * 0.801, 4.907, 0.392, W * 0.306, 0.981, 0xe6cf69)
    label('Coca Cola', W * 0.344, 4.905, 0.401, W * 0.518, 0.402, cal)
    label('SNACK', W * 0.801, 5.123, 0.403, W * 0.254, 0.194, 0x533642)
    label('FREEZE BEE', W * 0.801, 4.75, 0.403, W * 0.29, 0.187, 0x533642)
    for (const s of lados) {
      const a = x + s * (W * 0.334),
        color = s === 1 ? 0x916050 : 0x285171
      panel(a, 2.541, 0.069, 0.77, 0.235, color)
      label(s === 1 ? 'POLLOS' : 'SUPER', a, 2.542, 0.082, 0.714, 0.144, cal)
      panel(a, 1.846, 0.069, 0.294, 1.283, color)
      for (const [j, t] of [...(s === 1 ? 'BROASTER' : 'HELADOS')].entries())
        label(t, a, 2.355 - j * 0.145, 0.087, 0.204, 0.109, blanco)
    }
  } else if (frente) {
    const x = W * 0.824
    box(x, 4.245, 0.998, 0.066, 0.084, 1.92, nogal)
    box(x, 3.574, 1.038, 0.094, 1.276, 1.526, 0x273969)
    for (const s of lados) {
      const t = g.plano(x + s * 0.05, 1.038 + s * 0.731, x + s * 0.05, 1.038 - s * 0.731)
      t.frame(0.731, 3.567, 0.018, 1.417, 1.18, 0xdcb74d, 0.037, 0.024)
      t.label('FREMAC', 0.731, 3.924, 0.023, 1.195, 0.177, 0xf4dc8c)
      t.label('SISTEMAS', 0.731, 3.577, 0.024, 1.148, 0.147, cal)
      t.label('DE VIGILANCIA', 0.731, 3.306, 0.024, 1.172, 0.126, cal)
    }
  }
}

function broasterOblitas(g, detalle) {
  const { W, H, box, panel, label } = g
  if (!detalle) {
    revestir(g, 1.083, 0xb1a089)
    g.band(H - 0.118, 0.102, 0.212, piedra)
    panel(W * 0.132, 1.611, 0.082, 1.286, 2.962, 0x694d43, 'porton')
    panel(W * 0.864, 1.776, 0.09, W * 0.21, 1.738, 0x714638, 'porton')
  }
  for (const a of [0.358, 0.536]) puertaVieja(g, detalle, W * a, 0.977, 2.677, nogal)
  if (detalle) {
    box(W * 0.154, 3.547, 0.092, 1.661, 0.659, 0.141, 0xc3aa79)
    label('entel', W * 0.139, 3.569, 0.173, 1.337, 0.289, 0x2e5388)
    panel(W * 0.662, 2.899, 0.152, W * 0.58, 0.441, 0xdfd6a2)
    for (const s of lados)
      panel(W * (0.662 + s * 0.243), 2.899, 0.16, 0.656, 0.412, cal, 'gastronomia')
    label('SNACK BROASTER', W * 0.662, 2.921, 0.176, W * 0.381, 0.233, rojo)
    g.ring(W * 0.562, 3.332, 0.141, 0.008, 0.005, 0.205, rojo)
    label('Coca Cola', W * 0.562, 3.334, 0.171, 0.348, 0.094, cal)
  }
}

function tiendaVivaOblitas(g, detalle) {
  const { W, H, p, box, panel, label } = g
  const verde = p.viva ? 0x83af5f : 0x14895a
  if (!detalle) {
    revestir(g, 0.776, p.viva ? 0xccbfa3 : 0xb6a182)
    g.band(H - 0.081, 0.121, 0.191, gris)
    panel(
      W / 2,
      p.viva ? 3.875 : 2.095,
      0.04,
      W,
      p.viva ? 1.801 : 2.642,
      p.viva ? 0x9ec4a7 : 0xc35132,
    )
    if (p.viva) panel(W / 2, 0.467, 0.036, W, 0.611, 0xaec682)
    panel(W * 0.693, 1.978, 0.094, 1.387, 1.414, 0x95604d, 'cortina')
    g.frame(W * 0.693, 1.978, 0.137, 1.442, 1.48, verde, 0.128, 0.109)
  }
  puertaVieja(g, detalle, W * 0.339, 1.136, 2.624, p.viva ? 0x604532 : 0x4c3025, 0.088)
  if (!p.viva) {
    puertaVieja(g, detalle, W * 0.082, 0.805, 2.272, pino, 0.084)
    if (!detalle) {
      g.frame(W * 0.339, 1.524, 0.154, 1.195, 2.814, verde, 0.145, 0.126)
      box(W * 0.339, 0.294, 0.183, 1.452, 0.251, 0.485, gris)
    }
  } else if (detalle) {
    label('VIVA', W * 0.284, 3.889, 0.14, W * 0.47, 0.402, blanco)
    label('Estás vivo', W * 0.386, 3.571, 0.144, W * 0.332, 0.125, hierro)
    rejas(g, W * 0.693, 1.978, 0.177, 1.413, 1.382, nogal)
  }
}

function muserpolNorte(g, detalle) {
  const { W, H, band, panel, label } = g
  if (!detalle) {
    band(H - 0.131, 0.105, 0.204, 0xccb98c)
    band(H - 0.837, 0.153, 0.134, blanco)
    band(0.614, 0.972, 0.044, 0x963932)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 8; k++)
        panel(((k + j * 0.5) * W) / 8, 0.372 + j * 0.472, 0.092, 0.017, 0.466, 0xdcb989)
    band(0.608, 0.023, 0.063, 0xe4d2b5)
  }
  for (const [i, f] of [0.177, 0.481, 0.774].entries()) {
    const x = f * W,
      y = i ? 2.212 : 1.756,
      h = i ? 2.187 : 3.088
    if (!detalle) {
      panel(x, y, 0.079, 1.164, h, 0xb54b34, 'porton')
      g.frame(x, y, 0.125, 1.276, h + 0.086, blanco, 0.222, 0.147)
      if (i === 0) panel(x + 0.263, 1.611, 0.096, 0.429, 2.715, 0x42362d)
    } else {
      for (const s of lados) g.frame(x + s * 0.298, y, 0.154, 0.433, h - 0.118, vino, 0.044, 0.063)
    }
  }
  if (detalle) {
    label('MUSERPOL', W * 0.477, 4.107, 0.131, 3.666, 0.399, cal)
    label('POLICÍA BOLIVIANA', W * 0.476, 3.819, 0.132, 3.097, 0.193, cal)
  }
}

function cafeDalence(g, detalle) {
  const { W, H, box, panel, label } = g
  if (!detalle) {
    box(W * 0.391, H / 2, -3.941, W * 0.783, H, 7.937, 0xb2a085)
    box(W * 0.888, 1.885, -3.728, W * 0.224, 3.77, 7.478, 0xa58d72)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 5; j++) {
        const x = (W * 0.781 * (i + 0.5)) / 6,
          y = (H * (j + 0.5)) / 5
        panel(x, y, 0.092, (W * 0.781) / 6 - 0.009, H / 5 - 0.018, 0xd2bea0, 'piedra')
      }
    panel(W * 0.181, 1.515, 0.106, 1.764, 2.754, cal, 'oficina')
    panel(W * 0.631, 1.532, 0.103, 1.499, 2.752, 0xb8b5ab, 'metal')
    panel(W * 0.881, 1.502, 0.102, 1.196, 2.71, 0xb7b5ad, 'metal')
    box(W * 0.229, 3.482, 0.232, W * 0.281, 0.739, 0.287, 0xd3c7b4)
    box(W * 0.887, 3.765, 0.057, W * 0.239, 0.104, 0.38, gris)
    box(W * 0.394, H - 0.106, 0.151, W * 0.796, 0.146, 0.472, 0xb8ac95)
  } else {
    label('INTERNET', W * 0.171, 3.55, 0.398, 1.749, 0.231, hierro)
    label('Digital play', W * 0.171, 3.307, 0.403, 1.499, 0.134, 0x926f3e)
    box(W * 0.313, 1.576, 0.149, 0.163, 2.484, 0.149, 0xccae72)
    for (const [i, t] of [...'FOTOCOPIAS'].entries())
      label(t, W * 0.313, 2.521 - i * 0.211, 0.243, 0.126, 0.164, 0x5a432c)
  }
  for (const a of [0.204, 0.604])
    ventana(g, detalle, W * a, 5.391, a > 0.4 ? 1.349 : 2.28, 1.473, 0x8b755d, 'visillo', 0.128, 2)
}
export const oblitasPoniente = {
  snackOblitas,
  broasterOblitas,
  tiendaVivaOblitas,
  muserpolNorte,
  cafeDalence,
}
