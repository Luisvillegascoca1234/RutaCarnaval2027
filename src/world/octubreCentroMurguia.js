import { bocaTeja } from './octubreCentroAleros'
import { balcon, ventana } from './carpinteria'
import { cal, hierro, lados, revestir } from './octubreNortePiezas'
import { medidor, puerta, sillar } from './octubreSurOficios'
import { bronce, cartel, rojo, sello, tienda } from './octubreCentroPiezas'
import { letrasVerticales } from './octubreCentroHidalgo'

const azul = 0x203667,
  malva = 0x9e5147,
  cedro = 0x8a644b,
  marfil = 0xf0e9d9

// La reja blanca y el antepecho de cubierta giran dos veces en la
// ochava de CESPA. El encuentro a inglete prolonga los dos vuelos.
function balconCespa(g, detalle, a, z) {
  const { box, panel, line } = g,
    b = z - a
  if (!detalle) {
    box((a + z) / 2, 3.463, 0.477, b, 0.157, 0.964, cal)
    box((a + z) / 2, 6.426, 0.477, b, 0.161, 0.964, cal)
    box((a + z) / 2, 6.948, 0.844, b, 0.894, 0.179, 0xe7a879)
    box((a + z) / 2, 7.375, 0.854, b, 0.098, 0.229, cal)
    return
  }
  for (const y of [3.554, 4.568]) box((a + z) / 2, y, 0.904, b, 0.066, 0.071, cal)
  const n = Math.ceil(b / 0.351)
  for (let i = 0; i < n; i++) {
    const x = a + (b * (i + 0.5)) / n
    for (const s of lados) {
      line(x, 3.914, x + (s * b * 0.39) / n, 4.229, 0.904, 0.026, cal)
      line(x, 4.52, x + (s * b * 0.39) / n, 4.229, 0.904, 0.026, cal)
    }
    panel(x, 3.767, 0.904, 0.034, 0.447, cal)
  }
  for (const x of [a, z]) box(x, 4.049, 0.906, 0.077, 1.023, 0.071, cal)
}
function consultorio(g, detalle) {
  const { W, box } = g
  const c = 0xc87332
  puerta(g, detalle, W * 0.412, 1.266, 2.708, cal, cal, 0.074)
  cartel(
    g,
    detalle,
    'Dr. A. CÉSPEDES · GINECOLOGÍA  ECOGRAFÍA',
    W * 0.28,
    3.125,
    W * 0.519,
    0.367,
    marfil,
    c,
    0.213,
    0.184,
  )
  for (const [x, b] of [
    [W * 0.184, 2.591],
    [W * 0.652, 2.018],
  ]) {
    ventana(g, detalle, x, 1.827, b, 1.356, cal, 'visillo', 0.055, 4)
    if (detalle) g.railing(x, 1.149, 0.161, b, 1.374, cal)
  }
  if (!detalle) {
    for (let j = 0; j < 2; j++)
      box(
        W * 0.412,
        0.158 + j * 0.079,
        0.332 - 0.078 * j,
        1.532 - j * 0.099,
        0.084,
        0.611 - 0.146 * j,
        0xa85342,
      )
    box(W * 0.381, 5.406, 0.266, W * 0.757, 3.903, 0.553, 0xdaba9c)
    box(W * 0.381, 3.527, 0.377, W * 0.757, 0.154, 0.792, cal)
    for (const x of [0.026, 0.316, 0.449, 0.758]) box(W * x, 5.363, 0.569, 0.122, 3.862, 0.179, cal)
  } else {
    for (const s of lados) {
      const a = W * 0.412 + s * 0.211
      g.quad(
        [a - 0.083, 2.465, 0.151],
        [a, 2.595, 0.151],
        [a + 0.083, 2.465, 0.151],
        [a, 2.331, 0.151],
        hierro,
      )
    }
    const a = W * 0.441,
      d = 1.092
    box(a, 4.663, d, 0.105, 1.417, 1.096, 0x4b656d)
    for (const s of lados) {
      const t = g.plano(a + s * 0.056, d + s * 0.529, a + s * 0.056, d - s * 0.529)
      t.panel(0.529, 4.652, 0.007, 0.991, 1.265, cal)
      for (const [i, txt] of ['ECOGRAFÍA 4D', 'GINECOLOGÍA', 'OBSTETRICIA'].entries())
        t.label(txt, 0.54, 4.979 - i * 0.279, 0.019, 0.875, 0.143, 0x365262)
    }
    medidor(g, W * 0.276, 1.276)
  }
  for (const [a, b] of [
    [0.177, 2.572],
    [0.379, 1.184],
    [0.584, 2.077],
  ])
    ventana(g, detalle, W * a, 5.342, b, 1.355, cal, 'visillo', 0.579, 4)
}
function cartelFarmacia(g) {
  const x = g.W * 0.762,
    d = 1.798
  g.box(x, 5.947, d, 0.183, 3.478, 0.869, 0x8b5d3a)
  g.box(x, 3.914, d, 0.183, 0.654, 1.701, 0x786353)
  for (const s of lados) {
    const t = g.plano(x + s * 0.096, d + s * 0.829, x + s * 0.096, d - s * 0.829)
    t.panel(0.83, 5.947, 0.019, 0.772, 3.381, 0xefe3c1)
    t.panel(0.83, 3.909, 0.019, 1.629, 0.584, 0xe7d4ab)
    letrasVerticales(t, 'FARMACIA', 0.83, 5.947, 0.044, 0.588, 3.256, rojo)
    t.label('CESPA', 0.83, 3.921, 0.047, 1.493, 0.354, azul)
  }
  for (const y of [3.952, 6.743]) g.box(x, y, 0.824, 0.055, 0.057, 1.636, hierro)
}
function cespaSeis(g, detalle) {
  const { W, p, panel, box, band, label } = g,
    esq = p.ochava,
    mur = p.calle === 'MURGUÍA'
  if (!detalle) {
    revestir(g, 0.681, 0x988266, 'baldosa')
    band(3.474, 0.102, 0.145, cal)
    band(7.326, 0.165, 0.199, cal)
  }
  const inglete = 0.405
  if (esq) {
    balconCespa(g, detalle, -inglete, W + inglete)
    ventana(g, detalle, W / 2, 4.917, 1.338, 2.453, cal, 'visillo', 0.051, 2)
    puerta(g, detalle, W * 0.5, 1.339, 2.749, cal, cal, 0.096)
    if (!detalle) {
      panel(W * 0.5, 1.763, 0.042, W, 3.224, cal)
      box(W * 0.5, 3.101, 0.189, W - 0.062, 0.387, 0.359, cal)
    } else {
      for (const s of lados)
        letrasVerticales(g, 'FARMACIA', W * (0.5 + s * 0.356), 1.599, 0.18, 0.242, 1.973, azul)
      label('C E S P A', W / 2, 3.091, 0.383, W * 0.747, 0.284, azul)
      panel(W * 0.549, 2.394, 0.23, 0.315, 0.386, 0xb88048)
      panel(W * 0.549, 2.394, 0.248, 0.262, 0.34, cal)
      g.railing(W / 2, 3.681, 0.143, 1.456, 2.495, cal)
    }
  } else {
    const a = mur ? -0.41 : W * 0.753,
      z = mur ? W * 0.219 : W + inglete
    balconCespa(g, detalle, a, z)
    ventana(g, detalle, mur ? W * 0.119 : W * 0.883, 5.027, 1.112, 1.893, cal, 'visillo', 0.052, 3)
    if (detalle) {
      label('FARMACIA', mur ? W * 0.116 : W * 0.89, 3.102, 0.089, 1.911, 0.213, 0xf1e4ba)
      g.railing(mur ? W * 0.119 : W * 0.883, 4.056, 0.181, 1.118, 1.887, cal)
    }
    if (!mur) {
      consultorio(g, detalle)
      if (detalle) cartelFarmacia(g)
      return
    }
    if (!detalle) {
      box(W * 0.609, 5.379, 0.19, W * 0.781, 3.768, 0.408, 0xe69960)
      box(W * 0.609, 3.472, 0.247, W * 0.781, 0.139, 0.556, cal)
    }
    for (const [u, b] of [
      [0.321, 1.348],
      [0.576, 1.681],
      [0.818, 1.459],
    ])
      ventana(g, detalle, W * u, 5.382, b, 1.216, cal, 'visillo', 0.411, 4)
    ventana(g, detalle, W * 0.326, 1.677, 1.661, 1.397, cal, 'visillo', 0.044, 4)
    puerta(g, detalle, W * 0.528, 1.071, 2.698, cal, cal, 0.082)
    puerta(g, detalle, W * 0.786, W * 0.239, 2.867, 0xae7557, cedro, 0.074)
    if (detalle) g.railing(W * 0.326, 0.974, 0.187, 1.672, 1.415, cal)
  }
}
function tigoMurguiaSeis(g, detalle) {
  const { W, H, p, panel, band, label, box } = g,
    mur = p.calle === 'MURGUÍA'
  if (!detalle) {
    band(H - 0.131, 0.143, 0.219, marfil)
    revestir(g, 0.949, 0x8b7962, 'piedra')
    band(0.943, 0.089, 0.127, 0xb1ac94)
    band(0.17, 0.113, 0.167, 0x8a806e)
  }
  if (p.ochava) {
    ventana(g, detalle, W * 0.499, 5.625, W * 0.704, 1.522, cedro, 'visillo', 0.053, 3)
    tienda(g, detalle, W * 0.521, W * 0.522, 2.948, 'abarrotes', 0x8e7355, 0x85523b)
    if (!detalle) {
      panel(W / 2, 0.786, 0.159, W, 1.206, 0xb33932)
      panel(W / 2, 1.41, 0.173, W, 0.148, cal)
      panel(W / 2, 2.352, 0.048, W * 0.917, 1.947, cal)
      box(W * 0.374, 1.411, 0.172, W * 0.234, 2.53, 0.065, 0xaf7756)
    } else {
      panel(W * 0.374, 1.52, 0.219, W * 0.218, 1.976, 0xad654d, 'afiches')
      for (const u of [0.58, 0.822]) {
        sello(g, W * u, 2.319, 0.233, 0.208, azul)
        label('tigo', W * u, 2.325, 0.26, 0.284, 0.122, cal)
      }
      label('REFRESCOS', W * 0.681, 0.666, 0.239, 0.838, 0.123, cal)
    }
    return
  }
  const u = mur ? 0.769 : 0.191
  balcon(g, detalle, W * u, 4.123, 1.651, 0xbcb19d, false, 0.53)
  ventana(g, detalle, W * u, 5.36, 1.163, 2.141, cedro, 'visillo', 0.078, 3)
  ventana(g, detalle, W * u, 2.322, 0.957, 2.267, bronce, 'visillo', 0.079, 2)
  if (!detalle) box(W * (mur ? 0.946 : 0.087), 3.327, 0.047, 0.043, 5.238, 0.121, 0x6c5644)
  for (let i = 0; i < 2; i++) {
    const t = mur ? 0.128 + 0.249 * i : 0.543 + 0.283 * i
    ventana(g, detalle, W * t, 5.529, 1.218, 1.337, cedro, 'visillo', 0.075, 3)
    if (i === 0) puerta(g, detalle, W * t, 1.243, 2.73, malva, 0x776256, 0.05)
    else ventana(g, detalle, W * t, 1.875, 1.339, 1.816, bronce, 'malla', 0.047, 2)
  }
}
function sillarMurguiaSeis(g, detalle) {
  const { W, H, p, box, band, panel } = g
  const longitudChapa = p.ochava || p.calle === 'MURGUÍA' ? 0 : W * 0.594
  bocaTeja(g, detalle, longitudChapa, W)
  if (longitudChapa) bocaTeja(g, detalle, 0, longitudChapa, true)
  sillar(g, detalle, 0.91, 0x85725c, 0x6c5640, 3, 0.413)
  if (!detalle) {
    band(H - 0.164, 0.129, 0.293, 0xddc8a3)
    band(H - 0.246, 0.081, 0.255, 0xa88f6e)
    band(H - 0.057, 0.117, 0.39, 0xa88568)
  }
  if (p.ochava) {
    puerta(g, detalle, W / 2, 1.526, 2.503, 0x843e31, 0xbaa183, 0.048)
    if (detalle) {
      panel(W * 0.866, 2.411, 0.151, 0.447, 0.175, 0x39312c)
      box(W / 2, 0.178, 0.229, W * 0.701, 0.167, 0.474, 0x928369)
    }
  } else if (p.calle === 'MURGUÍA') {
    ventana(g, detalle, W * 0.421, 1.871, 0.87, 0.833, 0xe0d1bd, 'cristal', 0.042, 2)
    if (detalle)
      for (let i = 0; i < 6; i++) panel(W * 0.421, 1.524 + i * 0.142, 0.178, 0.919, 0.04, cal)
  } else {
    for (const a of [0.216, 0.589])
      puerta(g, detalle, W * a, 1.174, 2.448, 0x624535, 0x9f8464, 0.054)
    ventana(g, detalle, W * 0.494, 1.863, 1.014, 1.332, 0x927456, 'madera', 0.042, 2)
    if (detalle) {
      for (let j = 0; j < 8; j++) panel(W * 0.494, 1.274 + j * 0.154, 0.183, 1.072, 0.054, 0x705840)
      panel(W * 0.912, 2.379, 0.052, 0.587, 1.403, 0xbbb5a4, 'afiches')
      medidor(g, W * 0.684, 2.061)
    }
  }
}
export const girosMurguiaSeis = { cespaSeis, tigoMurguiaSeis, sillarMurguiaSeis }
