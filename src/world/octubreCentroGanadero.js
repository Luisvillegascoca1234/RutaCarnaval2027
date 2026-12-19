import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { cal, cajero, hierro, lados, revestir } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import {
  azul,
  bronce,
  cartel,
  marfil,
  negro,
  pendon,
  rojo,
  sello,
  tienda,
} from './octubreCentroPiezas'

function reguerinSeis(g, detalle) {
  const { W, H, band, box, label, panel } = g
  if (!detalle) {
    band(0.361, 0.501, 0.054, 0x8a755f)
    band(H - 0.168, 0.17, 0.149, 0xd5d0be)
    panel(W * 0.202, 1.752, 0.026, W * 0.388, 2.304, 0x91b754)
    panel(W * 0.203, 2.464, 0.047, W * 0.385, 1.613, cal)
  }
  for (const u of [0.248, 0.751])
    ventana(g, detalle, W * u, 5.433, W * 0.19, 1.267, bronce, 'cristal', 0.037, 3)
  tienda(g, detalle, W * 0.559, W * 0.229, 2.565, 'celulares', 0xe5dac8, hierro)
  puerta(g, detalle, W * 0.847, W * 0.189, 2.789, nogal, nogal, 0.067)
  cartel(g, detalle, 'CÁDERS', W * 0.582, 3.234, W * 0.358, 1.079, 0x6691a1, cal, 0.146, 0.321)
  if (detalle) {
    sello(g, W * 0.092, 2.174, 0.082, 0.34, 0x473977)
    label('PUNTO', W * 0.092, 2.174, 0.1, 0.606, 0.137, cal)
    label('VIVA', W * 0.269, 2.495, 0.093, 1.163, 0.302, 0x83a344)
    label('TELEFONÍA', W * 0.579, 3.616, 0.177, 1.571, 0.143, negro)
    medidor(g, W * 0.379)
    box(W - 0.192, 3.292, 0.265, 0.124, 1.175, 0.12, 0x8b734a)
  }
}

function ventanaAltaSeis(g, detalle) {
  const { W, H, band, panel, box } = g
  if (!detalle) {
    revestir(g, 3.591, 0xa0483b, 'cemento', 0.13, 0.017, 4.62)
    band(H - 0.182, 0.167, 0.239, cal)
    band(H - 0.353, 0.112, 0.166, 0xd3bc9a)
    band(3.756, 0.136, 0.144, 0xc6bca6)
  }
  for (let i = 0; i < 5; i++) {
    const x = (W * (i + 0.5)) / 5,
      b = W * 0.109
    ventana(
      g,
      detalle,
      x,
      5.408,
      b,
      2.579,
      marfil,
      i === 1 || i === 3 ? 'cortina' : 'visillo',
      0.049,
      3,
    )
    if (detalle) for (const s of lados) panel(x, 5.432 + s * 0.396, 0.156, b * 0.397, 0.054, marfil)
  }
  for (const u of [0.116, 0.299])
    tienda(g, detalle, W * u, W * 0.118, 2.776, 'cristal', 0xd2cbc1, marfil, cal)
  puerta(g, detalle, W * 0.472, 1.172, 2.652, 0x8b6541, nogal, 0.051)
  tienda(g, detalle, W * 0.679, W * 0.112, 2.678, 'cortinaMetal', 0x807e6a, marfil)
  tienda(g, detalle, W * 0.877, W * 0.136, 2.691, 'celulares', 0xc8b995, bronce)
  if (detalle) {
    for (let j = 0; j < 9; j++) panel(W * 0.68, 0.338 + 0.25 * j, 0.24, W * 0.113, 0.017, marfil)
    for (let j = 0; j < 5; j++) panel(W * (0.634 + 0.022 * j), 1.438, 0.253, 0.024, 2.496, marfil)
    pendon(g, W * 0.056, 4.792, 'FARMACIA', 'blanco', 2.106)
    g.lamp(W * 0.382, 3.544, 0.144)
    box(W * 0.822, 1.316, 0.196, 0.436, 2.317, 0.212, 0x3d2d27)
    panel(W * 0.822, 1.306, 0.309, 0.405, 2.255, 0xd3c5b5, 'afiches')
  }
}

function casaVerdeSeis(g, detalle) {
  const { W, H, band, panel, box } = g,
    verde = 0x426854
  if (!detalle) {
    band(H - 0.117, 0.137, 0.226, cal)
    band(H - 0.369, 0.199, 0.18, 0xc4b791)
    band(3.627, 0.114, 0.105, cal)
    revestir(g, 0.649, 0x99876b, 'piedra')
  }
  for (const f of [0.277, 0.761]) {
    const x = W * f
    ventana(g, detalle, x, 5.138, 1.251, 2.362, verde, 'visillo')
    if (!detalle) box(x, 3.816, 0.316, 2.456, 0.174, 0.712, cal)
    else {
      for (let i = 0; i < 3; i++) {
        const y = 4.062 + 0.279 * i
        box(x, y, 0.628, 2.317, 0.047, 0.041, verde)
        for (const s of lados) box(x + s * 1.131, y, 0.337, 0.043, 0.046, 0.6, verde)
      }
      for (const s of lados) box(x + s * 0.943, 4.276, 0.618, 0.036, 0.814, 0.035, verde)
    }
  }
  tienda(g, detalle, W * 0.248, 1.877, 2.947, 'cristal', 0xe0e6ed, cal)
  puerta(g, detalle, W * 0.751, W * 0.288, 3.228, 0xa16c3e, nogal, 0.071)
  if (detalle) {
    for (const u of [0.081, 0.492]) {
      const x = W * u
      panel(x, 1.242, 0.049, 1.098, 0.942, 0xbfb7a2, 'madera')
      g.frame(x, 1.243, 0.11, 1.137, 0.949, 0x77705e, 0.046, 0.058)
    }
    for (let i = 0; i < 6; i++) box(W * 0.392 + i * 0.045, 1.517, 0.139, 0.019, 2.637, 0.036, cal)
    g.lamp(W * 0.096, 3.647, 0.079)
    medidor(g, W * 0.575)
  }
}

function bancoGanaderoSeis(g, detalle) {
  const { W, H, band, box, panel } = g,
    verde = 0x146939
  const a = W * 0.435
  if (!detalle) {
    band(H - 0.147, 0.211, 0.249, cal)
    band(H - 0.362, 0.121, 0.189, 0xe4d9c4)
    band(3.472, 0.153, 0.129, cal)
    band(0.278, 0.339, 0.107, 0x7f735e)
  }
  for (const f of [0.239, 0.676]) {
    ventana(g, detalle, W * f, 5.086, 1.204, 2.176, 0x496550, 'visillo')
    if (!detalle) box(W * f, 3.761, 0.398, 2.423, 0.159, 0.818, cal)
  }
  for (const s of [-1, 0, 1]) {
    const x = a + W * 0.268 * s,
      b = W * (s ? 0.274 : 0.151)
    tienda(g, detalle, x, b, 2.863, s ? 'verde' : 'cristal', 0xeee9e4, cal)
    cartel(g, detalle, 'BANCO GANADERO', x, 3.116, b, 0.431, verde, cal, 0.293, 0.142)
    if (!detalle) box(x, 0.241, 0.172, b, 0.175, 0.491, s ? verde : 0x8f8579)
    else if (s) {
      for (let i = 1; i < 7; i++) panel(x + b * (i / 7 - 0.5), 1.625, 0.196, 0.018, 2.612, 0x34473c)
      for (let j = 0; j < 3; j++)
        g.arch(x, 0.513, 0.217, b * 0.491, 0.869 + j * 0.409, 0.027, 0x30493d, null, 14, 0)
    }
  }
  const x = W * 0.922
  cartel(g, detalle, 'BANCO GANADERO', x, 3.122, W * 0.138, 0.464, verde, cal, 0.362, 0.139)
  cartel(g, detalle, 'BANCO GANADERO', a, 4.349, W * 0.766, 0.939, verde, cal, 0.876, 0.393)
  if (!detalle) {
    box(a, 4.349, 0.422, W * 0.745, 0.927, 0.602, verde)
    panel(x, 1.541, 0.052, W * 0.143, 2.784, 0x858a83)
  } else {
    for (const s of lados) box(a + s * W * 0.229, 4.898, 0.277, 0.059, 1.097, 0.074, hierro)
    for (let j = 0; j < 3; j++)
      g.line(W * 0.064 + j * 0.079, 4.197, W * 0.094 + j * 0.079, 4.518, 0.911, 0.069, 0x8fbc59)
    cajero(g, x, 1.327, W * 0.112, 0.145, verde)
    pendon(g, x, 3.778, '24 H', 'verde', 0.812, 0.079)
    g.lamp(W * 0.842, 4.177, 0.123)
  }
}

function balaustradaSeis(g, detalle) {
  const { W, H, band, box, panel, label, round } = g,
    piedra = 0xc8bdae
  if (!detalle) {
    band(0.413, 0.579, 0.123, 0x97867c)
    band(H - 0.086, 0.162, 0.769, 0xb1a589)
    band(H - 0.316, 0.174, 0.229, piedra)
    band(3.942, 0.143, 0.198, cal)
    band(4.68, 0.145, 0.348, piedra)
    for (let j = 0; j < 7; j++) panel(W / 2, 0.446 + j * 0.479, 0.028, W, 0.017, 0x9f9180)
    panel(W * 0.875, 1.969, 0.044, W * 0.25, 3.519, 0xe3c091, 'azulejos')
  }
  for (const [u, v] of [
    [0.21, 0.111],
    [0.346, 0.11],
    [0.491, 0.112],
    [0.723, 0.068],
    [0.922, 0.066],
  ]) {
    const x = W * u,
      b = W * v
    ventana(g, detalle, x, 5.769, b, 2.027, bronce, 'visillo', 0.042, b > 1 ? 3 : 2)
    if (!detalle) {
      box(x, 4.261, 0.061, b + 0.168, 0.698, 0.071, 0x5b4a38)
      box(x, 3.962, 0.146, b + 0.31, 0.136, 0.357, piedra)
    } else {
      const n = Math.round(b / 0.231)
      for (let j = 0; j < n; j++) {
        const a = x + b * ((j + 0.5) / n - 0.5)
        round(a, 4.016, 4.169, 0.228, 0.059, piedra, 0.101, 6)
        round(a, 4.169, 4.294, 0.228, 0.101, piedra, 0.048, 6)
        round(a, 4.294, 4.624, 0.228, 0.048, piedra, 0.069, 6)
      }
    }
  }
  for (const u of [0.052, 0.143]) puerta(g, detalle, W * u, 1.04, 2.956, 0x55372b, nogal, 0.071)
  tienda(g, detalle, W * 0.273, W * 0.126, 2.917, 'gastronomia', 0xaa8569, nogal)
  tienda(g, detalle, W * 0.412, W * 0.112, 2.538, 'cristal', 0x94755e, bronce)
  tienda(g, detalle, W * 0.609, W * 0.132, 2.628, 'cortinaMetal', 0xafa592, bronce)
  puerta(g, detalle, W * 0.713, W * 0.071, 2.659, 0xe0e1d7, cal, 0.068)
  tienda(g, detalle, W * 0.888, W * 0.146, 2.982, 'gastronomia', 0xe7d2aa, nogal)
  cartel(g, detalle, 'Coquito', W * 0.647, 3.291, W * 0.213, 0.591, 0x26558e, cal)
  cartel(g, detalle, 'POLLOS SOCAVÓN', W * 0.877, 3.333, W * 0.219, 0.714, 0x243648, 0xf8df7b)
  if (detalle) {
    for (const s of lados)
      for (let j = 0; j < 5; j++)
        box(W * (0.5 + s * 0.475) + j * 0.047, 5.965, 0.13, 0.034, 2.479, 0.039, piedra)
    for (let i = 0; i < 19; i++)
      box((W * (i + 0.5)) / 19, H - 0.177, 0.361, 0.093, 0.113, 0.706, 0x9d8c73)
    label('LIBRERÍA Y PAPELERÍA', W * 0.65, 2.881, 0.166, W * 0.196, 0.107, azul)
    for (const [i, n] of ['MADISON', 'TOP', 'MILCAR'].entries()) {
      panel(W * 0.505, 1.852 - i * 0.313, 0.081, 0.879, 0.241, i === 1 ? azul : rojo)
      label(n, W * 0.505, 1.853 - i * 0.313, 0.092, 0.804, 0.124, cal)
    }
    banderola(g, W * 0.347, 3.156, 'COLA', 'rojo', false, 0.606)
    g.lamp(W * 0.474, 3.833, 0.179)
    sello(g, W * 0.35, 2.824, 0.077, 0.102, negro)
  }
}

export const ganaderoOctubre = {
  reguerinSeis,
  ventanaAltaSeis,
  casaVerdeSeis,
  bancoGanaderoSeis,
  balaustradaSeis,
}
