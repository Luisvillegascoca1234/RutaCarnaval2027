import { ventana } from './carpinteria'
import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { medidor, nogal, puerta } from './octubreSurOficios'
import {
  azul,
  cobre,
  bronce,
  cartel,
  marfil,
  negro,
  pendon,
  rojo,
  sello,
  tienda,
} from './octubreCentroPiezas'

// El zócalo repintado de Entel conserva los arcos y balcones de la
// casa de Rosario, pero la forja blanca se ve contra el muro sin revocar.
function puntoEntelSeis(g, detalle) {
  const { W, H, box, panel, band, arch, label } = g,
    n = 4,
    b = W / n
  const revoco = 0xe2d5b9,
    verde = 0x509999
  if (!detalle) {
    revestir(g, H, 0xc2ad86, 'estuco', 3.89, 0.009, 3.8)
    revestir(g, 3.89, 0xddd9bf, 'estuco', 0.18, 0.013, 2.4)
    band(3.947, 0.257, 0.214, 0x977e5f)
    band(H - 0.128, 0.256, 0.311, revoco)
    band(H - 0.431, 0.193, 0.244, 0xa08d76)
    band(0.477, 0.676, 0.033, verde)
    box(W * 0.303, 2.872, 0.039, W * 0.602, 1.411, 0.046, 0x70b2c6)
  }
  for (let i = 0; i < n; i++) {
    const x = b * (i + 0.5)
    ventana(g, detalle, x, 5.593, 1.392, 2.264, 0x59473d, 'visillo')
    if (!detalle) {
      arch(x, 6.74, 0.197, 0.787, 0.586, 0.208, revoco, 0x4e4839, 14, 0.152)
      box(x, 4.234, 0.295, b * 0.771, 0.194, 0.641, 0xc6b99f)
      for (const s of lados) box(x + s * 0.894, 5.596, 0.103, 0.209, 2.404, 0.219, revoco)
    } else {
      arch(x, 6.74, 0.234, 0.98, 0.786, 0.044, 0x776857, null, 14, 0.047)
      g.railing(x, 4.322, 0.573, b * 0.736, 0.859, cal, true)
      for (const s of lados) {
        box(x + s * b * 0.368, 4.919, 0.309, 0.042, 0.041, 0.527, cal)
        box(x + s * 0.91, 6.74, 0.136, 0.337, 0.147, 0.321, revoco)
        box(x + s * 0.91, 4.458, 0.132, 0.344, 0.254, 0.354, 0xbeac8c)
        for (let j = 0; j < 4; j++)
          box(x + s * b * 0.368, 4.711, 0.128 + j * 0.138, 0.021, 0.832, 0.021, cal)
      }
      for (let k = 1; k <= 5; k++)
        g.line(
          x,
          6.734,
          x + 0.786 * Math.cos((k * Math.PI) / 6),
          6.734 + 0.562 * Math.sin((k * Math.PI) / 6),
          0.109,
          0.033,
          bronce,
        )
    }
  }
  tienda(g, detalle, W * 0.282, 2.035, 2.66, 'celulares', 0xdde5e5, 0x23536d)
  tienda(g, detalle, W * 0.751, 2.126, 2.72, 'ropa', 0xcbb6a0, 0x264e59)
  tienda(g, detalle, W * 0.914, 1.682, 2.76, 'cortinaMetal', 0xaa9889, nogal)
  puerta(g, detalle, W * 0.517, 2.138, 2.549, 0x5b4332, 0xc7c0a9, 0.157)
  if (!detalle) {
    arch(W * 0.517, 2.701, 0.174, 1.081, 0.614, 0.147, 0xc9bfa7, 0x3a342c, 15, 0.106)
    panel(W * 0.104, 1.791, 0.053, W * 0.162, 2.491, 0xf3eee6)
  } else {
    for (let j = 1; j < 10; j++)
      g.line(
        W * 0.517,
        2.712,
        W * 0.517 + 1.065 * Math.cos((j * Math.PI) / 10),
        2.712 + 0.624 * Math.sin((j * Math.PI) / 10),
        0.129,
        0.032,
        hierro,
      )
    sello(g, W * 0.1, 1.969, 0.078, 0.754, 0xd35225)
    label('móvil', W * 0.101, 1.996, 0.112, 1.311, 0.279, cal)
    label('punto', W * 0.268, 3.296, 0.129, 1.377, 0.306, azul)
    label('entel', W * 0.385, 3.279, 0.137, 1.057, 0.341, cal)
    label('MAYORISTA AUTORIZADO', W * 0.306, 2.971, 0.139, 2.756, 0.134, azul)
    label('ROPA PARA DAMAS', W * 0.786, 3.367, 0.152, 3.102, 0.239, cobre)
    label('Y SEÑORITAS', W * 0.786, 3.093, 0.153, 2.379, 0.193, azul)
    pendon(g, W * 0.264, 4.154, 'punto entel', 'agua', 1.93, 0.414)
    g.lamp(W * 0.619, 3.796, 0.229)
    medidor(g, W * 0.388)
  }
}

function granOpticaSeis(g, detalle) {
  const { W, H, band, panel, box, label } = g
  const gris = 0x877a68
  if (!detalle) {
    band(3.623, 0.227, 0.229, 0xb3a38a)
    band(H - 0.184, 0.341, 0.294, 0xa19078)
    for (const s of lados)
      box(W / 2 + s * (W / 2 - 0.185), (H + 3.514) / 2, 0.117, 0.361, H - 3.534, 0.257, gris)
  }
  puerta(g, detalle, W * 0.224, W * 0.282, 2.925, nogal, cobre, 0.057)
  tienda(g, detalle, W * 0.667, W * 0.471, 2.982, 'cortinaMetal', 0x985b46, 0x72322d)
  vidrios(
    g,
    detalle,
    W / 2,
    (H + 3.732) / 2,
    W - 0.814,
    H - 4.133,
    0.088,
    0x5f88ab,
    false,
    6,
    0x343a3f,
  )
  if (!detalle) box(W * 0.651, 4.711, 0.247, W * 0.596, 1.95, 0.228, 0x5e8a56)
  else {
    for (let j = 1; j < 6; j++)
      panel(W / 2, 3.718 + (j * (H - 4.133)) / 6, 0.144, W - 0.808, 0.041, 0x2c3035)
    const a = W * 0.508,
      h = H - 0.971
    for (let j = 0; j < 4; j++)
      g.line(a - 1.63 + j * 0.112, h - 1.75, a - 0.03 + j * 0.112, h, 0.15, 0.089, 0xdcbf54)
    for (let j = 0; j < 4; j++)
      g.line(
        a + 1.73 - j * 0.139,
        h - 1.742,
        a + 0.26 - j * 0.145,
        h - 0.303,
        0.151,
        0.071,
        0xf3d170,
      )
    label('ORURO', a, h - 2.013, 0.181, 2.601, 0.449, 0xe3bd68)
    panel(W * 0.651, 3.936, 0.379, W * 0.595, 0.321, rojo)
    label('GRAN ÓPTICA ORURO', W * 0.651, 5.28, 0.39, W * 0.543, 0.284, cal)
    label('LABORATORIO', W * 0.651, 4.798, 0.393, W * 0.412, 0.221, negro)
    label('COMPUTARIZADO', W * 0.651, 4.512, 0.391, W * 0.453, 0.229, negro)
    label('ENTREGA EN EL DÍA', W * 0.651, 3.949, 0.397, W * 0.512, 0.179, cal)
    panel(W * 0.192, 4.516, 0.153, 1.059, 1.382, 0xdbd2be, 'afiches')
    pendon(g, W * 0.777, 5.871, 'ÓPTICA ORURO', 'verde', 1.715, 0.144)
  }
}

function joyasSeis(g, detalle) {
  const { W, H, band, box, panel, label } = g
  const y = 5.924
  if (!detalle) {
    band(H - 0.12, 0.179, 0.122, 0xdbceb0)
    band(3.699, 0.151, 0.121, marfil)
    revestir(g, 3.587, 0xb6a689, 'cemento', 0.19, 0.009, 3)
    for (let i = 1; i < 9; i++) panel(W / 2, 0.275 + 0.374 * i, 0.024, W, 0.015, 0x776753)
    for (const s of lados) {
      box(W / 2 + s * W * 0.361, 4.137, 0.416, 2.387, 0.809, 0.843, 0xddcdb2)
      box(W / 2 + s * W * 0.361, 4.694, 0.807, 2.446, 0.094, 0.147, 0xcbbb9c)
    }
  }
  for (const u of [0.141, 0.856]) ventana(g, detalle, W * u, 5.662, 1.267, 2.229, bronce, 'visillo')
  ventana(g, detalle, W * 0.503, y, W * 0.337, 1.699, bronce, 'cortina', 0.039, 5)
  puerta(g, detalle, W * 0.127, 1.786, 3.212, 0xb17f45, 0x947957, 0.139)
  tienda(g, detalle, W * 0.475, W * 0.266, 2.356, 'cortinaMetal', 0x8e6b5b, bronce, 0x8b4b40)
  tienda(g, detalle, W * 0.823, W * 0.251, 2.394, 'cortinaMetal', 0x927864, bronce)
  cartel(g, detalle, 'Tiara', W * 0.509, 3.093, W * 0.235, 1.058, 0xdac9da, 0x266b94, 0.241, 0.419)
  cartel(g, detalle, 'Joyas Ruart', W * 0.823, 3.07, W * 0.286, 0.909, cal, 0x357b64, 0.217, 0.327)
  if (detalle) {
    panel(W * 0.823, 2.649, 0.238, W * 0.276, 0.063, 0x2e7666)
    label('Style in Silver', W * 0.534, 2.748, 0.281, 1.148, 0.112, negro)
    for (const s of lados)
      g.ring(W * 0.353 + s * 0.122, 3.116, 0.236, 0.196, 0.287, 0.045, 0x467887)
    g.lamp(W * 0.652, 3.822, 0.173)
    medidor(g, W * 0.273)
  }
}

function libreriaOruroSeis(g, detalle) {
  const { W, H, band, box, panel, label } = g,
    b = W * 0.468
  if (!detalle) {
    band(H - 0.07, 0.126, 0.169, 0xc59379)
    revestir(g, H - 0.161, 0xb77668, 'estuco', 4.02, 0.011)
    band(3.506, 1.019, 0.069, 0xd79946)
    box(W * 0.241, 1.548, 0.029, W * 0.48, 2.92, 0.069, 0x274e8e)
    box(W * 0.749, 1.555, 0.029, W * 0.503, 2.931, 0.078, 0xa83e33)
    box(W * 0.237, 4.291, 0.371, W * 0.477, 0.704, 0.821, 0xb87864)
  }
  ventana(g, detalle, W * 0.735, 5.607, W * 0.331, 1.726, bronce, 'cortina', 0.042, 4)
  ventana(g, detalle, W * 0.259, 5.621, W * 0.216, 2.11, bronce, 'cristal')
  tienda(g, detalle, W * 0.236, W * 0.214, 2.431, 'celulares', 0xad9d79, cal, false, 0.097)
  for (const u of [0.657, 0.862])
    tienda(g, detalle, W * u, W * 0.188, 2.385, 'libros', 0xf9dcc0, 0xa34836, false, 0.103)
  if (!detalle) {
    panel(W * 0.752, 2.821, 0.158, W * 0.403, 0.651, 0xb5a48b, 'cristal')
    panel(W * 0.236, 2.684, 0.143, W * 0.218, 0.553, 0xdbd0af, 'metal')
  } else {
    for (let j = 0; j < 21; j++)
      panel(W * (0.553 + j * 0.0199), 2.806, 0.179, 0.025, 0.638, 0x423929)
    for (const s of lados) {
      const x = W * 0.234 + b * s * 0.357
      const y = 1.766
      for (let i = 0; i < 3; i++)
        sello(
          g,
          x - 0.317 + i * 0.083,
          y + 0.078,
          0.082 + i * 0.006,
          0.058 + 0.031 * i,
          [rojo, 0x62934e, 0xe7ad39][i],
        )
      g.ring(x + 0.028, y, 0.109, 0.342, 0.375, 0.019, cal, 17)
      label('tigo', x + 0.029, y, 0.128, 0.608, 0.226, cal)
    }
    medidor(g, W * 0.482)
    pendon(g, W * 0.781, 3.706, 'LIBRERÍA ORURO', 'rojo', 1.454)
    pendon(g, W * 0.781, 4.435, 'AUDITORÍA', 'marino', 1.284)
    pendon(g, 0.219, 3.608, 'SERVICIO TÉCNICO', 'blanco', 1.359)
  }
}

function boutiqueSeis(g, detalle) {
  const { W, H, band, label } = g
  if (!detalle) {
    band(0.426, 0.612, 0.039, 0xb55c48)
    revestir(g, 3.596, 0xfbfbf5, 'estuco', 0.731, 0.014)
    band(H - 0.176, 0.141, 0.221, marfil)
    band(H - 0.414, 0.093, 0.131, cal)
  }
  for (const u of [0.175, 0.779]) ventana(g, detalle, W * u, 5.739, 1.109, 1.532, nogal, 'visillo')
  puerta(g, detalle, W * 0.137, 1.109, 2.882, 0x563727, cal, 0.065)
  puerta(g, detalle, W * 0.448, 1.983, 2.337, 0xf4eee3, cal, 0.119)
  puerta(g, detalle, W * 0.811, 1.729, 2.765, 0xe7e5d9, cal, 0.089)
  cartel(
    g,
    detalle,
    'BOUTIQUE',
    W * 0.801,
    3.244,
    W * 0.377,
    0.799,
    0xe6d6d2,
    0x963f5c,
    0.148,
    0.316,
  )
  if (detalle) {
    medidor(g, W * 0.251)
    for (let j = 0; j < 6; j++)
      label('FOTOC.'.charAt(j), W * 0.242, 2.641 - j * 0.316, 0.136, 0.196, 0.238, azul)
  }
}

function tottoSeis(g, detalle) {
  const { W, H, band, panel, box, label } = g
  if (!detalle) {
    band(H - 0.109, 0.238, 0.251, marfil)
    revestir(g, 3.817, 0xf6eee1, 'estuco', 0.117, 0.023)
    box(W * 0.474, 3.818, 0.446, W * 0.942, 0.604, 0.907, 0xab9a81)
    for (let i = 0; i < 3; i++) box(W * (0.107 + i * 0.399), 5.323, 0.138, 0.305, 3.02, 0.367, cal)
  }
  for (const u of [0.298, 0.723])
    ventana(g, detalle, W * u, 5.555, W * 0.263, 2.169, bronce, 'visillo', 0.037, 4)
  puerta(g, detalle, W * 0.308, 2.448, 2.749, 0xe0ddd4, cal, 0.077)
  tienda(g, detalle, W * 0.802, 1.264, 2.706, 'cristal', 0x857968, bronce)
  cartel(g, detalle, 'TOTTO', W * 0.295, 3.115, 3.214, 0.829, 0x453831, cal, 0.262)
  cartel(
    g,
    detalle,
    'CONSULTORÍA TRIBUTARIA',
    W * 0.434,
    4.659,
    W * 0.75,
    1.113,
    azul,
    cal,
    1.012,
    0.332,
  )
  cartel(g, detalle, 'YANBAL', W * 0.805, 2.443, 1.079, 0.451, 0xd5844f, cal, 0.286, 0.198)
  cartel(g, detalle, 'SPAC', W * 0.668, 2.051, 0.913, 0.779, 0x286199, 0xf8ac49, 0.157, 0.298)
  if (detalle) {
    for (const u of [0.087, 0.535]) {
      const x = W * u
      for (const s of lados) {
        sello(g, x + s * 0.191, 2.409, 0.093, 0.148, s < 0 ? rojo : 0xeaab39)
        g.line(x + s * 0.23, 2.027, x + s * 0.163, 0.918, 0.099, 0.139, negro)
      }
      g.arch(x, 1.954, 0.101, 0.504, 0.155, 0.149, negro, null, 12, 0.036)
    }
    label('ASESORAMIENTO   •   CONTABILIDAD', W * 0.473, 4.377, 1.044, W * 0.529, 0.132, cal)
    panel(W * 0.796, 3.057, 0.149, 1.224, 0.742, 0xe7dfd3, 'afiches')
    medidor(g, W * 0.641)
    g.lamp(W * 0.717, 3.592, 0.124)
  }
}
export const joyasOctubre = {
  puntoEntelSeis,
  granOpticaSeis,
  joyasSeis,
  libreriaOruroSeis,
  boutiqueSeis,
  tottoSeis,
}
