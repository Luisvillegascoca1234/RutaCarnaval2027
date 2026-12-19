import { balcon, ventana } from './carpinteria'
import { cal, hierro, lados, vidrios } from './octubreNortePiezas'
import { medidor, puerta } from './octubreSurOficios'
import { azul, bronce, cartel, negro, pendon, rojo, tienda } from './octubreCentroPiezas'
import { gafas, letrasVerticales } from './octubreCentroHidalgo'

const tinta = 0x252e6c,
  vino = 0x783f35,
  almendra = 0xe4d0b6

function parisSeis(g, detalle) {
  const { W, H, box, panel, band, label } = g
  if (!detalle) {
    band(3.686, 0.169, 0.856, 0xd6bea1)
    band(3.492, 0.195, 0.751, 0xb19171)
    band(H - 0.111, 0.196, 0.339, 0xab956d)
    band(1.746, 3.364, 0.014, cal)
  }
  puerta(g, detalle, W * 0.199, W * 0.236, 2.846, 0x1e3e57, 0xbeb7a8, 0.081)
  tienda(g, detalle, W * 0.64, W * 0.502, 2.862, 'optica', 0xe3dfcb, 0xc1c3b3)
  cartel(g, detalle, 'ÓPTICA PARIS', W * 0.623, 3.212, W * 0.617, 0.518, rojo, cal, 0.334)
  balcon(g, detalle, W * 0.5, 3.679, W * 0.923, almendra, true, 0.756)
  balcon(g, detalle, W * 0.5, 6.636, W * 0.923, almendra, false, 0.66)
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++)
      ventana(
        g,
        detalle,
        W * (0.204 + j * 0.289),
        4.982 + i * 2.968,
        W * 0.206,
        1.99,
        bronce,
        'visillo',
        0.046,
        3,
      )
  if (!detalle) {
    box(W * 0.5, 4.577, 0.886, W * 0.931, 1.509, 0.107, 0x1d78a5)
  } else {
    panel(W * 0.5, 3.983, 0.948, W * 0.927, 0.244, rojo)
    label('PROFESIONALES AL CUIDADO DE SUS OJOS', W * 0.5, 3.99, 0.957, W * 0.704, 0.113, cal)
    for (const [i, t] of ['ÓPTICA', 'PARIS'].entries())
      label(t, W * 0.476, 5.015 - i * 0.567, 0.966, W * 0.442, 0.481, cal)
    gafas(g, W * 0.149, 4.683, 0.966, W * 0.18)
    const x = W * 0.798
    for (const s of lados) g.line(x + s * 0.359, 4.215, x, 5.109, 0.963, 0.052, 0xe5b651)
    panel(x, 4.478, 0.966, 0.723, 0.066, 0xe5b651)
    panel(W * 0.934, 1.765, 0.241, 0.344, 1.883, azul)
    letrasVerticales(g, 'ÓPTICA', W * 0.934, 1.772, 0.263, 0.274, 1.732, cal)
    label('1627', W * 0.2, 2.643, 0.176, 0.452, 0.129, 0xd9ad44)
  }
}

function pompeyaSeis(g, detalle) {
  const { W, H, panel, band, box, label } = g
  if (!detalle) {
    band(0.563, 0.883, 0.029, 0x415a70)
    band(3.535, 0.156, 0.694, 0xdfd2bd)
    band(H - 0.143, 0.241, 0.362, 0xe2d1b6)
  }
  for (let i = 0; i < 3; i++) {
    const b = W / 3,
      x = b * (i + 0.5)
    if (i === 1) tienda(g, detalle, x, b * 0.878, 2.721, 'libros', 0xd1b18f, 0x7a7c76)
    else if (!detalle) {
      panel(x, 1.808, 0.062, b * 0.88, 1.767, 0xe5cfb3, 'libros')
      g.frame(x, 1.798, 0.13, b * 0.868, 1.741, hierro, 0.058, 0.109)
    } else {
      panel(x, 1.512, 0.16, b * 0.877, 0.156, 0xe1bc57)
      panel(x, 1.788, 0.134, 0.046, 1.637, 0x7a7a77)
    }
    if (!detalle) panel(x, 2.655, 0.189, b * 0.894, 0.619, 0x516774, 'cortinaMetal')
    for (let k = 0; k < 2; k++) {
      const y = 5.691 + 3.076 * k
      vidrios(g, detalle, x, y, b - 0.311, 1.997, 0.057, 0xd7c8aa, true, 4, vino)
      if (!detalle) box(x, y - 1.063, 0.143, b, 0.112, 0.327, 0xb7a98c)
      else for (const s of lados) panel(x + s * b * 0.247, y - 0.576, 0.122, b * 0.227, 0.038, vino)
    }
  }
  cartel(
    g,
    detalle,
    'LIBRERÍA POMPEYA',
    W * 0.5,
    3.124,
    W * 0.247,
    0.421,
    0xebcca6,
    rojo,
    0.203,
    0.185,
  )
  if (detalle) {
    panel(W * 0.67, 2.732, 0.219, 0.36, 0.142, cal)
    label('6113-A', W * 0.67, 2.732, 0.225, 0.325, 0.078, negro)
    medidor(g, W - 0.177, 1.928)
    // Caballete amarillo retirado de la franja de paso.
    const x = W * 0.389
    box(x, 0.876, 0.491, 1.066, 1.27, 0.063, 0xdbab37)
    for (const s of lados) {
      box(x + s * 0.493, 0.391, 0.489, 0.043, 0.564, 0.087, hierro)
      box(x + s * 0.493, 0.147, 0.496, 0.063, 0.069, 0.533, hierro)
    }
    label('LIBRERÍA', x, 1.245, 0.537, 0.84, 0.15, negro)
    label('POMPEYA', x, 1.037, 0.537, 0.902, 0.159, negro)
    panel(x, 0.68, 0.537, 0.571, 0.067, negro)
    for (const s of lados) g.line(x - 0.334, 0.68, x - 0.137, 0.68 + s * 0.139, 0.537, 0.076, negro)
  }
}
function santorySeis(g, detalle) {
  const { W, H, band, panel, box } = g
  if (!detalle) {
    band(H - 0.092, 0.146, 0.428, 0x8a7969)
    band(0.422, 0.606, 0.038, 0x978a7b)
  }
  for (const [i, u] of [0.154, 0.416, 0.615, 0.861].entries()) {
    const x = W * u
    if (i === 1 || i === 2) tienda(g, detalle, x, W * 0.164, 2.76, 'cortinaMetal', 0xf1e9d7, cal)
    else
      tienda(
        g,
        detalle,
        x,
        W * 0.149,
        2.845,
        i ? 'madera' : 'optica',
        0xd1d5c7,
        0x817a72,
        i === 3 ? 0xe1ddcb : false,
      )
  }
  cartel(
    g,
    detalle,
    'ÓPTICAS  SANTORY',
    W * 0.51,
    3.432,
    W * 0.541,
    0.924,
    tinta,
    cal,
    0.504,
    0.414,
  )
  if (detalle) {
    for (const u of [0.033, 0.273, 0.502, 0.731, 0.956]) {
      for (let j = 0; j < 3; j++) panel(W * u, 0.791 + 0.734 * j, 0.081, 0.324, 0.331, tinta)
    }
    for (const [u, t] of [
      [0.067, 'SANTORY'],
      [0.236, 'ÓPTICAS'],
    ]) {
      box(W * u, 1.718, 0.257, 0.328, 1.591, 0.217, tinta)
      letrasVerticales(g, t, W * u, 1.718, 0.378, 0.247, 1.49, cal)
    }
    for (const u of [0.139, 0.869]) {
      panel(W * u, 3.431, 0.382, W * 0.184, 0.863, 0x223754)
      gafas(g, W * u, 3.434, 0.404, 1.432, 0xf0d7ae)
    }
    pendon(g, W * 0.805, 3.367, 'ÓPTICAS', 'azul', 1.643, 0.349)
  }
}

function willysSeis(g, detalle) {
  const { W, H, panel, box, band, label } = g
  if (!detalle) {
    band(0.443, 0.614, 0.037, 0xb6997a)
    band(H - 0.205, 0.173, 0.396, 0xe8c2a8)
    panel(W * 0.429, 1.823, 0.022, W * 0.249, 3.529, cal, 'estuco')
    panel(W * 0.787, 1.801, 0.028, W * 0.416, 3.397, 0xd58e56, 'estuco')
  }
  for (const u of [0.146, 0.467, 0.827]) {
    const x = W * u
    ventana(g, detalle, x, 5.492, 1.052, 1.962, 0x76523c, 'visillo', 0.049, 2)
    if (!detalle) {
      g.frame(x, 5.492, 0.132, 1.216, 2.118, cal, 0.143, 0.143)
      box(x, 4.471, 0.329, 1.627, 0.127, 0.694, bronce)
    } else {
      for (let j = 0; j < 7; j++)
        box(x + (j - 3) * 0.218, 4.855, 0.636, 0.061, 0.798, 0.061, bronce)
      for (const y of [4.627, 5.051, 5.248]) box(x, y, 0.637, 1.534, 0.083, 0.081, bronce)
      for (const s of lados) box(x + s * 0.712, 5.264, 0.339, 0.086, 0.088, 0.657, bronce)
    }
  }
  puerta(g, detalle, W * 0.142, W * 0.177, 2.739, 0x8c542d, 0xdcccaf, 0.089)
  tienda(g, detalle, W * 0.431, W * 0.178, 2.714, 'cortinaMetal', 0xdacbae, 0xd1b790)
  tienda(g, detalle, W * 0.847, W * 0.102, 2.542, 'madera', 0xa17c53, cal, cal)
  if (!detalle) box(W * 0.415, 3.376, 0.163, W * 0.237, 0.957, 0.128, 0x68262e)
  else label('WILLYS', W * 0.396, 3.415, 0.255, W * 0.169, 0.386, cal)
  if (detalle) {
    for (const [i, c] of [rojo, 0xe5bc4c, 0x417844].entries())
      panel(W * 0.51, 3.63 - i * 0.224, 0.247, 0.422, 0.227, c)
    label('WILLYS', W * 0.413, 3.013, 0.258, 1.192, 0.103, cal)
    for (const s of lados)
      for (let j = 0; j < 6; j++) {
        const x = W * 0.142
        g.line(x, 1.462 + j * 0.198, x + s * W * 0.078, 0.709 + j * 0.198, 0.214, 0.047, 0x53371e)
      }
    medidor(g, W * 0.28)
  }
}
export const tiendasOctubre = { parisSeis, pompeyaSeis, santorySeis, willysSeis }
