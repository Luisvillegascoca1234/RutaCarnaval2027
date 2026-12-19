import { ventana } from './carpinteria'
import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { medidor, nogal, puerta, sillar, ventanaBaja } from './octubreSurOficios'
import { bocaTeja } from './octubreCentroAleros'
import { bronce, cartel, corredor, rojo, sello, tienda } from './octubreCentroPiezas'

const blanco = 0xede8dc,
  vino = 0x852c32,
  oro = 0xe1b15f,
  tinta = 0x23648b,
  frambuesa = 0x993253

// Desde 504 Murguía queda a la vista el costado de la galería
// acristalada de madera, con cortinas blancas y un acceso remetido.
// El bar está en el inventario de 2024. Su cartel es interpretativo.
function reinaRojaSeis(g, detalle) {
  const { W, H } = g
  const t = corredor(
    g,
    detalle,
    W * 0.156,
    W * 0.643,
    3.067,
    ['madera', 'gastronomia'],
    0xdad3c6,
    bronce,
  )
  const { box, panel, band } = t
  const a = W * 0.109,
    b = W * 0.923,
    d = 0.583
  if (!detalle) {
    band(H - 0.107, 0.173, 0.263, cal)
    box((a + b) / 2, 4.889, d / 2, b - a, 3.622, d, blanco)
    box((a + b) / 2, 3.145, d / 2, b - a + 0.074, 0.157, d + 0.097, 0xe6dfd3)
    box((a + b) / 2, 6.743, d / 2, b - a + 0.174, 0.184, d + 0.212, cal)
    panel((a + b) / 2, 5.338, d + 0.021, b - a - 0.226, 2.419, 0x584540)
    panel(W * 0.072, 0.486, 0.023, W * 0.144, 0.706, 0x9f907a, 'cemento')
    box(W * 0.079, 2.209, 0.073, 0.035, 4.125, 0.061, hierro)
  } else {
    for (let j = 0; j < 2; j++)
      panel((a + b) * 0.5, 3.937 - j * 0.672, d + 0.021, b - a, 0.041, 0xafa698)
    for (const x of [a, b]) box(x, 5.328, d + 0.046, 0.146, 2.569, 0.129, cal)
    medidor(t, W * 0.072, 1.73)
  }
  // Las hojas comparten montantes, sin alféizares entre paños.
  for (let i = 0; i < 11; i++) {
    const x = a + 0.089 + ((i + 0.5) * (b - a - 0.178)) / 11,
      w = (b - a - 0.178) / 11
    if (!detalle) {
      panel(x, 5.334, d + 0.04, w - 0.052, 2.314, i % 3 ? 0xeee4d5 : 0xc5b8a8, 'visillo')
    } else for (const y of [4.591, 6.043]) panel(x, y, d + 0.066, w, 0.058, 0x6e5949)
  }
  for (const s of lados) {
    const x = s === 1 ? b : a
    const costado = t.plano(x, s === 1 ? d : 0, x, s === 1 ? 0 : d)
    if (!detalle) costado.panel(d / 2, 5.319, 0.009, d - 0.092, 2.396, 0xcebfab, 'visillo')
    else costado.frame(d / 2, 5.332, 0.04, d - 0.103, 2.363, nogal, 0.054, 0.054)
  }
  puerta(t, detalle, W * 0.811, 1.459, 2.672, 0x825138, 0x967e68, 0.047)
  tienda(g, detalle, W * 0.412, W * 0.316, 2.594, 'gastronomia', 0x976555, nogal, false, 0.053)
  cartel(t, detalle, 'REINA ROJA', W * 0.419, 2.821, 2.523, 0.443, vino, 0xece1c9, 0.109, 0.231)
  if (detalle) {
    const x = W * 0.248
    box(W * 0.38, 0.164, 0.277, W * 0.443, 0.092, 0.486, 0x9b826b)
    box(W * 0.381, 3.062, 0.147, W * 0.444, 0.083, 0.327, 0x976c51)
    panel(x, 2.811, 0.117, 0.531, 0.441, vino)
    for (let j = -1; j <= 1; j++) {
      const l = x + j * 0.126
      t.line(x + j * 0.076, 2.713, l, 2.89, 0.132, 0.057, oro)
      sello(t, l, 2.905, 0.14, 0.038, oro)
    }
    panel(x, 2.711, 0.136, 0.252, 0.049, oro)
  }
}

// La pared clara tiene tres vanos altos y un friso de adobe estrecho
// bajo el faldón gris. El friso remata antes de la medianera de ladrillo.
function tapiaTresSeis(g, detalle) {
  const { W, H, panel, band, box } = g
  if (!detalle) {
    revestir(g, H - 1.042, 0xddd5c9, 'estuco')
    band(H - 0.538, 0.91, 0.036, 0xc2a880)
    band(H - 0.946, 0.093, 0.189, 0xded1bb)
    band(H - 0.084, 0.166, 0.328, 0x9d8569)
    band(0.531, 0.712, 0.023, 0xbfb19e)
  }
  bocaTeja(g, detalle, 0, W, true)
  for (const a of [0.151, 0.491, 0.814]) {
    const x = W * a
    if (a > 0.71) puerta(g, detalle, x, 1.398, 2.716, 0x8c5e48, 0xeadfc8, 0.054)
    else {
      ventana(g, detalle, x, 1.918, 1.192, 1.852, 0xc6b392, 'cortina', 0.043, 2)
      if (detalle) {
        for (const s of lados) box(x + s * 0.662, 1.902, 0.034, 0.107, 2.084, 0.138, 0xd7cdc1)
        for (let i = 0; i < 7; i++) panel(x + (i - 3) * 0.174, 1.912, 0.174, 0.027, 1.863, 0x7e735e)
        panel(x, 1.778, 0.178, 1.203, 0.031, 0x70604c)
      }
    }
  }
  if (detalle) {
    medidor(g, W * 0.925, 1.683)
    g.line(W * 0.032, 0.921, W * 0.057, 1.216, 0.041, 0.034, 0x846e6d)
    g.line(W * 0.053, 1.146, W * 0.093, 0.968, 0.042, 0.028, 0x846e6d)
  }
}

function rotuloDHL(g, x) {
  const { box } = g,
    d = 1.626
  box(x, 3.686, 1.19, 0.066, 0.059, 2.396, hierro)
  box(x, 3.213, d, 0.172, 0.936, 1.559, 0x6a5c48)
  for (const s of lados) {
    const t = g.plano(x + s * 0.091, d + s * 0.768, x + s * 0.091, d - s * 0.768)
    t.panel(0.768, 3.223, 0.012, 1.516, 0.862, 0xf3c538)
    t.panel(0.768, 2.979, 0.021, 1.519, 0.231, 0x2f2d24)
    t.label('DHL', 0.768, 3.33, 0.033, 1.004, 0.289, 0xbf302b)
    t.label('EXPRESS', 0.768, 2.974, 0.039, 1.116, 0.133, 0xe9c462)
    for (const u of [0.157, 1.382])
      for (let j = -1; j <= 1; j++) t.panel(u, 3.331 + j * 0.057, 0.033, 0.201, 0.024, 0xb92a23)
  }
}
function centroEnviosSeis(g, detalle) {
  const { W, H, box, panel, band } = g,
    base = 3.703,
    paso = 2.851,
    a = W * 0.477
  if (!detalle) {
    panel(W / 2, H / 2, 0.013, W, H, 0xe1e0d6)
    revestir(g, base, 0xbebbb2, 'baldosa', 0.113, 0.034, 1.243)
    box(a / 2, (H + base) / 2, 0.216, a, H - base, 0.449, cal)
    box(W * 0.803, (H + base - 0.77) / 2, 0.198, W * 0.382, H - base - 0.77, 0.446, 0xf3ebdf)
    box(W * 0.548, (H + base - 0.104) / 2, 0.057, W * 0.149, H - base - 0.104, 0.17, 0x396358)
    band(base, 0.117, 0.565, tinta)
    for (const x of [0.016, 0.473])
      box(W * x, (H + base) / 2, 0.446, 0.139, H - base + 0.116, 0.171, tinta)
    for (const x of [0.616, 0.986])
      box(W * x, (H + base - 0.77) / 2, 0.439, 0.149, H - base - 0.612, 0.177, 0xa45747)
    box(W * 0.246, H + 0.046, 0.228, W * 0.479, 0.144, 0.536, tinta)
    box(W * 0.788, H - 0.711, 0.223, W * 0.373, 0.133, 0.566, 0x994a42)
    for (let k = 0; k < 3; k++)
      box(
        W * 0.212,
        0.19 + k * 0.093,
        0.314 - 0.078 * k,
        W * 0.255,
        0.097,
        0.642 - 0.149 * k,
        0xa19585,
      )
    box(W * 0.839, 3.18, 0.462, W * 0.321, 0.144, 0.975, 0x546351)
  }
  for (let j = 0; j < 3; j++) {
    const y = base + paso * (j + 0.539)
    if (!detalle) {
      box(a / 2, y - 0.974, 0.49, a, 0.141, 0.188, tinta)
      box(W * 0.799, y - 0.891, 0.493, W * 0.362, 0.112, 0.185, 0x974b38)
      box(W * 0.547, y - 0.969, 0.222, W * 0.133, 0.161, 0.426, 0xb3847d)
    }
    for (const x of [0.132, 0.351]) {
      vidrios(g, detalle, W * x, y, W * 0.179, 1.813, 0.462, 0xb4bdc2, false, 3, cal)
      if (detalle) {
        g.frame(W * x, y, 0.568, W * 0.181, 1.817, cal, 0.077, 0.084)
        panel(W * x, y - 0.506, 0.556, W * 0.18, 0.064, cal)
      }
    }
    vidrios(g, detalle, W * 0.549, y, 0.988, 1.73, 0.156, 0x9da49a, false, 2, cal)
    ventana(g, detalle, W * 0.798, y, W * 0.279, 1.532, 0x864942, 'visillo', 0.455, 5)
  }
  tienda(g, detalle, W * 0.211, W * 0.256, 2.94, 'oficina', 0xaa9e8c, bronce, false, 0.078)
  puerta(g, detalle, W * 0.447, 1.371, 3.014, 0x704635, nogal, 0.068)
  tienda(g, detalle, W * 0.715, W * 0.239, 2.825, 'oficina', 0xcec6ab, 0x644c33, false, 0.081)
  puerta(g, detalle, W * 0.916, 1.25, 2.896, 0x794c37, nogal, 0.044)
  if (!detalle) return
  rotuloDHL(g, W * 0.734)
  box(W * 0.468, H + 0.233, 0.153, 0.044, 1.569, 0.049, 0x686669)
  g.flag(W * 0.467, H + 0.759, 0.163, 0.789, 0.549, [rojo, 0xe5b630, 0x3b7649])
  // La pequeña parabólica blanca en la medianera orientada a Murguía.
  const m = g.plano(-0.02, -4.561, -0.02, -0.036)
  sello(m, 1.719, H - 0.443, 0.114, 0.312, cal)
  m.ring(1.719, H - 0.443, 0.119, 0.331, 0.291, 0.024, 0xb4ada1)
  m.line(1.719, H - 0.443, 1.431, H - 0.851, 0.12, 0.029, 0x83786e)
  for (const a of [0.111, 0.279, 0.399, 0.834])
    box(W * a, 3.459, 0.396, 0.061, 0.162, 0.787, 0x62676a)
  panel(W * 0.315, 1.834, 0.198, 0.336, 0.504, 0xcfb397, 'afiches')
}

// El segundo cartel saliente es magenta. Sólo se distingue el color
// y la posición relativa al amarillo, por eso no se atribuye un nombre.
function marquesinaSeis(g, detalle) {
  const { W, H, band, box, panel } = g
  if (!detalle) {
    band(H / 2, H, 0.023, 0xe4c2a5)
    band(3.77, 0.391, 1.06, 0xb65c61)
    band(4.106, 0.306, 0.812, 0xedb39f)
    band(H - 0.137, 0.234, 0.34, 0xa3444a)
    for (const x of [0.047, 0.927]) box(W * x, H * 0.503, 0.125, 0.387, H, 0.283, 0xb6524b)
    for (const x of [0.097, 0.804, 0.977]) box(W * x, 1.887, 0.406, 0.143, 3.647, 0.172, 0xb34145)
  }
  for (let j = 0; j < 3; j++) {
    const y = 5.655 + j * 2.862
    ventana(g, detalle, W * 0.282, y, W * 0.269, 1.352, bronce, 'visillo', 0.071, 4)
    ventana(g, detalle, W * 0.689, y, W * 0.283, 1.538, bronce, 'visillo', 0.071, 4)
    if (!detalle) band(y - 1.219, 0.139, 0.326, 0xd18875)
  }
  tienda(g, detalle, W * 0.311, W * 0.349, 3.219, 'oficina', 0xcfa5a3, 0x804742)
  tienda(g, detalle, W * 0.652, W * 0.239, 3.038, 'telas', 0xd39985, 0x685548)
  puerta(g, detalle, W * 0.886, W * 0.116, 2.977, 0x8b6048, 0x906b53, 0.066)
  if (!detalle) return
  const x = W * 0.427,
    d = 1.783
  for (const y of [4.148, 5.07]) box(x, y, 1.344, 0.055, 0.047, 2.704, hierro)
  box(x, 4.613, d, 0.214, 0.91, 1.953, frambuesa)
  for (const s of lados) {
    const t = g.plano(x + s * 0.112, d + s * 0.971, x + s * 0.112, d - s * 0.971)
    t.panel(0.971, 4.613, 0.009, 1.916, 0.854, 0xa34262, 'lona')
    for (const [j, r] of [0.313, 0.221, 0.142, 0.079].entries())
      sello(t, 0.344, 4.661, 0.023 + 0.003 * j, r, j % 2 ? 0xd1a89a : 0x90334f)
    for (let j = 0; j < 3; j++)
      t.panel(
        1.175,
        4.705 - j * 0.117,
        0.031,
        1.14 - 0.171 * j,
        0.039,
        j === 0 ? 0xeac4bd : 0xbf7687,
      )
  }
  panel(W * 0.51, 1.844, 0.106, 0.29, 0.471, 0xae805c, 'afiches')
}
function antesTejaSeis(g, detalle) {
  const { W, H, band, box, panel } = g
  const alta = H > 6
  sillar(g, detalle, 0.804, 0x937b69, 0xa2927f, 2, 0.533)
  if (!detalle) {
    band(H - 0.079, 0.128, 0.273, 0xcead96)
    band(H - 0.233, 0.094, 0.237, 0xbda58e)
    if (alta) {
      band(3.924, 0.196, 0.25, 0xd9b59c)
      for (const x of [0.024, 0.517, 0.979]) box(W * x, H / 2, 0.079, 0.211, H, 0.183, 0xc47567)
    }
  }
  if (alta) {
    for (const x of [0.23, 0.738])
      ventana(g, detalle, W * x, 5.737, W * 0.27, 1.786, nogal, 'cortina', 0.052, 4)
    ventanaBaja(g, detalle, W * 0.222, 1.511, 1.876, 1.581, nogal)
    puerta(g, detalle, W * 0.639, 1.631, 2.927, 0x81452b, blanco, 0.07)
    if (detalle) {
      box(W * 0.871, 2.376, 0.071, 0.322, 0.162, 0.086, 0x50443a)
      medidor(g, W * 0.431, 1.933)
    }
  } else {
    bocaTeja(g, detalle)
    puerta(g, detalle, W * 0.222, 1.213, 2.783, 0x794632, 0xcaad92, 0.056)
    ventanaBaja(g, detalle, W * 0.677, 1.182, 2.05, 1.886)
    if (detalle) {
      panel(W * 0.834, 1.718, 0.051, 0.398, 0.646, 0xb49178, 'afiches')
      box(W * 0.044, H / 2, 0.118, 0.104, H, 0.119, 0xa28370)
    }
  }
}
export const alzadosReinaSeis = {
  reinaRojaSeis,
  tapiaTresSeis,
  centroEnviosSeis,
  marquesinaSeis,
  antesTejaSeis,
}
