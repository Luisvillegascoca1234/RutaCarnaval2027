import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  gris,
  hierro,
  oscuro,
  vino,
  rojo,
  lados,
  revestir,
  puertaVieja,
  vidrios,
} from './octubreNortePiezas'

const nogal = 0x65432e,
  azul = 0x20518b

function portonEspiga(g, detalle, x, b, h, d = 0.073) {
  const { box, panel, line } = g
  if (!detalle) {
    panel(x, h / 2 + 0.125, d, b, h, 0xc6884f, 'madera')
    g.frame(x, h / 2 + 0.143, d + 0.057, b, h, 0x73513b, 0.074, 0.096)
    panel(x, h + 0.362, d, b, 0.416, 0x8b725f, 'cristal')
  } else {
    for (let k = 0; k <= 6; k++)
      panel(x + b * (k / 6 - 0.5), h + 0.368, d + 0.051, 0.04, 0.403, hierro)
    box(x, h * 0.5 + 0.134, d + 0.029, 0.049, h, 0.047, nogal)
    for (const s of lados)
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 8; i++) {
          const a = x + (s * b * j) / 8,
            m = x + (s * b * (j + 1)) / 8
          const y = 0.204 + ((h - 0.366) * i) / 8
          const cambio = (u) => (u % 2 ? 1 : -1) * 0.142
          line(
            a,
            y + cambio(j),
            m,
            y + cambio(j + 1),
            d + 0.017,
            0.041,
            i % 2 ? 0xb0763c : 0xd49253,
          )
        }
  }
}

// Baldosas de dos tonos. Las tres franjas de azulejo delimitan los
// vanos sin cambiar al color del revestimiento de las medianeras.
function terracotaRoyal(g, detalle) {
  const { W, H, panel, band } = g
  if (!detalle) {
    revestir(g, H, 0xce8956, 'azulejos')
    for (const [y, h] of [
      [0.379, 0.517],
      [1.897, 0.069],
      [3.229, 0.389],
      [4.473, 0.069],
      [H - 0.122, 0.243],
    ])
      band(y, h, 0.036, 0x823c25)
    panel(W * 0.126, 1.603, 0.043, W * 0.132, 2.881, 0xdabe9f, 'cristal')
    panel(W * 0.126, 0.508, 0.068, W * 0.129, 0.735, 0xaea293)
    for (const f of [0.286, 0.859]) {
      panel(W * f, 2.478, 0.066, W * 0.127, 1.197, 0x654834, 'cristal')
      g.frame(W * f, 2.478, 0.105, W * 0.127, 1.193, 0x863e28, 0.084, 0.084)
    }
  } else {
    for (const f of [0.286, 0.859]) rejas(g, W * f, 2.478, 0.164, W * 0.127, 1.193, gris)
    panel(W * 0.126, 1.742, 0.09, 0.044, 2.772, cal)
    panel(W * 0.126, 2.23, 0.098, W * 0.13, 0.039, cal)
    for (const f of [0.03, 0.204, 0.419, 0.493, 0.626, 0.761, 0.962])
      panel(W * f, 1.715, 0.044, 0.093, 2.819, vino)
  }
  puertaVieja(g, detalle, W * 0.459, 1.01, 2.85, nogal, 0.058)
  puertaVieja(g, detalle, W * 0.697, 1.607, 2.847, 0x8f6539, 0.058, 4)
}

// Vivienda dividida por la pintura de las dos mitades, con puerta
// compartida. El paño siguiente ha perdido buena parte del revoque.
function adobeRoyalEste(g, detalle) {
  const { W, H, p, box, panel, band, quad, r } = g
  if (!p.desgaste) {
    if (!detalle) {
      panel(W * 0.758, 2.398, 0.017, W * 0.491, 4.447, 0xc26b52, 'estuco')
      panel(W * 0.758, 1.345, 0.022, W * 0.49, 2.103, 0xde7c4d)
      band(0.328, 0.469, 0.082, 0x86715a)
      band(0.619, 0.114, 0.163, cal)
      band(H - 0.094, 0.148, 0.331, 0x907252)
      g.flag(W * 0.553, H + 0.461, 0.066, 1.322, 0.684, [0xbe3428, 0xf9c22e, 0x387044])
      box(W * 0.553, H + 0.22, 0.06, 0.035, 1.548, 0.031, hierro)
    } else {
      g.label('Wanda', W * 0.631, 1.875, 0.041, 1.182, 0.226, oscuro)
      g.label('I love', W * 0.662, 1.604, 0.041, 1.186, 0.2, oscuro)
      for (const f of [0.341, 0.607]) {
        box(W * f, 1.23, 0.073, 0.462, 0.652, 0.136, gris)
        g.grille(W * f, 1.23, 0.15, 0.44, 0.616, 0.23, hierro)
      }
    }
    for (const f of [0.181, 0.494, 0.803])
      puertaVieja(g, detalle, W * f, 1.239, 2.946, 0x493127, 0.065)
    return
  }

  if (!detalle) {
    band(0.387, 0.543, 0.056, 0x96785a)
    band(H - 1.272, 0.157, 0.136, 0xc1aa8b)
    band(H - 0.088, 0.128, 0.267, 0x8f7561)
    panel(W / 2, 3.927, 0.018, W, 1.739, 0x85ada0, 'estuco')
    box(W * 0.494, H + 0.193, -0.478, W * 0.246, 0.52, 1.102, 0xb4a68c)
  } else {
    const cols = 24,
      filas = 16
    for (let i = 0; i < cols; i++) {
      const a = (i * W) / cols
      const top = 3.5 + 0.41 * Math.sin(i * 0.659) + 0.77 * r(),
        bot = 0.37 + 2.137 * r()
      for (let j = 0; j < filas; j++) {
        const y = 0.737 + j * 0.229
        if (y > top || (y < bot && i < 11)) continue
        if (y < 1.4 + 0.771 * r() && i >= 11 && i <= 16) continue
        const b = a + (j % 2 ? 0.073 : 0),
          d = 0.043
        const c = [0xb89a70, 0xc9a782, 0xa88662, 0xbb996b][Math.floor(r() * 4)]
        quad(
          [b, y, d],
          [b + W / cols - 0.013, y + 0.017, d],
          [b + W / cols - 0.021, y + 0.204, d],
          [b + 0.007, y + 0.201, d],
          c,
        )
      }
    }
  }
  for (const f of [0.172, 0.47, 0.759]) {
    const x = W * f,
      b = f === 0.47 ? 0.887 : 1.251
    if (!detalle) {
      panel(x, 1.49, 0.085, b, 2.72, 0x80664d, 'madera')
      g.frame(x, 1.514, 0.132, b, 2.746, 0x757067, 0.081, 0.161)
    } else {
      for (let j = -3; j <= 3; j++) {
        const a = x + j * b * 0.128,
          h = 1.687 + 0.709 * r()
        panel(a, h / 2 + 0.282, 0.111, b * 0.113, h, j % 2 ? 0x655f54 : 0x696364)
        panel(a, 2.261, 0.121, 0.073, 0.566 * r(), 0x854f36)
      }
    }
  }
}

function ladrilloJauzel(g, detalle) {
  const { W, H, band, panel, box } = g
  const alto = H > 9
  if (!alto) {
    if (!detalle) {
      revestir(g, 2.293, 0x9a5e3d, 'azulejos')
      band(3.866, 0.221, 0.4, 0xb76b56)
      band(H - 0.366, 0.686, 0.513, 0xb6695c)
      band(H, 0.087, 0.589, cal)
      box(W / 2, 5.819, 0.217, W, 3.823, 0.442, 0xeac295)
    }
    for (const f of [0.31, 0.769]) {
      ventana(g, detalle, W * f, 6.127, W * 0.303, 1.438, nogal, 'visillo', 0.474, 4)
      if (detalle) g.grille(W * f, 6.127, 0.662, W * 0.303, 1.423, 0.412, gris)
    }
    puertaVieja(g, detalle, W * 0.341, W * 0.49, 2.846, 0xa65935, 0.091, 3)
    puertaVieja(g, detalle, W * 0.812, W * 0.147, 2.887, 0x834327, 0.094)
    if (!detalle)
      for (const [f, b] of [
        [0.345, 0.402],
        [0.81, 0.149],
      ])
        panel(W * f, 3.301, 0.097, W * b, 0.464, 0x917659, 'cristal')
    return
  }
  portonEspiga(g, detalle, W * 0.638, W * 0.532, 2.785)
  puertaVieja(g, detalle, W * 0.145, 0.979, 2.983, 0xb08d54)
  if (!detalle) {
    revestir(g, H, 0xd98c61, 'ladrillo')
    for (const y of [3.644, 6.882, 10.185]) {
      box(W / 2, y, 0.3, W, 0.935, 0.652, 0xa96744)
      panel(W / 2, y, 0.642, W, 0.846, 0xce885e, 'ladrillo')
      box(W / 2, y - 0.452, 0.293, W, 0.143, 0.708, 0xb1a493)
    }
    band(H - 0.077, 0.141, 0.74, 0x825740)
    for (const f of [0.28, 0.31]) {
      box(W * f, 2.054, 0.119, 0.179, 3.973, 0.204, gris)
      box(W * f, 2.232, 0.234, 0.285, 0.476, 0.163, 0x413d36)
    }
  }
  for (const y of [5.208, 8.564]) {
    const a = W - 0.562
    vidrios(g, detalle, a / 2, y, a, 2.358, 0.669, 0xc2aea3, true, 6, hierro)
    const t = g.plano(a, 0.672, W, 0.106)
    vidrios(t, detalle, t.W / 2, y, t.W, 2.358, 0.024, 0x989380, true, 1, hierro)
  }
}

function importLiraNorte(g, detalle) {
  const { W, H, p, panel, band, label, box, quad, r } = g
  const vuelta = !p.ochava && p.calle !== '6 DE OCTUBRE'
  if (!detalle) {
    band(0.394, 0.562, 0.054, 0x9d9381)
    band(0.713, 0.098, 0.118, 0xb2a188)
    band(3.773, 0.142, 0.183, 0x695044)
    band(H - 0.207, 0.113, 0.131, 0xbaa78d)
    band(H - 0.082, 0.162, 0.245, 0x765341)
  } else {
    // Descascamientos puntuales de la cal y del cemento sobre el adobe.
    for (let i = 0; i < Math.round(13 * W); i++) {
      const x = W * r(),
        y = 0.769 + 2.698 * r(),
        a = r() * 0.143
      quad(
        [x - a, y, 0.027],
        [x + a * 0.083, y - 0.57 * a, 0.027],
        [x + a * 0.956, y + 0.489 * a, 0.027],
        [x - a * 0.864, y + a, 0.027],
        r() < 0.327 ? 0xb5a999 : 0xc4b6a1,
      )
    }
  }
  if (p.ochava) {
    puertaVieja(g, detalle, W / 2, 1.495, 2.599, 0x573626)
    if (detalle) {
      for (const s of lados)
        panel(W / 2 + s * 0.323, 1.828, 0.152, 0.478, 0.433, 0xeee0df, 'afiches')
      label('ORURO', W * 0.144, 1.435, 0.053, 0.99, 0.231, hierro)
    }
    return
  }
  for (const f of vuelta ? [0.743] : [0.223, 0.774]) {
    const a = W * f
    ventana(g, detalle, a, 1.999, 1.306, 1.392, 0x6e533d, 'cristal', 0.067, 3)
    if (detalle)
      for (let j = 0; j < 6; j++) box(a, 1.438 + 0.231 * j, 0.18, 1.411, 0.029, 0.071, 0x3b3831)
  }
  if (!detalle) return
  if (vuelta) {
    const x = W * 0.4,
      b = Math.min(4.672, W * 0.609)
    box(x, 4.528, 0.166, b, 1.19, 0.245, azul)
    panel(x, 4.858, 0.296, b - 0.064, 0.541, cal)
    panel(x - b * 0.409, 4.865, 0.306, 0.32, 0.362, azul)
    g.line(x - b * 0.409 - 0.162, 4.697, x - b * 0.409 + 0.165, 5.036, 0.32, 0.041, cal)
    label('IMPRENTA OFFSET', x, 4.854, 0.322, b * 0.525, 0.245, azul)
    for (const [i, c] of [...'COLOR'].entries())
      label(
        c,
        x + b * 0.292 + i * 0.182,
        4.859,
        0.329,
        0.168,
        0.253,
        [0xd69b39, rojo, 0x275f4d, rojo, 0xd69b39][i],
      )
    label('JAUZEL Ltda.', x + b * 0.178, 4.314, 0.318, b * 0.591, 0.256, cal)
    box(W * 0.187, 4.738, 0.264, 0.048, 1.896, 0.044, hierro)
  } else {
    for (let j = 0; j < 8; j++) {
      const x = W * 0.364 + j * 0.221,
        y = 1.517 + 0.394 * r()
      g.line(x - 0.167, y - 0.138, x + 0.228, y + 0.21, 0.063, 0.025, hierro)
      if (j % 2) g.ring(x, y, 0.064, 0.146, 0.124, 0.029, hierro, 7)
    }
  }
}

export const casasJauzel = { terracotaRoyal, adobeRoyalEste, ladrilloJauzel, importLiraNorte }
