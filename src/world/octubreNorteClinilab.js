import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'
import { ventana } from './carpinteria'
import {
  cal,
  blanco,
  gris,
  oscuro,
  vino,
  hierro,
  rojo,
  lados,
  puertaVieja,
  revestir,
  vidrios,
} from './octubreNortePiezas'

const aluminio = 0x9b9d98,
  arena = 0xe8c597,
  oxido = 0xce603d,
  celeste = 0xa5c4ca,
  carbon = 0x565956
const esmeralda = 0x177879
const franjaClinica = 0x868475

// El cerramiento del nivel de laboratorio envuelve la esquina con el
// solar. Más arriba el paño se repliega junto a las terrazas centrales.
function persianas(g, detalle, y, h, c, hojas) {
  const { W, panel, box } = g
  vidrios(g, detalle, W / 2, y + h * 0.504, W, h - 0.048, 0.024, celeste, false, hojas, aluminio)
  if (!detalle) {
    box(W / 2, y + 0.071, 0.013, W, 0.164, 0.133, c)
    box(W / 2, y + h - 0.081, 0.015, W, 0.187, 0.137, c)
  } else {
    const n = Math.ceil(h / 0.157)
    for (let i = 1; i < n; i++) {
      const a = y + (h * i) / n
      panel(W / 2, a, 0.068, W - 0.023, 0.089, i % 4 === 0 ? 0x9c9c94 : 0xc1bcac)
    }
    for (let j = 0; j <= hojas; j++)
      box((W * j) / hojas, y + h / 2, 0.075, 0.055, h - 0.27, 0.072, 0x777c7b)
  }
}

function baranda(g, detalle, y, alto = 0.935) {
  const { W, box } = g
  if (!detalle) {
    box(W * 0.5, y + alto, 0.129, W, 0.077, 0.072, carbon)
    box(W * 0.5, y + 0.174, 0.128, W, 0.069, 0.07, aluminio)
  } else {
    for (const f of [0.344, 0.576, 0.788]) box(W / 2, y + alto * f, 0.121, W, 0.048, 0.06, aluminio)
    const n = Math.ceil(W / 1.574)
    for (let j = 0; j <= n; j++) box((W * j) / n, y + alto / 2, 0.117, 0.058, alto, 0.073, carbon)
  }
}

function comerciosClinica(g, detalle) {
  const { W, box, panel, label, grille } = g
  const al = W * 0.287,
    b = W * 0.571
  if (!detalle) {
    box(W / 2, 1.775, -0.04, W, 3.561, 0.276, franjaClinica)
    panel(W * 0.128, 1.674, 0.125, W * 0.191, 2.957, cal, 'libros')
    panel(W * 0.294, 1.612, 0.116, W * 0.117, 2.956, cal, 'abarrotes')
    panel(W * 0.457, 1.659, 0.136, W * 0.178, 2.966, 0xb5b0aa, 'espejo')
    panel(W * 0.422, 1.646, 0.169, 1.221, 2.985, oscuro)
    panel(W * 0.679, 1.656, 0.128, W * 0.158, 2.986, 0xbcb5ad, 'cristal')
    panel(W * 0.863, 1.673, 0.123, W * 0.179, 2.956, 0x7d6f59, 'abarrotes')
    for (const f of [0.023, 0.229, 0.366, 0.598, 0.761, 0.964])
      box(W * f, 1.822, 0.174, 0.2, 3.323, 0.306, 0xd7c6ac)
    box(W * 0.868, 2.753, 0.454, W * 0.178, 0.698, 0.713, 0xf0c629)
    box(W * 0.854, 0.331, 0.186, W * 0.174, 0.355, 0.366, 0xaaa18e)
  } else {
    for (const [j, c] of [0xc03d2e, 0xfb822e, 0x93bf46].entries())
      label(
        ['VENTA DE LIBROS', 'FOTOCOPIAS', 'PLASTIFICADOS'][j],
        W * 0.127,
        2.865 - j * 0.307,
        0.187,
        W * 0.179,
        0.235,
        c,
      )
    rejas(g, W * 0.129, 1.62, 0.17, W * 0.185, 2.874, aluminio)
    for (const y of [0.671, 1.099, 2.044]) panel(W * 0.129, y, 0.206, W * 0.189, 0.045, aluminio)
    box(al + 0.921, 1.586, 0.295, 0.247, 2.57, 0.105, hierro)
    for (const [j, s] of [...'FOTOCOPIAS'].entries())
      label(s, al + 0.922, 2.68 - j * 0.243, 0.36, 0.203, 0.177, 0xf8a648)
    label('PIL', W * 0.834, 2.765, 0.846, 0.72, 0.372, 0x2b4476)
    for (const s of lados)
      g.ring(W * 0.867 + s * 0.911, 2.769, 0.851, 0.053, 0.057, 0.156, 0x1e4689)
    panel(b - 0.984, 1.749, 0.225, 0.729, 0.977, cal, 'afiches')
    g.ring(0.388, 2.677, 0.356, 0.008, 0.008, 0.291, 0x274881)
    label('tigo', 0.388, 2.677, 0.379, 0.46, 0.163, blanco)
    grille(W * 0.953, 1.371, 0.209, 0.423, 2.377, 0.198, aluminio)
    for (const f of [0.286, 0.461, 0.653]) {
      const x = W * f,
        ancho = f === 0.461 ? W * 0.19 : W * 0.148
      for (let i = 0; i < 7; i++)
        box(x, 3.182 - i * 0.043, 0.269 + i * 0.131, ancho, 0.037, 0.057, aluminio)
      for (const s of lados)
        box(x + s * ancho * 0.468, 3.043, 0.663, 0.066, 0.059, 1.006, carbon, -0.292)
    }
  }
}

function clinilabNorte(g, detalle) {
  const { W, H, box, plano, round } = g
  const h = (H - 3.54) / 7.225,
    d = 14.38,
    cielo = H - h * 1.237,
    x = W * 0.353,
    b = W * 0.643,
    apoyo = W * 0.564
  const base = 3.54,
    med = plano(0, -d, 0, -0.047)
  if (!detalle) {
    box(W * 0.217, H / 2, -d / 2, W * 0.434, H, d, arena)
    box(W * 0.706, cielo / 2, -d / 2, W * 0.588, cielo, d, 0xe6be92)
    box(W / 2, (base + h) / 2, -d / 2, W + 0.11, base + h, d + 0.114, franjaClinica)
    box(W * 0.451, cielo * 0.5, -1.779, W * 0.154, cielo, 2.945, 0xdebb92)
    box(W * 0.434, H - 0.867, -d / 2, 0.221, 2.857, d + 0.388, oxido)
    box(W * 0.215, H - 0.105, -d / 2, W * 0.437, 0.21, d + 0.54, 0xe5c698)
    box(W * 0.716, cielo - 0.105, -d / 2, W * 0.568, 0.211, d + 0.472, 0xdabe8e)
    round(apoyo, 0.145, cielo + 0.366, 0.523, 0.294, oxido, 0.295, 14)
    med.box(d * 0.269, (H + base + h) / 2, 0.12, 2.713, H - base - h, 0.177, oxido)
    for (let k = 0; k < 6; k++) {
      const y = base + h * (1.481 + k)
      for (const s of lados) med.panel(d * 0.269 + s * 1.679, y, 0.107, 0.678, h - 0.284, 0x985038)
      med.panel(d * 0.269, y, 0.243, 0.645, 0.39, 0x997c6a, 'cristal')
    }
    for (let k = 0; k < 4; k++)
      box(W * (0.203 + 0.018 * k), H + 0.662, -d * 0.763, 0.048, 2.751 - k * 0.426, 0.048, hierro)
  }
  comerciosClinica(g, detalle)
  // Nivel completamente vidriado, con cartel en la medianera del sur.
  const frente = plano(0, 0.792, W * 0.535, 0.792),
    retorno = plano(0, -0.171, 0, 0.792)
  for (const t of [frente, retorno]) {
    vidrios(
      t,
      detalle,
      t.W / 2,
      base + h * 0.496,
      t.W,
      h,
      0.04,
      0xabc4b8,
      false,
      t === frente ? 7 : 1,
      aluminio,
    )
    baranda(t, detalle, base, 0.947)
    if (!detalle) t.band(base, 0.292, 0.287, franjaClinica, -0.204)
    else {
      const a = t.W * 0.229
      t.panel(a, base + h * 0.61, 0.084, t.W * 0.426, 1.288, 0x89b2a3)
      t.label('CLINILAB', a, base + h * 0.669, 0.118, t.W * 0.379, 0.275, 0x206e6c)
      if (t === frente)
        t.label('LABORATORIO CLÍNICO', a, base + h * 0.54, 0.125, 3.227, 0.153, 0x336f70)
    }
  }
  if (detalle) banderola(g, 0.126, 5.447, 'LABORATORIO', 'verde', true, 0.59, 0.641)
  for (let j = 1; j <= 6; j++) {
    const y = base + j * h,
      ultima = j === 6
    const volumen = plano(0.037, 0.819, x, 0.819),
      vuelta = plano(0.037, -0.061, 0.037, 0.819)
    for (const t of [volumen, vuelta]) {
      persianas(t, detalle, y, h, arena, t === volumen ? 6 : 1)
      baranda(t, detalle, y + 0.136, 0.627)
    }
    if (!detalle) {
      box(x / 2, y, 0.47, x, 0.238, 1.046, arena)
      box(x / 2, y + h - 0.067, 0.477, x, 0.188, 1.042, arena)
    }
    if (ultima) continue
    const interior = plano(x, 0.753, apoyo - 0.161, 0.167)
    persianas(interior, detalle, y, h, arena, 3)
    persianas(plano(apoyo + 0.041, 0.093, b, 0.093), detalle, y, h, arena, 1)
    const central = plano(x, 0.826, b, 0.826)
    baranda(central, detalle, y + 0.056, 0.963)
    if (!detalle) {
      box((x + b) / 2, y, 0.507, b - x, 0.207, 1.016, arena)
      box((x + b) / 2, y + h - 0.053, 0.512, b - x, 0.186, 1.027, arena)
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = base + j * h,
      c = j === 0 ? franjaClinica : arena
    const frente = plano(b, 0.893, W, 0.893)
    persianas(frente, detalle, y + 0.827, h - 0.827, c, 6)
    persianas(plano(b, 0.142, b, 0.891), detalle, y + 0.827, h - 0.827, c, 1)
    if (!detalle) {
      box((W + b) * 0.5, y + 0.335, 0.493, W - b, 0.949, 1.032, c)
      box((W + b) * 0.5, y + h - 0.067, 0.507, W - b, 0.201, 1.034, c)
    }
  }
  if (!detalle) {
    box(W * 0.481, base + 0.901, 0.391, 1.193, 1.794, 0.583, franjaClinica)
    box(W * 0.588, base + h * 0.5, 0.149, W * 0.107, h, 0.179, 0x939792)
  }
}

function calaminaGerardo(g, detalle) {
  const { W, box, quad, plano, panel } = g
  const fin = W * 0.567,
    separacion = fin / 7
  if (!detalle) {
    box(W * 0.5, 0.081, -5.715, W, 0.17, 11.36, 0x947965)
    box(W / 2, 1.764, -10.593, W, 3.497, 0.362, 0x9c6856)
    box(W * 0.745, 0.721, -0.148, W * 0.426, 1.261, 0.217, 0x845f43)
    box(W * 0.753, 1.454, -0.154, W * 0.487, 2.793, 0.142, 0x3a3528)
    for (const x of [fin, W * 0.763]) {
      box(x, 1.594, 0.071, 0.369, 2.975, 0.327, piedraMuro)
      box(x, 2.986, 0.089, 0.44, 0.098, 0.421, gris)
    }
    panel(W * 0.881, 1.384, 0.068, W * 0.198, 2.141, 0x7a4e41, 'porton')
    box(W * 0.701, 0.937, 0.355, 1.73, 1.56, 1.064, 0x24447b)
    box(W * 0.701, 1.814, 0.416, 1.741, 0.368, 0.908, 0x376398)
    box(W * 0.701, 2.011, 0.333, 1.741, 0.119, 0.651, 0x5574a2)
  } else {
    rejas(g, W * 0.777, 1.752, 0.065, W * 0.389, 2.226, 0x493735)
    for (const s of lados) {
      box(W * 0.701 + s * 0.864, 1.085, 0.383, 0.027, 1.66, 1.069, 0x264582)
      box(W * 0.701 + s * 0.568, 0.189, 0.667, 0.121, 0.168, 0.231, 0x242932)
    }
    for (const a of [0.819, 0.864, 0.922])
      panel(W * a, 1.776, 0.121, 0.619, 0.577, 0xc69881, 'afiches')
    const lateral = plano(0.1, -0.162, 0.1, -9.851)
    lateral.panel(4.737, 1.316, 0.084, 9.608, 2.495, 0xbc866a, 'ladrillo')
  }
  for (let i = 0; i < 7; i++) {
    const a = i * separacion,
      b = a + separacion + 0.027,
      H = [2.648, 2.939, 3.6, 3.433, 3.479, 3.358, 3.293][i],
      v = 0.074 + i * 0.009
    const p = (k) => [
      a + separacion * k,
      H + 0.16 * Math.cos(k + i),
      v + Math.sin(k * 3 + i) * 0.074,
    ]
    if (!detalle) {
      const [x, y, d] = p(0),
        [u, t, e] = p(1)
      quad([x, 0.102, d], [b, 0.123, e], [u, t, e], [x, y, d], 0x848889)
      for (let j = 0; j <= 4; j++)
        panel(
          a + ((j + 0.5) * separacion) / 5,
          H * 0.463,
          v + 0.076,
          0.13,
          H * 0.816,
          0x767b7e,
          'metal',
        )
    } else {
      panel(a + 0.354, 1.23 + (i % 3) * 0.147, v + 0.104, 0.428, 0.61, 0x959087, 'afiches')
      for (let j = 0; j < 6; j++)
        panel(a + ((j + 0.5) * separacion) / 6, H / 2, v + 0.083, 0.027, H - 0.077, 0x54585d)
    }
  }
}

const piedraMuro = 0x978576

function antepecho(g, x, y, d, b, h) {
  const { box, panel } = g
  box(x, y, d, b, h, 0.181, esmeralda)
  const n = Math.ceil(b / 2.4)
  for (let i = 0; i < n; i++)
    panel(
      x - b / 2 + ((i + 0.5) * b) / n,
      y + 0.014,
      d + 0.099,
      b / n - 0.018,
      h - 0.239,
      0xddaa87,
      'ladrillo',
    )
}

function chaguaya(g, detalle) {
  const { W, H, box, panel, frame, grille, label } = g
  const h = (H - 3.849) / 3,
    bronce = 0x986739,
    x = W * 0.751,
    b = W * 0.438
  if (!detalle) {
    revestir(g, 3.889, 0x2d7b75, 'cemento')
    panel(W * 0.237, 1.653, 0.051, W * 0.397, 2.895, 0xebaa51, 'porton')
    panel(x, 1.681, 0.063, b, 2.945, cal, 'botica')
    antepecho(g, W * 0.855, 0.702, 0.13, W * 0.226, 1.068)
    box(x, 3.069, 0.146, b, 0.577, 0.226, 0x207c7d)
    box(W * 0.231, 3.289, 0.128, W * 0.419, 1.125, 0.174, 0x177551)
    box(W * 0.119, 1.633, 0.129, W * 0.162, 2.916, 0.137, 0xe0a346)
    box(W * 0.264, 1.633, 0.129, W * 0.147, 2.916, 0.137, 0xdba456)
    panel(W * 0.399, 2.568, 0.111, W * 0.087, 0.811, 0xd2b48a, 'visillo')
    g.band(H - 0.193, 0.231, 0.691, blanco)
  } else {
    for (const a of [W * 0.116, W * 0.265])
      for (let i = 0; i < 8; i++)
        for (const s of lados) {
          g.line(a, 2.744 - i * 0.292, a + W * 0.068 * s, 2.206 - i * 0.292, 0.216, 0.021, 0x875327)
        }
    panel(W * 0.18, 1.724, 0.237, 0.578, 0.764, cal, 'afiches')
    for (let j = 0; j <= 12; j++)
      box(W * (0.521 + j * 0.019), 1.439, 0.249, 0.032, 2.57, 0.036, rojo)
    grille(W * 0.636, 1.427, 0.268, W * 0.234, 2.6, 0.439, rojo)
    grille(x, 2.587, 0.281, b, 0.389, 0.419, rojo)
    frame(x, 1.481, 0.296, b, 2.609, rojo, 0.037, 0.089)
    label('Farmacias', W * 0.686, 3.217, 0.268, W * 0.193, 0.127, blanco)
    label('Virgen de Chaguaya', x, 3.039, 0.268, W * 0.331, 0.283, blanco)
    for (const s of lados) {
      const a = x + s * (b * 0.449)
      panel(a, 3.074, 0.291, 0.363, 0.368, rojo)
      label('+', a, 3.067, 0.298, 0.274, 0.256, blanco)
    }
    label('POLICONSULTORIO', W * 0.135, 3.624, 0.235, W * 0.216, 0.175, cal)
    label('Virgen de Chaguaya', W * 0.338, 3.626, 0.237, W * 0.191, 0.151, cal)
    panel(W * 0.232, 3.489, 0.238, W * 0.402, 0.021, blanco)
    for (const [i, s] of ['ODONTOLOGÍA', 'PEDIATRÍA', 'DERMATOLOGÍA', 'OFTALMOLOGÍA'].entries()) {
      const x = W * (0.08 + i * 0.101)
      label(s, x, 3.311, 0.241, W * 0.093, 0.124, cal)
      label(['CIRUGÍA', 'NIÑOS', 'CONSULTAS', 'ADULTOS'][i], x, 2.984, 0.243, W * 0.082, 0.094, cal)
      panel(x + W * 0.052, 3.115, 0.242, 0.024, 0.733, cal)
    }
    banderola(g, W * 0.464, 3.629, 'CONSULTORIO', 'verde', false, 1.783)
    for (let i = 0; i < 12; i++)
      label('OFTALMOLOGÍA'[i], W * 0.348, 2.451 - 0.17 * i, 0.23, 0.147, 0.147, cal)
  }
  for (let j = 0; j < 3; j++) {
    const y = 3.849 + j * h
    for (const s of lados) {
      const a = W * (0.5 + s * 0.247),
        saliente = s === 1 && j === 1,
        terraza = s === -1 && j === 1
      const d = saliente ? 0.974 : 0.138
      if (!detalle) {
        if (saliente) box(a, y + h / 2, 0.487, b + 0.307, h, 0.973, 0xeab78d)
        if (terraza) box(a, y + 0.27, 0.533, b + 0.32, 0.335, 1.12, cal)
        antepecho(g, a, y + 0.443, terraza ? 0.995 : d + 0.107, b + 0.369, 0.881)
      }
      vidrios(g, detalle, a, y + h * 0.577, b, h * 0.605, d + 0.05, 0xc7b393, true, 6, bronce)
      if (detalle) {
        frame(a, y + h * 0.577, d + 0.115, b + 0.033, h * 0.611, bronce, 0.109, 0.079)
        if (terraza) g.railing(a, y + 0.868, 1.031, b, 0.471, 0x79372e)
      }
    }
  }
}

function superSolNorte(g, detalle) {
  const { W, H, box, panel, label } = g
  const c = 0xe6ca79,
    azul = 0x284e85
  if (!detalle) {
    revestir(g, 4.499, 0xd0c1af, 'azulejos')
    panel(W * 0.175, 1.549, 0.041, W * 0.309, 2.783, cal, 'abarrotes')
    panel(W * 0.461, 1.472, 0.053, W * 0.207, 2.698, 0xe2c899, 'cortinaMetal')
    panel(W * 0.72, 1.472, 0.037, W * 0.169, 2.698, cal, 'abarrotes')
    box(W * 0.175, 3.488, 0.283, W * 0.328, 1.263, 0.539, 0xb72426)
    box(W * 0.72, 3.19, 0.158, W * 0.184, 0.826, 0.255, 0xd37850)
    for (const a of [0.573, 0.814]) {
      panel(a * W, 1.801, 0.094, W * 0.105, 2, cal, 'afiches')
      box(a * W, 0.615, 0.368, W * 0.107, 0.963, 0.739, 0xf3c74a)
      box(a * W, 1.101, 0.378, W * 0.108, 0.117, 0.74, 0x5484ad)
      panel(a * W, 0.718, 0.742, W * 0.089, 0.532, cal, 'afiches')
    }
    for (const s of lados) {
      const x = W * (0.46 + s * 0.304)
      box(x, 8.171, 0.439, W * 0.295, 2.999, 0.887, 0xdc7969)
      box(x, 9.78, 0.473, W * 0.314, 0.174, 0.978, 0xf2dfb9)
    }
    g.band(H - 0.19, 0.185, 0.282, 0x943f3c)
  } else {
    g.grille(W * 0.174, 1.536, 0.167, W * 0.301, 2.76, 0.438, c)
    rejas(g, W * 0.174, 1.536, 0.183, W * 0.302, 2.781, c)
    label('super', W * 0.151, 3.611, 0.584, 1.45, 0.398, cal)
    label('Sol', W * 0.269, 3.611, 0.587, 0.933, 0.414, 0xdbe871)
    panel(W * 0.228, 3.242, 0.582, W * 0.18, 0.27, 0xe2c432)
    label('MÁS CERCA', W * 0.228, 3.234, 0.59, W * 0.16, 0.166, hierro)
    const a = W * 0.054
    g.ring(a, 3.571, 0.586, 0.004, 0.005, 0.138, cal)
    for (let i = 0; i < 12; i++) {
      const f = (i * Math.PI) / 6
      g.line(
        a + 0.19 * Math.sin(f),
        3.578 + 0.19 * Math.cos(f),
        a + 0.32 * Math.sin(f),
        3.578 + 0.321 * Math.cos(f),
        0.598,
        0.036,
        cal,
      )
    }
    label('PROVEEDORA', W * 0.721, 3.412, 0.293, W * 0.123, 0.107, azul)
    label('PRECIO BUENO', W * 0.721, 3.14, 0.296, W * 0.164, 0.231, azul)
    g.ring(W * 0.461, 1.42, 0.107, 0.131, 0.131, 0.029, rojo)
    label('E', W * 0.461, 1.42, 0.117, 0.157, 0.181, hierro)
    g.line(W * 0.461 - 0.095, 1.521, W * 0.461 + 0.094, 1.316, 0.119, 0.031, rojo)
  }
  puertaVieja(g, detalle, W * 0.939, 0.863, 2.749, vino, 0.077)
  for (let i = 0; i < 3; i++) {
    const y = 4.995 + 2.802 * i
    for (const s of lados)
      ventana(
        g,
        detalle,
        W * (0.46 + s * 0.31),
        y,
        W * 0.252,
        1.393,
        cal,
        'cortina',
        i === 1 ? 0.904 : 0.034,
        5,
      )
    vidrios(
      g,
      detalle,
      W * 0.459,
      4.601 + i * 2.909,
      W * 0.198,
      2.902,
      0.441,
      0x749bbc,
      false,
      3,
      0x424852,
    )
  }
}

export const edificiosClinilab = { clinilabNorte, calaminaGerardo, chaguaya, superSolNorte }
