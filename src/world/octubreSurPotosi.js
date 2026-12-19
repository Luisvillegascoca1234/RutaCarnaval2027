import { ventana } from './carpinteria'
import { vano, garabato } from './potosiNorteCasas'
import { cal, blanco, hierro, lados, puertaVieja, revestir } from './octubreNortePiezas'
import {
  nogal,
  madera,
  fresa,
  piedra,
  humo,
  puerta,
  medidor,
  ventanaBaja,
  sillar,
} from './octubreSurOficios'
import { potosiBallivian } from './octubreSurBallivian'
import { curvaPotosi } from './octubreSurCurva'
import { potosiAldanaOeste } from './octubreSurAldanaOeste'
import { potosiAldanaEste } from './octubreSurAldanaEste'

const ballivian = 'BALLIVIÁN'

function puertaRayada(g, detalle, x, b, h, c) {
  const y = 0.145 + h / 2
  if (!detalle) {
    g.panel(x, y, 0.045, b, h, c, 'porton')
    g.frame(x, y, 0.154, b, h, 0x483e37, 0.092, 0.137)
    return
  }
  for (const s of lados) {
    for (let i = 0; i < 14; i++) {
      const l = (i * h) / 14,
        r = l + 0.177
      g.line(
        x + (s * b) / 2,
        l + 0.15,
        x + s * 0.002,
        Math.min(r + 0.691, h + 0.148),
        0.069,
        0.03,
        0x5a4034,
      )
    }
  }
  g.box(x, y, 0.083, 0.056, h, 0.062, hierro)
}

function ocrePotosiSur(g, detalle) {
  const { W, H, p, panel, band } = g
  sillar(g, detalle, 0.896, 0x4f5760, 0xa3abaf, 3, 0.47)
  if (!detalle) {
    panel(W / 2, 2.089, 0.017, W, 2.379, 0xece3ce, 'cemento')
    band(H - 0.628, 0.95, 0.033, 0xe8ddc7)
    band(H - 0.118, 0.156, 0.223, 0xc99a59)
    band(H - 0.011, 0.076, 0.26, humo)
  }
  if (p.ochava) {
    vano(g, detalle, W * 0.543, 1.204, 2.532, 0x82634a, 'madera', 0x977864)
    if (detalle) garabato(g, 0.074, 0.294 * W, 1.69, 0x55524f)
  } else if (p.calle === ballivian) {
    ventana(g, detalle, W * 0.491, 4.687, 1.234, 1.44, nogal, 'cortina', 0.057, 3)
    ventanaBaja(g, detalle, W * 0.632, 1.162)
  } else {
    for (let t of [0.186, 0.806])
      ventana(g, detalle, W * t, 4.638, 1.782, 1.57, nogal, 'visillo', 0.055, 3)
    ventanaBaja(g, detalle, 0.599 * W, 1.426, 2.13, 1.365)
    puertaRayada(g, detalle, W * 0.243, W * 0.343, 2.486, 0xceae82)
    if (detalle) garabato(g, 0.712 * W, 0.898 * W, 1.39, 0x484247)
  }
}

// Listeles de distintas piedras debajo de los ventanales de la planta
// alta. Se ajusta la última laja al ancho real de la ventana.
function listeles(g, x, y, b, h, d) {
  const tonos = [0x857871, 0xadac93, 0xe5d8bf, 0x575b56, 0xaea892, 0xcebc9c, 0xd8ccb2]
  for (let i = 0; i < 8; i++) {
    let a = x - b / 2,
      fin = x + b / 2
    while (a < fin - 0.008) {
      const l = Math.min(0.269 + g.r() * 0.361, fin - a)
      g.panel(
        a + l / 2,
        y - h / 2 + ((i + 0.5) * h) / 8,
        d,
        l - 0.009,
        h / 8 - 0.011,
        tonos[Math.floor(g.r() * tonos.length)],
      )
      a += l
    }
  }
}
function centroPotosiSur(g, detalle) {
  const { p, W, H, box, band, panel, label, grille } = g
  const oeste = p.calle === ballivian,
    base = 0.361
  sillar(g, detalle, 0.647, 0x495359, 0x9b9d98, 3, 0.423)
  if (!detalle) {
    box(W / 2, 1.922, 0.009, W, 2.54, 0.022, 0xf4dfcf)
    box(W / 2, (H + 3.18) / 2, base / 2, W, H - 3.18, base, 0xf2cabb)
    band(3.205, 0.172, 0.461, 0xd76358)
    band(H - 0.267, 0.243, 0.661, 0xf3e9d3)
    band(H - 0.06, 0.196, 0.708, 0x9d4e3c)
  }
  const paños = p.ochava
    ? [[0.435, 0.658, 4]]
    : oeste
      ? [
          [0.139, 0.201, 4],
          [0.381, 0.213, 5],
          [0.638, 0.183, 3],
          [0.877, 0.161, 3],
        ]
      : [
          [0.123, 0.186, 3],
          [0.479, 0.24, 4],
          [0.811, 0.266, 4],
        ]
  for (const [f, m, n] of paños) {
    const x = W * f,
      b = m * W
    ventana(g, detalle, x, 5.495, b, 1.53, 0x713e31, 'visillo', base + 0.061, n)
    if (!detalle) {
      box(x, 4.064, base + 0.022, b + 0.174, 1.069, 0.104, 0x9e8976)
      box(x, 4.67, base + 0.056, b + 0.238, 0.118, 0.188, fresa)
    } else if (!p.ochava) listeles(g, x, 4.058, b + 0.171, 1.055, base + 0.088)
  }
  if (detalle && p.ochava) {
    const b = W * 0.762,
      x = 0.477 * W
    box(x, 3.987, 0.567, b, 1.222, 0.147, 0xfaf4e5)
    const a = x - b * 0.438
    g.ring(a, 4.255, 0.652, 0.132, 0.139, 0.045, 0x247b77, 18)
    panel(a, 4.255, 0.658, 0.176, 0.05, 0x399c89)
    panel(a, 4.255, 0.661, 0.05, 0.174, 0x399c89)
    label('Cruz del Sur', x + 0.032, 4.292, 0.651, b * 0.687, 0.186, 0x427670)
    label('Consultorio Médico de Especialidades', x, 4.073, 0.651, b * 0.918, 0.091, 0x344d5f)
    for (let i = 0; i < 12; i++) {
      const y = (t) => 3.71 + 0.134 * Math.sin((t / 12) * 5.04 - 1.41)
      const at = (t) => x - b * 0.462 + (b * 0.912 * t) / 12
      g.line(at(i), y(i), at(i + 1), y(i + 1), 0.649, 0.066, 0x6e9990)
    }
  }
  if (!p.ochava) {
    const a = W * (oeste ? 0.715 : 0.288)
    for (let y = 3.69; y <= 6.11; y += 0.164)
      for (let j = -1; j <= 1; j++) {
        if (detalle) panel(a + 0.368 * j, y, base + 0.023, 0.333, 0.084, 0xf7dece)
      }
    if (oeste) {
      puerta(g, detalle, 0.123 * W, W * 0.193, 2.667, nogal, 0, 0)
      puerta(g, detalle, 0.706 * W, 1.239, 2.717, nogal, 0, 0)
      if (detalle) grille(0.706 * W, 1.508, 0.181, 1.247, 2.671, 0.326, hierro)
    } else puerta(g, detalle, 0.301 * W, 1.085, 2.744, nogal, 0, 0)
  }
  const rejas = p.ochava
    ? [
        [0.236, 0.235],
        [0.762, 0.237],
      ]
    : oeste
      ? [
          [0.386, 0.226],
          [0.573, 0.095],
          [0.873, 0.113],
        ]
      : [
          [0.117, 0.122],
          [0.488, 0.184],
          [0.795, 0.241],
        ]
  for (let [a, b] of rejas) {
    const m = a * W,
      h = b * W
    ventana(
      g,
      detalle,
      m,
      2.17,
      h,
      1.37,
      0x68392f,
      'visillo',
      0.052,
      Math.max(2, Math.round(h / 0.519)),
    )
    if (detalle) grille(m, 2.17, 0.172, h, 1.383, 0.341, 0x522e25)
    else box(m, 1.448, 0.133, h + 0.228, 0.092, 0.246, fresa)
  }
  if (detalle && !p.ochava) box(oeste ? W - 0.076 : 0.071, H / 2, 0.456, 0.092, H, 0.089, 0x803c2a)
}

// Los faldones convergen sobre las bisectrices de las ochavas.
// La cubierta de teja vieja empieza en el alero, por fuera del muro.
function tejadoCash(g, detalle) {
  const { p, W, H, quad } = g
  const lo = (d) => (p.ochava || p.calle !== ballivian ? -d * 0.42 : 0)
  const hi = (d) => W + (p.ochava || p.calle === ballivian ? d * 0.42 : 0)
  const y = (d) => H + 0.077 + (0.339 - d) * 0.536
  const a = 0.409,
    b = -2.38,
    n = Math.ceil(W / 0.214)
  const punto = (t, d, h = 0) => [lo(d) + (hi(d) - lo(d)) * t, y(d) + h, d]
  if (!detalle) {
    quad(punto(0, a), punto(1, a), punto(1, b), punto(0, b), 0x773f2d)
    quad(punto(0, a, -0.081), punto(1, a, -0.081), punto(1, a), punto(0, a), 0xc5a18a)
    g.box(W / 2, H - 0.019, -1.194, W, 0.098, 2.5, p.color)
    g.box(W / 2, y(b) - 0.066, b, hi(b) - lo(b) + 0.417, 0.141, 0.334, 0x98533a)
    quad(punto(0, b), punto(1, b), [hi(b), H, -4.31], [lo(b), H, -4.31], 0x865343)
    for (const t of [0, 1])
      quad(punto(t, a), punto(t, b), punto(t, b, H - y(b) - 0.033), punto(t, a, -0.113), 0x98553e)
    return
  }
  for (let j = 0; j < n; j++) {
    const c = [0x85513e, 0xa0644b, 0xaf795c, 0x93604a, 0x764935][Math.floor(g.r() * 5)]
    const x = (j + 0.5) / n
    for (const s of lados) {
      const t = (j + 0.5 + s * 0.458) / n
      quad(punto(t, a), punto(x, a, 0.073), punto(x, b, 0.073), punto(t, b), s === 1 ? c : 0x754331)
    }
    for (let k = 1; k <= 6; k++) {
      const d = a + ((b - a) * k) / 7
      quad(
        punto((j + 0.123) / n, d, 0.032),
        punto((j + 0.917) / n, d, 0.032),
        punto((j + 0.917) / n, d - 0.017, 0.057),
        punto((j + 0.123) / n, d - 0.017, 0.057),
        0x663e2a,
      )
    }
    g.arch(
      punto(x, a)[0],
      y(a),
      a + 0.009,
      ((hi(a) - lo(a)) / n) * 0.391,
      0.058,
      0.021,
      c,
      0x422821,
      5,
      0.096,
    )
  }
}

// Tres caras del local. La cinta pintada cambia de pendiente al pasar
// de la calle a la esquina y enlaza con el costado corto de Ballivián.
function cashPotosiSur(g, detalle) {
  const { W, H, p, panel, box, label, quad, band } = g
  const corta = !p.ochava && p.calle === ballivian
  const coro = 0xd7685e,
    oro = 0xffda76,
    verde = 0x186038
  const cota = (t) =>
    corta ? 2.49 - 0.61 * t : p.ochava ? 1.88 - 0.135 * Math.sin(Math.PI * t) : 1.88 + 0.868 * t
  sillar(g, detalle, 0.874, 0xa4947f, 0x564d43, 2, 0.614)
  if (!detalle) {
    band(0.921, 0.07, 0.069, 0x694134)
    band(H - 0.014, 0.127, 0.392, 0xe7deb7)
    for (let i = 0; i < 8; i++) {
      let x = (W * i) / 8,
        y = cota(i / 8),
        a = (W * (i + 1)) / 8,
        h = cota((i + 1) / 8)
      quad([x, 0.93, 0.022], [a, 0.93, 0.022], [a, h, 0.022], [x, y, 0.022], coro)
      g.line(x, y, a, h, 0.032, 0.039, cal)
    }
  }
  tejadoCash(g, detalle)
  if (corta) return
  const puerta = p.ochava ? 0.539 : 0.694,
    m = p.ochava ? 1.826 : 1.465
  const x = W * puerta,
    b = p.ochava ? W * 0.983 : W * 0.57,
    centro = p.ochava ? W / 2 : b / 2
  if (!detalle) {
    panel(x, 1.541, 0.055, m, 2.686, 0x382c2b)
    panel(
      x,
      1.575,
      0.088,
      m - 0.088,
      2.327,
      p.ochava ? 0xc3b89d : 0xf7eac6,
      p.ochava ? 'cristal' : 'abarrotes',
    )
    g.frame(x, 1.538, 0.191, m, 2.601, p.ochava ? blanco : nogal, 0.083, 0.139)
    box(centro, 3.286, 0.142, b, 0.698, 0.198, 0xefdec2)
    panel(centro, 3.286, 0.254, b - 0.041, 0.657, 0x71a554)
    panel(centro, 3.359, 0.26, b - 0.104, 0.409, 0xb34530)
    return
  }
  label('CASH PRO MONEY', centro + 0.016, 3.351, 0.277, b * 0.963, 0.306, oro)
  label('CASH PRO MONEY', centro, 3.378, 0.284, b * 0.953, 0.286, verde)
  g.panel(centro - b * 0.304, 3.382, 0.296, 0.019, 0.371, verde)
  label('PRENDA POR MÁS', centro, 3.083, 0.27, b * 0.792, 0.123, 0x184d33)
  if (p.ochava) {
    box(x, 1.485, 0.188, 0.052, 2.587, 0.075, blanco)
    for (let i = 0; i < 3; i++) box(x, 0.958 + i * 0.746, 0.165, m, 0.05, 0.065, blanco)
    panel(x, 0.572, 0.148, m, 0.554, 0x8b382a)
  } else {
    const a = x + m * 0.658
    medidor(g, W * 0.932, 0.739)
    for (let i = 0; i < 2; i++)
      box(x, 0.159 + i * 0.109, 0.241 - i * 0.056, m + 0.152, 0.127, 0.459 - i * 0.109, piedra)
    panel(x, 0.476, 0.183, m, 0.217, 0x354b83)
    for (let j = 0; j < 10; j++) panel(x + (j - 4.5) * 0.144, 0.451, 0.191, 0.026, 0.054, oro)
    panel(a, 1.82, 0.217, 0.399, 1.634, 0xdcc5b4, 'afiches')
  }
}

// Balcón en voladizo corto y balaustres torneados de la esquina suroeste.
// Cada hueco lleva otra moldura de yeso encima de la piedra.
function maderaPotosiSur(g, detalle) {
  const { p, W, H, box, panel, band, round } = g
  const retorno = !p.ochava && p.calle === ballivian
  if (!detalle) {
    revestir(g, 0.678, 0x958068)
    band(0.721, 0.099, 0.098, 0xb4a493)
    band(3.981, 0.143, 0.142, 0xbdab93)
    band(H - 0.306, 0.201, 0.154, 0xd8c29d)
    band(H - 0.052, 0.118, 0.323, 0x915134)
  }
  const ejes = retorno ? [0.213, 0.767] : [p.ochava ? 0.474 : 0.47]
  for (const [i, t] of ejes.entries()) {
    const x = t * W,
      b = 1.298,
      marco = 0xe4d8bf
    const ventanaPB = retorno && !i
    if (ventanaPB) ventanaBaja(g, detalle, x, 1.25, 1.782, 2.026)
    else puertaVieja(g, detalle, x, b, 2.768, 0x55392e)
    ventana(g, detalle, x, 5.24, b, 2.218, 0x50382f, 'cortina', 0.049, 2)
    if (!detalle) {
      for (let [y, h] of [
        [ventanaPB ? 1.777 : 1.546, ventanaPB ? 2.11 : 2.851],
        [5.24, 2.228],
      ]) {
        g.frame(x, y, 0.144, b + 0.113, h, marco, 0.159, 0.121)
        box(x, y + h / 2 + 0.174, 0.136, b + 0.728, 0.119, 0.231, 0xebdfc9)
        box(x, y + h / 2 + 0.244, 0.153, b + 0.802, 0.059, 0.326, 0xb3a186)
      }
      box(x, 4.009, 0.151, 1.811, 0.143, 0.477, marco)
      box(x, 4.9, 0.419, 1.721, 0.099, 0.093, nogal)
    } else {
      for (const y of [4.376, 4.75, 5.344, 5.854]) panel(x, y, 0.125, b, 0.047, nogal)
      box(x, 4.203, 0.423, 1.732, 0.072, 0.094, nogal)
      for (let j = -5; j <= 5; j++) {
        const a = x + j * 0.154
        const r = Math.abs(j) === 5 ? 0.058 : 0.032
        box(a, 4.538, 0.42, 2 * r, 0.751, 2 * r, nogal)
        round(a, 4.29, 4.574, 0.42, r * 1.42, madera, r * 0.82, 5)
        round(a, 4.619, 4.815, 0.42, r * 0.72, madera, r * 1.5, 5)
      }
      for (const s of lados) box(x + 0.796 * s, 4.906, 0.244, 0.085, 0.08, 0.412, nogal)
    }
  }
  if (detalle) {
    garabato(g, 0.066, W * (retorno ? 0.097 : 0.245), 1.331, 0x56443a)
    if (!p.ochava) garabato(g, 0.676 * W, 0.951 * W, 1.083, 0x604b43)
  }
}

export const potosiSur = {
  ...curvaPotosi,
  ...potosiAldanaOeste,
  ...potosiAldanaEste,
  ...potosiBallivian,
  cashPotosiSur,
  centroPotosiSur,
  maderaPotosiSur,
  ocrePotosiSur,
}
