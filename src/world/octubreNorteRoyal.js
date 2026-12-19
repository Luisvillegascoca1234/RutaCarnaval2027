import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'
import {
  cal,
  rojo,
  gris,
  hierro,
  oscuro,
  lados,
  vidrios,
  revestir,
  puertaVieja,
  fronton,
} from './octubreNortePiezas'

const cedro = 0x6c412b,
  ocre = 0xe2a04b,
  grana = 0xa44a34

// Construcción de adobe a continuación del gabinete dental, dos hojas
// iguales de madera rayada por debajo de una cornisa muy estrecha.
function adobeRoyal(g, detalle) {
  const { W, H, p, box, panel, band } = g
  if (!detalle) {
    band(H - 0.061, 0.136, 0.284, gris)
    revestir(g, 0.533, 0xd2c5b0)
    if (p.plano) band(H - 1.111, 0.104, 0.145, 0xe5d4ae)
  }
  if (p.plano) {
    puertaVieja(g, detalle, W * 0.259, 1.413, 2.619, 0x774427)
    if (!detalle) {
      panel(W * 0.721, 1.417, 0.048, 1.56, 2.576, 0x473a2d)
      panel(W * 0.721, 1.441, 0.052, 1.28, 2.492, 0xbda6a0, 'ropa')
      box(W * 0.721, 2.783, 0.137, 1.747, 0.199, 0.431, 0x716556)
      fronton(g, W * 0.721, 2.863, 1.656, 0.421, 0xd2b584, 0.355)
    }
    return
  }
  for (const f of [0.349, 0.793]) puertaVieja(g, detalle, W * f, 1.114, 2.34, 0x996241)
  if (detalle) {
    box(W * 0.601, 1.727, 0.13, 0.362, 0.444, 0.178, gris)
    panel(W * 0.601, 1.73, 0.224, 0.303, 0.378, hierro)
    box(W * 0.601, 2.687, 0.132, 0.037, 1.94, 0.041, gris)
    g.label('ALTO', W * 0.121, 1.521, 0.033, 0.645, 0.244, 0x6f5c4c)
  }
}

function royalNorte(g, detalle) {
  const { W, H, panel, box, band, label } = g
  const x = W / 2
  if (!detalle) {
    revestir(g, 3.657, 0xbb5a48, 'azulejos')
    box(x, 7.297, 0.282, W, 7.353, 0.621, ocre)
    for (const y of [4.221, 4.616, 7.567, 7.963]) band(y, 0.147, 0.664, grana)
    box(x, 7.159, 0.607, W * 0.363, 7.05, 0.785, 0xb56748)
    band(H - 0.095, 0.144, 0.938, 0x944131)
    band(H - 0.207, 0.118, 0.926, cal)
    fronton(g, x, H - 0.198, W * 0.421, 0.575, grana, 1.28)
    for (const s of lados) {
      box(x + s * W * 0.184, 7.404, 0.765, 0.172, 7.447, 0.816, grana)
      box(x + s * W * 0.223, 7.234, 0.48, 0.222, 7.344, 0.513, 0xd98745)
    }
  }
  for (let j = 0; j < 2; j++)
    for (const s of [-1, 0, 1]) {
      const a = x + s * W * 0.336,
        b = s === 0 ? W * 0.293 : W * 0.252,
        h = s === 0 ? 2.533 : 1.84
      const d = s === 0 ? 1.035 : 0.707,
        y = 5.935 + j * 3.421
      vidrios(g, detalle, a, y, b, h, d, 0xb99c8c, true, 4, oscuro)
      if (!detalle) box(a, y - h / 2 - 0.084, d, b + 0.184, 0.139, 0.193, s === 0 ? grana : cal)
      else g.frame(a, y, d + 0.032, b, h, cedro, 0.061, 0.094)
    }
  for (let i = 0; i < 4; i++) {
    const x = (W * (i + 0.5)) / 4,
      b = W * 0.214
    if (i === 1) puertaVieja(g, detalle, x, b * 0.787, 2.97, 0xa26d3a, 0.051)
    if (!detalle) {
      if (i !== 1)
        panel(
          x,
          1.599,
          0.054,
          b,
          2.725,
          i === 3 ? 0x897f6b : 0xbaaca0,
          i === 2 ? 'cortinaMetal' : 'abarrotes',
        )
      panel(x, 3.221, 0.063, b, 0.438, 0x644831, 'cristal')
      box(x, 0.162, 0.147, b + 0.242, 0.149, 0.467, 0x975b46)
    } else {
      if (i === 0) rejas(g, x, 1.587, 0.198, b, 2.592, 0x81755b)
      for (const s of lados) panel(x + s * b * 0.48, 1.794, 0.112, 0.082, 3.155, 0x8c6a39)
      panel(x - b * 0.544, 2.212, 0.127, 0.233, 0.86, 0xd9dbce, 'afiches')
    }
  }
  if (detalle) banderola(g, W - 0.336, 3.544, 'LIBRERÍA JHOANA', 'blanco', false, 1.416)
  // El carro azul está cerrado en las panorámicas de agosto de 2015.
  const a = W * 0.257
  if (!detalle) {
    box(a, 1.12, 0.748, 1.992, 1.946, 1.019, 0x225997)
    box(a, 2.178, 0.757, 2.148, 0.124, 1.201, 0x203355)
    for (const s of lados) g.ring(a + s * 0.65, 0.313, 1.246, 0.166, 0.16, 0.072, hierro)
  } else {
    panel(a, 1.647, 1.269, 1.954, 1.037, 0x30759c)
    panel(a, 1.463, 1.279, 1.069, 0.636, 0xd7ae88, 'gastronomia')
    label('Mega Snack', a - 0.247, 2.012, 1.301, 1.119, 0.148, 0xf8ca79)
    label('ROYAL', a, 1.783, 1.31, 1.32, 0.267, rojo)
    box(a, 1.133, 1.302, 2.046, 0.064, 0.084, gris)
    for (let i = 0; i < 15; i++) panel(a + (i - 7) * 0.127, 0.65, 1.272, 0.024, 0.831, 0x214e7a)
  }
}

function koryThica(g, detalle) {
  const { W, H, box, panel, band, label } = g
  if (!detalle) {
    band(1.422, 2.333, 0.028, 0xb44f40)
    band(0.39, 0.521, 0.117, 0x866b4f)
    band(0.607, 0.105, 0.161, 0xd7bd90)
    band(H - 0.107, 0.181, 0.347, 0x936048)
    // Cubierta de piezas semicilíndricas en el faldón a la calle.
    for (let i = 0; i < W / 0.213; i++)
      box(
        0.102 + i * 0.213,
        H + 0.736,
        -1.761,
        0.096,
        0.113,
        4.454,
        i % 4 === 2 ? 0xc38e6b : 0xb17e5d,
        -0.407,
      )
  }
  for (const f of [0.228, 0.598, 0.901]) {
    const a = W * f
    if (!detalle) {
      box(a, 1.397, 0.112, 1.031, 2.473, 0.102, 0x33646c)
      box(a, 0.15, 0.149, 1.183, 0.089, 0.334, gris)
    } else {
      for (let j = 0; j < 7; j++) panel(a + (j - 3) * 0.134, 1.392, 0.178, 0.017, 2.419, 0x224648)
      box(a + 0.328, 1.281, 0.192, 0.071, 0.26, 0.057, 0xaa977a)
    }
  }
  if (!detalle) return
  const x = W * 0.618
  for (const s of lados) panel(x + s * 1.654, 3.418, 0.053, 0.071, 0.949, grana)
  panel(x, 3.916, 0.046, 3.362, 0.094, grana)
  label('ALOJAMIENTO', x, 3.619, 0.064, 2.879, 0.264, grana)
  label('KORY THICA', x, 3.244, 0.063, 2.477, 0.284, grana)
  for (const f of [0.103, 0.386, 0.769]) {
    const a = W * f
    for (let k = 0; k < 4; k++)
      panel(a + (k - 1.5) * 0.265, 1.418 + g.r() * 0.353, 0.039, 0.269, 0.593, 0xdfc1ac, 'afiches')
  }
}

function zocaloKory(g, detalle) {
  const { W, H, p, panel, box, band } = g
  if (!detalle) {
    revestir(g, 1.016, 0xcbb290)
    band(H - 0.136, 0.129, 0.257, 0xd7c5a3)
    band(H - 1.123, 0.124, 0.202, 0xb2a28b)
  }
  if (p.porton) {
    puertaVieja(g, detalle, W * 0.165, 1.106, 2.313, 0xb4977a)
    if (!detalle) {
      panel(W * 0.731, 1.478, 0.048, W * 0.377, 2.692, 0xbfad96, 'cochera')
      box(W * 0.409, H + 0.335, -3.642, W * 0.77, 1.299, 5.341, 0xf7e8d4)
      box(W * 0.418, H + 1.148, -3.593, W * 0.826, 0.175, 5.812, 0x735d50, -0.172)
    } else {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < W / 0.641; j++) {
          const x = (j + 0.45 + (i % 2) * 0.39) * 0.64
          if (
            x > W - 0.22 ||
            Math.abs(x - W * 0.165) < 0.812 ||
            Math.abs(x - W * 0.731) < W * 0.195 + 0.281
          )
            continue
          panel(x, 0.26 + i * 0.294, 0.024, 0.612, 0.276, 0xb6a392)
        }
    }
    return
  }
  for (const f of [0.258, 0.752]) puertaVieja(g, detalle, W * f, 0.973, 2.373, cedro)
  if (!detalle) {
    for (const [f, b, h, c, tile] of [
      [0.108, 1.742, 2.588, 0x68594a, 'cristal'],
      [0.405, 1.871, 2.568, 0x70423a, 'cortinaMetal'],
      [0.92, 2.734, 3.249, 0xa54844, 'cochera'],
    ]) {
      panel(W * f, 0.153 + h / 2, 0.094, b, h, c, tile)
      g.frame(W * f, 0.153 + h / 2, 0.133, b, h, 0xb09e86, 0.134, 0.171)
    }
    panel(W * 0.62, 2.08, 0.073, 1.362, 0.937, 0x483226)
    box(W * 0.108, 3.133, 0.237, 1.826, 0.626, 0.373, 0x827966)
  } else {
    rejas(g, W * 0.62, 2.08, 0.161, 1.362, 0.933, gris)
    g.label('INTERNET', W * 0.108, 3.109, 0.438, 1.473, 0.211, 0xf7dbc6)
    box(W * 0.344, 2.613, 0.113, 0.053, 4.963, 0.059, gris)
    box(W * 0.344, 1.744, 0.135, 0.454, 0.534, 0.189, 0x756650)
    panel(W * 0.344, 1.74, 0.241, 0.381, 0.44, 0x343132)
    banderola(g, W * 0.417, 4.013, 'Coca Cola', 'rojo', false, 1.014)
  }
}

function outletRoyal(g, detalle) {
  const { W, H, panel, box, band, label, quad } = g
  const rosa = 0xb66354
  if (!detalle) {
    revestir(g, 3.714, 0xd6c1a3, 'azulejos')
    band(3.542, 0.266, 0.966, cal)
    band(H - 0.147, 0.282, 0.926, rosa)
    band(H - 0.019, 0.09, 1, cal)
    for (let i = 0; i < 4; i++)
      box(
        (W * i) / 3 + (i === 0 ? 0.149 : i === 3 ? -0.149 : 0),
        5.244,
        0.664,
        0.271,
        3.406,
        0.471,
        rosa,
      )
  }
  for (let i = 0; i < 3; i++) {
    const a = (W * (i + 0.5)) / 3,
      b = W * 0.296,
      d = i === 2 ? 0.746 : 0.081
    ventana(g, detalle, a, 5.287, b * 0.799, 1.746, cal, 'visillo', d, 4)
    if (!detalle) {
      box(a, H + 0.086, 0.475, b * 0.554, 0.278, 0.927, rosa)
      box(a, H + 0.259, 0.488, b * 0.571, 0.073, 0.934, cal)
      box(a, 4.003, 0.686, b + 0.277, 0.649, 0.286, rosa)
      if (i !== 2) {
        const x = a + b * 0.511
        quad(
          [x - 0.91, 4.298, 0.838],
          [x - 0.56, 4.584, 0.838],
          [x, 4.584, 0.838],
          [x, 4.298, 0.838],
          rosa,
        )
      }
    } else if (i < 2)
      for (let j = 0; j < 3; j++) box(a, 4.36 + j * 0.187, 0.818, b, 0.046, 0.047, cal)
  }
  puertaVieja(g, detalle, W * 0.65, W * 0.101, 3.022, grana, 0.073)
  puertaVieja(g, detalle, W * 0.872, W * 0.217, 3.078, grana, 0.072)
  for (const i of [0, 1]) {
    const x = W * (0.157 + i * 0.257),
      b = W * 0.198
    if (!detalle) {
      panel(x, 1.626, 0.098, b, 2.982, 0x908074, i ? 'ropa' : 'afiches')
      panel(x, 2.674, 0.121, b, i ? 0.438 : 0.883, 0x8e4735, 'cortinaMetal')
    } else {
      for (const f of lados) panel(x + f * b * 0.471, 1.553, 0.136, 0.044, 2.825, hierro)
      if (i === 0) {
        panel(x, 5.037, 0.884, b, 1.584, 0xe1d5a6, 'ropa')
        label('LOTERÍA', x, 5.599, 0.899, b * 0.85, 0.262, cal)
        continue
      }
      const paleta = [0xe9272b, 0xb1e533, 0xf8bc2d, 0xec252e]
      for (const [row, t] of ['OUTLET', 'MODA'].entries())
        for (const [k, c] of [...t].entries())
          label(
            c,
            x + (k - t.length * 0.5 + 0.5) * 0.284,
            1.99 - 0.621 * row,
            0.202,
            0.277,
            0.362,
            paleta[k % 4],
          )
    }
  }
}

export const casasRoyal = { adobeRoyal, royalNorte, koryThica, zocaloKory, outletRoyal }
