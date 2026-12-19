import { potosiSur } from './octubreSurPotosi'
import { frenteRotonda, rotondaCurva, naveRotonda } from './octubreSurRotonda'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import {
  blanco,
  cal,
  gris,
  lados,
  hierro,
  pino,
  vidrios,
  puertaVieja,
  revestir,
  arcoRejado,
} from './octubreNortePiezas'

const cajaTeja = 0xb56649,
  vino = 0x854438

// Hilada de piedra, teja canal sobre los garajes y rejas con bastidores
// de madera. Las pendientes desembocan en un mismo canalón horizontal.
function marquesina(g, detalle, x, b, y, vuelo) {
  const { box, quad } = g
  if (!detalle) {
    box(x, y - 0.181, vuelo / 2, b, 0.134, vuelo + 0.1, 0xb24d37, -0.39)
    box(x, y - 0.371, vuelo, b + 0.114, 0.136, 0.119, 0x64372c)
    return
  }
  const n = Math.ceil(b / 0.19),
    paso = b / n
  for (let i = 0; i < n; i++) {
    const a = x - b / 2 + paso * (i + 0.5),
      h = y - 0.273
    for (const s of lados)
      quad(
        [a + s * 0.077, h, vuelo + 0.018],
        [a, h + 0.047, vuelo + 0.018],
        [a, y + 0.134, 0],
        [a + s * 0.077, y + 0.089, 0],
        s > 0 ? 0xd17656 : 0x87402f,
      )
  }
}

function ingaviRoja(g, detalle) {
  const { W, H, p, box, panel, frame } = g
  const n = p.ochava ? 1 : Math.max(2, Math.round(W / 4.53)),
    b = W / n
  if (!detalle) {
    revestir(g, 1.05, 0xa89883, 'piedra')
    g.band(1.057, 0.118, 0.093, 0x77503f)
    g.band(H - 0.105, 0.184, 0.131, 0xdbb293)
    g.band(H - 0.016, 0.108, 0.33, vino)
  }
  for (let i = 0; i < n; i++) {
    const x = b * (i + 0.5),
      bw = Math.min(2.361, b - 0.698)
    const alto = p.ochava ? 1.534 : 1.971
    arcoRejado(g, detalle, x, 4.537, bw, alto + 0.626, 0x6d3428, 0.097)
    if (!detalle) {
      g.arch(
        x,
        4.537 + alto - 0.034,
        0.067,
        bw / 2 + 0.117,
        0.744,
        0.122,
        0xe5c8aa,
        null,
        15,
        0.051,
      )
      for (const s of lados)
        box(x + s * (bw / 2 + 0.156), 4.52 + alto / 2, 0.064, 0.161, alto + 0.075, 0.139, 0xe4c9aa)
      box(x, 4.47, 0.123, bw + 0.657, 0.151, 0.265, 0xc79a81)
    }
    if (p.ochava || !i) {
      const l = Math.min(3.376, b - 0.795)
      if (!detalle) {
        frame(x, 1.644, 0.149, l, 3.03, 0xe6c5a7, 0.136, 0.185)
        panel(x, 1.645, 0.064, l, 3, 0xb97953, 'porton')
      } else {
        for (const s of lados)
          for (let k = 0; k < 9; k++) {
            const f = (k + 0.5) / 9
            g.line(
              x + (s * l * f) / 2,
              0.173,
              x + (s * l) / 2,
              0.173 + 1.57 * (1 - f),
              0.088,
              0.024,
              vino,
            )
            g.line(
              x + (s * l * f) / 2,
              3.131,
              x + (s * l) / 2,
              3.131 - 1.57 * (1 - f),
              0.088,
              0.024,
              vino,
            )
          }
        box(x, 1.639, 0.073, 0.068, 3.018, 0.061, 0x6b412c)
      }
    } else if (i === n - 1) puertaVieja(g, detalle, x, 1.417, 2.82, 0x683024)
    else {
      ventana(g, detalle, x, 1.94, bw, 1.479, vino, 'visillo')
      if (detalle) rejas(g, x, 1.94, 0.169, bw, 1.494, hierro)
    }
  }
  marquesina(g, detalle, W / 2, W, 3.885, 0.82)
}

function rosaTarija(g, detalle) {
  const { p, W, H, band } = g
  if (!detalle) {
    revestir(g, 0.735, 0xaa8f77)
    band(3.456, 0.217, 0.126, 0xf2d9c9)
    band(H - 0.163, 0.226, 0.22, blanco)
    band(H - 0.341, 0.077, 0.171, 0x924a40)
  }
  const n = p.ochava ? 1 : Math.max(2, Math.round(W / 3.8))
  for (let i = 0; i < n; i++) {
    const b = W / n,
      x = b * (i + 0.5),
      ancho = Math.min(2.245, b - 0.81)
    ventana(g, detalle, x, 5.008, ancho, 1.62, blanco, 'visillo', 0.044, 4)
    if (p.ochava || i === 0) puertaVieja(g, detalle, x, Math.min(b - 0.77, 1.467), 2.698, 0x873d33)
    else {
      ventana(g, detalle, x, 1.781, ancho, 1.471, blanco, 'cristal', 0.046, 3)
      if (detalle) rejas(g, x, 1.781, 0.169, ancho, 1.485, blanco)
    }
  }
}

function bloqueIngavi(g, detalle) {
  const { W, H, p, band } = g
  if (!detalle) {
    revestir(g, 0.977, 0x8c8172)
    band(H - 0.122, 0.184, 0.247, 0x907a67)
    band(3.423, 0.087, 0.113, 0xe2d5bd)
  }
  const n = p.ochava ? 1 : Math.max(2, Math.round(W / 3.6))
  for (let i = 0; i < n; i++) {
    const b = W / n,
      x = b * (i + 0.5),
      ancho = Math.min(1.486, b - 0.86)
    ventana(g, detalle, x, 4.971, ancho, 1.37, p.marco || 0x674839, 'visillo', 0.043, 3)
    if (p.ochava || i === 1)
      puertaVieja(g, detalle, x, Math.min(2.176, b - 0.928), 2.702, p.marco || 0x704537)
    else {
      ventana(g, detalle, x, 1.831, ancho, 1.472, 0x725342, 'cortina')
      if (detalle) rejas(g, x, 1.831, 0.152, ancho, 1.438, 0x765449)
    }
  }
}

export const fachadasOctubreSur = {
  ...potosiSur,
  consultorioAldana,
  azulAtrio,
  mundoRotonda,
  lienzoAtrio,
  porteriaAtrio,
  muroSanFelipe,
  patioHospicio,
  miradorVerdeTarija,
  coronacionSanFelipe,
  frenteRotonda,
  rotondaCurva,
  naveRotonda,
  galeriaIngavi,
  boticaTarija,
  miradorPiedra,
  torreAtrio,
  ingaviRoja,
  rosaTarija,
  bloqueIngavi,
}

function cubierta(g, detalle, x, y, b, h, tono = cajaTeja, fondo = 6.942) {
  const { quad, line } = g
  const frente = 0.443
  if (!detalle) {
    quad(
      [x - b / 2, y, 0.124],
      [x + b / 2, y, 0.124],
      [x, y + h, 0.124],
      [x, y + h, 0.124],
      g.p.color,
    )
    for (const s of lados) {
      const a = x + (s * b) / 2
      quad([a, y, frente], [x, y + h, frente], [x, y + h, -fondo], [a, y, -fondo], tono)
      quad(
        [a, y - 0.12, frente],
        [a, y, frente],
        [x, y + h, frente],
        [x, y + h - 0.12, frente],
        cal,
      )
      line(a, y - 0.127, x, y + h - 0.127, frente + 0.008, 0.058, 0x714438)
    }
    g.box(x, y + h, 0.5 * (frente - fondo), 0.139, 0.144, fondo + frente, vino)
    return
  }
  for (const s of lados) {
    for (let a = frente; a > -fondo; a -= 0.213)
      quad(
        [x + (s * b) / 2, y + 0.012, a],
        [x, y + h + 0.012, a],
        [x, y + h + 0.027, a - 0.051],
        [x + (s * b) / 2, y + 0.027, a - 0.051],
        0xd38667,
      )
    for (let j = 1; j < 8; j++) {
      const a = x + (s * b * j) / 16,
        t = y + h * (1 - j / 8)
      quad(
        [a - 0.012, t + 0.055, frente],
        [a + 0.021, t + 0.025, frente],
        [a + 0.021, t + 0.025, -fondo],
        [a - 0.012, t + 0.055, -fondo],
        vino,
      )
    }
  }
}

// Frente visible desde los jardines de la plaza. La cubierta del acceso
// vehicular se prolonga hasta el ventanal en arco del mirador.
function galeriaIngavi(g, detalle) {
  const { W, H, box, panel, frame } = g
  const a = W * 0.219,
    b = W * 0.342
  cubierta(g, detalle, a, H - 0.273, b + 1.146, 1.517, 0x9e5039)
  if (!detalle) {
    revestir(g, 1.026, 0xb5a28b)
    box(a - 0.371 * b, H + 0.628, -1.239, 0.441, 2.122, 0.532, vino)
    box(a - 0.371 * b, H + 1.312, -1.237, 0.523, 0.096, 0.595, 0xcd977d)
    box(a - 0.371 * b, H + 1.724, -1.237, 0.737, 0.159, 0.691, vino)
    box(W * 0.687, H - 0.059, -3.015, 0.626 * W, 0.232, 6.894, 0x9e6148)
    g.band(3.076, 0.142, 0.089, 0xc88667)
  }
  const vano = b * 0.659
  arcoRejado(g, detalle, a, 4.466, vano, 2.972, 0x583d35, 0.184)
  if (detalle) {
    rejas(g, a, 5.622, 0.314, vano, 2.281, hierro)
    g.arch(a, 6.769, 0.321, vano * 0.5 + 0.178, 0.822, 0.116, 0xdcb58e, null, 18, 0.149)
    for (const s of lados)
      box(a + s * (vano * 0.5 + 0.231), 5.579, 0.193, 0.123, 2.419, 0.244, 0xe0bda0)
  }
  for (let j = 0; j < 3; j++) {
    const x = W * (0.504 + j * 0.181),
      l = 0.175 * W
    if (!detalle) frame(x, 5.665, 0.243, l, 2.687, 0x663127, 0.167, 0.24)
    vidrios(g, detalle, x, 5.662, l, 2.686, 0.132, 0xceab9b, true, 4, 0x71342c)
  }
  const puerta = W * 0.75,
    ancho = Math.min(4.919, W * 0.37)
  if (!detalle) {
    panel(W * 0.229, 2.109, 0.031, W * 0.391, 2.096, 0xf4cfbd, 'ladrillo')
    frame(puerta, 1.632, 0.171, ancho, 2.965, cal, 0.164, 0.217)
    panel(puerta, 1.637, 0.095, ancho, 2.974, 0xbd8557, 'porton')
  } else {
    for (const s of lados)
      for (let j = 0; j < 14; j++) {
        const f = j / 14
        g.line(
          puerta + (s * f * ancho) / 2,
          0.196,
          puerta + (s * ancho) / 2,
          0.196 + 1.476 * (1 - f),
          0.14,
          0.021,
          0x774533,
        )
        g.line(
          puerta + (s * f * ancho) / 2,
          3.081,
          puerta + (s * ancho) / 2,
          3.081 - 1.476 * (1 - f),
          0.14,
          0.021,
          0x774533,
        )
      }
    box(puerta, 1.607, 0.128, 0.047, 2.867, 0.053, 0x562c1d)
  }
  puertaVieja(g, detalle, 0.457 * W, 1.514, 2.866, 0x874731)
  marquesina(g, detalle, W / 2, W, 3.734, 0.858)
}

function boticaTarija(g, detalle) {
  const { W, H, panel, box } = g
  const b = W / 3
  if (!detalle) {
    revestir(g, 1.213, 0xc9917c, 'ladrillo')
    g.band(3.483, 0.231, 0.152, 0xc9b89e)
    g.band(H - 0.207, 0.309, 0.256, 0xcaa79b)
  }
  for (let j = 0; j < 3; j++) {
    const x = b * (j + 0.5)
    cubierta(g, detalle, x, H - 0.129, b + 0.072, 1.093, 0xeae4d7)
    ventana(g, detalle, x, 5.232, b * 0.616, 1.814, 0x745148, 'cristal', 0.038, 3)
    if (!detalle) {
      box(x, H + 0.183, 0.171, 0.407, 0.373, 0.119, 0x985649)
      panel(x, H + 0.193, 0.237, 0.29, 0.281, 0x574e4b)
    }
    if (j === 0) puertaVieja(g, detalle, x, 1.377, 2.803, vino)
    else {
      if (!detalle) {
        panel(x, 1.477, 0.126, b - 0.484, 2.611, 0xdedbd2, 'botica')
        g.frame(x, 1.471, 0.194, b - 0.485, 2.645, 0xf7efe3, 0.119, 0.162)
      } else rejas(g, x, 1.461, 0.222, b - 0.51, 2.603, blanco)
    }
  }
  if (detalle) {
    box(2 * b, 3.162, 0.178, 2 * b - 0.217, 0.571, 0.296, 0xf6eee2)
    g.label('FARMACIA', 2 * b, 3.138, 0.342, 3.344, 0.316, 0xa33c35)
    banderola(g, W - 0.433, 4.363, 'FARMACIA', 'viva', true)
  }
}

function miradorPiedra(g, detalle) {
  const { W, H, box, band } = g
  if (!detalle) {
    revestir(g, 3.13, 0xb9aa94, 'piedra')
    for (const y of [3.266, H - 0.116]) band(y, 0.201, 0.22, 0xe3d8c9)
    for (const s of lados) box(W * (0.5 + s * 0.387), 2.842, 0.131, 0.383, 5.372, 0.341, 0xd4c2a2)
  }
  const h = (H - 3.377) / 2
  for (let j = 0; j < 2; j++) {
    const y = 3.237 + h * (j + 0.515)
    vidrios(g, detalle, 0.5 * W, y, W * 0.676, h * 0.649, 0.169, 0xbcc5c4, false, 6, 0x4b453e)
    if (!detalle) g.frame(0.5 * W, y, 0.207, W * 0.675, h * 0.649, 0xe6e0d8, 0.141, 0.165)
  }
  if (!detalle) g.panel(0.414 * W, 1.557, 0.049, W * 0.396, 2.817, 0xaa7d57, 'porton')
  puertaVieja(g, detalle, 0.723 * W, 1.256, 2.766, pino)
}

function torreAtrio(g, detalle) {
  const { W, H, panel, box, band } = g
  const d = 3.955,
    h = (H - d - 0.817) / 10
  if (!detalle) {
    g.band(1.978, 3.913, 0.046, 0x777773)
    band(H - 0.313, 0.626, 0.18, 0x57595b)
    band(3.675, 0.407, 0.447, 0x53575a)
    for (const s of lados) {
      box(W * (0.5 + s * 0.433), (H + d) / 2, 0.064, W * 0.127, H - d, 0.188, 0x575b5d)
      box(W * (0.5 + s * 0.331), (H + d) / 2, 0.263, W * 0.033, H - d, 0.541, 0xe5e6e2)
    }
  }
  // Cajas blancas de ventanas a ambos lados del cuerpo central grafito.
  for (let j = 0; j < 10; j++) {
    const y = d + h * (j + 0.5)
    const vuela = j % 3 !== 1
    for (const s of lados) {
      const x = W * (0.5 + s * 0.239),
        b = W * 0.186
      const v = vuela ? 0.644 : 0.223
      if (!detalle) {
        box(x, y, v * 0.482, b + 0.549, h + 0.014, v, 0xe4e3dc)
        box(x, y - h * 0.324, v + 0.011, b + 0.629, 0.129, 0.222, 0x848685)
      }
      vidrios(g, detalle, x, y + 0.109, b, 0.643 * h, v + 0.049, 0xc9cdcf, j % 4 === 1, 4, 0x343e45)
      if (vuela) {
        const m = g.plano(x + s * (b / 2 + 0.283), -0.001, x + s * (b / 2 + 0.283), v + 0.037)
        if (!detalle)
          m.panel(m.W * 0.5, y + 0.123, s * 0.021, m.W - 0.076, h * 0.594, 0x504d48, 'cristal')
      }
    }
    if (!detalle) {
      box(W * 0.5, y, 0.139, W * 0.267, h + 0.067, 0.324, 0x4e5255)
      box(W * 0.5, y + h * 0.438, 0.318, W * 0.257, 0.09, 0.103, 0x616668)
    }
    vidrios(
      g,
      detalle,
      W * 0.5,
      y + 0.134,
      W * 0.182,
      h * 0.553,
      0.34,
      0x919da7,
      false,
      4,
      0x393d3e,
    )
  }
  // Retornos de los dos miradores visibles al acercarse desde el atrio.
  for (const s of lados) {
    const p = s < 0 ? g.plano(0, -11.47, 0, -0.038) : g.plano(W, -0.038, W, -11.47)
    if (!detalle) p.panel(p.W / 2, (H + 6.216) / 2, 0.068, p.W, H - 6.216, 0x696b6b)
    for (let j = 1; j < 10; j++) {
      const x = s < 0 ? p.W - 1.818 : 1.818,
        y = d + h * (j + 0.5)
      if (!detalle) p.box(x, y, 0.151, 2.528, h, 0.211, 0xe5e5e0)
      vidrios(p, detalle, x, y + 0.116, 2.295, h * 0.613, 0.271, 0xb4b9b7, false, 3)
    }
  }
  const b = W * 0.28
  for (const i of [-1, 0, 1]) {
    const x = W * 0.5 + i * W * 0.308
    if (i === 0) {
      vidrios(g, detalle, x, 1.663, b, 2.929, 0.156, 0x777e84, false, 4, 0xb6b6ae)
      if (detalle) {
        panel(x, 3.656, 0.719, b + 0.656, 0.514, 0x37393b)
        g.label('EDIFICIO LA ROTONDA', x, 3.664, 0.73, b + 0.129, 0.207, 0xbfa97c)
        for (const s of lados) box(x + s * 0.112, 1.618, 0.227, 0.048, 0.748, 0.057, broncePomo)
        panel(x + b * 0.583, 2.01, 0.191, 0.504, 0.223, 0x353739)
        g.label('1968', x + b * 0.583, 2.01, 0.201, 0.436, 0.139, cal)
      }
    } else if (!detalle) {
      panel(x, 1.618, 0.17, b, 2.957, 0x777671, i === 1 ? 'cochera' : 'oficina')
      g.frame(x, 1.618, 0.231, b, 2.957, gris, 0.149, 0.239)
    }
  }
}
const broncePomo = 0xc9b886

// Frente antiguo que asoma detrás de los puntales de Aldana. En el lado
// norte se conservan los balconcillos verdes de barrotes abombados.
function consultorioAldana(g, detalle) {
  const { W, H, box, panel, band, arch } = g
  const metal = 0x515d45
  if (!detalle) {
    revestir(g, 1.012, 0xada18e)
    band(1.044, 0.088, 0.111, 0xb9a483)
    band(4.077, 0.114, 0.122, 0xc2a783)
    band(4.251, 0.054, 0.173, 0xd6c29f)
    band(H - 0.279, 0.201, 0.249, 0xb19875)
    band(H - 0.103, 0.119, 0.323, 0x766451)
    band(H - 0.204, 0.054, 0.363, 0xdec9a6)
  }
  for (let i = 0; i < 6; i++) {
    const x = ((i + 0.5) * W) / 6,
      c = i > 2 ? metal : 0x6d4939
    ventana(g, detalle, x, 5.711, 1.024, 2.461, c, i % 2 === 0 ? 'cortina' : 'visillo', 0.036, 2)
    if (!detalle) {
      box(x, 4.395, 0.185, 1.517, 0.132, 0.481, 0xb19777)
      box(x, 5.171, 0.419, 1.414, 0.063, 0.062, c)
    } else {
      for (const s of lados) box(x + s * 0.687, 5.171, 0.203, 0.061, 0.061, 0.443, c)
      for (let j = -5; j <= 5; j++) {
        const a = x + j * 0.132
        if (i < 3) panel(a, 4.806, 0.394, 0.03, 0.726, c)
        else {
          // Perfil en S de la forja, con dos aros en cada extremo.
          const pieza = g.plano(a, 0.304, a, 0.574)
          pieza.line(0.104, 4.432, 0.231, 4.563, 0, 0.03, c)
          pieza.line(0.231, 4.563, 0.259, 4.74, 0, 0.03, c)
          pieza.line(0.259, 4.74, 0.099, 5.159, 0, 0.03, c)
          if (j % 2 === 0) g.ring(a, 4.819, 0.541, 0.078, 0.141, 0.019, c, 8)
        }
      }
    }
    if (i === 3) {
      ventana(g, detalle, x, 1.952, 1.139, 1.527, 0xb29f81, 'visillo')
      if (detalle) rejas(g, x, 1.952, 0.153, 1.149, 1.538, 0xd7cfb4)
      continue
    }
    const alto = i > 3 ? 2.54 : 2.845,
      b = i > 3 ? 1.541 : 1.13
    puertaVieja(g, detalle, x, b, alto, i > 3 ? 0x753c33 : 0x856550, 0.044, 3)
    if (i > 3 && !detalle) {
      arch(x, 2.67, 0.143, b * 0.5, 0.567, 0.092, 0x917354, 0x563936, 18, 0.075)
      for (const s of lados)
        box(x + s * (b * 0.5 + 0.071), 1.483, 0.062, 0.127, 2.438, 0.135, 0xb39674)
    }
    if (detalle) {
      box(x, 0.227, 0.161, b + 0.267, 0.079, 0.374, 0x9c8d7a)
      if (i > 3)
        for (let j = -2; j <= 2; j++)
          panel(x + j * 0.251, 2.866, 0.118, 0.032, 0.498 - 0.045 * j * j, 0x8b705d)
    }
  }
  if (detalle) {
    const x = 0.66 * W,
      b = W * 0.201
    box(x, 3.278, 0.198, b, 1.139, 0.315, 0x235477)
    panel(x, 3.493, 0.364, b - 0.061, 0.663, 0x548ca5)
    panel(x, 3.149, 0.365, b - 0.057, 0.176, 0x2d608a)
    g.label('CENTRO MÉDICO', x - 0.181, 3.624, 0.384, b - 0.823, 0.221, cal)
    g.label('CONSULTORIOS', x - 0.177, 3.298, 0.384, b - 1.432, 0.162, 0xe3e2ce)
    panel(x + b * 0.393, 3.438, 0.386, 0.087, 0.419, cal)
    panel(x + b * 0.393, 3.438, 0.386, 0.387, 0.094, cal)
    for (let i = -2; i <= 2; i++)
      for (let j = 0; j < 2; j++)
        panel(x + i * 0.628, 2.887 + 0.089 * j, 0.38, 0.537 - 0.09 * (i % 2), 0.023, cal)
  }
}

function azulAtrio(g, detalle) {
  const { W, H, box, band, panel } = g
  if (!detalle) {
    band(2.458, 2.427, 0.034, 0x447fac)
    band(H - 0.059, 0.131, 0.136, 0x758891)
    box(0.901 * W, 2.019, 0.028, 0.198 * W, 3.892, 0.099, 0xe9e7db)
    revestir(g, 1.487, 0x9d9589, 'cemento', 0.117, 0.082)
  }
  for (const i of [0.216, 0.535]) {
    ventana(g, detalle, W * i, 4.683, 1.361, 0.903, 0xe5e1d8, 'visillo', 0.057)
    if (detalle) rejas(g, W * i, 4.683, 0.139, 1.374, 0.907, 0xebeae2)
  }
  puertaVieja(g, detalle, 0.459 * W, 1.707, 2.652, 0x454a50, 0.11)
  puertaVieja(g, detalle, 0.904 * W, 1.091, 2.884, 0x6b5a4c, 0.11)
  if (detalle) {
    g.frame(0.459 * W, 1.461, 0.176, 1.871, 2.827, 0xf2e9dd, 0.174, 0.127)
    panel(W * 0.354, 2.407, 0.128, 0.641, 0.728, 0xf2eedf)
    panel(W * 0.354, 2.667, 0.134, 0.536, 0.092, 0x9d433e)
    g.label('CONSULTORIO', 0.354 * W, 2.468, 0.139, 0.582, 0.08, hierro)
    g.label('ATENCIÓN', 0.354 * W, 2.247, 0.139, 0.489, 0.066, hierro)
    banderola(g, 0.164 * W, 3.452, 'CONSULTORIO', 'blanco', false, 1.142)
  }
}

function mundoRotonda(g, detalle) {
  const { W, H, panel, box } = g
  if (!detalle) {
    revestir(g, 1.067, 0xa89586)
    g.band(H - 0.183, 0.171, 0.196, 0xa6554f)
    g.band(3.476, 0.071, 0.124, 0xe3b8a8)
  }
  for (const i of [0.214, 0.661]) {
    const x = i * W
    ventana(g, detalle, x, 4.976, 1.771, 1.496, blanco, 'visillo', 0.058, 3)
    if (detalle) rejas(g, x, 4.976, 0.136, 1.802, 1.512, cal)
  }
  puertaVieja(g, detalle, W * 0.777, 1.524, 2.754, 0x664439)
  if (!detalle) {
    panel(W * 0.326, 1.578, 0.071, W * 0.467, 2.763, 0xfaf3ed, 'telas')
    g.frame(W * 0.326, 1.571, 0.193, W * 0.467, 2.798, 0xe8d2bc, 0.112, 0.201)
  } else {
    const x = 0.184 * W
    for (let j = 0; j < 2; j++) box(W * (0.212 + 0.232 * j), 1.582, 0.173, 0.069, 2.786, 0.069, cal)
    // Cartel ovalado que se ve junto al árbol del atrio.
    const p = (j) => [
      x + 0.794 * Math.cos((j * Math.PI) / 14),
      3.559 + 0.653 * Math.sin((j * Math.PI) / 14),
      0.236,
    ]
    for (let j = 0; j < 28; j++)
      g.quad([x, 3.559, 0.236], p(j), p(j + 1), [x, 3.559, 0.236], 0x6098b9)
    g.ring(x, 3.559, 0.255, 0.787, 0.65, 0.042, 0xeabb7b, 28)
    g.label('MUNDO', x, 3.627, 0.272, 1.037, 0.219, 0xffdb7d)
    g.label('Detalles', x, 3.343, 0.272, 1.137, 0.217, cal)
    for (let j = 0; j < 5; j++) {
      const a = (0.143 + j * 0.083) * W,
        c = [0xd98b87, 0xdea459, 0x89b4ac, 0xe2ba87, 0xb85850][j]
      box(a, 0.538, 0.164, 0.426, 0.511, 0.161, c)
      box(a, 0.538, 0.258, 0.043, 0.514, 0.018, cal)
      box(a, 0.641, 0.261, 0.431, 0.041, 0.018, cal)
    }
  }
}

function lienzoAtrio(g, detalle) {
  const { W, H, p } = g
  if (!detalle) {
    revestir(g, 1.084, 0xb2a18c)
    g.band(H - 0.144, 0.266, 0.214, 0x9a4b37)
    g.band(3.648, 0.182, 0.127, 0xe0ad82)
  }
  if (p.calle === 'TARIJA') {
    if (!detalle) revestir(g, H - 0.272, 0xb9917e, 'ladrillo', 3.924, 0.02)
    puertaVieja(g, detalle, 0.225 * W, 1.866, 2.756, 0x775543)
    ventana(g, detalle, 0.682 * W, 1.839, 1.332, 1.531, 0xddc7ac, 'visillo')
    ventana(g, detalle, 0.513 * W, 5.394, W * 0.597, 1.413, 0x795242, 'cristal', 0.074, 6)
  } else {
    ventana(g, detalle, 0.501 * W, 5.206, 3.457, 1.762, 0x7b3827, 'cortina', 0.054, 4)
    if (!detalle) g.panel(0.389 * W, 1.641, 0.049, 0.487 * W, 2.974, 0x944f3f, 'cochera')
    puertaVieja(g, detalle, 0.797 * W, 1.035, 2.731, 0x694634)
  }
}

function porteriaAtrio(g, detalle) {
  const { W, H } = g
  if (detalle) return
  g.panel(W / 2, 1.583, 0.057, W - 0.471, 2.949, 0x826352, 'porton')
  g.frame(W / 2, 1.57, 0.129, W - 0.517, 2.97, 0xd7cab0, 0.181, 0.187)
  g.band(H - 0.071, 0.189, 0.261, 0x715441)
}

function muroSanFelipe(g, detalle) {
  const { W, H, panel, box, band, p } = g
  const tinta = 0x8b6f55
  if (!detalle) {
    revestir(g, 0.724, 0x8b8176)
    band(H - 0.197, 0.192, 0.223, 0x8d7d70)
    band(H - 0.056, 0.117, 0.394, 0xbbb6a5)
  }
  const n = W > 10 ? 3 : 2
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * W) / n
    if (j === 1) {
      puertaVieja(g, detalle, x, 1.126, H < 4 ? 2.168 : 2.472, 0x714e3b)
      if (detalle) {
        box(x, 2.786, 0.081, 1.323, 0.09, 0.166, tinta)
        box(x + 0.776, 1.46, 0.096, 0.216, 0.347, 0.149, 0x756a61)
      }
    } else {
      const h = j === 2 ? 0.976 : 1.291,
        b = j === 0 ? 1.387 : 1.043
      ventana(g, detalle, x, 1.843, b, h, tinta, 'cortina')
      if (detalle) rejas(g, x, 1.843, 0.164, b, h, 0x494134)
    }
  }
  if (!detalle) return
  for (let j = 0; j < Math.ceil(W * 1.9); j++) {
    const a = g.r() * W
    panel(
      a,
      0.726 + g.r() * 0.096,
      0.043,
      0.097 + g.r() * 0.223,
      0.073 + g.r() * 0.069,
      j % 3 ? 0x968778 : 0xb2a595,
    )
  }
  if (p.calle === 'TARIJA') {
    const x = W * 0.318
    panel(x, 1.232, 0.061, 1.461, 0.477, 0xd9c6ab)
    g.label('NO ESTACIONAR', x, 1.231, 0.08, 1.285, 0.128, 0x805548)
  }
}

function patioHospicio(g, detalle) {
  const { W, H, panel, box } = g,
    ancho = Math.min(3.243, W * 0.285)
  if (!detalle) {
    revestir(g, 1.161, 0x9e8874)
    g.band(H - 0.179, 0.167, 0.232, 0x998975)
    g.band(H - 0.299, 0.071, 0.166, 0xd5c7a9)
    g.band(H - 0.072, 0.046, 0.339, 0x876552)
    panel(W * 0.539, 1.681, 0.049, ancho, 3.133, 0x985f42, 'porton')
    g.arch(W * 0.539, 3.22, 0.162, ancho / 2, 0.695, 0.174, 0xb59474, 0x684532, 14, 0.083)
    for (const s of lados)
      box(W * 0.539 + s * (ancho * 0.5 + 0.076), 1.698, 0.081, 0.171, 3.134, 0.161, 0xb99879)
  } else {
    box(W * 0.539, 1.73, 0.164, 0.068, 3.263, 0.061, 0x74492f)
    for (let j = -3; j <= 3; j++) {
      const x = W * 0.539 + (j * ancho) / 8
      panel(x, 3.476, 0.162, 0.041, 0.573 - 0.025 * j * j, 0x99785a)
    }
  }
  ventana(g, detalle, W * 0.189, 2.047, 1.636, 1.714, 0x765643, 'visillo')
  if (detalle) rejas(g, W * 0.189, 2.046, 0.178, 1.638, 1.722, hierro)
  puertaVieja(g, detalle, W * 0.857, 1.288, 2.859, pino)
}

function miradorVerdeTarija(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    revestir(g, 3.524, 0xc3a27c)
    g.band(H - 0.163, 0.277, 0.333, 0xdfc689)
    box(0.5 * W, 1.726, 0.094, 0.403 * W, 3.311, 0.238, 0x9f8b6e)
    for (const s of lados) box(0.5 * W + s * 0.389 * W, 6.485, 0.223, 0.201, 12.718, 0.48, 0xcaad7b)
  }
  for (let j = 0; j < 3; j++) {
    const y = 5.021 + j * 2.975
    for (const s of lados) {
      const x = W * (0.5 + s * 0.209),
        b = 0.338 * W
      if (!detalle) {
        box(x, y, 0.283, b + 0.304, 2.844, 0.659, 0xe8d9ae)
        box(x, y - 0.762, 0.373, b + 0.439, 0.197, 0.792, 0xdbcda5)
      }
      vidrios(g, detalle, x, y + 0.237, b, 1.448, 0.634, 0x80ab89, false, 4, 0x427057)
      if (!detalle) g.frame(x, y + 0.237, 0.716, b, 1.469, 0x44765d, 0.061, 0.111)
    }
  }
  puertaVieja(g, detalle, 0.159 * W, 1.425, 2.706, 0x764e36)
  if (!detalle) {
    panel(0.507 * W, 1.646, 0.246, 0.375 * W, 2.95, 0xb59161, 'cochera')
    panel(0.843 * W, 1.548, 0.093, 0.192 * W, 2.793, 0xf0e1ce, 'abarrotes')
  } else {
    g.frame(0.507 * W, 1.646, 0.253, 0.375 * W, 2.95, 0xcab68c, 0.155, 0.172)
    g.label('ABARROTES', 0.843 * W, 3.095, 0.151, 1.851, 0.189, 0x854533)
  }
}

function coronacionSanFelipe(g, detalle) {
  const { W, H, panel, box, round } = g
  if (!detalle) {
    revestir(g, 0.723, 0xa65c42)
    panel(0.498 * W, 1.638, 0.038, W * 0.591, 2.988, 0xa95c3d, 'porton')
    box(W / 2, H - 0.088, -2.978, W, 0.159, 6.13, 0xb5a893)
    g.band(H - 0.083, 0.183, 0.178, 0xe9dac3)
    g.band(3.484, 0.224, 0.229, 0xe6d9bd)
  }
  for (let i = 0; i < 4; i++) {
    const x = W * (0.134 + i * 0.244)
    if (!detalle) {
      box(x, 4.038, 0.058, 0.379, 1.016, 0.194, 0xe5d1b5)
      box(x, 4.591, 0.061, 0.503, 0.134, 0.261, 0xe9dabb)
      round(x, 4.663, 4.798, 0.078, 0.216, 0xebe1cb, 0.171)
      round(x, 4.798, 4.912, 0.078, 0.17, 0xf8edd4, 0.012)
    } else if (i < 3) {
      const b = W * 0.244 - 0.354
      panel(x + W * 0.122, 3.953, 0.063, b, 0.488, 0xb9957d, 'ladrillo')
    }
  }
}
