import { banderola } from './localesCentro'
import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { puerta } from './octubreSurOficios'
import { azul, bronce, cartel, negro, pendon, rojo, sello, tienda } from './octubreCentroPiezas'

const ocre = 0xba855e,
  arena = 0xd7b990,
  verde = 0xadb940,
  dorado = 0xd8b269
export function letrasVerticales(g, t, x, y, d, b, h, c) {
  for (let i = 0; i < t.length; i++)
    g.label(t[i], x, y + h * (0.5 - (i + 0.5) / t.length), d, b, (0.837 * h) / t.length, c)
}
export function gafas(g, x, y, d, b, c = cal) {
  for (const s of lados) {
    g.ring(x + s * 0.224 * b, y, d, b * 0.175, b * 0.111, b * 0.023, c, 14)
    g.line(x + s * b * 0.398, y + 0.021 * b, x + s * 0.454 * b, y + 0.069 * b, d, 0.019 * b, c)
  }
  g.arch(x, y + 0.026 * b, d, 0.044 * b, 0.026 * b, 0.018 * b, c, null, 6, 0.013)
}

// El primer frente después de la vuelta de Bolívar ya es el hotel.
// Tres plantas de paños de bronce sobre una entreplanta corrida, con
// respiraderos entre las seis pilastras rematadas en punta.
function hidalgoSeis(g, detalle) {
  const { W, H, band, panel, box, label, line } = g
  const y0 = 5.866,
    paso = W / 3,
    h = (H - y0) / 3
  if (!detalle) {
    revestir(g, y0, 0xb99e85, 'baldosa', 0.113, 0.026, 2.729)
    band(5.922, 0.216, 1.013, 0xe7c399)
    band(6.108, 0.236, 0.655, arena)
    band(H - 0.106, 0.143, 0.422, ocre)
    band(0.438, 0.651, 0.042, 0x8a7d66)
  }
  for (let k = 0; k < 5; k++)
    vidrios(
      g,
      detalle,
      ((k + 0.5) * W) / 5,
      4.986,
      W * 0.188,
      1.377,
      0.053,
      0xb8a985,
      false,
      2,
      0xa68e6e,
    )
  for (let i = 0; i < 3; i++) {
    const eje = paso * (i + 0.782)
    if (!detalle) {
      for (const s of lados) {
        box(eje + s * 0.814, (y0 + H) / 2, 0.395, 0.153, H - y0 + 0.082, 0.848, ocre)
        line(eje + s * 0.876, H, eje, H + 0.389, 0.827, 0.148, ocre)
      }
      g.quad(
        [eje - 0.813, H - 0.023, 0.392],
        [eje + 0.813, H - 0.023, 0.392],
        [eje, H + 0.39, 0.392],
        [eje, H + 0.39, 0.392],
        0xddb58d,
      )
      box(paso * (i + 0.5), (y0 + H) / 2, 0.234, paso, H - y0, 0.529, 0xdbac83)
    }
    for (let j = 0; j < 3; j++) {
      const x = paso * (i + 0.282),
        y = y0 + (j + 0.523) * h
      const b = paso - 2.184
      vidrios(g, detalle, x, y, b, h * 0.423, 0.527, 0x8a7076, false, 3, 0x583c38)
      for (const s of lados) {
        const a = eje + s * 0.293
        if (!detalle) {
          panel(a, y, 0.523, 0.464, 0.987, 0x957454, 'espejo')
          box(x, y - h * 0.225, 0.549, b + 0.125, 0.105, 0.4, ocre)
        } else if (s === -1)
          for (let t = -2; t < 3; t++) panel(a, y + t * 0.176, 0.574, 0.454, 0.046, 0x967b61)
      }
      if (!detalle) {
        box(x, y + h * 0.227, 0.573, b + 0.146, 0.113, 0.389, ocre)
        box(eje, y - 0.556, 0.539, 1.49, 0.115, 0.396, ocre)
      }
    }
  }
  tienda(g, detalle, W * 0.087, W * 0.139, 3.666, 'cristal', 0x594f42, 0xb99a68)
  tienda(g, detalle, W * 0.277, W * 0.173, 2.946, 'cortinaMetal', 0xe1ded6, 0x907a53)
  tienda(g, detalle, W * 0.481, W * 0.176, 2.941, 'optica', 0xb4a293, rojo)
  tienda(g, detalle, W * 0.688, W * 0.177, 2.963, 'optica', 0xe4dfc6, azul)
  tienda(g, detalle, W * 0.891, W * 0.157, 2.862, 'cortinaMetal', verde, cal)
  cartel(g, detalle, "CRISTHIAN'S", W * 0.277, 3.287, W * 0.177, 0.472, cal, 0x6e4a2c, 0.241, 0.212)
  cartel(g, detalle, 'VIRTUAL ÓPTICA', W * 0.481, 3.337, W * 0.197, 0.487, negro, cal, 0.337, 0.226)
  cartel(
    g,
    detalle,
    'ZONA CELL   VIVA',
    W * 0.891,
    3.441,
    W * 0.18,
    0.823,
    verde,
    cal,
    0.284,
    0.246,
  )
  if (detalle) {
    panel(W * 0.087, 3.32, 0.204, W * 0.141, 0.704, negro)
    for (const [i, t] of ['HOTEL', 'HIDALGO'].entries())
      label(t, W * 0.087, 3.474 - 0.302 * i, 0.221, 1.447, 0.21, dorado)
    for (const s of lados)
      for (let j = -1; j <= 1; j++)
        panel(W * (0.087 + 0.059 * s) + j * 0.038, 1.615, 0.198, 0.024, 2.647, dorado)
    pendon(g, W * 0.171, 3.964, 'HOTEL HIDALGO', 'agua', 2.317)
    panel(W * 0.277, 0.464, 0.194, W * 0.163, 0.526, rojo)
    g.arch(W * 0.277, 2.167, 0.193, 0.915, -0.333, 0.199, dorado, null, 13, 0.009)
    label('SPORT', W * 0.277, 1.783, 0.213, 1.187, 0.262, negro)
    panel(W * 0.481, 2.853, 0.206, W * 0.17, 0.255, negro)
    label('VIRTUAL  OPTICA', W * 0.481, 2.855, 0.218, W * 0.163, 0.127, 0xdb6631)
    panel(W * 0.688, 3.562, 0.223, W * 0.217, 1.064, 0x193979)
    gafas(g, W * 0.688, 3.722, 0.235, 0.998, 0xf5e091)
    label('NUEVA VISIÓN', W * 0.688, 3.287, 0.239, W * 0.181, 0.263, cal)
    sello(g, W * 0.891, 1.822, 0.185, 0.773, cal)
    label('VIVA', W * 0.891, 1.848, 0.212, 1.267, 0.279, verde)
  }
}
function brantSeis(g, detalle) {
  const { W, H, band, panel, label } = g
  if (!detalle) {
    band(0.578, 0.944, 0.017, 0xb34536)
    band(H - 0.104, 0.171, 0.177, 0xa98766)
    band(4.029, 0.127, 0.098, 0xc4a68c)
  }
  tienda(g, detalle, W * 0.124, W * 0.164, 2.602, 'cortinaMetal', 0xe2d6c1, cal)
  tienda(g, detalle, W * 0.38, W * 0.221, 2.749, 'cortinaMetal', 0xca9171, rojo)
  tienda(g, detalle, W * 0.652, W * 0.163, 2.836, 'cortinaMetal', 0x4d8954, 0xd4a039)
  puerta(g, detalle, W * 0.873, W * 0.153, 2.814, 0x703a33, 0xb8a182, 0.074)
  cartel(g, detalle, 'BRANT', W * 0.648, 3.502, W * 0.263, 1.062, rojo, 0xe9ba52, 0.312)
  if (detalle) {
    panel(W * 0.356, 3.521, 0.242, W * 0.307, 0.999, 0x50839d)
    gafas(g, W * 0.348, 3.519, 0.258, 1.952, negro)
    for (const [x, nombre] of [
      [0.026, 'LOGOS'],
      [0.236, 'GAFAS'],
      [0.522, 'MUNDO'],
    ]) {
      panel(W * x, 1.802, 0.185, 0.504, 2.342, rojo)
      letrasVerticales(g, nombre, W * x, 1.791, 0.196, 0.369, 2.232, cal)
    }
    panel(W * 0.124, 1.809, 0.188, W * 0.088, 1.841, 0x75a754)
    for (let j = 0; j < 2; j++) panel(W * 0.38, 0.743 + j * 0.741, 0.182, W * 0.214, 0.21, 0xb14d36)
    label('BRANT', W * 0.652, 1.712, 0.183, W * 0.157, 0.391, 0xd2dab4)
    label('SPORT', W * 0.682, 1.274, 0.186, 0.726, 0.202, negro)
    for (const a of [0.56, 0.767]) {
      panel(a * W, 1.584, 0.198, 0.627, 2.72, 0x608ca8)
      letrasVerticales(g, 'DEPORTES', a * W, 1.585, 0.213, 0.285, 2.205, negro)
    }
  }
}

// Azulejo crema en los antepechos y franjas verdes continuas. La hilera
// de banderines azules pertenece sólo al primer piso.
export function houston(g, detalle) {
  const { W, H, band, box, panel, flag } = g,
    azulejo = 0x36796d,
    alto = (H - 3.899) / 3
  if (!detalle) {
    revestir(g, 3.871, 0x78946e, 'baldosa', 0.121, 0.019, 2.612)
    band(3.708, 0.231, 0.868, azulejo)
    band(3.984, 0.202, 0.329, 0xf2d6a9)
    band(H - 0.148, 0.281, 0.372, azulejo)
  }
  for (let j = 0; j < 3; j++) {
    const y = 3.897 + alto * j
    if (!detalle) {
      band(y + alto * 0.814, 0.575, 0.261, azulejo)
      band(y + alto * 0.281, 0.109, 0.216, azulejo)
      for (let k = 0; k < 4; k++)
        panel(((k + 0.5) * W) / 4, y + 0.468, 0.038, W / 4, 0.878, 0xf2daa6, 'azulejos')
    }
    for (let k = 0; k < 3; k++) {
      const x = (W * (k + 0.5)) / 3
      vidrios(
        g,
        detalle,
        x,
        y + alto * 0.506,
        W * 0.286,
        alto * 0.418,
        0.069,
        j ? 0xddcebb : 0xb0aba0,
        !!j,
        5,
        0xa09883,
      )
      if (detalle && j === 0) {
        const t = g.plano(x - W * 0.12, 0.108, x + W * 0.119, 0.108)
        t.line(0, 5.997, t.W, 5.86, 0.031, 0.018, hierro)
        for (let i = 0; i < 4; i++) {
          const a = (t.W * (i + 0.5)) / 4,
            h = 5.829 - 0.042 * i
          for (const s of lados)
            t.line(
              a + s * 0.05,
              h + 0.039 * s,
              a + 0.191 + s * 0.05,
              h - 0.193 + 0.034 * s,
              0.042,
              0.111,
              s === 1 ? cal : azul,
            )
        }
      }
    }
  }
  tienda(g, detalle, W * 0.09, W * 0.138, 2.881, 'cortinaMetal', 0xe8e2d6, 0xb1a797)
  tienda(g, detalle, W * 0.266, W * 0.154, 2.936, 'madera', 0xcdab86, cal, cal)
  tienda(g, detalle, W * 0.481, W * 0.185, 2.855, 'cortinaMetal', 0xe8e2d6, 0xb1a797)
  puerta(g, detalle, W * 0.912, W * 0.116, 3.175, 0x894932, bronce, 0.096)
  cartel(
    g,
    detalle,
    'FARMACIAS Ximena',
    W * 0.52,
    3.373,
    W * 0.325,
    0.542,
    0x4696aa,
    0x9c2940,
    0.29,
    0.25,
  )
  if (!detalle) {
    panel(W * 0.714, 1.952, 0.062, W * 0.181, 2.029, 0xe6e3d9, 'cortinaMetal')
    box(W * 0.714, 0.872, 0.162, W * 0.209, 0.145, 0.379, 0xeeddc7)
    return
  }
  for (const u of [0.176, 0.357]) {
    panel(W * u, 1.887, 0.173, 0.345, 1.864, cal)
    letrasVerticales(g, 'PELUQUERÍA', W * u, 1.877, 0.181, 0.235, 1.728, azul)
  }
  for (const x of [W * 0.169, W * 0.498, W * 0.808]) {
    box(x, 5.233, 0.738, 0.046, 0.049, 1.411, bronce)
    flag(x, 5.212, 1.411, -0.433, 0.972, [0x19335f, 0x233e78, cal])
  }
  const x = W * 0.727
  banderola(g, x, 6.133, 'HOTEL', 'vino', true, 1.529, 0.66)
  pendon(g, x, 4.796, 'HOUSTON', 'vino', 2.147, 0.281)
  pendon(g, x, 4.003, 'FARMACIA', 'blanco', 1.91, 0.547)
}

function moralesSeis(g, detalle) {
  const { W, H, band, panel, label, box } = g,
    alto = (H - 3.588) / 3
  if (!detalle) {
    revestir(g, 3.429, 0xb87f6c, 'baldosa', 0.113, 0.023, 1.554)
    band(3.547, 0.154, 0.496, 0xd5a47f)
    band(H - 0.173, 0.225, 0.449, 0xcd8f61)
  }
  for (let j = 0; j < 3; j++) {
    const y = 3.658 + j * alto
    if (!detalle) {
      for (let i = 0; i < 4; i++)
        panel((W * (i + 0.5)) / 4, y + 0.491, 0.035, W / 4, 0.801, 0xcd986f, 'ladrillo')
      band(y + 0.956, 0.093, 0.243, 0xb28a6b)
    }
    for (const u of [0.271, 0.734]) {
      const x = W * u
      vidrios(g, detalle, x, y + 1.903, W * 0.409, 1.831, 0.069, 0xc7b9ae, true, 6, 0x883e30)
      if (detalle)
        for (let k = 0; k <= 6; k++)
          box(x + W * 0.409 * (k / 6 - 0.5), y + 1.903, 0.134, 0.066, 1.868, 0.087, 0x893f32)
    }
  }
  tienda(g, detalle, W * 0.23, W * 0.303, 2.824, 'cortinaMetal', 0xa95342, 0x8c4c3d)
  tienda(g, detalle, W * 0.482, W * 0.144, 2.819, 'cortinaMetal', 0x92493d, 0x8c4c3d)
  puerta(g, detalle, W * 0.914, W * 0.127, 2.771, 0x9a5734, 0x8b694e, 0.075)
  cartel(
    g,
    detalle,
    'ELECTRÓNICA MORALES',
    W * 0.5,
    3.202,
    W * 0.356,
    0.411,
    0xe5d6bc,
    0x923932,
    0.235,
    0.223,
  )
  if (!detalle) {
    panel(W * 0.69, 1.812, 0.073, W * 0.199, 2.322, 0xb48e76, 'repuestos')
    g.frame(W * 0.69, 1.812, 0.184, W * 0.199, 2.322, bronce, 0.049, 0.12)
  } else {
    panel(W * 0.691, 2.704, 0.193, 1.297, 0.281, 0xbc966c)
    label('ELECTRÓNICA', W * 0.691, 2.704, 0.211, 1.193, 0.15, negro)
    panel(W * 0.824, 1.548, 0.053, 0.541, 1.713, 0xc0aca3, 'afiches')
    for (const [x, t, c] of [
      [0.177, 'AIWA', rojo],
      [0.253, 'SONY', negro],
      [0.723, 'CROWN', 0x7d3e32],
      [0.805, 'PHILIPS', 0x335676],
    ]) {
      panel(W * x, 3.202, 0.241, W * 0.078, 0.375, c)
      label(t, W * x, 3.202, 0.26, W * 0.071, 0.138, cal)
    }
    for (const [x, t] of [
      [0.394, 'TÉCNICO'],
      [0.568, 'REPARACIÓN'],
    ]) {
      panel(x * W, 2.015, 0.219, 0.401, 1.982, azul)
      letrasVerticales(g, t, x * W, 2.015, 0.231, 0.227, 1.814, cal)
    }
    pendon(g, W * 0.965, 4.959, 'CRISTAL', 'blanco', 1.629)
  }
}

export const edificiosHidalgo = { hidalgoSeis, brantSeis, moralesSeis }
