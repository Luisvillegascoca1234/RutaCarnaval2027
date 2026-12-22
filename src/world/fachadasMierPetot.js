import { ventana } from './carpinteria'
import { volumen } from './colegiosPiezas'
import { casaMierO, garaje, hierro, lados, tinte, vano, zocalo } from './mierPetotPiezas'

// Fachadas singulares: Adolfo Mier entre Washington y Petot/Av. Cívica.
// Panorámicas de agosto de 2015, rectificadas sobre el plano de cada
// acera (ver fuentes-centro.md). Coordenadas de alzado: a de izquierda a
// derecha mirando desde la acera, y sobre la acera, d positivo hacia la
// calle. En la acera sur la izquierda es el este; en la norte, el oeste.
const blanco = 0xf3f2ec, letra = 0xf4f1e8
const tricolor = [0xc22b32, 0xf2c230, 0x1e7d4b]

// ---------------------------------------------------------------------
// Caja de Salud de la Banca Privada (esquina suroeste de Camacho): dos
// plantas blancas con columnas cilíndricas azules, pretil con doble
// listel, volumen del rótulo sobre el acceso y, en la esquina, un frente
// acristalado en diagonal tras una terraza con reja, cubierto por una
// losa en voladizo. a=0 en Camacho, donde sigue cajaCamachoBolO.
// ---------------------------------------------------------------------
const azul = 0x2f55a4, listel = 0x27407e, vidrioCaja = 0xb9b6ae, bronce = 0x4a3c30
const ESQ = 4.6, PRET = 7.5

function columnaCaja({ round, box }, a, base = .12) {
  round(a, base, PRET, .3, .33, azul, .33, 14)
  box(a, base + .1, .3, .82, .26, .8, tinte(azul, .85))
  box(a, PRET + .28, .33, 1.05, .56, .75, blanco)
  box(a, PRET + .78, .38, 1.2, .46, .9, blanco)
  box(a, PRET + .62, .845, 1.21, .07, .02, listel)
}

// Tramo entre columnas: ventana estrecha y ventana de tres hojas arriba;
// abajo, ventanas altas en franja o el par con reja de rombos.
function tramoCaja(g, detalle, a0, a1, tipo) {
  const { panel, box, frame, line } = g, L = a1 - a0
  const est = a0 + L * .2, anch = a0 + L * .62, ba = Math.min(1.7, L * .45)
  ventana(g, detalle, est, 6.05, .5, 1.75, bronce, 'cortina', .03, 1)
  ventana(g, detalle, anch, 6.05, ba, 1.75, bronce, 'cortina', .03, 3)
  if (!detalle) {
    box((a0 + a1) / 2, 5.02, .09, L, .13, .2, blanco)
    if (tipo === 'alta') box((a0 + a1) / 2 - .05, 2.55, .08, L * .8, .1, .2, azul)
    else box((a0 + a1) / 2, .92, .08, L, .11, .2, azul)
  } else panel(anch, 6.35, .11, ba, .05, bronce)
  const huecos = tipo === 'alta' ? [[est, .55, 2.95, .62], [anch - .1, ba * 1.1, 2.95, .62]]
    : tipo === 'mixta' ? [[est, .5, 2.95, .62], [anch, 1.6, 2.1, 1.95]] : [[est, .62, 2.1, 1.95], [anch, 1.6, 2.1, 1.95]]
  for (const [x, b, y, h] of huecos) {
    if (!detalle) { panel(x, y, .014, b + .08, h + .08, 0x232a30); panel(x, y, .022, b, h, 0xb9c2c6, 'oficina') }
    else {
      // Reja azul con marco, puntas y rombo central.
      frame(x, y, .2, b + .12, h, azul, .05, .06)
      for (let k = 0, n = Math.round(b / .16); k <= n; k++) panel(x - b / 2 + k * b / n, y + .06, .19, .032, h + .24, azul)
      const rx = Math.min(b, h) * .4
      for (const s of lados) for (const t of lados) line(x + s * rx, y, x, y + t * rx * 1.05, .205, .05, azul)
    }
  }
}

function cajaBancaMierO(g, detalle) {
  const { W, box, panel, label, round, quad, plano, flag, frame } = g
  const a0 = ESQ, a1 = W, L = a1 - a0, am = (a0 + a1) / 2, cols = [8.4, 12.1, 16.1, W - .45]
  if (!detalle) {
    volumen(g, a0, a1, 0, -9, 0, PRET + .5, blanco)
    box(am, PRET + .56, -4.6, L, .12, 9.1, 0xc9c5bb)
    box(am, .3, .02, L, .5, .05, 0xe3e1da)
    box(am, PRET + .1, .12, L, .3, .26, blanco)
    box(am, PRET + .42, .2, L, .36, .42, blanco)
    for (const y of [PRET + .24, PRET + .5]) box(am, y, .415, L, .055, .02, listel)
    for (const a of cols) columnaCaja(g, a)
  }
  // Porche de la esquina: el vidrio de Camacho acaba en una arista a 2,6 m
  // de Mier y retrocede hacia el acceso; delante, terraza con antepecho
  // curvo, reja y la columna que sostiene la punta de la losa.
  const ARISTA = -2.45, FONDO = -3.2
  const curva = [[.25, -2.6, 1.5], [.2, -1.9, 1.12], [.32, -1.05, .82], [.85, -.4, .78], [1.7, -.06, .78], [ESQ, .02, .78]]
  if (!detalle) {
    quad([ESQ, .5, 0], [0, .5, 0], [0, .5, ARISTA], [ESQ, .5, FONDO], 0xb4aca0)
    for (let k = 1; k < curva.length; k++) {
      const [x, d, h] = curva[k - 1], [u, e, j] = curva[k]
      for (const s of [0, -.16]) quad([u, 0, e + s], [x, 0, d + s], [x, h, d + s], [u, j, e + s], blanco)
      quad([u, j - .1, e + .012], [x, h - .1, d + .012], [x, h, d + .012], [u, j, e + .012], azul)
      quad([u, j, e], [x, h, d], [x, h, d - .16], [u, j, e - .16], azul)
    }
    round(1.05, .5, PRET, -1.2, .3, azul, .3, 14)
    round(1.05, .5, 1.1, -1.2, .4, tinte(azul, .85), .4, 14)
    plano(0, ARISTA, ESQ, FONDO).panel(ESQ / 2 + .03, 4.1, .02, ESQ + .06, 7.2, vidrioCaja, 'espejo')
    // Cierre del porche hacia el acceso y losa volada en punta.
    quad([ESQ, 0, FONDO], [ESQ, 0, 0], [ESQ, PRET, 0], [ESQ, PRET, FONDO], 0xe6e4dc)
    volumen(g, -.8, ESQ, .8, FONDO - .5, PRET + .02, PRET + .74, blanco)
    for (const y of [PRET + .3, PRET + .52]) {
      box((ESQ - .8) / 2, y, .81, ESQ + .8, .055, .02, listel)
      box(-.81, y, (FONDO + .6) / 2, .02, .055, .6 - FONDO, listel)
    }
    for (const [x, d] of [[1.9, -.5], [3.4, -1.7]]) box(x, PRET - .01, d, .5, .04, .5, 0xd2d4d0)
    // Volumen del rótulo sobre el acceso.
    box(6.35, 7.05, .5, 3.4, 5.0, 1.0, blanco)
    box(6.35, 9.15, 1.01, 3.42, .07, .02, listel)
    panel(6.35, 1.65, .02, 1.95, 3.1, 0x2a3034)
    panel(6.35, 1.65, .03, 1.75, 3.0, 0x8e9a9e, 'cristal')
    box(6.35, .12, .3, 2.6, .16, .7, 0xc9c5bb)
    // Aparato de aire sobre la última columna.
    box(W - .45, 7.1, .62, .95, .8, .5, 0xdedfdb)
  } else {
    reticula(plano(0, ARISTA, ESQ, FONDO), .04, ESQ + .04, .55, 7.5, .05)
    for (let k = 2; k < curva.length; k++) {
      const [x, d, h] = curva[k - 1], [u, e, j] = curva[k], n = Math.round(Math.hypot(u - x, e - d) / .17)
      for (let i = 0; i < n; i++) { const q = i / n, y = h + (j - h) * q; box(x + (u - x) * q, (y + 2.15) / 2, d + (e - d) * q - .08, .028, 2.15 - y, .028, azul) }
      for (const y of [1.0, 1.95]) quad([u, y, e - .07], [x, y, d - .07], [x, y + .05, d - .07], [u, y + .05, e - .07], azul)
    }
    for (const [t, a, y, b, h] of [['CAJA DE SALUD', 6.35, 8.55, 2.7, .3], ['DE', 5.2, 7.35, .5, .32], ['LA', 7.5, 7.35, .5, .32], ['BANCA PRIVADA', 6.35, 6.15, 2.7, .32]])
      label(t, a, y, 1.03, b, h, 0x3a4a72)
    // Emblema romboidal entre DE y LA.
    for (const [s, c, d] of [[.62, 0x4a5b86, 1.02], [.42, blanco, 1.026], [.28, 0x4a5b86, 1.032]])
      quad([6.35, 7.35 - s, d], [6.35 + s, 7.35, d], [6.35, 7.35 + s, d], [6.35 - s, 7.35, d], c)
    // Reja plegable azul recogida a los lados de la puerta.
    for (const s of lados) for (let k = 0; k < 4; k++) panel(6.35 + s * (.92 - k * .09), 1.6, .12, .05, 2.75, azul)
    for (const y of [1.0, 2.35]) panel(6.35, y, .05, 1.2, .07, bronce)
    panel(6.35, 1.6, .05, .07, 2.9, bronce)
    frame(8.0 - .35, 2.05, .06, .3, .75, 0x3a3b3c, .03, .04)
    line3(g, 9.95, 5.0, .15, 10.35, 6.9, 1.35, .05, 0x8a5a34)
    flag(10.25, 6.6, 1.1, 1.5, 1.0, tricolor)
    label('901', W - 1.1, 2.7, .03, .3, .12, 0x3a4a72)
    ring3(g, W - .45, 7.1, .88)
  }
  tramoCaja(g, detalle, 8.8, 11.7, 'reja')
  tramoCaja(g, detalle, 12.5, 15.7, 'alta')
  tramoCaja(g, detalle, 16.5, W - .85, 'mixta')
}
const line3 = ({ quad }, a, y, d, b, z, e, t, c) => {
  quad([a - t, y, d], [a + t, y, d], [b + t, z, e], [b - t, z, e], c)
  quad([a, y - t, d], [a, y + t, d], [b, z + t, e], [b, z - t, e], c)
}
const ring3 = ({ ring }, a, y, d) => { ring(a - .15, y, d, 0, 0, .3, 0x5f6466, 14); ring(a - .15, y, d + .006, .3, .3, .035, 0xf0f0ec, 14) }
// Retícula de montantes de bronce de los paños acristalados.
function reticula({ panel }, a0, a1, y0, y1, d) {
  const n = Math.round((a1 - a0) / .85), m = Math.round((y1 - y0) / .8)
  for (let i = 0; i <= n; i++) panel(a0 + (a1 - a0) * i / n, (y0 + y1) / 2, d, .06, y1 - y0, bronce)
  for (let j = 0; j <= m; j++) panel((a0 + a1) / 2, y0 + (y1 - y0) * j / m, d + .004, a1 - a0, .05, bronce)
}

// ---------------------------------------------------------------------
// Esquina sureste de Camacho (Funeraria Santa María): dos plantas de
// revoque ocre con recercados crema; hacia Camacho la planta alta vuela,
// con antepecho ocre y las letras «S. M.». a=W en Camacho, donde sigue
// funerariaCamBolE (fachadasCamachoEste.js).
// ---------------------------------------------------------------------
const cremaF = 0xf0e4c6, ocreF = 0xd3a368, nogal = 0x5e3f34
function funerariaMierO(g, detalle) {
  const { W, H, box, panel, label, band } = g, v0 = W - 3.1, x = W - 1.55
  const alta = (f, b, h, y0, o) => vano(g, detalle, ['reja', f / W, b, h, nogal, y0, { hojas: 4, reja: 0xf2f0ea, marco: cremaF, ancho: .12, poyo: cremaF, ...o }])
  zocalo(g, detalle, 0, W, .62, 0xc9bb9d, 'mamposteria')
  if (!detalle) {
    band(H - .07, .16, .24, cremaF, -.04)
    // Cuerpo volado de la planta alta.
    box(x, (3.52 + H) / 2, .21, 3.1, H - 3.52, .42, 0xe9d9b4)
    box(x, 3.44, .23, 3.14, .17, .46, 0xefe0bd)
    box(x, H - .02, .24, 3.2, .16, .54, ocreF)
    panel(x, 3.95, .43, 2.4, .5, ocreF)
    box(x, 4.4, .48, 2.8, .1, .16, 0xe6c78d)
  } else label('S. M.', x, 6.85, .44, 1.2, .3, 0xc9a878)
  alta(W - 1.7, 2.0, 1.75, 1.1)
  alta(2.95, 2.3, 1.75, 1.1)
  ventana(g, detalle, 2.95, 5.4, 2.3, 1.5, nogal, 'cortina', .03, 4)
  if (!detalle) {
    for (const s of lados) panel(2.95 + s * 1.24, 5.4, .02, .14, 1.78, cremaF)
    panel(2.95, 6.22, .02, 2.6, .14, cremaF)
    box(2.95, 4.58, .09, 2.65, .1, .2, cremaF)
  }
  ventana(g, detalle, x, 5.35, 2.5, 1.75, nogal, 'cortina', .435, 4)
}

// ---------------------------------------------------------------------
// Esquina sureste de Petot: dos plantas de revoque salmón con machones de
// ladrillo pintado a los lados de los vanos, zócalo de piedra, planta alta
// volada y balcón de antepecho de ladrillo hasta la esquina, bajo un alero
// blanco muy saliente. Acera sur: a=0 al este, a=W en la esquina de Petot,
// donde sigue salmonPet (enlaceSocavon.js). Cotas sobre el vértice.
// ---------------------------------------------------------------------
const salmon = 0xcf8e78, junta = 0xf1ede6, ladrilloP = 0xb3563f
function machonP({ box, panel }, detalle, a, y0, y1, d = 0) {
  if (!detalle) box(a, (y0 + y1) / 2, d + .05, .2, y1 - y0, .1, ladrilloP)
  else for (let y = y0 + .1; y < y1; y += .19) panel(a, y, d + .104, .21, .07, junta)
}
function esquinaPetotMierO(g, detalle) {
  const { W, H, box, panel, railing, flag, lamp, line } = g
  const base = 2.32, balcon = W * .42, L = W - balcon, m = (balcon + W) / 2, nogalP = 0x5d4538
  zocalo(g, detalle, 0, W, .9, 0x9b978c, 'baldosa', 0xe9e4d6)
  if (!detalle) {
    // Cuerpo alto volado, balcón y alero. Acaban en el vértice: salmonPet
    // llena el cuadrado de la esquina con las mismas cotas.
    box(balcon / 2, (base + .2 + H - .3) / 2, .3, balcon, H - .5 - base, .6, salmon)
    box(balcon / 2, base + .17, .32, balcon, .1, .66, tinte(salmon, .8))
    box(m, base + .15, .51, L, .3, 1.02, junta)
    box(m, base + .665, .97, L, .73, .1, 0xdba18c)
    box(W / 2 - .08, H - .225, .55, W + .16, .15, 1.3, junta)
    box(W / 2 - .1, H - .075, .575, W + .2, .15, 1.35, 0x6b5148)
    for (const [y0, y1, d] of [[.1, base, .12], [base, H - .3, .55]]) box(balcon + .06, (y0 + y1) / 2, d, .13, y1 - y0, .13, 0x54342a)
  }
  vano(g, detalle, ['cortina', 2.3 / W, 2.7, 2.1, 0x8c7e80, .1, { fija: .4, aviso: 1 }])
  if (detalle) garaje(g, 2.3, 1.95, .06, .4)
  for (const [a, b] of [[5.0, 1.15], [8.3, 1.9], [12.3, 1.9]]) {
    vano(g, detalle, ['reja', a / W, b, 1.25, nogalP, .9, { reja: hierro, hojas: b > 1.5 ? 4 : 2, poyo: junta }])
    for (const s of lados) machonP(g, detalle, a + s * (b / 2 + .2), .7, base - .1)
  }
  for (const s of lados) machonP(g, detalle, 2.3 + s * 1.5, .1, base - .05)
  // Planta alta: ventana ancha, puerta al balcón con estor y ventana.
  ventana(g, detalle, 3.1, 4.4, 2.5, 1.25, nogalP, 'visillo', .62, 4)
  for (const s of lados) machonP(g, detalle, 3.1 + s * 1.4, 3.6, 5.2, .6)
  ventana(g, detalle, 8.9, 3.75, 1.0, 2.1, nogalP, 'cortina', .03, 1)
  ventana(g, detalle, 12.4, 4.25, 1.9, 1.3, nogalP, 'visillo', .03, 3)
  for (const [a, b] of [[8.9, .72], [12.4, 1.15]]) for (const s of lados) machonP(g, detalle, a + s * b, 2.9, 5.2)
  if (!detalle) return
  // Antepecho de ladrillo pintado con las juntas en blanco.
  for (let j = 0; j <= 5; j++) panel(m, base + .3 + j * .146, 1.026, L, .028, junta)
  for (let j = 0; j < 5; j++) for (let a = W - (j % 2) * .17; a > balcon; a -= .34) panel(a, base + .373 + j * .146, 1.026, .028, .146, junta)
  railing(m, base + 1.03, .94, L, .7, 0x5b3329)
  for (let a = balcon + .8; a < W; a += 1.5) g.frame(a, base + 1.38, .98, .34, .4, 0x5b3329, .03, .03)
  lamp(8.9, 5.05, .75); lamp(12.4, 5.05, .75)
  flag(11.2, 3.6, 1.02, .85, .6, tricolor)
  for (let k = 0; k < 7; k++) line(11.1 + k * .34, .62 + (k % 2) * .06, 11.24 + k * .34, .86 - (k % 3) * .05, .1, .035, 0x2a2422)
}

// ---------------------------------------------------------------------
// Casa blanca de dos plantas con hastial: la planta alta vuela sobre la
// acera, con dos ventanales de cabeza inclinada bajo el piñón y ventanas
// de cuadrícula a los lados; abajo, portones de tableros y ventanas altas
// de madera con reja sobre zócalo de piedra. a=0 al este.
// ---------------------------------------------------------------------
function casaHastialMierO(g, detalle) {
  const { W, H, box, panel, quad, lamp, line } = g
  const madera = 0x8d6038, vieja = 0x6b4d38, teja = 0xb0664c, vuelo = .62
  const g0 = W * .21, g1 = W * .805, gm = (g0 + g1) / 2, piso = 3.24, cima = H + 1.55
  zocalo(g, detalle, 0, W, .82, 0xcbb9a0, 'sillar')
  if (!detalle) {
    box(W / 2, (piso + H) / 2, vuelo / 2, W, H - piso, vuelo, blanco)
    box(W / 2, piso - .06, vuelo / 2, W, .12, vuelo, 0xc9c7c0)
    for (const a of [.12, g0, W * .5, g1, W - .12]) box(a, piso - .15, vuelo / 2, .24, .34, vuelo, blanco)
    // Hastial y cubierta perpendicular a la calle, con las dos alas.
    quad([g0, H - .02, vuelo + .1], [g1, H - .02, vuelo + .1], [gm, cima, vuelo + .1], [gm, cima, vuelo + .1], blanco)
    box(gm, (piso + H) / 2, vuelo + .05, g1 - g0, H - piso, .1, blanco)
    for (const [a, s] of [[g0, -1], [g1, 1]]) {
      const e = a + s * .5, y = H - .5 / (gm - g0) * (cima - H)
      quad([e, y, 1.25], [gm, cima + .06, 1.25], [gm, cima + .06, -7], [e, y, -7], teja)
      quad([e, y - .28, 1.26], [gm, cima - .22, 1.26], [gm, cima + .06, 1.26], [e, y + .02, 1.26], blanco)
      quad([e, y - .05, vuelo], [gm, cima, vuelo], [gm, cima, 1.25], [e, y - .05, 1.25], 0xd8d6ce)
    }
    for (const [a0, a1] of [[-.05, g0 - .02], [g1 + .02, W + .05]]) {
      quad([a0, H + 1.5, -3], [a1, H + 1.5, -3], [a1, H - .05, 1.2], [a0, H - .05, 1.2], teja)
      quad([a1, H + 1.5, -3], [a0, H + 1.5, -3], [a0, H - .05, -7.2], [a1, H - .05, -7.2], teja)
      box((a0 + a1) / 2, H - .14, .75, a1 - a0, .14, .9, 0xd8d6ce)
    }
    for (const a of [.02, W - .02]) quad([a, H - .05, vuelo], [a, H - .05, -7.2], [a, H + 1.45, -3], [a, H + 1.45, -3], 0xe3d3b4)
    // Bajante entre el ala este y el hastial.
    box(g0 - .1, (piso + H) / 2, vuelo + .06, .09, H - piso, .09, blanco)
  } else {
    for (const y of [4.0, 4.45, 5.05, 5.65, 6.25]) panel(W / 2, y, vuelo + .104, g1 - g0, .018, 0x9a9890)
    for (let a = .1; a < W; a += .3) if (a < g0 || a > g1) box(a, H + .02, 1.18, .2, .1, .12, tinte(teja, 1.05))
    for (const a of [W * .13, W * .41, W * .68]) lamp(a, 2.62, .4)
  }
  // Ventanas de las alas, de cuadrícula menuda.
  for (const [a, b] of [[W * .115, 1.75], [W * .895, 1.6]]) {
    ventana(g, detalle, a, 5.32, b, 1.42, madera, 'visillo', vuelo + .02, 3)
    if (detalle) for (let k = 1; k < 5; k++) panel(a, 4.61 + k * .284, vuelo + .1, b, .035, madera)
  }
  // Ventanales trapeciales que siguen la pendiente del piñón.
  const pend = (cima - H) / (gm - g0), alto = a => H - 1.02 + (gm - g0 - Math.abs(a - gm)) * pend
  for (const s of lados) {
    const x0 = gm + s * .42, x1 = gm + s * 2.85, y0 = 4.62, d = vuelo + .115
    if (!detalle) {
      quad([x0, y0 - .06, d], [x1, y0 - .06, d], [x1, alto(x1) + .05, d], [x0, alto(x0) + .05, d], madera)
      quad([x0 + s * .07, y0, d + .01], [x1 - s * .07, y0, d + .01], [x1 - s * .07, alto(x1), d + .01], [x0 + s * .07, alto(x0) - .03, d + .01], 0x474c50)
      quad([x0 + s * .2, y0, d + .014], [x1 - s * .2, y0, d + .014], [x1 - s * .2, alto(x1) - .25, d + .014], [x0 + s * .2, alto(x0) - .5, d + .014], 0x85868a)
      box((x0 + x1) / 2, y0 - .1, d + .06, 2.75, .13, .24, 0xcfc9bd)
    } else {
      for (let k = 0; k <= 6; k++) { const a = x0 + (x1 - x0) * k / 6; panel(a, (y0 + alto(a)) / 2, d + .03, k % 2 ? .035 : .075, alto(a) - y0, madera) }
      for (let y = y0 + .4; y < alto(x0); y += .4) {
        const lim = y < alto(x1) ? x1 : x0 + s * (alto(x0) - y) / pend
        panel((x0 + lim) / 2, y, d + .032, Math.abs(lim - x0), .035, madera)
      }
      line(x0, alto(x0), x1, alto(x1), d + .036, .08, madera)
    }
  }
  const abanico = { mont: .62, cuart: 3 }
  vano(g, detalle, ['porton', 1.55 / W, 2.75, 2.95, vieja, .1, { ...abanico, hojas: 4 }])
  vano(g, detalle, ['puerta', 3.95 / W, 1.2, 2.95, 0x7d5a3c, .1, { ...abanico, hojas: 2 }])
  for (const a of [5.5, 6.75, 8.65, 9.9]) {
    vano(g, detalle, ['reja', a / W, .92, 1.95, 0x5f4530, 1.0, { reja: 0x2f2b2a, hojas: 2, poyo: 0xb98f7c }])
    if (detalle) panel(a, 2.35, .11, .92, .06, 0x5f4530)
  }
  vano(g, detalle, ['puerta', 11.8 / W, 1.35, 2.95, vieja, .1, { ...abanico, hojas: 2 }])
}

// ---------------------------------------------------------------------
// Vallas publicitarias sobre la esquina de Linares (2015): Banco de
// Crédito sobre el muro de ladrillo visto y lubricantes de YPFB sobre la
// tienda vecina. p.valla = [tipo, f0, f1, y0, y1].
// ---------------------------------------------------------------------
function vallaMierO(g, detalle) {
  casaMierO(g, detalle)
  const { W, H, p, box, panel, label, ring, quad, line } = g
  const [tipo, f0, f1, y0, y1] = p.valla, desvio = W * .46
  const a0 = f0 * W, a1 = f1 * W, L = a1 - a0, m = (a0 + a1) / 2, ym = (y0 + y1) / 2, alto = y1 - y0, d = .3
  if (!detalle) {
    for (let k = 0; k <= 2; k++) box(a0 + .3 + k * (L - .6) / 2, (y1 - .2) / 2, .12, .16, y1 - .2, .16, 0x8d8b84)
    box(m, ym, d - .08, L, alto, .14, 0x3c3f42)
    panel(m, ym, d, L - .08, alto - .08, tipo === 'bcp' ? 0x24282a : 0x2a2728)
    if (tipo === 'bcp') {
      // Señal de ruta obligada, sobre poste de franjas.
      for (let k = 0; k < 9; k++) box(desvio, .15 + k * .25, .5, .07, .25, .07, k % 2 ? 0x24262a : 0xe0b53a)
      box(desvio, 2.62, .5, .84, .56, .05, 0xf2f1ec)
    }
    for (const s of lados) line3(g, m + s * L * .3, y0 + .2, -.1, m + s * L * .3, H - .2, -2.4, .05, 0x55585a)
  }
  if (tipo === 'bcp' && detalle) {
    label('RUTA', desvio, 2.78, .535, .4, .11, 0x24262a); label('OBLIGADA', desvio, 2.65, .535, .66, .11, 0x24262a)
    line(desvio - .22, 2.48, desvio + .1, 2.48, .535, .05, 0x24262a)
    quad([desvio + .08, 2.4, .535], [desvio + .26, 2.48, .535], [desvio + .08, 2.56, .535], [desvio + .08, 2.56, .535], 0x24262a)
  }
  if (tipo === 'bcp') {
    const cx = a0 + L * .43, r = alto * .43, px = a0 + L * .2
    if (!detalle) {
      panel(m, y1 - alto * .16, d + .004, L - .1, alto * .3, 0x8f9698)
      ring(px, ym - .05, d + .01, 0, 0, r * .98, 0x15181a, 28)
      ring(px, ym - .05, d + .014, 0, 0, r * .82, 0x4f9ed0, 28)
      quad([px - r * .7, ym - .45, d + .018], [px + r * .7, ym - .45, d + .018], [px + r * .5, ym - .02, d + .018], [px - r * .6, ym - .1, d + .018], 0xd8cdb0)
      ring(cx, ym, d + .02, 0, 0, r, 0x1b1f22, 28)
      ring(cx, ym, d + .024, r * .66, r * .66, r * .28, 0xaeb4b7, 28)
      ring(cx, ym, d + .024, 0, 0, r * .42, 0xc3c8ca, 24)
    } else {
      for (let k = 0; k < 24; k++) { const t = k * Math.PI / 12; line(cx + r * .62 * Math.cos(t), ym + r * .62 * Math.sin(t), cx + r * .96 * Math.cos(t), ym + r * .96 * Math.sin(t), d + .03, .05, k % 2 ? 0x3a4043 : 0xdadedf) }
      ring(cx, ym, d + .03, r * .3, r * .3, .05, 0x6a7073, 20)
      for (const [u, v] of [[-.15, .35], [.12, .5]]) { line(px + u * r, ym - .3, px + v * r * .6, ym + r * v, d + .024, .06, 0x8a6a3a); for (let k = 0; k < 5; k++) line(px + v * r * .6, ym + r * v, px + v * r * .6 + .4 * Math.cos(k * 1.1), ym + r * v + .28 * Math.sin(k * 1.1), d + .028, .07, 0x6f9a3e) }
      label('CUANDO AHORRAS, DEPOSITAS TUS SUEÑOS', a0 + L * .4, y1 - .28, d + .03, L * .74, .22, 0xd9ecf4)
      for (const [u, c, t, n] of [[.64, 0x9da2a5, 'PREMIUM', '3.5'], [.775, 0xd2366e, 'GANANCIA', '3'], [.9, 0x4fb6c6, 'GANANCIA', '2.5']]) {
        const x = a0 + L * u
        panel(x, ym + .35, d + .02, .95, .85, c)
        quad([x - .1, ym - .08, d + .02], [x + .25, ym - .08, d + .02], [x + .15, ym - .35, d + .02], [x + .15, ym - .35, d + .02], tinte(c, .8))
        label(t, x, ym + .62, d + .034, .8, .11, letra); label(n, x, ym + .27, d + .034, .5, .3, letra)
      }
      label('BCP', a0 + L * .885, y0 + .42, d + .034, 1.3, .42, letra)
      for (const s of lados) { const x = a0 + L * .885 + s * .78; line(x, y0 + .62, x + s * .16, y0 + .42, d + .034, .1, 0xe0623c); line(x + s * .16, y0 + .42, x, y0 + .22, d + .034, .1, 0xe0623c) }
    }
    return
  }
  if (!detalle) {
    quad([a0 + .05, y1 - .05, d + .006], [a0 + .05, y0 + .9, d + .006], [a0 + L * .09, ym + .3, d + .006], [a0 + L * .24, y1 - .05, d + .006], 0xd9cfcb)
    for (const [u, k] of [[.77, 1], [.89, .78]]) {
      // Bidones negros con etiqueta clara.
      const x = a0 + L * u, h = alto * .72 * k
      panel(x, y0 + .3 + h / 2, d + .012, L * .115 * k, h, 0x121314)
      panel(x, y0 + .3 + h * .42, d + .018, L * .095 * k, h * .42, 0xd9c29a)
      panel(x + L * .02, y0 + .3 + h + .08, d + .012, L * .035, .18, 0xd98a3a)
    }
  } else {
    quad([a0 + L * .1, y1 - .62, d + .02], [a0 + L * .16, y1 - .4, d + .02], [a0 + L * .1, y1 - .16, d + .02], [a0 + L * .04, y1 - .4, d + .02], 0xb8403c)
    label('YPFB', a0 + L * .1, y1 - .4, d + .03, .55, .15, letra)
    label('LOS MOTORES EVOLUCIONARON', a0 + L * .42, y1 - .36, d + .02, L * .42, .15, letra)
    label('NOSOTROS TAMBIÉN', a0 + L * .48, y1 - .6, d + .02, L * .3, .15, letra)
    label('EXTREM', a0 + L * .46, ym - .02, d + .02, L * .36, .44, letra)
    label('G12', a0 + L * .59, ym - .38, d + .02, .45, .18, letra)
    label('PRODUCTO NACIONAL', a0 + L * .46, ym - .72, d + .02, L * .38, .16, letra)
    label('LUBRICANTES YPFB', a0 + L * .19, y0 + .22, d + .02, L * .33, .16, letra)
  }
}

// ---------------------------------------------------------------------
// Extremo de la Cívica (acera norte, a=0 al oeste): muro encalado con
// restos de pintura y portón de dos hojas de fierro entre pilares. La valla
// publicitaria que asoma detrás es la de civicaEast.js.
// ---------------------------------------------------------------------
function portonCivicaMierO(g, detalle) {
  const { W, H, r, box, panel, frame } = g
  const p0 = 5.3, g0 = 5.65, g1 = 9.05, gm = (g0 + g1) / 2, q = (g1 - g0) / 2
  if (!detalle) {
    box(p0 / 2, H / 2 - .1, -.14, p0, H - .2, .28, 0xe3dfd6)
    box(p0 / 2, H - .12, -.14, p0 + .06, .12, .4, 0xb4aa9a)
    panel(3.6, 2.0, .012, 3.1, 1.7, 0x9fb2c6)
    panel(1.15, 1.9, .012, 1.9, 3.2, 0xf1f0ea)
    zocalo(g, false, 0, p0, .42, 0xbdb3a4)
    for (const [a, b] of [[p0 + .1, .55], [W - .42, .84]]) {
      box(a, (H + .2) / 2, -.05, b, H + .2, .5, 0xddd7cb)
      box(a, H + .24, -.05, b + .1, .1, .6, 0xa9a091)
    }
    for (const [s, c] of [[-1, 0x5a3426], [1, 0x231f1f]]) panel(gm + s * q / 2, 1.8, .03, q - .04, 3.4, tinte(c, 1.3), 'metal')
    panel(gm, 3.62, .02, g1 - g0, .16, 0x1d1b1b)
  } else {
    // La pintura vieja del muro asoma a trozos bajo el encalado.
    for (let k = 0; k < 26; k++) panel(2.2 + r() * 2.8, 1.25 + r() * 1.5, .016, .18 + r() * .5, .1 + r() * .3, [0xe3dfd6, 0xf1f0ea, 0xd6cfc4][k % 3])
    for (const s of lados) {
      const x = gm + s * q / 2
      frame(x, 1.8, .08, q - .14, 3.3, s < 0 ? 0x452619 : 0x171616, .06, .05)
      for (const y of [1.0, 1.85, 2.7]) panel(x, y, .06, q - .1, .06, s < 0 ? 0x452619 : 0x171616)
      // Restos de afiches arrancados.
      for (let k = 0; k < 9; k++) panel(x + (r() - .5) * (q - .5), .8 + r() * 2.0, .068, .1 + r() * .22, .08 + r() * .26, [0xcfcac0, 0xa9b4b4, 0xe4e0d8][k % 3])
    }
  }
}

export const fachadasMierPetot = { casaMierO, cajaBancaMierO, funerariaMierO, esquinaPetotMierO, casaHastialMierO, vallaMierO, portonCivicaMierO }
