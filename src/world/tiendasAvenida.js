import { random } from './path'
import { isPhone } from './gpuMemory'
import { Tinta, MADERA, CHAPA } from './materia'
import { tinte } from './piezasBolivarEste'
import * as bulto3 from './generoCalle'
import { golosinas, java, panes, refrescos } from './generoCalle'
import { cajon as cajonFino, frutas, perchero, rollo, sobreMuro } from './surtidoTiendas'
import { quioscosDe, tiendasDe } from './norteSkins'

// Lo que se ve dentro de las tiendas de la 6 de Agosto cuando se pasa por la
// acera. El atlas sólo guarda manchas de color para verlas de lejos; aquí el
// hueco lleva jambas, baldas y género agrupado por caras, según el rubro del
// rótulo. Va en el nivel menudo y no sale del vuelo del mostrador (45 cm).
const { floor, max, min, round } = Math, fino = !isPhone()
const una = (r, l) => l[floor(r() * l.length)]
const tinta = new Tinta()
const CAJAS = [
  [0xc2a878, 0x8a3a30], [0xe6dfcd, 0x2f5a94], [0xe8d9a4, 0xb0412f], [0xb94a36, 0xf0e4c6], [0x35618f, 0xf2ead8], [0x4a7d58, 0xf0e6bf],
  [0xd8a63f, 0x7a2d24], [0xe9e4da, 0x3f7f63], [0x7a4a34, 0xe3c58d], [0xdfe3e2, 0xc0423a], [0xcf7f3c, 0xfaf0d8], [0x6b5a86, 0xeadcc8],
]
const LIMPIEZA = [[0xe9ecee, 0x2f6fb0], [0x3f8fc0, 0xf4f3ea], [0xe7c93e, 0x2f7d4a], [0x4a9a5c, 0xf4f0d8], [0xd86a8a, 0xf7f0ec], [0xf0f0ec, 0xc23a3a]]
const TAPAS = [0xb8433f, 0x2d6f9f, 0xcf9a3a, 0x3d7d57, 0xe4dfd0, 0xc06a35, 0xc66f92, 0x4aa0a8]

// Bulto apoyado contra el fondo: sólo las caras que se ven desde la calle.
function bulto({ paño }, s, y, d, w, h, f, c) {
  const a = s - w / 2, b = s + w / 2, e = d + f
  if (!fino) return paño([a, y, e], [b, y, e], [b, y + h, e], [a, y + h, e], c)
  paño([a, y, e], [b, y, e], [b, y + h, e], [a, y + h, e], c)
  paño([a, y + h, e], [b, y + h, e], [b, y + h, d], [a, y + h, d], tinte(c, 1.16))
  paño([b, y, e], [b, y, d], [b, y + h, d], [b, y + h, e], tinte(c, 0.7))
  paño([a, y, d], [a, y, e], [a, y + h, e], [a, y + h, d], tinte(c, 0.8))
}
const cara = ({ paño }, s, y, w, h, d, c) => paño([s - w / 2, y, d], [s + w / 2, y, d], [s + w / 2, y + h, d], [s - w / 2, y + h, d], c)

// En la pantalla del teléfono el bulto no se distingue de su frente: cada
// artículo se queda en silueta y etiqueta, con la cuarta parte de vértices.
const silueta = (g, s, y, d, w, h, [c, c2], cuello = 1) => {
  const { paño } = g, a = w / 2, k = a * cuello, m = cuello < 1 ? 0.66 : 1
  paño([s - a, y, d], [s + a, y, d], [s + a, y + h * m, d], [s - a, y + h * m, d], c)
  if (m < 1) paño([s - a * 0.8, y + h * m, d], [s + a * 0.8, y + h * m, d], [s + k, y + h, d], [s - k, y + h, d], tinte(c, 0.85))
  cara(g, s, y + h * 0.26 * m, w * 0.92, h * 0.42 * m, d + 0.005, c2)
}
const { bolsa, botella, lata, balde, estuche, ristra } = fino ? bulto3 : {
  bolsa: (g, s, y, d, w, h, c) => silueta(g, s, y, d, w, h, c),
  botella: (g, s, y, d, R, h, c) => silueta(g, s, y, d + R, R * 2, h, c, 0.36),
  lata: (g, s, y, d, R, h, c) => silueta(g, s, y, d + R, R * 2, h, c),
  balde: (g, s, y, d, R, h, c) => g.paño([s - R * 0.8, y, d + R], [s + R * 0.8, y, d + R], [s + R, y + h, d + R], [s - R, y + h, d + R], c),
  estuche: (g, s, y, d, w, f, [c, c2]) => { cara(g, s, y, w, 0.05, d, c); cara(g, s, y + 0.05, w, 0.12, d - f, c2) },
  ristra: (g, s, y, d, n, w, h, gama, r) => { for (let i = 0; i < n; i++) silueta(g, s, y - h - i * h * 0.8, d, w, h * 0.92, Array.isArray(gama[0]) ? una(r, gama) : gama) },
}
// Cajón de fruta: la tabla del frente y la fruta en pendiente.
const cajon = fino ? cajonFino : (g, s, y, d, w, f, frutos, r) => {
  cara(g, s, y + 0.02, w, 0.12, d + f / 2, 0xb98e5b)
  g.paño([s - w / 2, y + 0.13, d + f / 2], [s + w / 2, y + 0.13, d + f / 2], [s + w / 2, y + 0.2, d - f / 2], [s - w / 2, y + 0.2, d - f / 2], tinte(frutos[0], 0.8))
  for (let i = 0; i < 5; i++) cara(g, s + (i / 4 - 0.5) * w * 0.8, y + 0.13, frutos[1] * 1.5, frutos[1] * 1.3, d + f / 2 - 0.02, tinte(frutos[0], 0.94 + r() * 0.16))
}

// Cada artículo da su ancho y cómo se dibuja; `alto` es la luz de la balda.
const paquete = (gama, w0 = 0.12, w1 = 0.17) => (r, alto) => {
  const w = w0 + r() * (w1 - w0), h = min(alto * 0.82, w * (1.25 + r() * 0.3)), c = una(r, gama), vira = (r() - 0.5) * 0.3
  return [w, (g, s, y, d) => bolsa(g, s, y, d + 0.06, w * 0.96, h, c, { vira })]
}
const cajita = (gama = CAJAS, w0 = 0.08, w1 = 0.17) => (r, alto) => {
  const w = w0 + r() * (w1 - w0), h = min(alto * 0.86, 0.1 + r() * 0.17), f = 0.07 + r() * 0.05, [c, c2] = una(r, gama), k = floor(r() * 3)
  const pisos = h < alto * 0.42 ? 2 : 1
  return [w + 0.006, (g, s, y, d) => {
    for (let i = 0; i < pisos; i++) {
      const b = y + i * h, e = d + f + 0.004
      bulto(g, s, b, d, w, h * 0.985, f, c)
      if (k === 0) { cara(g, s, b + h * 0.62, w, h * 0.36, e, c2); if (fino) cara(g, s, b + h * 0.2, w * 0.6, h * 0.14, e, tinte(c, 0.62)) }
      else if (k === 1) { cara(g, s, b + h * 0.3, w * 0.8, h * 0.44, e, c2); if (fino) cara(g, s - w * 0.08, b + h * 0.48, w * 0.5, h * 0.09, e + 0.004, tinte(c, 0.8)) }
      else { cara(g, s, b, w, h * 0.3, e, c2); if (fino) { cara(g, s, b + h * 0.72, w * 0.7, h * 0.1, e, c2); cara(g, s - w * 0.12, b + h * 0.5, w * 0.46, h * 0.07, e, tinte(c, 0.55)) } }
    }
  }]
}
const tarro = (gama, r0 = 0.036, h0 = 0.11) => (r, alto) => {
  const R = r0 * (0.9 + r() * 0.35), h = h0 * (0.85 + r() * 0.4), c = una(r, gama), pisos = max(1, min(3, floor((alto * 0.9) / h)))
  return [R * 2.08, (g, s, y, d) => { for (let i = 0; i < (fino ? pisos : 1); i++) lata(g, s, y + i * h, d + R + 0.03, R, h * 0.985, c) }]
}
const envasado = (gama, R0 = 0.038, h0 = 0.27) => (r, alto) => {
  const R = R0 * (0.9 + r() * 0.3), h = min(alto * 0.92, h0 * (0.85 + r() * 0.3)), c = una(r, gama)
  return [R * 2.1, (g, s, y, d) => botella(g, s, y, d + R + 0.03, R, h, c)]
}
const lomos = (r, alto) => {
  const n = 5 + floor(r() * 6), serie = r() < 0.45 && una(r, TAPAS), hs = [...Array(n)].map(() => [0.013 + r() * 0.017, min(alto * 0.88, 0.19 + r() * 0.07), serie || una(r, TAPAS)]), w = hs.reduce((a, [b]) => a + b, 0)
  return [w, (g, s, y, d) => { let a = s - w / 2; for (const [b, h, c] of hs) { bulto(g, a + b / 2, y, d, b * 0.94, h, 0.14, c); if (fino) cara(g, a + b / 2, y + h * 0.62, b * 0.7, h * 0.16, d + 0.144, 0xeee4c8); a += b } }]
}
const portada = (r, alto) => {
  const w = 0.14 + r() * 0.03, h = min(alto * 0.86, w * 1.36), c = una(r, TAPAS), c2 = una(r, TAPAS)
  return [w + 0.02, (g, s, y, d) => {
    const q = (a, b, l, t, e, col) => g.paño([s + (a - 0.5) * w, y + b * h, d + 0.13 - b * 0.05 + e], [s + (a + l - 0.5) * w, y + b * h, d + 0.13 - b * 0.05 + e], [s + (a + l - 0.5) * w, y + (b + t) * h, d + 0.13 - (b + t) * 0.05 + e], [s + (a - 0.5) * w, y + (b + t) * h, d + 0.13 - (b + t) * 0.05 + e], col)
    q(0, 0, 1, 1, 0, c); q(0.1, 0.7, 0.8, 0.2, 0.005, 0xf1ead6); if (fino) { q(0.16, 0.77, 0.6, 0.05, 0.01, 0x3a3436); q(0.18, 0.14, 0.64, 0.42, 0.005, c2) }
  }]
}
const cubo = (r, alto) => {
  const R = 0.1 + r() * 0.035, h = min(alto * 0.8, R * (1.2 + r() * 0.8)), c = una(r, TAPAS), n = 1 + floor(r() * 3)
  return [R * 2.12, (g, s, y, d) => { for (let i = 0; i < (fino ? n : 1); i++) if (h + i * 0.035 < alto) balde(g, s, y + i * 0.035, d + R + 0.02, R, h, tinte(c, 1 - (i % 2) * 0.12)) }]
}
const doblada = (r, alto) => {
  const w = 0.24 + r() * 0.05, n = min(6, floor((alto * 0.85) / 0.035)), cs = [...Array(n)].map(() => una(r, [0x2f3f5e, 0x7a2c33, 0xd9cfbd, 0x3d5c4c, 0xb9793f, 0x3a3438, 0x92989c, 0x5d7f9d, 0xc0a068, 0x84506a]))
  return [w + 0.02, (g, s, y, d) => cs.forEach((c, i) => bulto(g, s + (i % 2) * 0.008, y + i * 0.035, d, w, 0.032, 0.15, c))]
}
const horneado = (r) => {
  const R = 0.05 + r() * 0.02, c = una(r, [0xcf9148, 0xbd7c36, 0xd9a257, 0xe2b777, 0xa8682e])
  return [R * 2, (g, s, y, d) => { g.globo(s, y + R * 0.55, d + 0.12, R, c, R * 0.62); if (fino) g.globo(s + R * 0.7, y + R * 1.35, d + 0.08, R * 0.94, tinte(c, 1.07), R * 0.6) }]
}
const plato = (r, alto) => {
  const R = 0.085 + r() * 0.03, n = 4 + floor(r() * 5), c = una(r, [0xe9e6dc, 0xe9e6dc, 0xd9d2c0, 0xa9b9c0])
  return [R * 2.1, (g, s, y, d) => { for (let i = 0; i < n && i * 0.018 < alto * 0.7; i += fino ? 1 : 3) bulto(g, s, y + i * 0.018, d, R * 1.9, fino ? 0.012 : 0.05, 0.16, i % 3 ? c : tinte(c, 0.9)) }]
}

const ACEITES = [[0x202224, 0xd8b23a], [0xc8a02c, 0xb5332c], [0x9a2f2b, 0xf1eee4], [0x2a4f86, 0xf1eee4], [0x3b3d40, 0xd0562c]]
const PINTURAS = [[0xd9d5c8, 0xb8433f], [0xd9d5c8, 0x2d6f9f], [0xe9e4d6, 0x3d7d57], [0xc9ccca, 0xd9a03a], [0xb9bcbd, 0x4a4d50]]
const REMEDIOS = [[0xf1f1ec, 0x2f8f6a], [0xf1f1ec, 0x2d6fb0], [0xf3efe6, 0xc23a3a], [0xeef1f2, 0xe0862f], [0xe4eef0, 0x6d4f94]]
const COMESTIBLE = [[0xc9a53a, 0xf3e7b8], [0xd8b84a, 0xb5332c], [0xb8862f, 0x2f6b4a]]
const LACTEOS = [[0xeef1f4, 0x2f5fa8], [0xf4f2ea, 0xc23a4a], [0xdfe9f2, 0x3a8fd0], [0xf4f0e4, 0xe0a03a]]
// Baldas de arriba abajo: cada una mezcla los artículos de su lista. `cuelga`
// es lo que pende del dintel y `mesa` lo que queda sobre el mostrador.
const rubros = {
  abarrotes: { baldas: [[cajita(), tarro(CAJAS), cajita()], [paquete(golosinas), cajita(), envasado(COMESTIBLE)], [paquete(CAJAS, 0.15, 0.2), envasado(refrescos), tarro(CAJAS, 0.05, 0.13)]], cuelga: 0.6, mesa: ['estuche', 'frasco', 'pan'] },
  golosinas: { baldas: [[paquete(golosinas), paquete(golosinas)], [paquete(golosinas), cajita(golosinas)], [envasado(refrescos, 0.034, 0.24), paquete(panes)]], cuelga: 0.85, mesa: ['estuche', 'estuche', 'frasco'] },
  refrescos: { baldas: [[envasado(refrescos), envasado(refrescos), tarro(refrescos)], [envasado(refrescos, 0.045, 0.32)], [envasado(refrescos, 0.05, 0.33), envasado(refrescos, 0.034, 0.22)]], cuelga: 0.45, mesa: ['java', 'estuche', 'botellas'] },
  ferreteria: { baldas: [[cajita([[0xb9bcb8, 0xc0562c], [0x3f4348, 0xd9a93a], [0xc2a878, 0x6a4a34], [0x2f5f9c, 0xf1eee4]]), tarro(PINTURAS, 0.045, 0.12)], [tarro(PINTURAS, 0.08, 0.17), cajita()], [cubo, tarro(PINTURAS, 0.095, 0.2)]], rollos: [0x2f7d45, 0xcf6a2f, 0x2a2b2d, 0xd9b23a, 0x2d6f9f], mesa: ['herramienta', 'tarros'] },
  repuestos: { baldas: [[envasado(ACEITES, 0.045, 0.24), cajita([[0xe4ded0, 0x2d5f9f], [0x2b2d31, 0xd9a93a], [0xb8433f, 0xf1eee4]])], [envasado(ACEITES, 0.05, 0.26), tarro(ACEITES, 0.05, 0.14)], [tarro(ACEITES, 0.08, 0.2), envasado(ACEITES, 0.055, 0.28)]], rollos: [0x232427, 0x2c2d30, 0x3a3b3e], mesa: ['tarros', 'herramienta'] },
  libreria: { baldas: [[lomos, portada], [portada, portada, lomos], [lomos, cajita([[0xf1eee6, 0x2d5f9f], [0xf1eee6, 0xb8433f]], 0.15, 0.22)]], cuelga: 0, mesa: ['frasco', 'estuche'] },
  bazar: { baldas: [[cubo, paquete(LIMPIEZA)], [envasado(LIMPIEZA, 0.045, 0.27), paquete(LIMPIEZA, 0.15, 0.2)], [cubo, cubo, envasado(LIMPIEZA, 0.055, 0.3)]], cuelga: 0.25, mesa: ['cubos', 'tarros'] },
  panaderia: { baldas: [[paquete(panes, 0.16, 0.21)], [horneado], [horneado, paquete(panes)]], cuelga: 0.3, mesa: ['pan', 'pan', 'frasco'] },
  comida: { baldas: [[plato, envasado(COMESTIBLE, 0.03, 0.2)], [envasado(refrescos), plato], [horneado, plato]], pizarra: true, mesa: ['botellas', 'pan', 'frasco'] },
  botica: { baldas: [[cajita(REMEDIOS, 0.06, 0.12), envasado(REMEDIOS, 0.028, 0.14)], [cajita(REMEDIOS, 0.06, 0.13), cajita(REMEDIOS, 0.05, 0.1)], [envasado(REMEDIOS, 0.034, 0.18), cajita(REMEDIOS)]], cruz: true, mesa: ['frasco', 'estuche'] },
  belleza: { baldas: [[envasado(LIMPIEZA, 0.026, 0.16), envasado([[0x2b2328, 0xc9a35a], [0x8a3a5a, 0xf1e4e4]], 0.028, 0.17)], [cajita([[0xe6b9c4, 0x8a2f4a], [0xf1ece4, 0xb0567a], [0x3a3034, 0xc9a35a]]), envasado(LIMPIEZA, 0.03, 0.18)], [envasado(LIMPIEZA, 0.04, 0.22), cajita()]], mesa: ['frasco', 'tarros'] },
  lacteos: { baldas: [[paquete(LACTEOS), envasado(LACTEOS, 0.036, 0.22)], [envasado(LACTEOS, 0.04, 0.24), paquete(LACTEOS)], [paquete(LACTEOS, 0.15, 0.2), envasado(refrescos)]], cuelga: 0.35, mesa: ['pan', 'estuche'] },
  celulares: { baldas: [[cajita([[0xf1f0ec, 0x3a8fd0], [0x1d1f24, 0xd8dcdc], [0xe9e6de, 0x7a5ac0]], 0.08, 0.1)], [cajita([[0xf1f0ec, 0x2d5f9f], [0x23252b, 0x4a86c8]], 0.08, 0.1), portada], [cajita(), cajita(CAJAS, 0.12, 0.2)]], fundas: true, mesa: ['estuche'] },
  ropa: { baldas: [[doblada], [doblada], [doblada]], perchas: true, mesa: [] },
  verduras: { cajones: true, cuelga: 0.25, mesa: ['cajon', 'cajon', 'cajon'] },
}
const barrio = ['abarrotes', 'golosinas', 'libreria', 'bazar', 'panaderia', 'refrescos', 'verduras', 'ropa', 'lacteos']

const sobreMesa = {
  estuche: [0.3, (g, r, s, d) => estuche(g, s, 0, d + 0.08, 0.26, 0.17, una(r, golosinas), 6)],
  frasco: [0.17, (g, r, s, d) => { const c = una(r, golosinas); lata(g, s, 0, d, 0.07, 0.2, [c[1], c[0]]); g.caja(s, 0.215, d, 0.1, 0.03, 0.1, una(r, TAPAS)) }],
  pan: [0.38, (g, r, s, d) => { g.caja(s, 0.03, d, 0.36, 0.06, 0.24, 0x9a7446); for (let i = 0; i < (fino ? 9 : 4); i++) g.globo(s - 0.12 + (i % 3) * 0.12, 0.075 + (i > 5) * 0.03, d + 0.07 - floor(i / 3) * 0.07, 0.056, una(r, [0xcf9148, 0xd9a257, 0xe2b777]), 0.036) }],
  java: [0.42, (g, r, s, d) => { java(g, s, 0, d, 0.38, 0.22, 0.24, una(r, [0x9c2f2b, 0x2c5da0, 0x2f7d45])); const c = una(r, refrescos); for (let i = 0; i < 4; i++) botella(g, s - 0.13 + i * 0.087, 0.08, d + 0.02, 0.034, 0.25, c) }],
  botellas: [0.26, (g, r, s, d) => { for (let i = 0; i < 3; i++) botella(g, s - 0.08 + i * 0.08, 0, d + (i % 2) * 0.05, 0.034, 0.22 + 0.04 * (i % 2), una(r, i ? refrescos : COMESTIBLE)) }],
  tarros: [0.3, (g, r, s, d) => { for (const a of [-0.08, 0.08]) lata(g, s + a, 0, d, 0.07, 0.16, una(r, PINTURAS)); lata(g, s, 0.16, d, 0.07, 0.16, una(r, PINTURAS)) }],
  herramienta: [0.36, (g, r, s, d) => { g.caja(s, 0.09, d, 0.32, 0.16, 0.17, una(r, [0xb8433f, 0x2d5f9f, 0xc9782c])); g.caja(s, 0.175, d, 0.33, 0.02, 0.18, 0x3a3c3f); g.viga([s - 0.07, 0.22, d], [s + 0.07, 0.22, d], 0.02, 0x3a3c3f) }],
  cubos: [0.3, (g, r, s, d) => { for (let i = 0; i < 4; i++) balde(g, s, i * 0.04, d, 0.13, 0.13, una(r, TAPAS)) }],
  cajon: [0.46, (g, r, s, d) => cajon(g, s, 0, d - 0.01, 0.42, 0.26, una(r, frutas), r)],
}

function llenar(g, r, s0, s1, y, alto, lista, d = 0.012) {
  for (let s = s0, veces = 0; s < s1 - 0.05 && veces < 60; veces++) {
    const [w, dibuja] = una(r, lista)(r, alto)
    if (s + w > s1) { s += 0.04; continue }
    for (let n = 1 + floor(r() * 4); n > 0 && s + w <= s1; n--, s += w * 1.02 + (fino ? 0 : 0.03)) dibuja(g, s + w / 2, y, d)
    s += r() < 0.16 ? 0.06 + r() * 0.05 : 0.01
  }
}

// Hueco de L por H metros con el pie en el mostrador; d = 0 es la pared.
function tienda(g, r, tipo, L, H, tono) {
  const { paño, caja } = g, R = rubros[tipo], a = -L / 2, b = L / 2
  const pared = una(r, [0x4d443a, 0x4f5a55, 0x5d5140, 0x454b54, 0x5a4640]), tabla = una(r, [MADERA | 0x8a6a48, MADERA | 0xa98a60, CHAPA | 0xb4b6b0, MADERA | 0x6d5038])
  // Fondo del local: más oscuro cuanto más arriba, donde no llega la calle.
  const corte = H * 0.55
  paño([a, 0, 0], [b, 0, 0], [b, corte, 0], [a, corte, 0], pared)
  paño([a, corte, 0], [b, corte, 0], [b, H, 0], [a, H, 0], tinte(pared, 0.62))
  for (const k of [-1, 1]) caja(k * (L / 2 - 0.02), H / 2, 0.12, 0.05, H, 0.24, tinte(tono, 0.82))
  // La cortina enrollada bajo el dintel, con su canto.
  const rollo0 = min(0.16, H * 0.14)
  caja(0, H - rollo0 / 2, 0.13, L - 0.05, rollo0, 0.25, CHAPA | tinte(tono, 0.9))
  if (fino) for (let i = 0; i < 3; i++) caja(0, H - rollo0 * (0.2 + i * 0.32), 0.262, L - 0.06, rollo0 * 0.09, 0.012, CHAPA | tinte(tono, 0.62))
  const s0 = a + 0.06, s1 = b - 0.06, techo = H - rollo0
  if (R.cajones) {
    for (let j = 1, n = max(1, floor((techo - 0.2) / 0.36)); j <= n && j < (fino ? 4 : 2); j++) {
      const m = max(1, round((s1 - s0) / 0.44)), l = (s1 - s0) / m, y = 0.12 + j * 0.3
      caja(0, y - 0.012, 0.13, s1 - s0, 0.024, 0.24, tabla)
      for (let i = 0; i < m; i++) cajon(g, s0 + (i + 0.5) * l, y, 0.14, l - 0.03, 0.2, una(r, frutas), r)
    }
  } else {
    const libre = R.perchas ? max(0, techo - 0.85) : techo, n = max(R.perchas ? 0 : 1, min(fino ? 5 : 3, floor(libre / (fino ? 0.34 : 0.44)))), luz = libre / max(1, n)
    for (let j = 0; j < n; j++) {
      const y = libre - (j + 1) * luz + (j === n - 1 ? 0.012 : 0)
      if (j < n - 1 || R.perchas) {
        caja(0, y - 0.012, 0.1, s1 - s0, 0.024, 0.18, tabla)
        paño([s0, y - 0.09, 0.006], [s1, y - 0.09, 0.006], [s1, y - 0.024, 0.006], [s0, y - 0.024, 0.006], tinte(pared, 0.4))
      }
      llenar(g, r, s0, s1, y, luz - 0.05, R.baldas[min(2, n < 3 ? j + (n === 1) : floor((j * 3) / n))])
      if (fino && !R.perchas && j < n - 1) for (let s = s0 + 0.1 + r() * 0.1; s < s1 - 0.05; s += 0.19 + r() * 0.24) cara(g, s, y - 0.026, 0.05, 0.03, 0.194, r() < 0.7 ? 0xf1ead2 : 0xe7c23f)
    }
    if (R.perchas) perchero(g, r, s0, s1, techo - 0.06, 0.16, min(0.66, techo * 0.6))
  }
  const cuelga = (paso, dibuja) => { for (let s = s0 + paso * 0.6; s < s1 - paso * 0.4; s += paso) dibuja(s) }
  if (R.cuelga) cuelga(fino ? 0.21 : 0.34, (s) => {
    if (r() > R.cuelga) return
    if (tipo === 'verduras') { for (let j = 0; j < 4; j++) g.globo(s + (j % 2) * 0.03, techo - 0.08 - j * 0.08, 0.24, 0.045, una(r, [0xe6c23f, 0xd9d0b4, 0xb23a2c]), 0.05); return }
    const n = max(1, min(4, floor((techo * (0.25 + r() * 0.3)) / 0.13)))
    ristra(g, s, techo - 0.03, 0.23, n, 0.13, 0.17, r() < 0.5 ? una(r, golosinas) : golosinas, r)
  })
  if (R.rollos) cuelga(0.42, (s) => r() < 0.8 && rollo(g, s, techo - 0.2, 0.2, 0.16, una(r, R.rollos)))
  if (R.fundas) cuelga(0.13, (s) => { for (let j = 0; j < 2; j++) if (r() < 0.8) { cara(g, s, techo - 0.24 - j * 0.24, 0.1, 0.2, 0.2, 0xe9e7df); cara(g, s, techo - 0.22 - j * 0.24, 0.066, 0.13, 0.206, una(r, TAPAS)) } })
  if (R.cruz) { const s = (r() < 0.5 ? -1 : 1) * (L / 2 - 0.22), y = techo - 0.2; caja(s, y, 0.23, 0.28, 0.09, 0.02, 0x2f9a62); caja(s, y, 0.232, 0.09, 0.28, 0.02, 0x2f9a62) }
  if (R.pizarra) {
    const s = (r() < 0.5 ? -1 : 1) * (L / 2 - 0.28), y = techo - 0.62
    caja(s, y + 0.28, 0.21, 0.44, 0.56, 0.02, MADERA | 0x7a5536); cara(g, s, y + 0.03, 0.38, 0.5, 0.226, 0x25302b)
    for (let j = 0; j < 5; j++) { const w = 0.14 + r() * 0.06; cara(g, s - 0.15 + w / 2, y + 0.09 + j * 0.085, w, 0.022, 0.231, j === 4 ? 0xe4c33f : 0xd9dcd4); if (j < 4) cara(g, s + 0.13, y + 0.09 + j * 0.085, 0.06, 0.022, 0.231, 0xd9dcd4) }
  }
  // Sobre el mostrador queda siempre un claro por donde se despacha.
  const claro = s0 + (s1 - s0) * (0.25 + r() * 0.5)
  for (let s = s0, k = 0; R.mesa.length && s < s1; k++) {
    const [w, dibuja] = sobreMesa[R.mesa[k % R.mesa.length]]
    if (s + w > s1) break
    if (tipo === 'verduras' || s + w < claro - 0.18 || s > claro + 0.18) dibuja(g, r, s + w / 2, 0.31)
    s += w + 0.02 + (tipo === 'verduras' ? 0 : r() * 0.2)
  }
}

// Ejes de una fachada vista desde la calle: s hacia la derecha desde su centro,
// y hacia arriba y d hacia el que mira. `luz(color, y)` apaga lo que está dentro.
export function alFrente({ x, z, u, v }, lote, luz, s = 0, y0 = 0, d = 0) {
  const pt = ([s, y, d]) => [x - u * s + v * d, y, z - v * s - u * d], yaw = Math.atan2(-v, u)
  const box = (s, y, d, l, h, f, c, giro = 0) => lote.box(...pt([s, y, d]), l, h, f, luz(c, y), yaw - giro)
  const quad = (a, b, c, d, col) => lote.quad(pt(a), pt(b), pt(c), pt(d), tinta.set(luz(col, c[1])))
  return sobreMuro({ box, quad }, s, y0, d)
}

const surtidoQuiosco = [
  [paquete(golosinas), cajita(golosinas)], [envasado(refrescos, 0.03, 0.19), tarro(refrescos)],
  [cajita(), paquete(golosinas), tarro(CAJAS)], [paquete(panes), cajita()],
]
export function tiendasAvenida(w, lote) {
  const { x, z, width, front } = w, px = width / 512, py = (front.h - 0.12) / 512
  for (const [i, t] of tiendasDe(front.study).entries()) {
    const L = t.w * px, H = t.h * py, y0 = front.h - (t.y + t.h) * py
    if (L < 0.7 || H < 0.45) continue
    const semilla = floor(Math.abs(x * 13.7 + z * 7.3)) + i * 977
    const tipo = t.rubro || barrio[(floor(Math.abs(z) / 6) + i * 4) % barrio.length]
    // Dentro del hueco la luz de la calle se pierde hacia el techo.
    const luz = (c, y) => tinte(c, 0.93 - 0.27 * max(0, min(1, (y - y0) / H)))
    tienda(alFrente(w, lote, luz, (t.x + t.w / 2 - 256) * px, y0, t.d + 0.018), random(semilla), tipo, L, H, t.tono)
  }
  for (const [k, a] of quioscosDe(front.study).entries()) {
    const r = random(floor(Math.abs(z * 31)) + k * 53), g = alFrente(w, lote, (c, y) => tinte(c, 0.95 - 0.16 * max(0, y - 1.1)), (a - 0.5) * width)
    for (let j = 0; j < 4; j++) llenar(g, r, -0.84, 0.84, 1.058 + j * 0.258, 0.215, surtidoQuiosco[(j + k) % 4], 0.6)
  }
}
