import { cal, tinte } from './piezasAyacuchoMercado'
import { barandal, faldones, hiladas, mitra } from './piezasCocW'
import { poste, ventanaMarco } from './piezasCamachoMercado'

// Las tres esquinas de Camacho que doblan hacia el oeste. Cada edificio se
// dibuja en sus tres caras (Camacho, chaflán y transversal) con las mismas
// cotas; las medidas son de los alzados de julio de 2015.

// --- Caro y Camacho: bajo de laja con rejas verdes ---------------------------
const verde = 0x2f8a4a, junco = 0xc4684a, losa = 0xb0a290, revoque = 0xa3937f, balcon = .95
const pisos = [3.05, 6.4], azotea = 9.7
const jamba = (e, a, b, y0, y1, d = .03) => { e.pano(a, b, y0, y1, junco, d); e.fino(() => { for (let y = y0 + .06; y < y1; y += .11) e.pano(a, b, y, y + .02, 0x7a3c2c, d + .01) }) }
const ventanaVerde = (e, a, b, hojas) => e.ventana(a, b, 1.35, 2.78, 0xc9c0ae, { hojas, reja: verde, tile: 'cortina' })
const cornisaRejas = (e, a, b, ia, ib) => {
  mitra(e, a, b, azotea, azotea + .28, balcon, losa, ia, ib); barandal(e, a, b, azotea + .28, balcon - .08, .95, verde, ia, ib)
}
export function rejasCamacho(e) {
  hiladas(e, 0, 6.6, 1.3); for (const [a, b] of [[0, .3], [2.05, 2.4], [5.8, 6.6]]) e.caja(a, b, 0, 3.05, 0, .09, 0xb3a591)
  e.puerta(.6, 1.75, 2.6, 0x6d3a26, { marco: 0x4a2618, montante: .4 }); ventanaVerde(e, 2.95, 5.1, 2)
  for (const y of pisos) {
    mitra(e, 0, 6.6, y, y + .28, balcon, losa, 0, 1)
    e.caja(.05, 3.15, y + .28, y + 1.2, 0, balcon - .06, 0x9d8a74); e.caja(.05, 3.15, y + 1.2, y + 3.2, 0, balcon - .12, 0x7f97a5)
    e.en(balcon - .115, (m) => { m.pano(.1, 3.1, y + 1.2, y + 3.15, 0xb9cdd6, .01, 'cristal'); m.fino(() => m.reticula(.1, 3.1, y + 1.2, y + 3.15, 5, [y + 1.85, y + 2.55], 0x5a4030, .03, .05)) })
    e.puerta(3.6, 4.7, 2.55, 0x6d4030, { y0: y + .3 }); e.pano(5.15, 6.4, y + 1.1, y + 2.6, tinte(revoque, .92))
    barandal(e, 3.2, 6.6, y + .28, balcon - .06, .95, verde, 0, 1)
  }
  cornisaRejas(e, 0, 6.6, 0, 1)
  // Terraza con cubierta de plástico verde sobre pies de hierro.
  e.cara([[.3, 12.5, -4.6], [5.6, 12.5, -4.6], [5.6, 12.05, .4], [.3, 12.05, .4]], 0x3fae72)
  for (const s of [.4, 2.9, 5.5]) { poste(e, s, 9.9, 12.1, .3, 0x3b5f47, .04); poste(e, s, 9.9, 12.5, -4.5, 0x3b5f47, .04) }
}
export function rejasChaflan(e) {
  hiladas(e, 0, 4, 1.3); for (const [a, b] of [[0, .35], [3.65, 4]]) e.caja(a, b, 0, 3.05, 0, .1, 0xb3a591)
  jamba(e, .45, .74, 1.35, 2.85); jamba(e, 3.28, 3.55, 1.35, 2.85); ventanaVerde(e, .76, 3.26, 5)
  for (const y of pisos) {
    mitra(e, 0, 4, y, y + .28, balcon, losa, 1, 1); jamba(e, .42, .72, y + 1.05, y + 2.65); jamba(e, 3.28, 3.58, y + 1.05, y + 2.65)
    e.ventana(.78, 3.22, y + 1.05, y + 2.65, 0x6d4a38, { hojas: 4, cuadros: 3, tile: 'visillo' }); barandal(e, 0, 4, y + .28, balcon - .06, .95, verde, 1, 1)
  }
  e.laja(.15, 3.85, 9.12, 9.66, 0xb9b0a0, 0x6d665c); cornisaRejas(e, 0, 4, 1, 1)
}
export function rejasCaro(e) {
  hiladas(e, 2.8, 9.2, 1.3); e.caja(2.8, 3, 0, 3.05, 0, .1, 0xb3a591); e.caja(11.5, 11.9, 0, 3.05, 0, .08, 0xa79a86)
  ventanaVerde(e, 3.05, 4.95, 3); jamba(e, 5.32, 5.6, 1.35, 2.85); ventanaVerde(e, 5.62, 8.75, 5)
  e.tubo(5.13, .1, 3.05, 0x5a2f2a, .12); e.tubo(9.15, .1, 3.05, 0x5a2f2a, .12); e.puerta(9.4, 11.4, 2.65, 0x7a4630, { marco: 0x4a2a1e, hojas: 4, montante: .5 })
  for (const y of pisos) {
    mitra(e, 2.8, 11.9, y, y + .28, balcon, losa, 1, 0); e.caja(5.1, 11.9, y + .28, y + 3.35, 0, balcon - .04, revoque)
    e.puerta(3.15, 4.6, 2.55, 0x5d3a2c, { y0: y + .3, hojas: 2 }); barandal(e, 2.8, 5.05, y + .28, balcon - .06, .95, verde, 1, 0)
    e.en(balcon - .03, (m) => {
      m.trama(5.3, 9.95, y + .36, y + 1.02, 0x8d8171, 'cemento', 2, 1); m.ventana(5.4, 9.7, y + 1.1, y + 2.95, 0x7d6a5c, { hojas: 6, cuadros: 3, tile: 'cortina' }); m.caja(5.2, 9.9, y + 1, y + 1.08, 0, .09, losa)
      m.ventana(10.3, 11.75, y + 1.1, y + 2.95, 0xc9c6bc, { hojas: 3, cuadros: 3, tile: 'cortina' })
    })
  }
  e.tubo(5.1, 3.1, 11, 0xd6d6d0, balcon + .1); e.tubo(10.02, 3.1, 11, 0xb9bbb8, balcon + .1)
  cornisaRejas(e, 2.8, 11.9, 1, 0)
}

// --- Cochabamba y Camacho, acera norte: Baby Follies ---------------------------
export const corteBaby = 2.25
const cafe = 0x5a322b, chapa = { corte: corteBaby, y: 4.25, vuelo: .7, sube: 1.75, color: 0x7b4646, canto: 0x6d3c30, hastial: 0xd9bb80 }
const base = (e, a, b) => { e.zocalo(1, cafe, 'baldosa', a, b, 0xcfc4b4); e.caja(a, b, 1, 1.12, 0, .05, tinte(cafe, .85)) }
export function babyCamacho(e) {
  faldones(e, 'izq', chapa); base(e, 3.2, 15.2); e.tubo(3.35, .15, 4, 0x6d3c30, .14); e.tubo(15, .15, 4, 0x6d3c30, .14)
  e.rotulo(3.6, 4.4, 3.45, 3.7, 0x2b2f38, [['CAMACHO', .12, 0xe9e6da]], .04)
  // Ventana de reja, garaje blanco con carteles y puerta granate.
  ventanaMarco(e, 4.95, 6.2, 1.15, 2.75, 0x4e2a22, cal, { reja: 0x3e241e, hojas: 2 })
  e.marco(8.05, 10.3, .1, 2.6, .14, cal, .06); e.vano('chapa', 8.05, 10.3, .1, 2.6, 0xe9e8e2, { hojas: 4 })
  e.fino(() => { for (let k = 0; k < 4; k++) e.pano(8.15 + k * .55, 8.55 + k * .55, 2.25, 2.5, 0x7b8a8c, .06); e.pano(8.75, 9.35, 1.3, 2.05, 0xe07a3a, .06); e.pano(8.2, 8.65, 1.35, 2, 0xf2f1ec, .06); e.pano(9.45, 10.1, 1.3, 2.1, 0xcfe0ea, .06) })
  e.marco(12, 13.2, .1, 2.6, .14, cal, .06); e.puerta(12, 13.2, 2.6, 0x4e2622, { marco: 0x3a1c18 })
  e.garabato(3.7, 4.6, 1.6, 0x1f1c1e); e.garabato(7.05, 7.85, 1.7, 0x1f1c1e); e.garabato(13.5, 14.7, 1.8, 0x1f1c1e); e.garabato(13.5, 14.6, 1.35, 0x2a2628)
}
export function babyChaflan(e) {
  faldones(e, 'chaflan', chapa); base(e, 0, .85); base(e, 2.35, 3.2)
  // Puerta n.º 1008 con la ropa colgada y letrero de lado a lado.
  e.marco(.95, 2.25, .1, 2.5, .13, cal, .06); e.pano(.95, 2.25, .1, 2.5, 0x1f1a19, .02); e.pano(1.05, 2.15, .3, 1.75, 0xffffff, .026, 'ropa'); e.pano(.98, 2.22, 1.8, 2.48, 0x5a4038, .03)
  e.fino(() => { for (let s = 1.05; s < 2.2; s += .17) e.pano(s, s + .09, 1.88, 2.42, 0x6f675c, .036); e.texto('1008', 1.3, 1.9, 2.42, .14, 0xe9e2d0, .045); e.pano(1.42, 1.78, 1.85, 2.2, 0xf1efe8, .042) })
  e.rotulo(.08, 3.12, 2.66, 3.86, 0x2167a8, [], .2)
  e.fino(() => {
    const d = .215
    e.texto('IMPORTACIONES', .15, 1.3, 3.68, .13, 0xe8443c, d); e.texto('BABY FOLLIES', 1.3, 3.05, 3.68, .25, 0xee4b41, d); e.texto('Ltda.', 2.75, 3.1, 3.47, .09, 0xee4b41, d)
    e.g.ring(e.X(1.6), 3.24, d, .02, .015, .26, 0x232a44, 20); e.texto('BABY', 1.38, 1.82, 3.31, .13, 0xf0b43a, d + .01); e.texto('follies', 1.36, 1.84, 3.15, .13, 0xf2f0ee, d + .01)
    e.texto('La ciudad del Bebé', 1, 2.2, 2.9, .11, 0xe9a8b8, d); e.pano(.12, 3.08, 2.69, 2.79, 0x1b4a86, d)
    e.linea(.3, 2.97, .75, 3.47, .06, 0x2d2f45, d); e.pano(.35, .75, 3.12, 3.37, 0x3f3f78, d); for (const s of [.32, .75]) e.g.ring(e.X(s), 2.94, d, .02, .02, .06, 0x23252e, 10)
    e.pano(2.3, 2.75, 3.14, 3.3, 0x22262c, d); e.pano(2.55, 3, 2.88, 3.06, 0xd33a35, d); for (const s of [2.62, 2.92]) e.g.ring(e.X(s), 2.87, d + .004, .01, .01, .05, 0x1c1c20, 8)
  })
}
export function babyCochabamba(e) {
  faldones(e, 'der', chapa); base(e, 81.4, 93.8)
  // Persiana granate de recuadro blanco y ventana baja con reja.
  e.marco(84.3, 85.65, .1, 2.65, .13, cal, .06); e.persiana(84.3, 85.65, 2.65, 0x6d332c)
  ventanaMarco(e, 88.1, 89.35, .75, 2.55, 0x5a241f, 0xd9c08a, { reja: 0x5a241f, hojas: 2 })
  e.medidor(92.35, 3.45); e.caja(92.3, 93.1, 2.98, 3.24, 0, .03, 0xe2a52e); e.fino(() => { e.linea(92.42, 3.11, 92.9, 3.11, .05, 0x1f2127, .04); e.linea(92.78, 3.2, 92.95, 3.11, .04, 0x1f2127, .04); e.linea(92.78, 3.02, 92.95, 3.11, .04, 0x1f2127, .04) })
  e.garabato(90, 91.3, 1.55, 0x1f1c1e); e.garabato(92.1, 93.5, 1.4, 0x1f1c1e); for (const [a, b, y, z] of [[90.6, 91.4, 1.3, 1.75], [91.1, 91.8, 1.1, 1.6]]) e.pano(a, b, y, z, 0xd9d6cc, .02)
  e.tubo(81.6, .15, 4, 0x5a3029, .14); e.linea(91.9, .2, 92.1, 4, .04, 0x2a2626, .05); e.pano(87.3, 87.65, 1.75, 2, 0xe9e7df, .02)
}

// --- Cochabamba y Camacho, acera sur: edificio ocre de esquina curva ----------
export const corteOcre = 3.2
const ocre = 0xcba677, vuelo = .85, pie = 3.5, techo = 17.5, blanco = 0xefece3
const plantas = [0, 1, 2, 3, 4].map((k) => 4.95 + k * 2.62)
const roja = (e, a, b, y, hojas, d = .012, k = 0) => { e.pano(a - .12, b + .12, y - .12, y + 1.52, 0xb5433c, d); e.ventana(a, b, y, y + 1.4, 0x55463e, { d: d + .013, hojas, tile: k % 3 ? 'cortina' : 'cristal' }) }
const azulejo = (e, a, b) => { e.pano(a, b, .1, pie, 0xa8623f, .01, 'azulejos'); e.pano(a, b, .1, .3, 0x7a3a26, .014); e.pano(a, b, 2.55, 2.62, 0xe2c9a4, .016) }
const mensula = (e, s, c = vuelo) => { for (const k of [-.09, .09]) e.cara([[s + k, pie, .05], [s + k, pie, c], [s + k, 2.6, .05], [s + k, 2.6, .05]], tinte(blanco, .9)); e.cara([[s - .09, pie, c], [s + .09, pie, c], [s + .09, 2.6, .05], [s - .09, 2.6, .05]], blanco) }
export function ocreCamacho(e) {
  e.caja(0, 16.8, pie + .4, techo, 0, vuelo, ocre); e.caja(0, 16.8, pie, pie + .4, 0, vuelo + .05, blanco); e.caja(0, 16.8, techo - .1, techo + .12, -.2, vuelo + .06, 0xb28f62)
  plantas.forEach((y, k) => { for (const [a, b] of [[.7, 2.7], [4.1, 6.1], [7.8, 9.8], [11.6, 13.8]]) roja(e, a, b, y, 3, vuelo + .012, k + Math.round(a)) })
  azulejo(e, 0, 16.8); for (const s of [1.2, 6.2, 11.2, 15.8]) mensula(e, s)
  e.persiana(.6, 3, 2.9, 0xa9aeac); e.puerta(3.7, 4.8, 2.75, 0x3f3029, { montante: .45 }); e.persiana(5.3, 8, 2.9, 0xa9aeac); e.ventana(8.6, 10.2, 1.35, 2.9, 0x4a3a30, { reja: 0x3a2a24, hojas: 3 }); e.persiana(11, 12.9, 2.9, 0xa9aeac)
  e.ventana(13.7, 15.4, 1.35, 2.9, 0x4a3a30, { reja: 0x3a2a24, hojas: 3 }); e.caja(13.6, 15.5, 1.12, 1.32, 0, .12, 0xb9b2a4)
}
export function ocreCurva(e) {
  const m = (e.s0 + e.s1) / 2, D = -corteOcre * Math.SQRT1_2, R = corteOcre + vuelo, P = (t, r = R) => [m + Math.cos(t * Math.PI / 180) * r / e.k, D + Math.sin(t * Math.PI / 180) * r]
  e.curva(m, D, R, 45, 135, 12, pie + .4, techo, ocre); e.curva(m, D, R + .05, 45, 135, 12, pie, pie + .4, blanco); e.curva(m, D, R + .06, 45, 135, 12, techo - .1, techo + .12, 0xb28f62)
  e.tapa(m, D, R + .05, 45, 135, 12, pie, 0xd5d0c4); e.tapa(m, D, R + .06, 45, 135, 12, techo + .06, 0xa9977a)
  // Dos ventanas por planta, tendidas sobre la cuerda de la curva.
  plantas.forEach((y, k) => { for (const [t0, t1] of [[128, 104], [86, 58]]) { const [a, da] = P(t0, R + .06), [b, db] = P(t1, R + .06); e.pliegue(a, da, b, db, (v) => roja(v, v.s0 + .1, v.s1 - .1, y, t0 > 100 ? 2 : 3, .03, k + (t0 > 100 ? 1 : 2))) } })
  // Tienda de electrodomésticos en el paño recto del bajo.
  azulejo(e, 0, 4.5); for (const s of [.16, 2.62, 4.34]) mensula(e, s, 1.15)
  e.pano(.4, 2.42, .1, 3.2, 0x231f1d, .02); e.pano(.5, 1.4, .25, 2.35, 0xffffff, .03, 'celulares'); e.pano(1.4, 2.32, .25, 2.35, 0xffffff, .03, 'oficina'); e.pano(.45, 2.37, 2.4, 2.75, 0xb9bdb8, .034, 'cortinaMetal'); e.pano(.45, 2.37, 2.8, 3.18, 0x4a4540, .034)
  for (const s of [.4, 2.42]) e.caja(s - .06, s + .06, .1, 3.2, 0, .08, 0x4a2f28)
  e.ventana(2.95, 4, 1.4, 2.95, 0x4a3a30, { reja: 0x3a2a24, hojas: 2 }); e.pano(2.9, 4.05, .95, 1.32, 0xb9b5aa, .02)
  // Cajas de aparatos apiladas en la vereda, junto a la puerta.
  for (const [a, b, y0, y1, c] of [[2.45, 2.95, .1, .62, 0xc09a6c], [2.47, 2.92, .62, 1.12, 0xe4dfd6], [2.46, 2.9, 1.12, 1.6, 0x3f6f9a], [-.05, .45, .1, .7, 0xb98f60], [0, .42, .7, 1.25, 0xd8d2c8]]) e.caja(a, b, y0, y1, .06, .5, c)
  e.fino(() => { e.texto('LG', 2.45, 2.95, .86, .2, 0xb03045, .515); e.texto('LG', 0, .44, 1, .18, 0xb03045, .515) })
}
export function ocreCochabamba(e) {
  // El cuerpo curvo termina a medio metro de la esquina; el resto va a plomo.
  e.caja(3.2, 3.8, pie + .4, techo, 0, vuelo, ocre); e.caja(3.2, 3.85, pie, pie + .4, 0, vuelo + .05, blanco); e.caja(3.2, 8.3, techo - .1, techo + .12, -.2, .2, 0xb28f62); e.caja(3.2, 3.8, techo - .1, techo + .12, 0, vuelo + .06, 0xb28f62)
  plantas.forEach((y, k) => { const d = k % 2 ? 0 : .28; if (d) e.caja(4.2, 8.3, y - .85, y + 1.75, 0, d, tinte(ocre, 1.03)); roja(e, 5, 6.85, y, 3, d + .012, k + 1) })
  azulejo(e, 3.2, 8.3); mensula(e, 3.6); e.persiana(4.9, 6.7, 2.9, 0xa9aeac); e.pano(3.2, 8.3, pie, pie + .3, tinte(ocre, .9), .014)
}
