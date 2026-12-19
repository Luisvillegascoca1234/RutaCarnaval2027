import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  rojo,
  gris,
  piedra,
  pino,
  hierro,
  vino,
  lados,
  revestir,
  puertaVieja,
  fronton,
  vidrios,
} from './octubreNortePiezas'

const bronce = 0x8a6b50,
  aluminio = 0x5b6267

// La galería corre de una pilastra de cerámica salmón a la pared del
// colegio. Cada antepecho lleva una cinta de piedra curvada en planta.
function galeriaPollo(g, detalle, b, y, h) {
  const { quad, box } = g,
    n = 9
  const pt = (j, i, off = 0) => [
    (j * b) / n,
    i,
    0.332 + 0.827 * Math.sin(((j * Math.PI) / n) * 0.62) + off,
  ]
  for (let j = 0; j < n; j++) {
    const [x, , d] = pt(j, 0),
      [u, , v] = pt(j + 1, 0)
    const cara = g.plano(x, d, u, v)
    if (!detalle) {
      quad(pt(j, y), pt(j + 1, y), pt(j + 1, y + 0.785), pt(j, y + 0.785), blanco)
      quad(pt(j, y), [x, y, 0], [u, y, 0], pt(j + 1, y), 0xbda38a)
      quad(pt(j, y + 0.785), [x, y + 0.785, 0], [u, y + 0.785, 0], pt(j + 1, y + 0.785), 0xbba994)
      cara.panel(
        cara.W / 2,
        y + 0.773 + (h - 0.748) / 2,
        -0.046,
        cara.W + 0.009,
        h - 0.753,
        bronce,
        'visillo',
      )
    } else {
      if (j >= 1 && j < n - 1)
        cara.panel(cara.W * 0.5, y + 0.348, 0.011, cara.W, 0.207, 0xe2cdb1, 'piedra')
      box(x, y + 0.79 + (h - 0.79) / 2, d - 0.014, 0.053, h - 0.773, 0.064, aluminio)
      cara.panel(cara.W / 2, y + h - 0.351, -0.013, cara.W, 0.031, hierro)
    }
  }
  if (!detalle) box(0.067, y + h / 2, 0.179, 0.134, h, 0.369, cal)
}

function polleria(g, detalle, x) {
  const { W, box, panel, label, ring, quad } = g
  const ancho = W * 0.595,
    puerta = W * 0.756
  puertaVieja(g, detalle, puerta, W * 0.249, 2.913, 0x995830, 0.081, 4)
  if (!detalle) {
    revestir(g, 3.814, 0xcf8d70, 'azulejos')
    for (const s of lados) {
      panel(x + s * 1.791, 1.693, 0.081, 1.71, 1.402, 0x70463a, 'cristal')
      panel(x + s * 1.791, 1.474, 0.105, 1.684, 0.927, 0xa83c29, 'gastronomia')
      box(x + s * 1.791, 2.521, 0.312, 1.763, 0.072, 0.634, 0x756358, -0.297)
    }
    panel(x, 1.367, 0.053, 1.331, 2.478, 0x33221e)
    box(x, 2.512, 0.287, 1.467, 0.072, 0.57, 0x756358, -0.297)
    box(x, 3.416, 0.472, ancho, 1.256, 0.167, 0xa6221f)
    box(x, 2.772, 0.267, ancho, 0.097, 0.67, cal)
    g.arch(puerta, 3.098, 0.239, 1.519, 0.369, 0.131, vino, 0x573d30, 16)
  } else {
    g.frame(x, 1.362, 0.173, 1.366, 2.443, 0x884736)
    box(x + 0.929, 1.145, 0.284, 0.654, 2.018, 0.106, rojo)
    panel(x + 0.936, 1.157, 0.341, 0.606, 1.865, cal, 'gastronomia')
    for (const s of lados) {
      const a = x + s * ancho * 0.371
      ring(a, 3.497, 0.602, 0.001, 0.002, 0.431, cal)
      ring(a - 0.031 * s, 3.533, 0.613, 0.003, 0.004, 0.042, hierro)
      quad(
        [a - 0.352 * s, 3.562, 0.614],
        [a - 0.541 * s, 3.431, 0.614],
        [a - 0.266 * s, 3.414, 0.614],
        [a - 0.265 * s, 3.436, 0.614],
        0xd8aa37,
      )
      for (let i = -1; i <= 1; i++)
        ring(a + i * 0.088, 3.937 - 0.027 * i * i, 0.621, 0.006, 0.01, 0.081, 0xd94632)
      box(x + s * ancho * 0.45, 3.339, 0.236, 0.065, 1.37, 0.504, blanco)
      for (let j = -1; j <= 1; j++)
        box(x + s * 1.79 + j * 0.73, 2.574, 0.314, 0.032, 0.025, 0.639, blanco, -0.291)
    }
    label('Don', x - 0.115, 3.679, 0.577, 1.737, 0.421, 0xffce60)
    label('Pollo', x + 0.119, 3.161, 0.581, 2.331, 0.475, 0xffd76a)
    box(W - 0.22, 3.09, 0.501, 0.072, 0.055, 1.056, hierro)
    for (const s of lados) {
      const a = W - 0.233,
        disco = g.plano(a, 0.765 - s * 0.419, a, 0.765 + s * 0.419)
      disco.ring(0.419, 2.786, 0.035, 0.006, 0.007, 0.437, rojo, 24)
      disco.ring(0.419, 2.786, 0.044, 0.388, 0.388, 0.036, cal, 24)
      disco.label('POLLO', 0.419, 2.786, 0.072, 0.616, 0.145, cal)
    }
  }
}

function donPolloNorte(g, detalle) {
  const { W, H, panel, box, line, quad } = g
  const b = W * 0.473,
    m = W * 0.557,
    ancho = W * 0.176,
    alto = (H - 6.693) / 5
  polleria(g, detalle, W * 0.325)
  if (!detalle) {
    box(W / 2, 4.115, 0.26, W, 0.405, 0.561, cal)
    for (let i = 0; i < 13; i++)
      panel(((i + 0.5) * W) / 13, 4.113, 0.561, W / 13, 0.272, 0xddd3c6, 'piedra')
    box(W - 0.39, H / 2 + 2.107, 0.231, 0.765, H - 4.177, 0.467, blanco)
    box(m, (6.649 + H) / 2, 0.504, ancho, H - 6.649, 1.087, 0xc17a5e)
    box(W * 0.552, H + 0.13, 0.488, W * 0.61, 0.204, 1.114, cal)
    for (const s of lados) {
      const a = W * (0.55 + s * 0.295)
      quad(
        [a, H + 0.156, 1.061],
        [W * 0.55, H + 1.12, 1.061],
        [W * 0.55, H + 1.12, -0.691],
        [a, H + 0.156, -0.691],
        0xb19471,
      )
      line(a, H + 0.139, W * 0.55, H + 1.129, 1.067, 0.188, cal)
      line(W * 0.55, H + 0.934, W * (0.55 + s * 0.106), H + 0.193, 1.079, 0.091, blanco)
    }
  } else {
    for (let j = 0; j < 39; j++)
      panel(W - 0.357, 4.637 + j * 0.465, 0.508, 0.301, 0.452, 0xd0b69b, 'piedra')
    for (let j = 0; j < 6; j++) panel(W * (0.182 + 0.111 * j), 3.89, 0.603, 0.102, 0.038, 0xebcb7d)
  }
  vidrios(g, detalle, W * 0.326, 5.485, W * 0.647, 2.541, 0.263, 0x8e8776, false, 7, aluminio)
  for (let j = 0; j < 5; j++) {
    const y = 6.693 + j * alto
    galeriaPollo(g, detalle, b, y, alto)
    if (!detalle) {
      panel(m, y + alto / 2, 1.061, ancho, alto, 0xeea884, 'azulejos')
      panel(m, y + alto * 0.52, 1.079, 0.41, alto * 0.647, 0x46312c, 'cristal')
    } else g.frame(m, y + alto * 0.52, 1.099, 0.419, alto * 0.65, 0xa96c54, 0.026, 0.034)
  }
  const n = 6,
    gal = H - 4.207
  for (let i = 0; i < n; i++)
    vidrios(
      g,
      detalle,
      W * 0.793,
      4.207 + (gal * (i + 0.5)) / n,
      W * 0.274,
      gal / n,
      0.25,
      0xb5a38a,
      false,
      4,
      aluminio,
    )
  if (detalle) {
    const lado = g.plano(0, -13.4, 0, 0)
    for (const y of [5.51, 8.64, 11.761, 14.92, 18.17, 21.322]) {
      lado.panel(6.7, y - 1.317, 0.043, 13.4, 0.044, 0xc4b5af)
      for (const x of [2.08, 6.53, 8.03])
        ventana(lado, true, x, y, 1.078, 1.568, cal, 'cristal', 0.112)
      for (const x of [2.08, 6.53, 8.03]) lado.panel(x, y, 0.123, 1.079, 1.563, 0xa09b92, 'cristal')
    }
  }
}

// Las dos cajas de vidrio de la academia son salientes distintos. La
// cinta azul de la escalera ocupa el canal estrecho que queda en medio.
function mafaldaNorte(g, detalle) {
  const { W, H, box, panel, label, plano } = g
  const h = (H - 3.318) / 4,
    oro = 0xc4a057
  if (!detalle) {
    revestir(g, 3.348, 0xaf6352, 'azulejos', 0.14, 0.015, 1.3)
    panel(W * 0.476, 1.724, 0.04, W * 0.57, 3.131, 0x302922)
    panel(W * 0.857, 1.857, 0.072, W * 0.162, 2.167, 0x987465, 'visillo')
    panel(W * 0.105, 1.882, 0.041, 1.582, 2.383, 0xd8a8b0)
    box(W * 0.51, 3.154, 0.319, W * 0.571, 0.156, 0.733, cal)
    for (const s of lados) box(W * (0.501 + s * 0.116), 1.665, 0.143, 0.116, 3.101, 0.259, 0xbbb09a)
  } else {
    label('MAFALDA', W * 0.103, 2.715, 0.069, 1.383, 0.241, 0x5d3841)
    panel(W * 0.105, 1.754, 0.076, 1.45, 1.489, 0xe4b1bd, 'libros')
    for (const s of lados) {
      rejas(g, W * (0.479 + s * 0.212), 1.687, 0.129, W * 0.135, 2.959, oro)
      g.grille(W * (0.479 + s * 0.209), 1.482, 0.144, W * 0.126, 2.3, 0.461, oro)
    }
    rejas(g, W * 0.477, 2.749, 0.158, W * 0.374, 0.371, oro)
    panel(W * 0.636, 1.129, 0.153, 0.814, 1.432, blanco, 'afiches')
  }
  for (const s of lados) {
    const a = W * (0.5 + s * 0.299),
      b = W * 0.393
    for (let j = 0; j < 4; j++) {
      const y = 3.318 + j * h
      const frente = plano(a - b * 0.387, 1.038, a + b * 0.387, 1.038)
      const caras = [
        plano(a - b / 2, 0.074, a - b * 0.387, 1.038),
        frente,
        plano(a + b * 0.387, 1.038, a + b / 2, 0.074),
      ]
      for (const t of caras) {
        vidrios(
          t,
          detalle,
          t.W / 2,
          y + h * 0.617,
          t.W,
          h * 0.784,
          -0.061,
          0x7e6546,
          true,
          t === frente ? 5 : 1,
          hierro,
        )
        if (!detalle) {
          t.band(y + 0.125, 0.247, 0.153, 0xc96755, -0.131)
          t.band(y + 0.491, 0.484, 0.136, cal, -0.123)
        } else t.panel(t.W * 0.5, y + 0.454, 0.042, t.W, 0.028, 0x9f928d)
      }
      if (!detalle) {
        box(a, y + 0.13, 0.404, b - 0.194, 0.245, 0.778, 0xc96755)
        box(a, y + 0.477, 0.411, b - 0.201, 0.476, 0.829, cal)
        if (j === 3) box(a, H + 0.101, 0.511, b, 0.196, 1.07, cal)
      }
    }
    if (detalle) g.railing(a, H + 0.171, 0.97, b, 0.573, 0x693d32)
  }
  const a = W * 0.5
  for (const t of [
    plano(a - 0.984, 0.05, a - 0.455, 1.089),
    plano(a - 0.455, 1.089, a + 0.441, 1.089),
    plano(a + 0.441, 1.089, a + 0.981, 0.055),
  ]) {
    for (let i = 0; i < 6; i++)
      vidrios(
        t,
        detalle,
        t.W / 2,
        3.393 + ((H - 3.393) * (i + 0.5)) / 6,
        t.W,
        (H - 3.393) / 6,
        0.027,
        0xa6d3e5,
        false,
        1,
        aluminio,
      )
    if (!detalle) t.band(H + 0.172, 0.276, 0.078, blanco)
  }
}

function noEstacionar(g, x, y, d, r) {
  g.panel(x, y, d, r * 2.07, r * 2.13, cal)
  g.ring(x, y, d + 0.013, r * 0.86, r * 0.86, r * 0.117, rojo, 24)
  g.label('E', x, y, d + 0.024, r * 1.02, r * 1.33, hierro)
  g.line(x - r * 0.669, y + r * 0.69, x + r * 0.692, y - r * 0.69, d + 0.033, 0.078, rojo)
}

function garajeEspana(g, detalle) {
  const { W, H, box, panel, label, band } = g
  if (!detalle) {
    revestir(g, 0.815, 0x84705d, 'piedra')
    band(0.818, 0.162, 0.056, 0x6f5744)
    band(H - 0.228, 0.375, 0.43, 0xded2b8)
    band(H - 0.06, 0.15, 0.508, 0xa9a297)
    box(W * 0.615, 2.122, 0.068, 0.205, 4.091, 0.134, 0xac593f)
    box(W * 0.107, 3.513, 0.145, W * 0.214, 1.204, 0.291, 0xac5c40)
    panel(W * 0.11, 1.56, 0.062, 2.575, 2.863, 0xf3eee2)
    for (const a of [W * 0.528, W * 0.801]) {
      panel(a, 1.31, 0.072, 1.288, 2.376, blanco, 'metal')
      box(a, 0.186, 0.123, 1.329, 0.169, 0.281, gris)
    }
    panel(W * 0.54, 1.185, 0.117, 0.524, 2.011, 0x32312a)
    panel(W * 0.24, 2.039, 0.038, 1.718, 0.183, 0x7d928a)
    panel(W * 0.354, 1.713, 0.039, 1.55, 0.182, 0x8e998b)
    panel(W * 0.8, 3.775, 0.047, 0.936, 0.496, 0xd5d6c2, 'cristal')
    panel(W * 0.935, 1.281, 0.032, 1.238, 0.585, 0x946559, 'afiches')
  } else {
    label('GARAJE', W * 0.11, 2.476, 0.122, 1.145, 0.237, hierro)
    noEstacionar(g, W * 0.11, 1.916, 0.126, 0.446)
    label('24 Hrs.', W * 0.11, 1.255, 0.114, 1.208, 0.208, hierro)
    label('No estacionar', W * 0.11, 0.933, 0.117, 1.433, 0.169, hierro)
    for (const a of [0.477, 0.649]) g.lamp(W * a, 3.475, 0.175)
    for (let i = 0; i < 7; i++)
      g.line(
        W * 0.316 + 0.148 * i,
        1.262 + 0.11 * Math.sin(i),
        W * 0.33 + 0.139 * i,
        1.112 + 0.251 * Math.cos(i),
        0.07,
        0.046,
        0x593c39,
      )
    g.frame(W * 0.8, 3.775, 0.157, 0.981, 0.516, blanco, 0.078, 0.139)
    box(W * 0.644, 1.986, 0.139, 0.281, 0.427, 0.187, aluminio)
    g.label('15', W * 0.7, 0.394, 0.059, 0.361, 0.198, blanco)
  }
}

function silpancho(g, detalle) {
  const { W, H, box, panel, label } = g
  const a = W * 0.307,
    d = -1.471
  if (!detalle) {
    box(W / 2, 1.718, -1.227, W, 3.435, 2.454, 0xb6a18d)
    revestir(g, 1.424, 0xb09a82, 'piedra')
    box(W / 2, 3.435, 0.097, W, 0.098, 0.253, piedra)
    box(W / 2, H / 2, d - 5.097, W, H, 7.228, 0xe9ce93)
    box(a, 5.813, d - 1.318, W * 0.535, 5.012, 2.636, 0xf3dfa9)
    box(a, 5.949, d + 0.197, W * 0.539, 0.157, 0.506, cal)
    for (const y of [8.219, 8.363]) box(a, y, d + 0.102, W * 0.544, 0.13, 0.452, cal)
    for (const x of [W * 0.135, W * 0.64, W * 0.835]) {
      const ancho = x < W * 0.4 ? 2.841 : x > W * 0.7 ? 2.799 : 1.16
      panel(x, 1.51, 0.084, ancho, 2.758, 0x704136, 'porton')
      g.frame(x, 1.516, 0.128, ancho, 2.761, 0x61382e, 0.068)
    }
    box(W * 0.145, 4.035, 0.136, 3.96, 1.093, 0.19, rojo)
    panel(W * 0.224, 4.047, 0.236, 1.871, 1.016, 0xf2d646)
  } else {
    noEstacionar(g, W * 0.833, 2.251, 0.133, 0.394)
    label('Coca Cola', W * 0.064, 4.089, 0.261, 1.625, 0.338, cal)
    label('CASA DEL', W * 0.222, 4.248, 0.257, 1.577, 0.239, 0x2f3c64)
    label('SILPANCHO', W * 0.222, 3.86, 0.257, 1.643, 0.231, 0x2f3c64)
    box(W * 0.32, 0.83, 0.084, 0.451, 0.722, 0.087, 0xdfd4b4)
  }
  for (const i of [-1, 0, 1]) {
    ventana(g, detalle, a + i * W * 0.108, 4.661, 0.598, 2.242, 0x86533c, 'cristal', d + 0.042, 1)
    if (detalle) rejas(g, a + i * W * 0.108, 4.661, d + 0.141, 0.576, 2.212, 0x694737)
  }
  ventana(g, detalle, W * 0.756, 5.115, W * 0.253, 1.421, 0x7e5341, 'visillo', d - 1.447, 4)
}

// Dos viviendas contiguas del mismo color mantienen las rayas del
// revoque a la misma cota. Las volutas quedan delante del vidrio.
function frontonesRosa(g, detalle) {
  const { W, H, band, panel, box, frame, ring } = g
  const dos = H > 6,
    a = W * 0.218
  if (!detalle) {
    revestir(g, 0.426, 0xb29886)
    band(0.423, 0.123, 0.089, 0xcbb590)
    band(4.441, 0.119, 0.239, cal)
    band(H - 0.083, 0.129, 0.194, cal)
    if (!dos)
      for (const s of lados)
        box(W / 2 + s * (W / 2 - 0.115), 4.892, 0.082, 0.229, 0.813, 0.176, cal)
  } else {
    for (let y = 0.956; y < H - 0.243; y += 0.481) panel(W / 2, y, 0.031, W, 0.017, 0xe5b2ab)
    if (!dos) {
      for (let i = 0; i < 2; i++)
        panel(W * (i ? 0.531 : 0.099), 1.313, 0.038, 2.013, 0.396, 0xba8a8a, 'afiches')
    }
  }
  for (const x of dos ? [W * 0.658] : [W * 0.285, W * 0.792]) {
    ventana(g, detalle, x, 1.992, 1.415, 2.373, 0x64402d, 'visillo', 0.04, 3)
    if (!detalle) {
      frame(x, 2.032, 0.179, 1.563, 2.652, cal, 0.111, 0.176)
      fronton(g, x, 3.516, 1.931, 0.433, cal, 0.202)
      for (const s of lados) box(x + s * 0.84, 0.619, 0.068, 0.123, 0.399, 0.13, blanco)
    } else {
      rejas(g, x, 2.007, 0.182, 1.431, 2.412, hierro)
      for (let j = -1; j <= 1; j++) {
        const a = x + j * 0.432
        for (let k = 0; k < 4; k++) {
          const y = 1.119 + k * 0.592
          ring(a, y, 0.198, 0.193, 0.256, 0.034, 0x51493a, 14)
          ring(a - 0.053, y + 0.111, 0.203, 0.093, 0.1, 0.023, 0x93754e, 10)
        }
      }
    }
  }
  if (!dos) return
  puertaVieja(g, detalle, a, 2.506, 2.777, pino, 0.091, 2)
  if (!detalle) {
    g.arch(a, 2.926, 0.203, 1.252, 0.239, 0.117, cal, pino, 18)
    for (const s of lados) box(a + s * 1.327, 1.546, 0.116, 0.127, 2.825, 0.224, blanco)
    fronton(g, a, 4.473, 3.443, 0.914, cal, 0.728)
    g.quad(
      [a - 1.474, 4.511, 0.745],
      [a + 1.474, 4.511, 0.745],
      [a, 5.227, 0.745],
      [a, 5.227, 0.745],
      g.p.color,
    )
    box(a, 4.441, 0.32, 3.518, 0.156, 0.816, cal)
  } else {
    g.lamp(0.294, 3.193, 0.233)
    box(a + 1.739, 2.032, 0.121, 0.276, 0.38, 0.169, aluminio)
  }
  for (const x of [a, W * 0.661]) {
    ventana(g, detalle, x, 6.379, 1.717, 1.478, pino, 'visillo', 0.067, 3)
    if (!detalle) {
      g.frame(x, 6.379, 0.195, 1.826, 1.607, cal, 0.119, 0.189)
      fronton(g, x, 7.407, 2.076, 0.342, cal, 0.23)
    }
  }
}

export const villarroelOriente = {
  donPolloNorte,
  mafaldaNorte,
  garajeEspana,
  silpancho,
  frontonesRosa,
}
