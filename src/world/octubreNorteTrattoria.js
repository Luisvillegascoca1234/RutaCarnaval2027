import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  hierro,
  oscuro,
  rojo,
  lados,
  puertaVieja,
  revestir,
} from './octubreNortePiezas'

const nogal = 0x765039,
  verde = 0x498458,
  vino = 0x7d4333

function opticaLira(g, detalle) {
  const { W, H, panel, box } = g
  if (!detalle) {
    revestir(g, 0.82, 0xa89783, 'azulejos')
    box(W / 2, 4.412, 0.243, W, 2.866, 0.494, 0xe7e6db)
    box(W / 2, H - 0.13, 0.466, W, 0.19, 0.846, gris)
    panel(W * 0.517, 3.431, 0.517, W * 0.906, 0.523, 0x8ebca5)
    panel(W * 0.701, 3.677, 0.518, W * 0.572, 0.363, 0xdde5d0)
  } else {
    g.ring(W * 0.324, 3.522, 0.558, 0.214, 0.218, 0.097, 0x649ba3)
    g.ring(W * 0.343, 3.548, 0.557, 0.274, 0.242, 0.037, blanco)
    g.label('SALUD', W * 0.532, 3.587, 0.558, 0.894, 0.124, verde)
  }
  puertaVieja(g, detalle, 0.979, 1.341, 2.547, 0x592d22)
  puertaVieja(g, detalle, W - 0.74, 1.079, 2.613, nogal)
  for (const x of [2.555, 3.823]) {
    ventana(g, detalle, x, 1.736, 0.973, 1.577, nogal, 'cortina')
    if (detalle) rejas(g, x, 1.757, 0.15, 0.979, 1.635, hierro)
  }
  for (const f of [0.244, 0.776])
    ventana(g, detalle, W * f, 4.672, 1.812, 1.294, nogal, 'visillo', 0.507, 3)
}

// Patio con teja, dos paños simétricos de forja blanca y la puerta
// independiente entre dos machones revestidos con piezas de piedra.
function rejaNaranja(g, detalle) {
  const { W, box, panel, quad, line, ring } = g,
    x = W / 2,
    d = -2.361,
    claro = 0.782,
    tono = 0xe3916d
  const cubierta = (x, y, d, b, p) => {
    const n = Math.round(b / 0.213)
    box(x, y, d, b, 0.123, p, 0xc8643e, -0.411)
    if (!detalle) return
    for (let i = 0; i < n; i++)
      box(x + b * ((i + 0.5) / n - 0.5), y + 0.092, d, 0.075, 0.071, p, 0xdf865a, -0.411)
    box(x, y - p * 0.201, d + p * 0.463, b, 0.088, 0.092, cal)
  }
  if (!detalle) {
    box(x, 1.853, d - 3.681, W - 0.044, 3.702, 7.441, 0xedac7a)
    box(x, 0.077, d / 2, W, 0.153, -d, 0xc0a490)
    box(x, 1.907, d + 0.148, 1.135, 3.402, 0.256, 0x8c5b35)
    box(x, 4.215, d - 2.916, W - 0.038, 0.371, 2.081, 0xb15939, 0.361)
    for (const s of lados) {
      box(x + s * (x - 0.107), 1.364, d / 2, 0.204, 2.583, -d, tono)
      for (const f of [0.176, 0.344]) {
        const a = x + W * s * f
        panel(a, 2.265, d + 0.098, 1.262, 2.117, 0xb0b8b4, 'visillo')
        g.frame(a, 2.265, d + 0.202, 1.304, 2.144, blanco, 0.109, 0.143)
      }
    }
    for (let i = 0; i < 5; i++) {
      const a = W * (0.097 + 0.201 * i)
      box(a, 1.827, d + 0.486, 0.265, 3.436, 0.309, cal)
      box(a, 3.347, d + 0.486, 0.379, 0.193, 0.474, cal)
    }
    box(x, 3.484, d + 0.476, W, 0.161, 0.449, cal)
  }
  cubierta(x, 4.036, d - 0.143, W, 2.778)
  cubierta(x, 2.774, 0.021, 2.253, 1.165)
  for (const s of lados) {
    const ancla = x + s * claro,
      b = x - claro - 0.255
    const altura = (u) => 1.232 + 0.513 * (4 * (u - 0.5) * (u - 0.5))
    if (!detalle) {
      for (const a of [ancla, s < 0 ? 0.128 : W - 0.128]) {
        box(a, 1.393, -0.054, 0.33, 2.597, 0.407, tono)
        box(a, 2.663, -0.054, 0.392, 0.152, 0.465, cal)
      }
      panel(ancla, 1.377, 0.162, 0.342, 2.485, 0xba8770, 'piedra')
      for (let j = 0; j < 13; j++) {
        const left = j / 13,
          right = (j + 1) / 13
        const a = ancla + s * b * left,
          c = ancla + s * b * right
        quad(
          [a, 0.106, 0.082],
          [c, 0.106, 0.082],
          [c, altura(right), 0.082],
          [a, altura(left), 0.082],
          tono,
        )
        line(a, altura(left), c, altura(right), 0.154, 0.102, 0xf5ba99)
        line(a, altura(left) - 0.086, c, altura(right) - 0.086, 0.098, 0.045, 0xc25539)
      }
      box(ancla + (s * b) / 2, 2.316, 0.043, b, 0.066, 0.097, blanco)
    } else {
      const a = ancla + (s * b) / 2
      for (let j = 1; j <= 17; j++) {
        const u = j / 18
        const h = altura(u)
        const p = ancla + s * b * u
        panel(p, (h + 2.57) / 2, 0.04, 0.036, 2.57 - h, blanco)
        g.round(p, 2.532, 2.657, 0.04, 0.048, blanco, 0.011, 5)
      }
      for (const k of lados) {
        ring(a + k * 0.314, 1.726, 0.094, 0.256, 0.226, 0.033, cal)
        ring(a + k * 0.733, 2.025, 0.093, 0.194, 0.201, 0.033, cal)
        line(a, 1.341, a + k * 0.744, 1.802, 0.092, 0.045, cal)
        line(a + k * 0.129, 1.857, a + k * 0.66, 2.147, 0.094, 0.031, cal)
      }
    }
  }
  if (!detalle) {
    box(x, 0.228, 0.059, 1.628, 0.192, 0.362, 0xb29273)
    panel(x, 1.445, 0, 1.316, 2.284, 0x574434, 'malla')
  } else {
    rejas(g, x, 1.468, 0.053, 1.261, 2.273, blanco)
    g.grille(x, 1.486, 0.078, 1.261, 2.158, 0.496, blanco)
    for (const s of lados) ring(x + s * 0.248, 1.816, 0.138, 0.191, 0.194, 0.026, blanco)
  }
}

// El pórtico de celosía que cruza la calzada carece de cartel en la
// panorámica. Los tres tubos verticales de cada pie llevan pintura roja.
function celosia(g, a) {
  const d = 2.378,
    v = 13.438,
    h = 6.301,
    alto = 0.586,
    col = 0x6a4834
  for (const t of [d, v]) {
    for (const [u, e] of [
      [-0.149, -0.141],
      [0.149, -0.141],
      [0, 0.086],
    ]) {
      g.box(a + u, h / 2 + 0.047, t + e, 0.085, h, 0.084, col)
      g.box(a + u, 1.686, t + e, 0.091, 3.176, 0.092, 0xa02b25)
    }
  }
  for (const s of lados) {
    const t = g.plano(a + s * 0.123, d, a + s * 0.123, v)
    for (const y of [h, h + alto]) t.band(y, 0.071, 0.081, col, -0.046)
    for (let i = 0; i < 26; i++) {
      const dy = alto * (i % 2)
      t.line((i * t.W) / 26, h + dy, ((i + 1) * t.W) / 26, h + alto - dy, 0, 0.058, col)
      if (i % 2 === 0) t.box((i * t.W) / 26, h + dy, 0, 0.057, 0.069, 0.381, col)
    }
    g.box(a + s * 0.123, h + 0.264, d, 0.085, 0.71, 0.081, col)
    g.box(a + s * 0.123, h + 0.264, v, 0.085, 0.71, 0.081, col)
  }
}

function trattoria(g, detalle) {
  const { W, box, panel, label } = g
  const b = W / 3,
    pardo = 0x765749
  if (!detalle) {
    revestir(g, 1.216, 0xad8b62)
    for (const s of [-1, 0, 1]) {
      const x = W / 2 + s * b,
        y = s === 1 ? 1.666 : 2.238
      panel(x, y, 0.056, b * 0.697, s === 1 ? 2.963 : 1.877, pardo, 'cortinaMetal')
      g.frame(x, y, 0.149, b * 0.726, s === 1 ? 2.979 : 1.91, cal, 0.119, 0.173)
      box(x, 4.072, 0.129, b, 1.299, 0.311, [0x409274, cal, 0xc27579][s + 1])
    }
    for (let i = 0; i < 4; i++) {
      const x = Math.max(0.189, Math.min(W - 0.189, b * i))
      box(x, 2.299, 0.089, 0.387, 2.212, 0.224, cal)
      for (const s of [-1, 0, 1]) box(x + s * 0.122, 2.299, 0.211, 0.057, 2.214, 0.045, 0xe4dec9)
    }
    box(W / 2, 3.385, 0.217, W, 0.17, 0.493, cal)
    box(W / 2, 4.761, 0.101, W, 0.139, 0.351, 0x4d392d)
    box(W / 2, 5.191, -0.111, W, 0.163, 1.733, 0x9b9278, -0.416)
    celosia(g, W * 0.528)
  } else {
    label('LA TRATTORIA', W / 2, 4.091, 0.304, b * 0.954, 0.369, oscuro)
    label('PIZZERÍA', W / 2, 3.772, 0.301, 1.582, 0.121, verde)
    for (let k = 0; k < 4; k++)
      g.ring(0.978 + 1.279 * k, 0.629, 0.051, 0.824, 0.376, 0.028, 0x67524a)
  }
}

function portonTrattoria(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    box(W / 2, 0.108, -4.082, W, 0.147, 8.218, 0xbdb09a)
    box(W / 2, 1.906, -8.111, W, 3.812, 0.228, 0xd4c3aa)
    box(W / 2, H / 2, -0.017, W, H, 0.092, 0x86969a)
    panel(W / 2, H / 2, 0.055, W, H, 0xb3c1c4, 'cemento')
    panel(W * 0.649, 1.274, 0.092, 0.879, 2.173, 0x5c6567)
    panel(W * 0.679, 1.274, 0.117, 0.659, 2.173, 0xabbabf)
  } else {
    for (let i = 1; i <= 3; i++) panel((i * W) / 4, 1.739, 0.083, 0.033, 3.348, gris)
    g.ring(W * 0.472, 2.314, 0.111, 0.009, 0.009, 0.83, cal)
    g.ring(W * 0.472, 2.314, 0.126, 0.72, 0.72, 0.078, rojo)
    g.label('E', W * 0.47, 2.313, 0.131, 0.465, 0.939, hierro)
    g.line(W * 0.362, 1.756, W * 0.584, 2.895, 0.144, 0.086, rojo)
    for (let i = 0; i < 9; i++)
      g.line(
        0.609 + 0.151 * i,
        1.842,
        0.897 + 0.126 * i,
        1.681 + 0.182 * Math.sin(i),
        0.169,
        0.043,
        vino,
      )
  }
}

function casaTejadoNorte(g, detalle) {
  const { W, H, panel, band, box } = g
  if (W < 7) {
    if (!detalle) {
      for (const x of [W * 0.263, W * 0.722]) {
        panel(x, 1.644, 0.074, 1.999, 2.83, 0xb6b6ae, 'cortinaMetal')
        g.frame(x, 1.619, 0.188, 2.033, 2.825, 0x827d72, 0.088, 0.133)
      }
      box(W * 0.352, 4.832, 0.156, W * 0.709, 2.151, 0.365, 0xb4a99b)
      band(H - 0.117, 0.112, 0.314, cal)
      band(5.916, 0.117, 0.299, gris)
    }
    ventana(g, detalle, W * 0.363, 4.868, 3.184, 1.596, cal, 'visillo', 0.399, 4)
    if (detalle)
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 8; i++)
          g.line(
            0.628 + i * 0.194 + 2.701 * j,
            1.228 + 0.369 * Math.sin(i),
            0.933 + i * 0.177 + 2.721 * j,
            1.653 + 0.324 * Math.sin(i + 1),
            0.14,
            0.034,
            0x665c58,
          )
  } else {
    if (!detalle) {
      revestir(g, 3.154, 0xb48271, 'ladrillo')
      revestir(g, 0.894, 0x9b8979, 'cemento', 0.143, 0.037)
      band(3.166, 0.125, 0.169, cal)
      band(H - 0.274, 0.278, 0.598, vino)
      box(W / 2, H - 0.032, 0.472, W, 0.135, 0.904, 0xbf7150, -0.245)
      panel(W * 0.818, 1.564, 0.092, 2.24, 2.815, 0x999792, 'cortinaMetal')
      g.frame(W * 0.818, 1.56, 0.189, 2.299, 2.875, cal, 0.087, 0.177)
    }
    puertaVieja(g, detalle, W * 0.499, 1.376, 2.703, 0x64332c)
    ventana(g, detalle, W * 0.19, 1.939, 2.445, 1.584, nogal, 'visillo', 0.089, 4)
    for (const a of [0.171, 0.504, 0.816])
      ventana(g, detalle, W * a, 4.893, 2.218, 1.268, nogal, 'visillo', 0.057, 3)
    if (detalle) {
      rejas(g, W * 0.19, 1.939, 0.188, 2.461, 1.602, 0x572820)
      for (let i = 0; i < 31; i++)
        box(0.161 + (i * (W - 0.322)) / 30, H + 0.033, 0.471, 0.044, 0.034, 0.901, 0xd49975, -0.245)
    }
  }
}

export const callesTrattoria = {
  casaTejadoNorte,
  portonTrattoria,
  trattoria,
  rejaNaranja,
  opticaLira,
}
