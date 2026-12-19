import { banderola } from './localesCentro'
import { cal, hierro, lados, vidrios } from './octubreNortePiezas'
import { azul, cartel, cielo, negro, plegable, sello, tienda } from './octubreCentroPiezas'

const mar = 0x1a4264,
  cromo = 0xb9a683,
  oro = 0xe0a552

// Dos siluetas de chapa sobre el rótulo que sobresale al sur de la
// piscina. El dibujo corre sobre los dos lados de la caja, junto al 1677.
function salto(t, x, y, s) {
  const { quad, panel } = t
  const punto = ([a, b], d) => [x + s * a, y + b, d]
  const parche = (v, c, d) => quad(...v.map((a) => punto(a, d)), c)
  const lomo = [
    [0.41, 0.08],
    [0.293, 0.224],
    [0.093, 0.436],
    [-0.212, 0.538],
    [-0.303, 0.406],
    [-0.162, 0.257],
    [0.062, 0.229],
    [0.238, 0.129],
  ]
  const vientre = [
    [0.412, 0.076],
    [0.212, 0.049],
    [0.006, 0.088],
    [-0.207, 0.236],
    [-0.268, 0.344],
    [-0.101, 0.241],
    [0.063, 0.194],
    [0.238, 0.128],
  ]
  parche(
    [
      [0.064, 0.409],
      [0.274, 0.557],
      [0.167, 0.36],
      [0.066, 0.294],
    ],
    mar,
    0.047,
  )
  parche(
    [
      [0.419, 0.116],
      [0.566, 0.201],
      [0.489, 0.068],
      [0.448, 0.015],
    ],
    mar,
    0.048,
  )
  parche(
    [
      [0.482, 0.055],
      [0.414, 0.088],
      [0.379, -0.092],
      [0.49, 0.006],
    ],
    mar,
    0.048,
  )
  for (const [v, c, d] of [
    [lomo, mar, 0.054],
    [vientre, 0x9bbfc0, 0.066],
  ]) {
    for (let k = 0; k < 3; k++) parche([v[k], v[k + 1], v[6 - k], v[7 - k]], c, d)
    parche([v[3], v[4], v[5], v[5]], c, d)
  }
  parche(
    [
      [-0.239, 0.406],
      [-0.444, 0.296],
      [-0.316, 0.292],
      [-0.218, 0.318],
    ],
    mar,
    0.073,
  )
  parche(
    [
      [-0.089, 0.259],
      [0.035, 0.312],
      [0.177, 0.025],
      [0.029, 0.118],
    ],
    azul,
    0.076,
  )
  panel(x - s * 0.182, y + 0.371, 0.087, 0.053, 0.046, negro)
}
function rotulo(g, x) {
  const { box, plano } = g
  const y = 4.522,
    d = 1.916,
    b = 2.12
  box(x, y, d, 0.156, 0.934, b + 0.087, 0xbba16b)
  for (const v of [y - 0.31, y + 0.31]) box(x, v, 0.777, 0.073, 0.051, 1.533, hierro)
  for (const s of lados) {
    const t = plano(x + s * 0.091, d + (s * b) / 2, x + s * 0.091, d - (s * b) / 2)
    t.panel(b / 2, y, 0.017, b, 0.829, mar)
    t.label('DOLPHIN', b / 2, y + 0.147, 0.032, b * 0.81, 0.315, oro)
    t.label('VICTORIA', b / 2, y - 0.201, 0.032, b * 0.697, 0.204, cal)
    sello(t, 1.142, y + 0.823, 0.035, 0.182, oro)
    salto(t, 0.531, y + 0.608, -1)
    salto(t, 1.665, y + 0.46, 1)
  }
}
function ala(g, detalle, a, z, y, h) {
  const { box, panel } = g,
    b = z - a,
    x = (a + z) / 2
  if (!detalle) {
    box(x, y + h / 2, 0.289, b, h, 0.611, 0xaf765e)
    for (let j = 0; j < 3; j++)
      panel(a + (b * (j + 0.5)) / 3, y + 0.56, 0.615, b / 3, 1.112, 0xd9a68d, 'ladrillo')
    box(x, y + 1.168, 0.639, b, 0.142, 0.238, 0xc68c6e)
  }
  vidrios(g, detalle, x, y + h * 0.657, b - 0.111, h * 0.539, 0.626, 0x97b3cb, false, 5, cromo)
}
export function dolphinVictoria(g, detalle, miradorCurvo) {
  const { W, H, band, box, panel, label } = g
  const l = W * 0.331,
    r = W * 0.661,
    base = 3.836,
    h = (H - base) / 4
  if (!detalle) {
    band(0.469, 0.716, 0.048, 0x877460)
    band(3.779, 0.142, 0.36, 0xad8e75)
    band(base + h - 0.016, 0.153, 0.742, 0x97826d)
    band(H - 0.097, 0.194, 0.779, 0xd9ad8f)
  }
  for (let i = 0; i < 4; i++) {
    const y = base + h * i
    for (const [a, z] of [
      [0.017, l + 0.088],
      [r - 0.088, W - 0.018],
    ]) {
      if (!i) {
        const x = (a + z) / 2,
          b = z - a
        vidrios(g, detalle, x, y + h * 0.5, b, h, 0.186, 0x75b8f3, false, 6, negro)
        if (detalle)
          for (const k of [0.28, 0.493, 0.729]) panel(x, y + h * k, 0.238, b, 0.055, negro)
      } else ala(g, detalle, a, z, y, h)
    }
    miradorCurvo(
      g,
      detalle,
      l - 0.248,
      r + 0.248,
      y,
      h,
      i ? 1.267 : 0.943,
      i ? 0xb87961 : 0x295876,
      'espejo',
      i ? 0.713 : 0.987,
    )
  }
  for (const [u, b, t, c] of [
    [0.096, 0.144, 'optica', cal],
    [0.267, 0.166, 'gastronomia', 0xb35632],
    [0.512, 0.266, 'cristal', 0xabc3c3],
    [0.74, 0.151, 'cristal', 0x514e49],
    [0.918, 0.101, 'cortinaMetal', 0x648975],
  ]) {
    tienda(g, detalle, W * u, W * b, 2.795, t, c, cromo, false, 0.064)
    if (detalle) {
      if (u === 0.74 || u === 0.096) {
        for (const s of lados)
          for (let i = 0; i < 5; i++)
            panel(W * (u + s * b * 0.486) - s * 0.05 * i, 1.531, 0.209, 0.026, 2.781, cromo)
        plegable(g, W * u, 2.659, 0.223, W * b, 0.547, cromo)
      } else plegable(g, W * u, 1.556, 0.18, W * b, 2.714, 0xc4ad70)
    }
  }
  cartel(
    g,
    detalle,
    'ESCUELA DE NATACIÓN',
    W * 0.173,
    3.605,
    W * 0.327,
    0.994,
    cielo,
    cal,
    0.568,
    0.249,
  )
  cartel(
    g,
    detalle,
    'PIZZERÍA FRANCO',
    W * 0.264,
    2.677,
    W * 0.165,
    0.543,
    0xd29551,
    0x873529,
    0.727,
    0.21,
  )
  if (!detalle) box((l + r) / 2, 3.607, 0.47, r - l, 0.997, 0.832, azul)
  else label('DOLPHIN', W * 0.405, 3.612, 0.911, W * 0.126, 0.317, oro)
  cartel(
    g,
    detalle,
    'SAUNAS  ·  PISCINA',
    W * 0.747,
    3.592,
    W * 0.169,
    0.942,
    mar,
    cal,
    0.674,
    0.238,
  )
  if (detalle) {
    panel(W * 0.741, 2.303, 0.243, 0.461, 0.222, mar)
    label('1677', W * 0.741, 2.303, 0.259, 0.361, 0.136, cal)
    for (const [i, u] of [0.495, 0.54, 0.585, 0.63].entries()) {
      const y = 3.588
      g.ring(W * u, y, 0.919, 0.328, 0.319, 0.033, 0x93b5c9)
      sello(g, W * u, y, 0.909, 0.311, 0x3b6e97)
      g.arch(W * u, y - 0.11, 0.931, 0.186, i % 2 ? 0.154 : 0.092, 0.026, cal, null, 8, 0.019)
    }
    banderola(g, W * 0.144, 2.411, 'ÓPTICA', 'azul', true)
    box(W * 0.026, 5.198, 0.361, 0.729, 2.587, 0.741, 0x30649f)
    rotulo(g, W * 0.883)
  }
}
