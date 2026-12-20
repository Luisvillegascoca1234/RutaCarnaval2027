import { balcon, ventana } from './carpinteria'
import { cal, gris, hierro, lados, revestir } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import {
  azul,
  cobre,
  bronce,
  cartel,
  corredor,
  marfil,
  negro,
  pendon,
  rojo,
  sello,
  tienda,
} from './octubreCentroPiezas'

// La parte alta de la esquina suroeste de Junín está descascarada.
// La tejuela sin pintar y el zócalo se vuelven a ver detrás del cerco.
function confiteraSeis(g, detalle) {
  const { W, H, box, panel, band, label } = g
  if (!detalle) {
    revestir(g, 3.731, 0xa58479, 'azulejos', 0.106, 0.012, 1.69)
    revestir(g, H, 0xd4cbb7, 'estuco', 3.754, 0.021, 3.847)
    band(H - 0.237, 0.307, 0.274, 0xc9bca7)
    band(3.768, 0.134, 0.129, 0x837365)
    for (let i = 0; i < 4; i++)
      box((W * (i + 0.088)) / 3.191, 8.274, 0.075, 0.328, 8.84, 0.123, 0xcbbdab)
  }
  for (let i = 0; i < 3; i++) {
    const x = (W * (i + 0.518)) / 3
    for (let k = 0; k < 3; k++)
      ventana(
        g,
        detalle,
        x,
        5.25 + 2.804 * k,
        W * 0.139,
        k === 0 ? 1.664 : 1.412,
        0x705948,
        'cristal',
        0.044,
        2,
      )
    if (detalle) {
      for (let j = 0; j < 4; j++) {
        const a = x + (i % 2 ? 1.28 : -1.27)
        panel(
          a + 0.045 * j,
          6.371 + 0.203 * j,
          0.042,
          0.45 + 0.072 * (j % 3),
          0.236,
          0xbd9976,
          'ladrillo',
        )
      }
    }
  }
  puerta(g, detalle, W * 0.11, 1.426, 3.152, 0x928270, 0x9c9583, 0.135)
  tienda(g, detalle, W * 0.371, W * 0.177, 2.744, 'cortinaMetal', 0x87867c, bronce)
  tienda(g, detalle, W * 0.625, W * 0.211, 2.627, 'gastronomia', 0xe0bc91, hierro, hierro)
  tienda(g, detalle, W * 0.868, W * 0.195, 2.872, 'cortinaMetal', 0xa7a68f, hierro)
  cartel(g, detalle, 'La Confitería', W * 0.822, 3.339, W * 0.331, 0.755, 0xddb960, azul)
  if (detalle) {
    g.arch(W * 0.318, 3.223, 0.581, 1.272, 0.851, 0.164, 0x8c7761, 0xafa28b, 18, 0.581)
    medidor(g, W * 0.211)
    label('ATENCIÓN', W * 0.866, 1.867, 0.159, 1.805, 0.286, cobre)
    g.lamp(W * 0.74, 3.151, 0.199)
  }
}

function demolicionSeis(g, detalle) {
  const { W, H, box, panel, w, plano } = g,
    d = 7.95
  if (!detalle) {
    box(W / 2, 0.092, -d / 2, W, 0.137, d, 0x958271)
    box(W / 2, 3.858, -d, W, 7.709, 0.335, 0x887355)
    box(W - 0.224, 4.816, -d / 2, 0.397, 9.644, d, 0xb58e72)
    const lado = plano(W - 0.442, -d, W - 0.442, 0)
    for (let j = 0; j < 4; j++) {
      lado.panel(
        (d * (j + 0.5)) / 4,
        5.123,
        0.037,
        d * 0.229,
        1.587,
        j % 2 ? 0xb46b73 : 0xbd6d74,
        'estuco',
      )
      lado.panel(
        (d * (j + 0.5)) / 4,
        3.216,
        0.053,
        d * 0.243,
        1.956,
        j % 2 ? 0xb6a494 : 0xd0bcaa,
        'estuco',
      )
      lado.panel((d * (j + 0.5)) / 4, 4.271, 0.079, d * 0.248, 0.124, 0x674638)
    }
    for (let i = 0; i < 5; i++)
      panel(
        (W * (i + 0.5)) / 5,
        3.481,
        -d + 0.184,
        W / 5,
        6.929,
        i % 2 ? 0xa99481 : 0x9e8c72,
        'estuco',
      )
    for (let i = 0; i < 14; i++) {
      const t = (i * 0.313) % 1
      box(
        W * (0.526 + 0.158 * Math.sin(i * 4)),
        1.265 + 0.162 * i,
        -1.783 - t * 2.91,
        2.471 + t * 1.851,
        0.215 + t * 0.159,
        0.542,
        i % 2 ? 0x94694d : 0xa37d5a,
        0.073 * Math.cos(i),
      )
    }
  }
  const n = Math.ceil(W / 0.953)
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.5)) / n,
      h = H + 0.063 * Math.sin(i * 71)
    if (!detalle) {
      panel(x, 0.104 + h / 2, 0.049, W / n + 0.011, h, i % 4 ? 0x89887a : 0x786554, 'metal')
      box(x - (W / n) * 0.5, h / 2, 0.013, 0.064, h, 0.107, 0x665444)
    } else {
      panel(
        x,
        1.421 + 0.117 * Math.sin(i * 8),
        0.082,
        (W / n) * 0.807,
        1.233,
        i % 3 ? 0x947863 : 0x788278,
        'afiches',
      )
      if ((w.seed + i) % 3) panel(x, 0.688, 0.093, 0.654, 0.569, 0xece4c6, 'afiches')
      panel(x + 0.132, 2.307, 0.104, 0.112, 0.037, hierro)
    }
  }
}

function puertaSolaSeis(g, detalle) {
  const { W, H, band, arch } = g
  if (!detalle) {
    revestir(g, H, 0xc1b7a5, 'estuco', 0.18, 0.019)
    band(0.249, 0.251, 0.056, 0x948677)
    band(H - 0.17, 0.172, 0.158, 0xa4937b)
    arch(W * 0.418, 3.234, 0.189, 0.783, 0.437, 0.136, 0xa69379, 0xd2b780, 12, 0.139)
  } else {
    for (let j = 1; j < 7; j++)
      g.line(
        W * 0.418,
        3.217,
        W * 0.418 + 0.756 * Math.cos((j * Math.PI) / 7),
        3.219 + 0.461 * Math.sin((j * Math.PI) / 7),
        0.136,
        0.033,
        hierro,
      )
    medidor(g, W * 0.738)
  }
  puerta(g, detalle, W * 0.418, 1.496, 2.963, 0x9c4e3d, 0x8e795d, 0.146)
}

function milanSeis(g, detalle) {
  const { W, H, band, box, label, panel } = g,
    verde = 0x225745,
    lima = 0x9fb336
  if (!detalle) {
    band(H - 0.123, 0.141, 0.183, verde)
    band(0.472, 0.701, 0.044, verde)
    box(W * 0.773, 2.078, 0.027, W * 0.453, 4.019, 0.079, lima)
  }
  puerta(g, detalle, W * 0.097, 1.142, 2.916, cal, 0xe5dac3, 0.072)
  puerta(g, detalle, W * 0.273, 1.207, 2.861, verde, verde, 0.057)
  puerta(g, detalle, W * 0.429, 1.94, 2.831, 0x214b3b, verde, 0.106)
  puerta(g, detalle, W * 0.639, 1.955, 2.719, lima, 0x839326, 0.069)
  tienda(g, detalle, W * 0.864, W * 0.186, 2.719, 'abarrotes', 0xa1b588, verde, cal, 0.12)
  cartel(g, detalle, 'MILAN', W * 0.368, 3.493, W * 0.297, 1.107, cal, 0x194640, 0.247, 0.321)
  if (detalle) {
    label('ÓPTICA', W * 0.421, 3.142, 0.271, 1.307, 0.175, 0x283c43)
    label('Autoservicio', W * 0.847, 3.463, 0.122, W * 0.264, 0.397, 0xffc04e)
    pendon(g, W * 0.844, 4.061, 'AUTOSERVICIO', 'verde', 2.084)
    for (let j = 0; j < 4; j++)
      panel(
        W * 0.64 + ((j % 2) - 0.5) * 0.454,
        1.145 + Math.floor(j / 2) * 0.562,
        0.213,
        0.423,
        0.487,
        cal,
        'afiches',
      )
    g.lamp(W * 0.54, 3.791, 0.166)
  }
}

function obraCristalSeis(g, detalle) {
  const { W, H, box, panel, band } = g,
    b = W / 5
  if (!detalle) {
    band(3.849, 0.29, 0.811, 0xb55744)
    band(6.908, 0.276, 0.828, 0xb55744)
    band(H - 0.107, 0.216, 0.647, cobre)
    for (let i = 0; i < 2; i++) {
      const y = 4.046 + 3.031 * i
      for (let j = 0; j <= 5; j++) {
        const x = Math.max(0.113, Math.min(W - 0.113, b * j))
        box(x, y + 1.344, 0.348, 0.222, 2.822, 0.753, gris)
        if (j < 5)
          panel(
            x + b * 0.469,
            y + 1.329,
            0.015,
            b - 0.086,
            2.69,
            j % 3 ? 0x81705c : 0x918470,
            'cemento',
          )
      }
      box(W / 2, y + 2.556, 0.162, W - 0.062, 0.301, 0.287, 0xaf9878)
      box(W / 2, y + 0.108, 0.297, W, 0.217, 0.693, 0xb1997b)
    }
    for (let j = 0; j < 4; j++)
      box((W * (j + 0.085)) / 3.16, H + 0.48, 0.36, 0.214, 1.067, 0.206, 0xb35f4f)
    box(W / 2, H + 0.884, 0.363, W, 0.161, 0.199, 0xb86150)
    revestir(g, 3.721, 0xe0dacf, 'azulejos', 0.114, 0.028, 1.9)
    panel(W * 0.467, 1.764, 0.043, W * 0.341, 3.113, 0x7e6b59, 'cemento')
    box(W * 0.469, 1.717, 0.198, 0.239, 3.213, 0.376, 0xe1ded5)
  } else {
    for (let i = 0; i < 4; i++)
      box(
        W * 0.422,
        0.332 + 0.136 * i,
        0.294 - 0.041 * i,
        W * 0.223,
        0.151,
        0.704 - i * 0.08,
        0xc6bba9,
      )
    for (const s of lados)
      g.grille(W * (0.467 + s * 0.162), 1.7, 0.224, 0.538, 3.046, 0.147, 0xd7d3c9)
    for (let j = 0; j < 8; j++)
      box(0.176 + (W * (j + 0.183)) / 8, 0.382, 0.143, 0.322, 0.272, 0.214, 0xb06b4a)
    g.lamp(W * 0.734, 3.528, 0.126)
  }
  for (const f of [0.145, 0.813])
    tienda(g, detalle, W * f, W * 0.207, 2.616, 'cortinaMetal', 0x786a60, 0x4c4946)
}

function cemSeis(g, detalle) {
  const { W, H } = g,
    b = W / 3
  const t = corredor(
    g,
    detalle,
    W * 0.395,
    W * 0.606,
    3.212,
    ['afiches', 'oficina'],
    0xc9a188,
    0x7d4b3e,
  )
  const { panel, box, label, band } = t
  if (!detalle) {
    for (const f of [0.032, 0.337, 0.672, 0.958])
      box(W * f, (H + 3.651) / 2, 0.262, 0.362, H - 3.647, 0.586, 0xc3796d)
    band(3.732, 0.231, 0.677, 0xc77568)
    band(H - 0.197, 0.344, 0.691, 0xd4836f)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const y = 3.873 + 3.169 * j
        box((i + 0.5) * b, y + 1.299, 0.192, b - 0.155, 2.953, 0.415, 0xde9678)
      }
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 6; i++)
        g.box(
          W * 0.5 + (i - 2.5) * 0.437,
          0.215,
          0.263 + j * 0.511,
          0.434,
          0.017,
          0.508,
          (i + j) % 2 ? 0xb67561 : 0xddd1b3,
        )
  }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const a = b * (i + 0.5),
        y = 5.694 + 3.125 * j
      ventana(t, detalle, a, y, b * 0.852, 1.682, 0x854832, 'visillo', 0.426, 6)
      if (detalle) panel(a, y - 0.369, 0.529, b * 0.849, 0.041, 0x8b4739)
    }
  for (const [u, c] of [
    [0.172, 0x8e8272],
    [0.828, 0xc94940],
  ])
    tienda(t, detalle, W * u, b * 0.852, 2.638, 'cortinaMetal', c, 0x766052)
  cartel(t, detalle, 'EXPRESS', W * 0.171, 3.144, b * 0.946, 0.704, 0x31866b, cal)
  cartel(t, detalle, 'lenovo', W * 0.835, 3.143, b * 0.956, 1.032, 0xb03232, cal, 0.169, 0.352)
  cartel(t, detalle, 'CEM', W * 0.524, 4.376, b * 0.937, 0.96, cal, azul, 0.691, 0.469)
  cartel(t, detalle, 'CARRERAS', W * 0.172, 4.39, b * 0.961, 0.914, 0x204975, cal, 0.631)
  if (detalle) {
    label('lenovo', W * 0.838, 1.714, 0.188, b * 0.812, 0.38, cal)
    label('CCS Computadoras', W * 0.848, 2.747, 0.264, b * 0.653, 0.139, cal)
    label('1154', W * 0.502, 3.313, 0.159, 0.622, 0.174, negro)
    label('INFORMÁTICA', W * 0.521, 4.024, 0.729, 2.079, 0.1, bronce)
    pendon(t, W * 0.642, 3.64, 'HAMACAS', 'amarillo', 1.674)
    pendon(t, W * 0.354, 4.667, 'CEM', 'blanco', 1.286)
    for (const s of lados) {
      const a = W * (0.503 + s * 0.153)
      panel(a, 1.651, 0.227, 0.825, 1.286, cal, 'afiches')
      box(a, 0.571, 0.197, 0.94, 0.383, 0.347, 0x6c4b37)
    }
  }
}

function opticaCientificaSeis(g, detalle) {
  const { W, H, band, panel, label } = g,
    b = W / 4,
    mora = 0x77413f
  if (!detalle) {
    band(0.683, 1.131, 0.031, 0xa0937f)
    for (const y of [2.213, 2.328, 2.416, 4.038, 4.151, 7.811, H - 0.125])
      band(y, 0.077, 0.079, 0xbca487)
    band(H - 0.242, 0.204, 0.197, marfil)
  }
  for (let i = 0; i < 4; i++) {
    const x = b * (i + 0.5)
    ventana(g, detalle, x, 5.828, 1.225, 2.571, mora, 'visillo', 0.083, 3)
    balcon(g, detalle, x, 4.456, 1.987, 0xc3ae91, true, 0.548)
  }
  tienda(g, detalle, b * 0.473, b * 0.443, 2.931, 'abarrotes', 0xb7a48f, nogal, false, 0.107)
  tienda(g, detalle, b * 1.439, b * 0.559, 2.956, 'cortinaMetal', 0xebab40, nogal, false, 0.111)
  tienda(g, detalle, b * 2.412, b * 0.517, 2.873, 'cortinaMetal', 0xcec3ae, hierro, false, 0.111)
  tienda(g, detalle, b * 3.483, b * 0.591, 2.511, 'optica', 0xd9cbc1, nogal, false, 0.113)
  cartel(g, detalle, 'ÓPTICA', b * 3.477, 3.294, b * 0.979, 1.359, 0xeadaaa, rojo, 0.331, 0.313)
  if (detalle) {
    label('CIENTÍFICA', b * 3.463, 2.974, 0.364, b * 0.786, 0.212, azul)
    label('COMPUTARIZADO', b * 3.481, 2.754, 0.368, b * 0.797, 0.149, rojo)
    label('ÓPTICA', b * 2.412, 1.963, 0.196, b * 0.474, 0.198, rojo)
    label('CIENTÍFICA', b * 2.412, 1.339, 0.192, b * 0.531, 0.156, azul)
    sello(g, b * 2.396, 1.663, 0.183, 0.143, azul)
    panel(b * 2.389, 1.665, 0.191, 0.422, 0.079, rojo)
    for (const s of lados)
      for (let j = 0; j < 6; j++)
        label('ÓPTICA'[j], b * (3.484 + s * 0.346), 2.373 - j * 0.316, 0.168, 0.183, 0.27, rojo)
    g.lamp(W * 0.294, 3.463, 0.156)
  }
}

export const juninOctubre = {
  confiteraSeis,
  demolicionSeis,
  puertaSolaSeis,
  milanSeis,
  obraCristalSeis,
  cemSeis,
  opticaCientificaSeis,
}
