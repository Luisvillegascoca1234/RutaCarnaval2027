import { garabato } from './potosiNorteCasas'
import { volumen, dosAguas, suelo } from './colegiosPiezas'
import { tinte, pano, caja, hoja } from './piezasBolivarEste'
import { ventanas } from './fachadasSucreColegios'
import { mata, remiendo } from './fachadasMurguiaColegios'
import { cespedVivo } from './jardinFachada'

// Petot al sur de Murguía. `a` va de izquierda a derecha mirando desde la
// calle y d es positivo hacia ella; los lotes medidos desde el cruce usan p,
// metros desde la línea de Murguía. Panorámicas de agosto de 2015 y satélite
// de 2026 (ver fuentes-centro.md).
const blanco = 0xf2f0ea, teja = 0xa8604a, granate = 0x7d3a33, ladrilloPardo = 0xc39a78, sillar = 0xdcc9a6, calamina = 0x8795a3, amarillo = 0xdfb62f
const azar = (k) => ((Math.sin(k * 78.233) * 43758.5453) % 1 + 1) % 1

// Muro de la esquina: ladrillo pardo de canto menudo sobre tres hiladas de
// sillares, con albardilla. Lo comparten Murguía, el chaflán y Petot.
function muroPardo(g, a0, a1, alto = 3.2) {
  const m = (a0 + a1) / 2, W = a1 - a0
  volumen(g, a0, a1, 0, -.28, 0, alto, 0xa27d5f)
  g.mosaico(m, .69, .014, W, 1.28, sillar, 'piedra', 1.5, 1.28)
  caja(g, a0, a1, 1.31, 1.38, 0, .05, 0xb59a7c)
  g.mosaico(m, (1.38 + alto) / 2, .014, W, alto - 1.38, ladrilloPardo, 'piedra', .92, .52)
  volumen(g, a0, a1, .05, -.33, alto, alto + .07, 0x957258)
}
const pilar = (g, a, alto = 3.28, c = ladrilloPardo) => { volumen(g, a - .21, a + .21, .1, -.3, 0, alto, 0xa27d5f); g.mosaico(a, alto / 2, .112, .42, alto - .04, c, 'piedra', .92, .52); volumen(g, a - .24, a + .24, .13, -.33, alto, alto + .07, 0x957258) }

// Plancha acanalada: canales finos sobre un paño liso y clavos en hilera.
function acanalada(g, detalle, a0, a1, y0, y1, c, d = .03) {
  if (!detalle) return volumen(g, a0, a1, d, d - .06, y0, y1, c)
  for (let x = a0 + .07; x < a1 - .03; x += .15) g.panel(x, (y0 + y1) / 2, d + .006, .05, y1 - y0 - .02, tinte(c, .78))
}
// Afiches repetidos, azules y blancos, sin texto legible.
function afiches(g, a0, a1, y0, filas, d = .05) {
  const n = Math.round((a1 - a0) / .5)
  for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) {
    const k = i * 7 + j * 3 + a0
    if (azar(k) < .12) continue
    const x = a0 + (i + .5) * (a1 - a0) / n, y = y0 + (j + .5) * .62 + .05 * azar(k + 2)
    g.panel(x, y, d + .001 * (i % 3), .46, .58 - .1 * azar(k + 4), azar(k + 5) < .3 ? 0x8fbbd8 : 0xe6ebee); g.panel(x, y - .15, d + .006, .4, .13, 0x3f8abf); g.panel(x + .07, y + .1, d + .006, .2, .2, [0x9fb6c6, 0x5a93b8, 0xc9d3d8][k % 3 | 0]); g.panel(x - .12, y + .12, d + .006, .1, .05, 0x2f6f9c)
  }
}

// Esquina suroeste ──────────────────────────────────────────────────────

// Chaflán entre dos pilares, con restos de pintura azul.
function muroOchavaPetS(g, detalle) {
  const { W } = g
  if (!detalle) { muroPardo(g, 0, W); pilar(g, .2); pilar(g, W - .2) }
  else for (const [a, y, b] of [[.9, 2, 1.1], [1.5, 1.75, 1], [.8, 1.55, .9]]) garabato(g, a, a + b, y, 0x8d80a0, .03)
}
// El mismo muro por Murguía, con la chapa del número y un armario de servicios.
function saucesMgu(g, detalle) {
  const { W, box, panel } = g
  if (!detalle) {
    suelo(g, 0, W, -.2, -6.8, .24, 0x8b8a5c); cespedVivo(g, 0, W, -.3, -6.8, .24, 0x8b8a5c); muroPardo(g, 0, W)
    panel(.75, 2.62, .03, .62, .3, 0x3a2c25); panel(.75, 2.62, .035, .5, .05, 0xb9913a)
    box(2.05, .62, .62, 1.1, 1.18, .46, 0xe6e6e1); box(2.05, 1.24, .62, 1.18, .07, .54, 0xcfcfc9)
  } else { garabato(g, 1.55, 2.1, .7, 0x26282c, .87); garabato(g, 2.1, 2.55, .75, 0x3f7fb0, .87); for (const [a, y, c] of [[5.4, .9, 0xb0383c], [8.6, 1.9, 0x2c2c2f]]) garabato(g, a, a + 1.1, y, c, .03) }
  for (const [a, r, h, c] of [[4.6, 1.3, 3.6, 0x66763f], [9.8, 1.1, 3.2, 0x7a8a4a], [12.6, 1.2, 3.9, 0x5d6e3d]]) mata(g, detalle, a, .3, -2.2, r, h, c)
}

// Jardín de la casa blanca: muro, portón negro y, al fondo del jardín, la
// casa de teja con el hastial vuelto a Murguía. p = 39 - a.
function jardinBlancoPetS(g, detalle) {
  const { W, quad, panel, mosaico } = g, P = (p) => (39 - p) * W / 36.5, vol = (p0, p1, ...o) => volumen(g, P(p1), P(p0), ...o)
  const n = 7.5, s = 29, f = -5.7, b = -14.7, alero = 7.4, cima = 9.4, A = P(n), Z = P(s)
  if (!detalle) {
    suelo(g, 0, W, -.2, -15.5, .24, 0x858a58)
    muroPardo(g, P(7), W); pilar(g, P(7.05)); pilar(g, P(10.35), 3.35, 0xe0bd86)
    // Tapia de bloque con moldura a media altura.
    volumen(g, 0, P(10.55), 0, -.25, 0, 3, 0xa58a6c); mosaico(P(10.55) / 2, 1, .014, P(10.55), 1.9, 0xd2b48e, 'piedra', 1.7, 1.3); mosaico(P(10.55) / 2, 2.5, .014, P(10.55), .96, 0xc6a583, 'piedra', .92, .48); caja(g, 0, P(10.55), 1.93, 2.03, 0, .08, 0xb99f7e); volumen(g, 0, P(10.55), .06, -.3, 3, 3.08, 0x8f7258)
    for (const p of [17.5, 24.7, 32]) volumen(g, P(p) - .17, P(p) + .17, .07, -.28, 0, 3.02, 0xb2936f)
    // Portón de chapa negra.
    vol(7.27, 10.13, -.04, -.1, .05, 2.75, 0x25262a)
    // Casa: cuerpo largo a dos aguas, cobertizo de teja y cuerpo saliente.
    volumen(g, Z, A, f, b, 0, alero, blanco); dosAguas(g, Z, A, f, b, alero, cima - alero, teja, { vuelo: .5, hastial: blanco })
    for (const [d0, d1] of [[f + .5, (f + b) / 2], [(f + b) / 2, b - .5]]) quad([A + .5, d0 > d1 && d0 === f + .5 ? alero : cima, d0], [A + .5, d0 === f + .5 ? cima : alero, d1], [A + .5, (d0 === f + .5 ? cima : alero) + .16, d1], [A + .5, (d0 === f + .5 ? alero : cima) + .16, d0], 0xe6ded2)
    vol(8.1, 13.9, f, -2.9, 0, 4.4, blanco); quad([P(13.9), 4.35, -2.4], [P(7.9), 4.35, -2.4], [P(7.9), 5.8, f], [P(13.9), 5.8, f], teja); for (const p of [8.1, 13.9]) quad([P(p), 4.4, -2.9], [P(p), 4.4, f], [P(p), 5.75, f], [P(p), 5.75, f], blanco)
    vol(14, 19, f, -2.6, 0, 6.2, blanco); dosAguas(g, P(19), P(14), -2.6, f - 2.4, 6.2, 1.7, teja, { paralela: false, vuelo: .4, hastial: blanco })
  } else {
    for (let x = P(10.13) + .1; x < P(7.27); x += .19) panel(x, 1.4, -.034, .03, 2.6, 0x3c3e44)
    panel(P(8.7), 1.45, -.03, 2.8, .07, 0x3c3e44); panel(P(8.7), 1.4, -.028, .06, 2.7, 0x111214)
    // Canales de teja de los faldones que miran a la calle.
    for (let x = Z - .3; x < A + .45; x += .34) quad([x - .06, alero + .03, f + .5], [x + .06, alero + .03, f + .5], [x + .06, cima + .03, (f + b) / 2], [x - .06, cima + .03, (f + b) / 2], tinte(teja, .78))
    for (let x = P(13.8); x < P(8); x += .34) quad([x - .06, 4.38, -2.4], [x + .06, 4.38, -2.4], [x + .06, 5.83, f], [x - .06, 5.83, f], tinte(teja, .78))
    garabato(g, P(5.6), P(4.2), 1.9, 0x5f6fa8, .03); garabato(g, P(23.4), P(21.8), 1.1, 0x35393f, .03)
  }
  // Hastial de Murguía: a = 0 en la esquina de Petot.
  const h = g.plano(A, f, A, b), marco = 0x6b5e55, o = { tile: 'visillo', hojas: 2 }
  const altas = [[.95, 3], [3.6, 4.25], [5.1, 6.6]]
  ventanas(h, detalle, altas.map(([x, y]) => [x, y, 5.9, 7.2]), marco, o); ventanas(h, detalle, [[1, 2.8, 2.6, 4.1], [5.1, 6.8, 2.6, 4.1]], marco, o)
  if (!detalle) for (const [x, y] of altas) caja(h, x - .08, y + .08, 5.76, 5.9, 0, .14, granate)
  // Cara de Petot.
  ventanas(g, detalle, [[P(10.6), P(8.5), 5.95, 7.15], [P(23), P(21), 5.5, 6.9], [P(27.4), P(25.4), 5.5, 6.9], [P(23), P(21), 1.9, 3.6], [P(27.4), P(25.4), 1.9, 3.6]], marco, { ...o, d: f + .04 })
  ventanas(g, detalle, [[P(17.6), P(15.4), 4.1, 5.7]], marco, { ...o, d: -2.56 })
  if (!detalle) for (const [p, q] of [[8.5, 10.6], [21, 23], [25.4, 27.4]]) caja(g, P(q) - .08, P(p) + .08, p < 9 ? 5.81 : 5.36, p < 9 ? 5.95 : 5.5, f, f + .14, granate)
}

// Edificio blanco de cuatro plantas, posterior a las panorámicas: planta,
// altura e hileras de ventanas del satélite; los bajos son supuestos.
function cuatroPlantasPetS(g, detalle) {
  const { W, H, round } = g, D = -27, gris = 0x9a9d9c, marco = 0x4d5254
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, H, blanco); volumen(g, 0, W, .12, D, H, H + .35, 0xdedcd5)
    for (let k = 1; k < 4; k++) caja(g, 0, W, k * 3.05 - .16, k * 3.05, 0, .09, 0xd6d4cc)
    pano(g, 0, W, .05, .7, 0xb3afa5, .012); volumen(g, W - 6, W - 2.4, -9, -13, H, H + 2.5, 0xe2e0d9)
    for (let k = 0; k < 6; k++) round(3 + (k % 3) * 1.4, H + .35, H + 1.6, -12 - Math.floor(k / 3) * 1.5, .5, 0x2b2d30, .5, 10)
  } else for (let x = .9; x < 4.6; x += .16) g.panel(x, 1.35, .05, .03, 2.5, 0x6f7476)
  for (let k = 0; k < 3; k++) ventanas(g, detalle, [[1.2, 3.4], [4.6, 6.8], [8.6, 10.8], [12, 14.2]].map(([a, b]) => [a, b, 4 + k * 3.05, 5.45 + k * 3.05]), marco, { tile: 'cristal', hojas: 3 })
  // Medianeras con las ventanas menudas de los servicios.
  for (const [q, l] of [[g.plano(W, 0, W, D), -D], [g.plano(0, D, 0, 0), -D]]) for (let k = 0; k < 3; k++) ventanas(q, detalle, [[l * .22, l * .22 + .8], [l * .5, l * .5 + 1.6], [l * .74, l * .74 + .8]].map(([a, b]) => [a, b, 4.3 + k * 3.05, 5.3 + k * 3.05]), marco, { tile: 'cristal' })
  hoja(g, detalle, .8, 4.7, 2.65, gris, { hojas: 4, marco }); hoja(g, detalle, 6.8, 8.1, 2.5, 0x3c3a38, { tile: 'cristal' }); hoja(g, detalle, 10.4, 14.3, 2.65, gris, { hojas: 4, marco })
}

// Chalé de revoque gris con balcón corrido de hormigón en la esquina norte.
function chalePetS(g, detalle) {
  const { W, quad } = g, H = 5.9, m = 0x8c5a48
  if (!detalle) {
    volumen(g, 0, W, 0, -10, 0, H, 0xc8bda2); dosAguas(g, 0, W, 0, -10, H, 1.25, 0x969c9c, { vuelo: .5, hastial: 0xc8bda2 }); caja(g, -.1, W + .1, H - .12, H + .03, .1, .5, 0x6e5a4c)
    volumen(g, W - 5.2, W - .1, 1, 0, 2.85, 3.05, 0xb3aa95); volumen(g, W - 5.2, W - .1, 1, .88, 3.05, 3.95, 0xbdb39b); for (const a of [W - 5.2, W - .2]) volumen(g, a, a + .12, 1, 0, 3.05, 3.95, 0xbdb39b)
    pano(g, 0, W, .05, .8, 0x9c9280, .012, 'piedra'); caja(g, 0, W - 5.2, 2.85, 3, 0, .07, 0xb3aa95)
  } else for (let x = .1; x < W; x += .3) quad([x - .03, H + .03, .5], [x + .03, H + .03, .5], [x + .03, H + 1.28, -5], [x - .03, H + 1.28, -5], 0x747a7a)
  ventanas(g, detalle, [[1, 3.2, 3.75, 5.1], [4.1, 6.2, 3.75, 5.1], [W - 4.7, W - 3, 3.75, 5.1]], m, { tile: 'cortina', hojas: 3 })
  hoja(g, detalle, W - 2.5, W - 1.4, 5.15, m, { y0: 3.05, tile: 'cristal' })
  ventanas(g, detalle, [[1, 2.9, 1.1, 2.4]], m, { tile: 'cortina', reja: 0x3f3a36 }); hoja(g, detalle, 3.9, 4.9, 2.3, m); hoja(g, detalle, W - 4.7, W - 1.8, 2.5, 0x7a6a58, { hojas: 4 })
}

// Casa baja de cubierta roja, con la cumbrera a lo largo de Petot.
function tejadoRojoPetS(g, detalle) {
  const { W, quad } = g, H = 5.1, roja = 0xb8453f
  if (!detalle) {
    volumen(g, 0, W, 0, -9.5, 0, H, 0xd2a08a); dosAguas(g, 0, W, 0, -9.5, H, 1.5, roja, { vuelo: .45, hastial: 0xd2a08a }); caja(g, 0, W, H - .1, H, .05, .42, 0xefe7da)
    pano(g, 0, W, .05, .75, 0x9c8a78, .012, 'piedra'); caja(g, 0, W, 2.75, 2.89, 0, .08, 0xefe7da)
  } else for (let x = .1; x < W; x += .28) quad([x - .03, H + .03, .45], [x + .03, H + .03, .45], [x + .03, H + 1.53, -4.75], [x - .03, H + 1.53, -4.75], tinte(roja, .76))
  ventanas(g, detalle, [[1.1, 2.7, 3.3, 4.5], [5, 6.6, 3.3, 4.5], [8.9, 10.5, 3.3, 4.5]], 0xefe7da, { tile: 'cortina' }); ventanas(g, detalle, [[1.1, 2.7, 1.05, 2.3]], 0xefe7da, { tile: 'cortina', reja: 0x4a3b36 })
  hoja(g, detalle, 4.2, 5.2, 2.25, granate); hoja(g, detalle, 7.4, 10.4, 2.45, 0x7a4a3a, { hojas: 4 })
}

// Esquina sureste ───────────────────────────────────────────────────────

// Chaflán: portón de calamina amarilla entre planchas grises. El galpón
// que asoma detrás lo dibuja calaminaPetS.
function portonAmarilloPetS(g, detalle) {
  const { W, quad, panel } = g, a0 = .62, a1 = W - .42
  if (!detalle) {
    suelo(g, 0, W, -.1, -4, .24, 0x9a8a70); volumen(g, a0 - .1, a1 + .1, 0, -.12, 2.35, 2.45, 0x5a4636)
    quad([a0 + .7, 2.75, -.5], [a0 + 2.6, 2.75, -.5], [a0 + 2.9, 3.1, -1.6], [a0 + .4, 3.1, -1.6], 0xdfe2df)
    for (const [x, y, b, h] of [[a0 + 2.1, .78, .34, .42], [a0 + 2.5, 1.05, .2, .3], [a0 + 2.35, 1.62, .22, .5]]) panel(x, y, .05, b, h, 0xf0eee6)
  } else { panel((a0 + a1) / 2 - .1, 1.2, .044, .03, 2.2, 0x7f661d); panel((a0 + a1) / 2, 1.24, .042, a1 - a0, .04, 0xb8931f) }
  acanalada(g, detalle, a0, a1, .05, 2.35, amarillo); acanalada(g, detalle, 0, a0, .05, 2.75, calamina); acanalada(g, detalle, a1, W, .05, 2.6, 0x9aa5ad)
}

// Cerco alto de calamina con una faja de afiches; detrás, el solar con los
// postes de madera y el galpón gris del fondo. p = a + 3,2.
function calaminaPetS(g, detalle) {
  const { W, box, panel, quad } = g, tonos = [calamina, 0x93a0ac, 0x7f8c99, 0x8b979f]
  if (!detalle) {
    suelo(g, -2.6, W, -.1, -17.6, .24, 0x9a8a70); for (let k = 0; k < 16; k++) box(2 + 14 * azar(k), .3, -2.5 - 9 * azar(k + 20), .5 + 1.1 * azar(k + 3), .3, .4 + .7 * azar(k + 6), [0xa98c6d, 0x8f7a60, 0xb5a288][k % 3])
    // Galpón abierto del fondo: cubierta que cae hacia Petot, a 2,7 m.
    quad([-1.2, 2.7, -11.8], [17.8, 2.7, -11.8], [17.8, 3.8, -17.8], [-1.2, 3.8, -17.8], 0xb4bbbb); volumen(g, -1.2, 17.8, -11.76, -11.82, 2.6, 2.71, 0x8c9394); volumen(g, -1, 17.6, -17.6, -17.8, 0, 3.75, 0x5f564d)
    for (let k = 0; k < 6; k++) box(-1 + k * 3.72, 1.32, -12, .12, 2.64, .12, 0x7a6650); for (const a of [-1.1, 17.7]) quad([a, 0, -14.5], [a, 0, -17.8], [a, 3.75, -17.8], [a, 3.2, -14.5], 0x9aa1a3)
    for (const [a, h] of [[1.4, 4.9], [4.6, 5.3], [8.2, 4.6], [12, 5.1], [15.8, 4.7]]) box(a, h / 2, -.22, .11, h, .11, 0x9c8a72)
    for (const y of [1, 2.5]) caja(g, 0, W, y, y + .08, -.14, -.05, 0x7a6850)
  } else { afiches(g, .3, 11.4, .85, 1); afiches(g, 11.4, W - 1.6, 1.15, 1); afiches(g, .3, 3.4, .25, 1, .052) }
  for (let k = 0, a = 0; a < W - .05; k++) { const b = Math.min(W - a, 2.05); acanalada(g, detalle, a, a + b, .05, 2.95 + .12 * azar(k + 4), tonos[k % 4], .03 + .008 * (k % 2)); a += b }
  if (!detalle) for (let k = 0; k < 9; k++) panel(k * 2.05 + .02, 1.5, .044, .04, 2.9, 0x5f6b76)
}

// Casa de adobe en ruinas. El hastial norte conserva el revoque interior
// turquesa de la habitación caída. p = a + 22.
function ruinaPetS(g, detalle) {
  const { W, quad } = g, H = 4.6, D = -8.5, adobe = 0xa58a6c, claro = 0xc2ab8c, oxido = 0x7d5f4c
  const q = g.plano(0, D, 0, 0)
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, H, adobe); dosAguas(g, 0, W, 0, D, H, 1.15, oxido, { vuelo: .35, hastial: adobe }); caja(g, 0, W, H - .1, H + .02, .02, .34, 0x5a4636)
    // Paño turquesa y blanco, machón de adobe y tabique revocado.
    pano(q, 3.95, 7.75, 0, 3.95, 0xd9e6df, .02); pano(q, 3.95, 7.75, 0, 1.7, 0xa9d3c4, .024); pano(q, 3.95, 4.5, 0, 3.7, 0xa9d3c4, .026); volumen(q, 3.35, 3.95, .22, 0, 0, 4.9, 0x92745a); volumen(q, 7.8, 8.5, .16, 0, 0, 4.3, 0x9a7a5e)
    pano(q, .1, 3.3, 0, 1.9, 0xe2e3dc, .02); pano(q, .1, 1.5, 1.9, 2.5, 0xe2e3dc, .021); pano(q, .75, 2.3, 1.95, 2.8, 0xb9cda9, .03); pano(q, 1.48, 1.58, 1.95, 2.8, 0xe9e6dc, .034)
    quad(...[[2.5, 4.85], [3.3, 4.85], [3.3, 5.3], [3.3, 5.3]].map(([a, y]) => [-.03, y, D + a]), 0x1d1814)
    pano(g, 0, W, .05, .65, 0x8a735b, .012)
  } else {
    for (let y = 4.1; y < 5.4; y += .17) { const l = Math.min(4.2, (5.6 - y) * 3.6); q.panel(4.25, y, .012, l * 2, .035, 0x8a6d52) }
    for (let k = 0; k < 11; k++) { const y = .3 + k * .4; for (const a of [3.65, 8.15]) q.panel(a + .1 * (azar(k) - .5), y, .23 - (a > 5) * .06, .5, .06, 0x6d5442) }
    for (let k = 0; k < 7; k++) remiendo(q, .6 + 2.4 * azar(k), 1.6 + 2.2 * azar(k + 9), .8 + .7 * azar(k + 3), .5, k % 2 ? 0x8f7257 : 0xb79c7c, .028, k * 5)
    for (const [a, y, l] of [[5.2, 3.6, 1.2], [6.6, 2.9, 1.5]]) q.line(a, y, a + .25, y - l, .03, .02, 0x7f9a90)
    for (let k = 0; k < 44; k++) remiendo(g, .6 + (W - 1.2) * azar(k), .7 + 3.4 * azar(k + 31), .5 + .8 * azar(k + 7), .3 + .5 * azar(k + 12), [claro, 0x957658, 0xb79f80, 0x98795b][k % 4], .014 + .001 * (k % 3), k * 3)
    for (let x = .1; x < W; x += .24) quad([x - .03, H + .02, .35], [x + .03, H + .02, .35], [x + .03, H + 1.18, D / 2], [x - .03, H + 1.18, D / 2], azar(x) < .3 ? 0x9a7a62 : 0x634a3c)
    garabato(g, 11.2, 13, 1.3, 0x3a3b40, .03)
  }
  ventanas(g, detalle, [[2.4, 3.4, 1.2, 2.9], [8.6, 9.6, 1.2, 2.9], [18, 19, 1.2, 2.9]], 0x4e3a2f, { tile: 'cristal', reja: 0x3f322c })
  hoja(g, detalle, 5.4, 6.6, 2.5, 0x5b4335); hoja(g, detalle, 13.8, 16.2, 2.6, 0x6a5a4c, { hojas: 4 })
}

// Torre crema de siete plantas y nueve metros de frente, posterior a las
// panorámicas. La cara sur, con sus dos columnas de ventanas partidas por el
// patio de luces, es la del satélite; el frente es supuesto.
function torreCremaPetS(g, detalle) {
  const { W, H } = g, D = -30, muro = 0xd2d2cc, marco = 0x50565a, n = 7, h = 3.1
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, H, muro); volumen(g, 0, W, .1, D, H, H + .5, 0xc9c5b8); volumen(g, 1.6, W - 1.2, -7, -15, H, H + 2.6, 0xd3d0c6)
    for (let k = 1; k < n; k++) caja(g, 0, W, k * h + .05, k * h + .2, 0, .08, 0xc2beb1)
    for (let k = 1; k < n; k++) volumen(g, .7, 4.1, .9, 0, k * h + .2, k * h + 1.1, 0xc9c5b8)
    pano(g, 0, W, .05, 3, 0xa8a49a, .012)
  }
  for (let k = 1; k < n; k++) { ventanas(g, detalle, [[5.2, 7.9, k * h + 1.05, k * h + 2.55]], marco, { tile: 'cristal', hojas: 3 }); hoja(g, detalle, 1.2, 3.6, k * h + 2.55, marco, { y0: k * h + .25, tile: 'cristal' }) }
  const sur = g.plano(W, 0, W, D), norte = g.plano(0, D, 0, 0)
  if (!detalle) pano(sur, 17.6, 19.8, 2, H - .2, 0xb5b1a5, .01)
  for (let k = 1; k < n; k++) { ventanas(sur, detalle, [[10.8, 11.9], [12.3, 13.4], [18.1, 19.3]].map(([a, b]) => [a, b, k * h + 1.1, k * h + 2.3]), marco, { tile: 'cristal' }); ventanas(norte, detalle, [[9.6, 10.4], [17, 18.6]].map(([a, b]) => [a, b, k * h + 1.2, k * h + 2.3]), marco, { tile: 'cristal' }) }
  hoja(g, detalle, .7, 4.2, 2.7, 0x8f9496, { hojas: 4, marco }); hoja(g, detalle, 5.6, 7.4, 2.6, 0x3c4246, { tile: 'cristal' })
}

// Tapial ciego de adobe con su chapa.
function tapialPetS(g, detalle) {
  const { W, quad } = g
  if (!detalle) { volumen(g, 0, W, 0, -.6, 0, 4, 0xa98c6d); quad([-.1, 4, .3], [W + .1, 4, .3], [W + .1, 4.7, -3], [-.1, 4.7, -3], 0x84614e); pano(g, 0, W, .05, .6, 0x8a735b, .012) }
  else for (let k = 0; k < W * 2; k++) remiendo(g, .3 + (W - .6) * azar(k), .9 + 2.6 * azar(k + 8), .8, .6, k % 2 ? 0x957658 : 0xc2ab8c, .014, k * 4)
}

// Edificio de hormigón de cinco plantas, en obra en 2015 y ya techado en el
// satélite: retícula de vigas, huecos grandes y uno menudo entre crujías.
function cincoPlantasPetS(g, detalle) {
  const { W, quad } = g, D = -12, h = 2.95, gris = 0xa9a69d, marco = 0x3f4346
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, 5 * h, gris); quad([-.2, 5 * h, .3], [W + .2, 5 * h, .3], [W + .2, 5 * h + .5, D - .3], [-.2, 5 * h + .5, D - .3], 0x857b84); caja(g, -.2, W + .2, 5 * h - .1, 5 * h + .02, 0, .3, 0x6f676d)
    for (let k = 1; k < 5; k++) caja(g, 0, W, k * h - .14, k * h + .06, 0, .07, 0x928f87); for (const a of [.15, W * .42, W * .58, W - .15]) caja(g, a - .15, a + .15, 0, 5 * h, 0, .09, 0x9a978e)
  }
  const norte = g.plano(W, 0, W, D)
  if (!detalle) for (const [a, b] of [[5, 5.9]]) pano(norte, a, b, 0, 5 * h, 0x6f6d67, .01)
  for (let k = 0; k < 5; k++) for (const [q, V] of [[g, [[.8, 3.5], [W * .5 - .4, W * .5 + .4], [6.4, 9.2]]], [norte, [[1.2, 3.9], [7.2, 10.2]]]]) if (q === norte || k) ventanas(q, detalle, V.map(([a, b]) => [a, b, k * h + (b - a < 1 ? 1.5 : .95), k * h + 2.35]), marco, { tile: 'cristal', hojas: 3 })
  hoja(g, detalle, .7, 3.6, 2.5, 0x7a7f80, { hojas: 4 }); hoja(g, detalle, 6.8, 8, 2.3, 0x4a3a34)
}

// Casa de la ladera: muro de piedra hasta el terreno, una o dos plantas de
// revoque o ladrillo visto y losa o chapa.
function laderaPetS(g, detalle) {
  const { W, p, mosaico, quad, r } = g, { base, plantas, ladrillo, techo, marco = 0x4f4338 } = p.ladera, h = 2.7, y0 = base + .3, H = y0 + plantas * h, D = -8.5, c = p.color
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, y0, 0x8d7f6c); if (y0 > .6) mosaico(W / 2, y0 / 2, .014, W, y0, 0xc4b49a, 'piedra', 2, 1.5)
    volumen(g, 0, W, 0, D, y0, H, c)
    if (ladrillo) { mosaico(W / 2, (y0 + H) / 2, .012, W, H - y0, 0xe6b49c, 'ladrillo', 2, 1.2); for (let k = 0; k <= plantas; k++) caja(g, 0, W, y0 + k * h - .1, y0 + k * h + .1, 0, .06, 0xa8a49a); for (const a of [.14, W - .14]) caja(g, a - .14, a + .14, y0, H, 0, .05, 0xa8a49a) }
    if (techo) quad([-.15, H, .4], [W + .15, H, .4], [W + .15, H + .7, D - .2], [-.15, H + .7, D - .2], techo)
    else for (const a of [.2, W / 2, W - .2]) volumen(g, a - .1, a + .1, -.1, -.3, H, H + .9, 0x9c988e)
  }
  const n = Math.max(2, Math.round(W / 3)), b = W / n
  for (let k = 0; k < plantas; k++) ventanas(g, detalle, Array.from({ length: n }, (_, i) => i).filter((i) => k || i).map((i) => [(i + .5) * b - .65, (i + .5) * b + .65, y0 + k * h + .95, y0 + k * h + 2.1]), marco, { tile: r() < .5 ? 'cortina' : 'cristal' })
  hoja(g, detalle, b / 2 - .45, b / 2 + .45, y0 + 2.1, 0x5b4335, { y0 })
}

export const fachadasPetotSur = {
  muroOchavaPetS, saucesMgu, jardinBlancoPetS, cuatroPlantasPetS, chalePetS, tejadoRojoPetS,
  portonAmarilloPetS, calaminaPetS, ruinaPetS, torreCremaPetS, tapialPetS, cincoPlantasPetS, laderaPetS,
}
