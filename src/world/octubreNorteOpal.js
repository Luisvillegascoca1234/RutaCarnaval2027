import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import {
  cal,
  blanco,
  gris,
  hierro,
  oscuro,
  lados,
  vidrios,
  revestir,
  puertaVieja,
} from './octubreNortePiezas'

const sepia = 0x6b4434,
  bronce = 0x83654d,
  verde = 0x254c47,
  rojo = 0xb4292a

function entelSotoNorte(g, detalle) {
  const { W, H, panel, band, box, label } = g
  if (H < 8) {
    if (!detalle) {
      revestir(g, 0.835, 0x9d8c74)
      band(3.52, 0.224, 0.226, cal)
      for (let i = 0; i < 5; i++) band(3.751 + 0.566 * i, 0.028, 0.052, 0xcfac76)
      band(H - 0.209, 0.304, 0.212, 0xe1c6a1)
      band(H - 0.053, 0.096, 0.527, 0xffdfa0)
      panel(W * 0.441, 1.58, 0.053, W * 0.46, 2.923, 0x997859, 'abarrotes')
      panel(W * 0.441, 3.041, 0.073, W * 0.468, 0.474, 0x744d37, 'cristal')
    } else {
      g.grille(W * 0.441, 0.916, 0.167, W * 0.46, 1.537, 0.548, hierro)
      for (const a of [0.115, 0.742]) {
        const x = W * a
        panel(x, 1.822, 0.067, 0.706, 1.841, cal, 'afiches')
        panel(x, 2.337, 0.083, 0.771, 0.512, cal, 'afiches')
        if (a > 0.5) {
          g.ring(x, 2.971, 0.076, 0.01, 0.023, 0.319, 0x254997)
          label('tigo', x, 2.967, 0.098, 0.5, 0.157, cal)
        }
      }
    }
    ventana(g, detalle, W * 0.491, 5.19, W * 0.528, 1.642, bronce, 'cortina', 0.067, 5)
    for (const f of [0.096, 0.893])
      ventana(g, detalle, W * f, 5.116, 0.293, 1.785, bronce, 'visillo')
    puertaVieja(g, detalle, W * 0.909, 0.623, 2.415, 0x506946)
    return
  }
  for (const j of [0, 1]) {
    const x = W * (0.25 + 0.5 * j),
      b = W * 0.468,
      d = j ? 0.118 : 0.062
    if (!detalle) {
      panel(x, 1.631, d, b, 2.958, j ? 0x3f4548 : 0x675d51, j ? 'celulares' : 'cochera')
      if (j) g.frame(x, 1.677, 0.199, b, 3.029, 0xc25e2b, 0.208, 0.196)
      box(x, 6.579, d, b + 0.104, 6.694, 0.17, j ? 0xafa594 : 0x9d9386)
    } else if (j) {
      panel(x + b * 0.262, 1.526, d + 0.036, b * 0.447, 2.712, 0x2c4e75)
      label('aquí entel', x + b * 0.263, 2.254, d + 0.054, b * 0.41, 0.169, cal)
    } else {
      g.ring(x, 1.71, d + 0.055, 0.263, 0.263, 0.059, rojo)
      label('E', x, 1.709, d + 0.046, 0.184, 0.282, blanco)
      g.line(x - 0.196, 1.907, x + 0.202, 1.519, d + 0.063, 0.054, rojo)
    }
    for (const y of [4.969, 8.287])
      ventana(g, detalle, x, y, b * 0.86, 1.399, 0x43453e, 'visillo', d + 0.106, 5)
  }
  if (!detalle) band(H - 0.092, 0.171, 0.401, gris)
}

function rojaSotoNorte(g, detalle) {
  const { W, H, panel, box, band } = g
  const rojo = 0xaf514e
  if (!detalle) {
    panel(W / 2, 1.619, 0.039, W * 0.817, 2.949, 0x79604b, 'oficina')
    box(W / 2, 6.652, 0.297, W, 7.162, 0.678, rojo)
    band(10.527, 0.838, 0.886, rojo)
    band(H - 0.389, 0.832, 1.227, rojo)
    band(H, 0.062, 1.283, 0x73433c)
    for (let i = 0; i < 12; i++) band(3.284 + i * 0.628, 0.037, 0.681, 0x773c37)
    panel(W / 2, 11.965, 0.106, W * 0.821, 1.928, 0xc07f5a, 'cristal')
    for (const s of lados) box(W * (0.5 + 0.439 * s), 11.89, 0.709, 0.106, 2.856, 0.109, 0xaf5644)
  } else {
    rejas(g, W / 2, 1.702, 0.151, W * 0.831, 3.064, hierro)
    g.grille(W / 2, 1.648, 0.178, W * 0.82, 2.932, 0.536, hierro)
    g.railing(W / 2, 10.916, 0.934, W * 0.857, 0.608, oscuro)
    g.frame(W / 2, H - 0.362, 1.249, W * 0.775, 0.399, 0x7d4939, 0.039, 0.058)
  }
  for (const y of [4.969, 8.342]) {
    vidrios(g, detalle, W / 2, y, W * 0.821, 2.353, 0.708, 0x83807d, false, 4, 0x453932)
    if (!detalle) box(W / 2, y + 1.236, 0.602, W * 0.86, 0.181, 0.341, cal)
  }
}

function obraRoyal(g, detalle) {
  const { W, box, panel } = g
  if (!detalle) {
    for (let i = 0; i < 3; i++) box(W / 2, 0.204 + 3.585 * i, -6.543, W, 0.225, 9.985, gris)
    for (let j = 0; j < 5; j++)
      for (const d of [-1.986, -6.276, -11.341]) {
        const x = 0.146 + (j * (W - 0.292)) / 4
        box(x, 4.107, d, 0.291, 8.191, 0.306, 0x958877)
        box(x, 8.711, d, 0.044, 1.064, 0.041, hierro)
        if (d < -7 || j === 4) continue
        if (j < 3) {
          panel(x + W * 0.115, 5.576, d + 0.079, W * 0.217, 3.371, 0xeb9a6d, 'ladrillo')
          if (j === 1) panel(x + W * 0.115, 5.971, d + 0.089, 1.286, 1.304, 0x3e342d)
        }
      }
    box(W / 2, 3.638, -11.337, W, 6.96, 0.194, 0x7c6755)
    box(W / 2, 0.768, -0.126, W, 1.279, 0.329, 0xac9170)
    for (let i = 0; i < 6; i++) {
      const x = 0.178 + (i * (W - 0.356)) / 5
      box(x, 1.589, -0.035, 0.281, 2.897, 0.319, 0xbea783)
      box(x, 3.066, -0.033, 0.361, 0.156, 0.382, 0xa59574)
      g.round(x, 3.126, 3.321, -0.033, 0.19, 0xb1ab96, 0.026, 4)
    }
    panel(W * 0.834, 1.114, 0.064, W * 0.288, 2.073, 0xacb2ba, 'metal')
    panel(W * 0.419, 1.531, 0.059, 1.147, 2.655, 0xb2b4ba, 'metal')
  } else {
    for (let i = 0; i < 5; i++) {
      const a = 0.178 + ((i + 0.5) * (W - 0.356)) / 5,
        b = (W - 0.356) / 5 - 0.241
      g.arch(a, 2.568, 0.028, b / 2, 0.173, 0.042, hierro, null, 10, 0.04)
      rejas(g, a, 1.983, 0.026, b, 1.121, hierro)
      for (let j = 0; j < 9; j++)
        g.ring(a + (j - 4) * b * 0.11, 2.46, 0.031, 0.077, 0.086, 0.022, hierro, 7)
    }
    for (let i = 0; i < 5; i++)
      panel(W * 0.747 + 0.438 * i, 1.51, 0.095, 0.387, 0.651, 0xc2b399, 'afiches')
  }
}

function electronicaRoyal(g, detalle) {
  const { W, H, panel, box, band, label } = g
  if (!detalle) {
    band(3.673, 0.582, 0.652, 0xb09f7e)
    band(4.212, 0.812, 0.594, 0xd89669)
    panel(W / 2, 4.212, 0.602, W, 0.764, 0xd39568, 'ladrillo')
    band(H - 0.127, 0.254, 0.769, 0xb3a68d)
    panel(W * 0.282, 1.675, 0.087, W * 0.479, 3.109, 0x753435, 'cochera')
    panel(W * 0.786, 1.536, 0.071, W * 0.309, 2.827, 0x45352b, 'repuestos')
    box(W * 0.777, 3.065, 0.141, W * 0.414, 0.307, 0.239, cal)
  } else {
    g.grille(W * 0.282, 1.654, 0.106, W * 0.477, 2.929, 0.455, hierro)
    rejas(g, W * 0.786, 1.456, 0.108, W * 0.307, 2.463, oscuro)
    label('ELECTRÓNICA CHILENA', W * 0.778, 3.061, 0.282, W * 0.388, 0.153, rojo)
    panel(W * 0.581, 1.851, 0.11, 0.333, 1.221, 0x99c0d6, 'afiches')
  }
  vidrios(g, detalle, W / 2, 5.749, W - 0.176, 2.253, 0.596, 0xb79f8c, false, 6, 0x494641)
}

// Tres tramas de hierro, dos de ellas sobre hojas de espejo. Las fajas
// de cerámica cuadriculada repiten los ocres, verdes y burdeos del paño.
function opalNorte(g, detalle) {
  const { W, H, box, panel, band, line } = g
  if (!detalle) {
    revestir(g, 3.553, 0xf0e3ca, 'azulejos')
    for (const f of [0.177, 0.793]) panel(W * f, 1.656, 0.065, W * 0.225, 2.96, 0xb9b399, 'espejo')
    panel(W * 0.897, 1.682, 0.077, W * 0.136, 2.929, 0x251e1a)
    box(W / 2, 6.931, 0.239, W, 7.029, 0.536, 0xe4d5b2)
    for (const y of [3.489, 4.124, 7.529, 8.102, H - 0.12]) band(y, 0.111, 0.666, 0x4c5448)
    band(H - 0.039, 0.127, 0.821, cal)
  } else {
    for (const [j, f] of [0.177, 0.471, 0.769].entries()) {
      const x = f * W,
        y = j === 1 ? 2.274 : 1.761,
        b = W * (j === 1 ? 0.149 : 0.198)
      const c = j === 1 ? hierro : verde
      g.frame(x, 1.651, 0.149, b, 2.871, c, 0.07, 0.073)
      for (let i = 0; i < 3; i++)
        for (const s of lados) {
          const ry = i * 0.258 + 0.364,
            rx = ry * 0.816
          for (const k of lados) line(x, y + k * ry, x + s * rx, y, 0.114, 0.061, c)
        }
      if (j !== 1)
        for (let k = -2; k <= 2; k++) panel(x + k * b * 0.178, 0.542, 0.111, 0.047, 0.839, c)
    }
    banderola(g, W * 0.976, 4.153, 'OPAL', 'agua', false, 1.719, 0.229)
    for (const y of [3.787, 4.436, 7.803, 8.374]) {
      const n = Math.round(W / 0.137)
      for (let j = 0; j < n; j++)
        for (let k = 0; k < 3; k++) {
          const c = [0x794830, 0xce8752, 0xbb9e60, 0x56403a, 0x846746][Math.floor(g.r() * 5)]
          panel((W * (j + 0.5)) / n, y + (k - 1) * 0.133, 0.537, W / n - 0.008, 0.126, c)
        }
    }
  }
  vidrios(g, detalle, W / 2, 5.973, W - 0.344, 2.316, 0.592, 0xb39181, true, 9, hierro)
  if (detalle) rejas(g, W * 0.713, 5.982, 0.726, W * 0.478, 2.317, verde)
  for (const f of [0.221, 0.779])
    ventana(g, detalle, W * f, 9.413, W * 0.332, 1.345, 0x675346, 'visillo', 0.57, 4)
  if (!detalle) panel(W / 2, 9.413, 0.564, W * 0.191, 1.386, 0xb07552, 'azulejos')
}

function sanMateoNorte(g, detalle) {
  const { W, H, panel, box, band } = g
  if (!detalle) {
    revestir(g, 0.833, 0xc4ab8d)
    band(3.524, 0.347, 0.319, cal)
    band(H - 0.206, 0.327, 0.434, cal)
    for (const f of [0.287, 0.548, 0.809]) {
      const alta = f > 0.75
      panel(
        W * f,
        alta ? 2.244 : 1.737,
        0.067,
        W * 0.175,
        alta ? 1.714 : 3.148,
        alta ? 0xdbc6ba : 0xaa9686,
        alta ? 'visillo' : f < 0.3 ? 'cortinaMetal' : 'botica',
      )
      g.frame(
        W * f,
        alta ? 2.244 : 1.736,
        0.139,
        W * 0.181,
        alta ? 1.742 : 3.168,
        cal,
        0.067,
        0.143,
      )
    }
    g.flag(W * 0.477, 4.163, 0.534, 1.487, 0.721, [0xc12f20, 0xe5b531, 0x338653])
    box(W * 0.477, 4.162, 0.324, 0.046, 0.055, 0.824, hierro)
    box(W - 0.609, 4.512, 1.622, 0.114, 1.275, 2.784, cal)
  } else {
    rejas(g, W * 0.809, 2.244, 0.186, W * 0.178, 1.714, sepia)
    for (const s of lados) {
      const t = g.plano(
        W - 0.609 + s * 0.076,
        1.622 + s * 1.381,
        W - 0.609 + s * 0.076,
        1.622 - s * 1.381,
      )
      t.label('FARMACIA', 1.381, 4.797, 0.025, 2.642, 0.384, rojo)
      t.label('SAN MATEO', 1.381, 4.183, 0.026, 2.439, 0.387, verde)
    }
    panel(W * 0.512, 1.746, 0.081, 0.476, 0.856, cal, 'afiches')
  }
  puertaVieja(g, detalle, W * 0.085, 0.933, 2.813, sepia)
  for (const f of [0.232, 0.718])
    ventana(g, detalle, W * f, 5.002, W * 0.403, 1.722, sepia, 'visillo', 0.065, 5)
}

export const edificioOpal = {
  entelSotoNorte,
  rojaSotoNorte,
  obraRoyal,
  electronicaRoyal,
  opalNorte,
  sanMateoNorte,
}
