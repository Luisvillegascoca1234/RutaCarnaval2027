import { ventana } from './carpinteria'
import { CHAPA } from './materia'
import { medido } from './piezasSanFelipe'
import { vano, garabato } from './potosiNorteCasas'
import { cal, blanco, pino, lados, puertaVieja, revestir } from './octubreNortePiezas'
import {
  nogal,
  fresa,
  piedra,
  humo,
  puerta,
  medidor,
  ventanaBaja,
  sillar,
} from './octubreSurOficios'

const ballivian = 'BALLIVIÁN'

// Al sur de Ballivián hay dos casas tradicionales de una planta,
// una con una sola entrada y otra con portadas casi iguales sobre
// antepechos de piedra. Los paños vacíos son parte del alzado.
function tapiaBalconesSur(g, detalle) {
  const { W, p, H, band, box } = g
  const patio = p.calle === ballivian
  const t = patio ? 0.39 : 0.433
  if (!detalle) {
    revestir(g, 0.823, 0xb49979)
    band(0.851, 0.051, 0.092, 0x956e4b)
    band(H - 0.117, 0.154, 0.181, 0x98674b)
    if (W > 7.26) box(0.842 * W, H / 2, 0.056, 0.238, H, 0.126, p.color)
    if (patio) g.panel(0.402 * W, 2.207, 0.018, 0.795 * W, 2.547, 0xe4dac3, 'estuco')
  } else if (W > 6) {
    garabato(g, 0.053, 0.266 * W, 1.41, 0x595450)
    garabato(g, 0.611 * W, 0.895 * W, 1.18, 0x654a43)
  }
  puertaVieja(g, detalle, t * W, 1.336, 2.782, 0x5d3827, 0.078)
  if (!detalle) g.frame(t * W, 1.559, 0.145, 1.383, 2.871, 0xe3dac8, 0.112, 0.149)
  if (patio && W > 11) {
    if (!detalle) g.box(W * 0.45, H - 0.031, -1.537, W * 0.341, 0.145, 3.392, 0x894f3b, 0.273)
    if (detalle) medidor(g, 0.263 * W)
  }
}

function cuatroPortadasSur(g, detalle) {
  const { W, H, panel, box, band, frame } = g
  if (!detalle) {
    revestir(g, 0.927, 0xbca585, 'piedra')
    band(0.943, 0.089, 0.087, 0xbea893)
    band(H - 0.347, 0.379, 0.095, 0xb79e7e)
    band(H - 0.143, 0.118, 0.203, 0x835d45)
    for (let i = 0; i < 3; i++)
      panel(((i + 0.5) * W) / 3, 2.487, 0.011, W / 3, 3.049, 0xb4ad98, 'estuco')
  }
  for (let [i, t] of [0.096, 0.272, 0.409, 0.794].entries()) {
    const x = t * W
    if (!detalle) {
      frame(x, 1.983, 0.174, 1.432, 3.053, 0xcfc3b0, 0.193, 0.177)
      box(x, 3.683, 0.112, 1.956, 0.149, 0.243, 0xe5dac3)
      box(x, 3.775, 0.156, 2.083, 0.069, 0.327, 0xc2b197)
      box(x, 0.359, 0.047, 1.822, 0.486, 0.147, 0xa99783)
      panel(x, 1.969, 0.031, 1.532, 3.157, 0xcdc1aa)
    }
    const h = i === 1 ? 1.971 : 2.781,
      y0 = i === 2 ? 0.489 : 0.231
    const c = [0x797e7b, 0x8f8e80, 0x8e8d85, 0x6f7775][i]
    if (!detalle) {
      box(x, y0 + h / 2, 0.077, 1.285, h, 0.084, c)
      if (i !== 1) panel(x, y0 + h + 0.153, 0.079, 1.281, 0.28, 0xa3a4a1, 'cristal')
      box(x, (y0 + 0.123) / 2, 0.181, 1.387, y0 - 0.117, 0.354, piedra)
    } else {
      for (let j = -1; j <= 1; j++) box(x + j * 0.626, y0 + h / 2, 0.145, 0.044, h, 0.062, 0x626560)
      for (let j = 0; j < 4; j++) {
        const a = i === 1 && j === 3 ? c : 0x66675e
        if (i === 2) panel(x + (j - 1.5) * 0.268, y0 + h / 2, 0.138, 0.021, h, a)
        else
          for (const s of lados)
            frame(
              x + s * 0.312,
              y0 + ((j + 0.5) * h) / 4,
              0.153,
              0.427,
              h / 4 - 0.153,
              c,
              0.044,
              0.056,
            )
        if (i !== 1) panel(x + (j - 1.5) * 0.312, y0 + h + 0.15, 0.135, 0.028, 0.288, humo)
      }
      if (i === 1 || i === 3) g.ring(x, 3.485, 0.067, 0, 0.02, 0.067, nogal, 12)
    }
  }
  puerta(g, detalle, 0.682 * W, 0.64, 2.42, 0x746c65, 0xc5b59e, 0.056)
  if (detalle) {
    medidor(g, 0.736 * W)
    garabato(g, 0.471 * W, 0.653 * W, 1.196, 0x60544b)
    garabato(g, 0.473 * W, 0.582 * W, 0.493, 0xa36a55)
  }
}

function aquaPotosiSur(g, detalle) {
  const { W, H, panel } = g
  if (!detalle) {
    revestir(g, 0.421, 0x75695c, 'azulejos')
    g.band(H - 0.098, 0.139, 0.252, 0x938982)
  }
  puerta(g, detalle, 0.123 * W, 0.721, 2.166, 0x909798, 0xb8aea1, 0.047)
  puerta(g, detalle, 0.379 * W, 1.207, 2.47, 0x859093, 0xb8aea1, 0.065)
  ventanaBaja(g, detalle, 0.731 * W, 1.521, 2.46, 1.218, blanco)
  if (detalle) {
    medidor(g, 0.249 * W, 2.054)
    g.frame(0.731 * W, 2.46, 0.204, 1.539, 1.248, cal, 0.057, 0.147)
    for (let i = -4; i <= 4; i++) panel(0.731 * W + i * 0.159, 2.46, 0.206, 0.024, 1.247, cal)
    for (let i of lados) panel(0.731 * W, 2.46 + 0.274 * i, 0.213, 1.536, 0.029, cal)
  }
}

function terrazaPotosiSur(g, detalle) {
  const { W, H, box, band } = g
  sillar(g, detalle, 0.651, 0x595453, 0xb5b5af, 3, 0.445)
  if (!detalle) {
    box(W / 2, 3.831, 0.227, W, H - 3.165, 0.479, 0xf0dbce)
    band(3.217, 0.174, 0.492, 0xd65b4e)
    band(H - 0.038, 0.104, 0.538, 0xc05b49)
    box(W / 2, 5.42, -3.613, W, 2.958, 3.817, 0xe7bdad)
    box(W / 2, 6.92, -3.55, W, 0.162, 4.086, fresa)
    box(W - 0.051, 5.416, -0.845, 0.096, 2.677, 1.889, 0xe3c1b1)
  }
  puerta(g, detalle, 0.123 * W, 0.96, 2.691, 0x773e32, 0xe4cdba, 0.033)
  puerta(g, detalle, 0.604 * W, W * 0.581, 2.725, 0x764133, 0xe4cdba, 0.042)
  if (detalle) {
    g.panel(0.439 * W, 5.623, -1.675, 0.087, 0.244, cal)
    for (let j = 0; j < 4; j++) g.box(W / 2, 4.56 + j * 0.094, -0.785, W, 0.014, 0.016, 0x817775)
  }
}

function celestePotosiSur(g, detalle) {
  const { W, H, box, band, panel } = g
  const c = 0x5d96b2
  if (!detalle) {
    revestir(g, 0.618, 0xb9b5aa)
    band(3.409, 0.139, 0.092, 0xedded3)
    band(H - 0.184, 0.16, 0.203, 0xa56953)
    box(0.499 * W, 1.681, 0.078, 0.279 * W, 3.117, 0.127, CHAPA | 0x7fadbd)
  }
  for (const s of lados) {
    const x = (0.5 + s * 0.333) * W
    if (!detalle) {
      box(x, 5.007, 0.342, 0.335 * W, 3.463, 0.714, 0xd1c3b5)
      box(x, 3.593, 0.712, 0.263 * W, 0.097, 0.105, 0xe9dfd0)
      box(x, H - 0.199, 0.416, 0.351 * W, 0.204, 0.875, 0xaf6951)
      box(0.5 * W + s * 0.104 * W, 5.106, 0.111, 0.129, 2.461, 0.279, blanco)
    }
    ventana(g, detalle, x - s * 0.495, 5.114, 0.214 * W, 1.658, 0x784337, 'visillo', 0.725, 5)
    puerta(g, detalle, (0.5 + s * 0.287) * W, 0.198 * W, 2.918, c, 0xc8c6b5, 0.077)
  }
  ventana(g, detalle, W / 2, 5.08, 0.177 * W, 1.563, 0x894b3c, 'visillo', 0.042, 4)
  puerta(g, detalle, 0.049 * W, 0.792, 2.718, c, 0x958c83, 0.048)
  if (detalle) {
    // Portón de plancha lisa: dos hojas, postigo recortado en la derecha y la
    // pintura más viva donde la repasaron.
    const x = 0.499 * W, b = 0.279 * W, z = 0.147, viva = CHAPA | 0x5f9fbe, junta = 0x3f5f6c
    const liso = (a0, a1, y0, y1, q, col) => panel((a0 + a1) / 2, (y0 + y1) / 2, z + q, a1 - a0, y1 - y0, col)
    liso(x - b / 2 + 0.03, x - 0.02, 0.16, 1.36, 0, viva)
    liso(x + 0.03, x + 0.62, 0.2, 2.02, 0.001, viva)
    liso(x - 0.01, x + 0.01, 0.13, 3.23, 0.005, junta)
    for (const a of [x + 0.02, x + 0.62]) liso(a - 0.007, a + 0.007, 0.18, 2.04, 0.006, junta)
    liso(x + 0.02, x + 0.62, 2.03, 2.045, 0.006, junta)
    for (const y of [1.37, 2.36]) liso(x - b / 2 + 0.02, x + b / 2 - 0.02, y, y + 0.009, 0.004, junta)
    for (const y of [0.42, 1.7]) box(x + 0.63, y, z + 0.012, 0.03, 0.12, 0.024, 0x55707b)
    box(x + 0.09, 1.08, z + 0.014, 0.06, 0.14, 0.02, 0x8b8f8c)
    for (let i = 0; i < 9; i++) {
      const a = x + b * (i / 9 - 0.5), h = 0.05 + 0.11 * ((i * 5) % 7) / 6
      g.quad([a, 0.13, z + 0.008], [a + b / 9, 0.13, z + 0.008], [a + b / 9, 0.13 + h * 0.6, z + 0.008], [a, 0.13 + h, z + 0.008], 0x7a5a44)
    }
    garabato(g, 0.84 * W, 0.961 * W, 1.112, 0x8e5750)
    panel(W * 0.516, 3.817, 0.028, 0.261, 0.134, 0x624736)
  }
}

function abarrotesSur(g, detalle) {
  const { W, H, box, panel, label } = g
  if (!detalle) {
    panel(0.338 * W, 1.961, 0.009, 0.676 * W, 2.379, 0xc79a81, 'cemento')
    revestir(g, 1.042, 0xb7a18e, 'piedra', 0.125, 0.015, 1.87)
    box(0.336 * W, 4.968, 0.31, 0.672 * W, 3.372, 0.662, 0xf3e9e1)
    for (const [x, b, d] of [
      [0.336, 0.677, 0.771],
      [0.837, 0.326, 0.186],
    ]) {
      box(x * W, H - 0.173, d / 2, b * W, 0.528, d, 0xc6977d)
      for (const s of lados)
        box(x * W, H - 0.146 + s * 0.267, d / 2, b * W, 0.069, d + 0.071, blanco)
    }
    for (let [x, b, d] of [
      [0.042, 0.052, 0.647],
      [0.399, 0.069, 0.647],
      [0.627, 0.051, 0.647],
      [0.965, 0.033, 0.021],
    ]) {
      box(x * W, 4.814, d, b * W, 2.688, 0.155, 0xc6967e)
      g.frame(x * W, 4.814, d + 0.084, b * W, 2.683, blanco, 0.058, 0.035)
    }
    panel(0.217 * W, 1.773, 0.057, 1.727, 2.43, 0x372828)
    panel(0.217 * W, 1.857, 0.073, 1.477, 2.139, 0xd3c19c, 'abarrotes')
    for (let i = 0; i < 3; i++)
      box(0.217 * W, 0.19 + 0.13 * i, 0.482 - i * 0.108, 1.645, 0.149, 0.211, 0xae9e90)
  } else {
    const x = W * 0.214
    box(x, 3.016, 0.205, 1.95, 0.254, 0.344, 0xe2d4ae)
    label('ABARROTES EN GRAL.', x, 3.021, 0.387, 1.904, 0.163, 0x35392e)
    panel(x - 0.718, 1.773, 0.084, 0.189, 2.211, 0xb02b2c, 'afiches')
    // Pizarra de refrescos perpendicular a la puerta.
    const a = 0.324 * W
    box(a, 0.75, 0.614, 0.087, 1.027, 0.844, 0xb1272b)
    for (const s of lados) {
      const hoja = g.plano(a, 0.614 - s * 0.426, a, 0.614 + s * 0.426)
      hoja.panel(0.426, 0.741, 0.056, 0.691, 0.707, 0x312e2e)
      for (let k = 0; k < 3; k++)
        hoja.label(['JUGO', 'DEL', 'VALLE'][k], 0.426, 0.935 - k * 0.182, 0.071, 0.589, 0.138, cal)
    }
    medidor(g, W * 0.62)
  }
  puerta(g, detalle, 0.487 * W, 1.239, 2.623, 0xa9553c, 0xc99984, 0.123)
  ventanaBaja(g, detalle, 0.832 * W, 1.892, 2.014, 1.355, pino)
  for (let [x, b, n, d] of [
    [0.218, 0.262, 5, 0.672],
    [0.51, 0.113, 2, 0.672],
    [0.814, 0.198, 4, 0.042],
  ]) {
    ventana(g, detalle, x * W, 5.118, b * W, 1.357, 0x8b4c35, 'visillo', d, n)
  }
}

// Casa granate de la esquina de San Felipe: una sola persiana a Potosí, zócalo
// de baldosa y los pisos altos volados, que siguen en `chaflanGranateSfeS`.
const remateRosaSur = medido(0, 3.8, (e) => {
  const rojo = 0xc27a74, coral = 0xbb6656, y0 = 6.46
  e.base(() => {
    e.caja(0, 3.8, y0, e.g.H, -0.4, 0.67, coral)
    e.trama(0, 3.8, 0.9, y0, rojo, 'cemento', 3, 3, 0.012)
    e.zocalo(0.95, 0x5d4038, 'baldosa', 0, 3.8, 0x6d544c)
    for (const s of [0.2, 1.9]) e.caja(s, s + 0.24, y0 - 0.3, y0, 0, 0.5, 0xe4ddd2)
    e.caja(0, 3.8, y0 - 0.03, y0, 0, 0.69, 0xe4ddd2)
  })
  e.persiana(1.15, 2.75, 2.75, 0xe6e4de)
  e.marco(1.15, 2.75, 0.1, 2.75, 0.1, 0xeae6de, 0.09)
  e.caja(0.95, 3, 3.08, 3.15, 0, 0.16, 0x9a5a4e)
  e.en(0.67, (m) => {
    m.ventana(0.35, 1.65, 7.35, 8.9, 0xf0ede6, { hojas: 2, tile: 'cortina' })
    m.marco(0.35, 1.65, 7.35, 8.9, 0.09, 0xf0ede6, 0.08, true)
  })
  e.fino(() => {
    e.caja(0.35, 0.72, 0.62, 1.15, 0, 0.05, 0xd8d5cc)
    e.tubo(0.3, 0.9, y0 - 0.1, 0xcfc6bb, 0.06)
    e.linea(0.3, 4.9, 3.8, 5.2, 0.025, 0x2a2624, 0.04)
  })
})

function verdeBallivian(g, detalle) {
  const { W, H, box, band, panel } = g
  if (!detalle) {
    revestir(g, 0.656, 0x877c6e)
    for (const y of [3.24, 6.68, H - 0.348]) band(y, 0.209, 0.284, 0xe6e3dc)
    for (let [x, b] of [
      [0.24, 0.466],
      [0.782, 0.431],
    ])
      box(x * W, 6.856, 0.116, b * W, 7.062, 0.265, 0x477b75)
  }
  for (let i = 0; i < 2; i++) {
    const y = i * 3.41 + 4.985
    for (let [x, b, d, n] of [
      [0.243, 0.342, 0.31, 7],
      [0.521, 0.088, 0.055, 2],
      [0.783, 0.317, 0.31, 6],
    ]) {
      ventana(g, detalle, W * x, y, b * W, 1.982, cal, 'cortina', d, n)
      if (detalle) for (const s of lados) panel(W * x, y + s * 0.319, d + 0.084, b * W, 0.044, cal)
    }
  }
  ventanaBaja(g, detalle, 0.258 * W, 2.387, 1.933, 1.24, cal)
  ventanaBaja(g, detalle, 0.736 * W, 1.766, 1.971, 1.296, cal)
  puerta(g, detalle, 0.517 * W, W * 0.164, 2.776, 0xb3472d, cal, 0.121)
  puerta(g, detalle, 0.917 * W, 1.05, 2.703, pino, cal, 0.105)
}

export const potosiBallivian = {
  tapiaBalconesSur,
  cuatroPortadasSur,
  aquaPotosiSur,
  terrazaPotosiSur,
  celestePotosiSur,
  abarrotesSur,
  remateRosaSur,
  verdeBallivian,
}
