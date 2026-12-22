import { achaflanada, C, cubiertaEsquina, losaCrema, medido, pintada, tinte, tono, V } from './piezasSanFelipe'

// Casa salmón de Potosí con San Felipe: esquina en chaflán, cornisa de dentículos
// sobre ménsulas labradas, huecos hondos de recerco blanco y alto zócalo de
// piedra verdosa. Su vecina, un piso más arriba en la cuesta, repite la
// cornisa sin ménsulas. Alturas desde la cota del vértice de la esquina.
const salmon = 0xcc9280, yeso = 0xe0d5bc, blancoS = 0xefebe2, verdosa = 0x9a9784, calS = 0xd3ab94, nogalS = 0x4a332c, chapaS = 0xdcb0aa, corteS = 2.4

// Ménsula de voluta: perfil escalonado que se recoge hacia el muro.
function mensula(e, s, y, h, v, w = .25) {
  const P = [[0, .09, 1], [.09, .2, .96], [.2, .34, .8], [.34, .52, .52], [.52, .74, .32], [.74, 1, .2]]
  e.base(() => { for (const [p, q, d] of P) e.caja(s - w / 2, s + w / 2, y - q * h, y - p * h, 0, v * d, yeso) })
  e.fino(() => { for (const u of [-.32, 0, .32]) e.pano(s + u * w - .012, s + u * w + .012, y - .5 * h, y - .2 * h, tinte(yeso, .78), v * .53); e.g.ring(e.X(s), y - .87 * h, v * .33, 0, 0, w * .34, tinte(yeso, .85), 9) })
}
// Imposta partida por los huecos, dentículos, canes menudos y ménsulas.
function cornisaSalmon(e, a, b, y, { huecos = [], mensulas = [], canes, vuelo = .56 }) {
  let s = a
  for (const [p, q] of [...huecos, [b, b]]) { if (p > s + .05) { e.caja(s, p, y, y + .07, 0, .1, yeso); e.caja(s, p, y + .07, y + .14, 0, .14, yeso); e.caja(s, p, y - .05, y, 0, .06, yeso) } s = q }
  e.caja(a, b, y + .36, y + .46, 0, .12, yeso); e.caja(a, b, y + .58, y + .68, 0, .24, yeso); e.pano(a, b, y + .46, y + .58, tinte(yeso, .8), .1)
  e.fino(() => { for (let q = a + .04; q < b - .03; q += .13) e.caja(q, q + .075, y + .47, y + .57, .1, .18, yeso) })
  for (const q of mensulas) mensula(e, q, y + .86, .98, vuelo)
  if (canes) e.fino(() => { const L = [a, ...mensulas, b]; for (let i = 1; i < L.length; i++) { const n = Math.max(1, Math.round((L[i] - L[i - 1]) / canes)); for (let k = 1; k < n; k++) { const q = L[i - 1] + (L[i] - L[i - 1]) * k / n; e.caja(q - .07, q + .07, y + .7, y + .84, 0, vuelo * .85, yeso); e.caja(q - .06, q + .06, y + .6, y + .7, 0, vuelo * .5, yeso) } } })
}
// Hueco hondo con derrame y recerco blancos y vierteaguas del mismo color.
function huecoS(e, a, b, y0, y1, { reja, hojas = 3, cuadros = 3, marco = nogalS } = {}) {
  e.pano(a, b, y0, y1, 0xc9c4ba, .014); e.marco(a, b, y0, y1, .07, blancoS, .06, !reja); e.ventana(a + .16, b - .12, y0 + .06, y1 - .14, marco, { hojas, cuadros, tile: 'cortina', poyo: blancoS, d: .03 }); e.caja(a - .1, b + .1, y0 - .13, y0 - .02, 0, .16, blancoS)
  if (reja) e.fino(() => { for (let y = y0 + .1; y < y1 - .1; y += .12) e.pano(a + .1, b - .06, y, y + .025, 0xd9d6cc, .12); for (let i = 0; i <= 3; i++) { const s = a + .12 + (b - a - .2) * i / 3; e.pano(s - .015, s + .015, y0 + .06, y1 - .08, 0xd9d6cc, .126) } })
}
// Revoque caído de borde mordido, desde el zócalo hacia arriba.
function caido(e, a, b, y0, alturas, c = calS, d = .012) {
  e.base(() => { const n = alturas.length - 1, w = (b - a) / n; for (let i = 0; i < n; i++) { const s = a + i * w; e.cara([[s, y0, d], [s + w, y0, d], [s + w, y0 + alturas[i + 1], d], [s, y0 + alturas[i], d]], c) } })
}
const persianaS = (e, a, b, y1, y0 = .1) => { e.marco(a, b, y0, y1, .09, blancoS, .06); e.persiana(a, b, y1, 0xb9bab6, y0) }
const muroS = (e, a, b, y0, y1) => e.trama(a, b, y0, y1, tono(salmon, 'cemento'), 'cemento', 4, 4, .006)
const HS = 5.3, yS = 4.55, cubS = { P: V.potosiS, corte: corteS, y: HS + .12, sube: 1.55, vuelo: .6, fondo: 7.6, c: chapaS, canto: 0x8a5a4c }

// San Felipe: del chaflán hacia el oeste. Dibuja también el paño oblicuo.
const salmonFelipeSfeS = medido(-4.5, 8.6, (e) => {
  const ini = -4.5 + corteS / e.k, o = { lado: 'izq', ...cubS, Q: C.potosiS2 }
  achaflanada(e, { ...o, H: HS, c: salmon, techo: null, losa: losaCrema, dibuja: (m, L) => {
    muroS(m, 0, L, .9, HS); const a = L / 2 - .72, b = L / 2 + .72
    m.zocalo(1.1, verdosa, 'piedra'); persianaS(m, a, b, 2.4); huecoS(m, a - .05, b + .05, 3.45, 4.5); m.caja(a - .3, b + .3, 0, .1, .02, .5, 0xa9a399); m.pano(.12, a - .1, .1, 1.1, tinte(verdosa, 1.05), .04)
    cornisaSalmon(m, 0, L, yS, { huecos: [[a - .1, b + .1]], mensulas: [.14, a - .2, b + .22, L - .14], canes: .5 })
  } }); cubiertaEsquina(e, o)
  muroS(e, ini, 8.6, .9, HS); e.zocalo(1.12, verdosa, 'piedra', ini, 8.15); e.caja(8.15, 8.6, 0, HS, 0, .05, 0xc9c5ba)
  huecoS(e, -.5, 1.25, 3.4, 4.5); huecoS(e, 4.6, 6.4, 3.4, 4.5, { hojas: 4 }); huecoS(e, -.45, 1.25, 1.25, 2.4, { reja: true }); persianaS(e, 4.65, 6.45, 2.25)
  e.fino(() => { [[-.2, .3], [.2, .22], [.62, .3], [.95, .26]].forEach(([s, w], i) => e.pano(s, s + w, 1.3, 1.62, [0xe9e4d2, 0xd3c9a8, 0xe6e8ea, 0xb9c4cf][i], .036)) })
  cornisaSalmon(e, ini, 8.15, yS, { huecos: [[-.6, 1.35], [4.5, 6.5]], mensulas: [ini + .12, -.72, 1.48, 2.9, 4.38, 6.62, 7.95], canes: .55 })
  caido(e, -2, -.55, 1.1, [.2, .5, .42, .55, .48, .3, .1]); caido(e, 1.35, 3.1, 1.1, [1.2, 1.35, .9, 1, .5, .62, .2, 0]); caido(e, 3.2, 4.55, 1.1, [.1, .5, .4, .62, .35, .7, .3]); caido(e, 6.55, 8.15, 1.1, [.4, .55, .5, .9, 1.35, 1.5, 1.2])
  pintada(e, -1.9, .1, .5, 0x4a4a46, 2); pintada(e, .1, 2, .6, 0x4a4a46, 2); pintada(e, 7.2, 7.8, 1.55, 0x5a5a60, 1); e.fino(() => { e.linea(-1.6, 4.5, -1.6, 3, .05, 0x6a4a40, .05); e.pano(-2.3, -2.18, 2.62, 2.74, 0x8a8578, .04) }); e.tubo(7.9, 4, 5, 0xe6e2d8, .3)
})
// Potosí abajo: la misma casa cuesta arriba, con la puerta de tablero.
const salmonPotosiSfeS = medido(14.7, 36.4, (e) => {
  const fin = 36.4 - corteS / e.k, o = { lado: 'der', ...cubS, Q: V.hospital, chaflan: false }
  achaflanada(e, { ...o, H: HS, c: salmon, techo: null }); cubiertaEsquina(e, o)
  muroS(e, 14.7, fin, .9, HS); e.zocalo(1.1, verdosa, 'piedra', 14.7, 20.7); e.zocalo(1.1, verdosa, 'piedra', 22.35, fin); e.caja(19.7, 20.75, .3, 1.42, 0, .13, verdosa); e.caja(22.3, 23.6, .3, 1.42, 0, .13, verdosa)
  huecoS(e, 17, 18.85, 3.4, 4.5); huecoS(e, 21, 22.25, 3.6, 4.5, { hojas: 2, marco: 0x4a5a50 }); huecoS(e, 25, 26.95, 3.4, 4.5); huecoS(e, 28.95, 31.05, 3.4, 4.5)
  for (const [a, b] of [[17.05, 18.85], [25.05, 26.95], [28.95, 31.05]]) huecoS(e, a, b, 1.25, 2.45, { reja: true })
  e.pano(20.75, 22.3, .5, 2.95, 0xcfcabf, .014); e.marco(20.75, 22.3, .5, 2.95, .08, blancoS, .06); e.vano('porton', 21.15, 22.25, .55, 2.88, 0x6b4a33, { hojas: 2, cuart: 3 })
  cornisaSalmon(e, 14.7, fin, yS, { huecos: [[16.9, 18.95], [20.9, 22.35], [24.9, 27.05], [28.85, 31.15]], mensulas: [14.85, 16.78, 19.1, 20.78, 22.5, 24.75, 27.2, 28.72, 31.3, 33.2, fin - .12], canes: .6 })
  caido(e, 14.7, 17, 1, [.75, .8, .72, .62, .7, .5, .55, .4]); caido(e, 18.95, 20.7, 1, [.55, .75, .5, .65, .35, .3]); caido(e, 23.55, 25, 1.05, [.05, .2, .85, .95, .9, .5]); caido(e, 27.05, 28.9, 1.05, [1, .8, 1.15, .4, .5, .7, .35, .45]); caido(e, 31.6, 33.8, 1.1, [.1, .3, .22, .5, .3, .6, .2])
  e.fino(() => { e.linea(22.65, 4.5, 22.62, 4, .03, 0x5a4038, .04); e.linea(22.72, 4, 22.72, 2.75, .05, 0x6a4a40, .05); e.linea(24.88, 4.5, 24.95, 2.4, .02, 0x4a3a34, .03); e.pano(32.6, 33.05, 3.15, 3.3, 0x7a8478, .04); e.pano(22.85, 23.05, 3.1, 3.2, 0x7a8478, .04) }); e.pano(22.65, 23.1, 1.45, 2.05, 0xc5c8bc, .04); e.marco(22.65, 23.1, 1.45, 2.05, .03, 0x8f9288, .05, true); pintada(e, 15.1, 16.4, 1.5, 0x33302e, 1); pintada(e, 14.9, 15.6, 1.9, 0xe3ded2, 1)
})
// Potosí arriba: garaje de tablero, puerta alta y cornisa sin ménsulas.
const salmonAltaSfeS = medido(.4, 14.7, (e) => {
  const H = 5.6, y = 4.7
  e.trama(.4, 14.7, .8, H, tono(salmon, 'cemento'), 'cemento', 4, 4, .006); e.zocalo(.95, verdosa, 'piedra', .4, 2.45); e.zocalo(.95, verdosa, 'piedra', 5.85, 6.5); e.zocalo(.9, verdosa, 'piedra', 7.85, 14.7); e.caja(7.8, 9.85, 0, 1.1, 0, .14, verdosa); e.caja(9.85, 14.1, 0, .72, 0, .1, verdosa)
  e.marco(2.5, 5.75, .1, 2.65, .09, blancoS, .06); e.pano(2.5, 5.75, .1, 2.65, 0xc9c4ba, .014); e.vano('porton', 2.55, 5.45, .15, 2.6, 0x55291f, { hojas: 5, cuart: 2, vidrio: .24 }); e.fino(() => { for (let i = 0; i < 5; i++) { const s = 2.66 + i * .58; for (const q of [2.2, 2.3, 2.4]) e.pano(s, s + .36, q, q + .04, 0x7a4636, .07); e.cara([[s + .08, 1.86, .07], [s + .28, 1.86, .07], [s + .18, 1.7, .07], [s + .18, 1.7, .07]], 0x7a4636) } })
  huecoS(e, 3.15, 5.4, 3.5, 4.7); huecoS(e, 6.55, 7.75, 3.7, 4.65, { hojas: 2, marco: 0x4a5a50 }); huecoS(e, 10.1, 12.4, 3.5, 4.7); huecoS(e, 10.35, 12.25, 1.15, 2.7, { reja: true })
  e.marco(6.55, 7.75, .1, 2.6, .09, blancoS, .06); e.pano(6.55, 7.75, .1, 2.6, 0xc9c4ba, .014); e.vano('porton', 6.75, 7.7, .15, 2.52, 0x55302a, { hojas: 2, cuart: 4 })
  cornisaSalmon(e, .4, 14.7, y, { huecos: [[3.05, 5.5], [6.45, 7.85], [10, 12.5]] }); e.caja(.4, 14.7, H - .06, H + .06, -.2, .5, 0x8a5a4c); e.tejado({ tipo: 'chapa', sube: 1.4, vuelo: .6, color: chapaS, fondo: 7.5 }, H + .04)
  caido(e, .45, 2.4, .95, [.95, 1.05, 1.02, .98, 1.04, .9, .5]); caido(e, 5.8, 6.5, .95, [.3, .75, .95, .9]); caido(e, 8.15, 9.9, 1.05, [1.3, .9, .75, .5, .62, .3, .4]); caido(e, 9.9, 14.2, .7, [.35, .3, .5, .35, .42, .3, .25, .4, .6, .75, .55, .68])
  e.fino(() => { for (const [a, b, p, q] of [[8.2, 8.45, 2.2, 4.4], [8.45, 8.6, 3.6, 4.5], [8.75, 9.05, 2.35, 3.2]]) e.cara([[a, p, .013], [b, p + .3, .013], [b + .05, q, .013], [a - .05, q - .2, .013]], calS); e.g.ring(e.X(9.35), 3.55, .013, 0, 0, .3, calS, 9); e.g.ring(e.X(9.35), 3.55, .03, 0, 0, .1, 0xcfd0c8, 10); e.linea(7.95, 3.1, 9, 3.1, .035, 0x8a7a5c, .06); e.linea(7.95, 2.4, 7.95, 4.4, .035, 0x6a5a48, .06); for (const [s, q] of [[5.65, 3], [8.1, 2.8]]) e.pano(s, s + .22, q, q + .12, 0x6a7468, .04) })
  e.pano(7.95, 8.4, 1.2, 1.85, 0xd3d3c8, .15); e.marco(7.95, 8.4, 1.2, 1.85, .03, 0x9a9a90, .155, true); pintada(e, 1.15, 1.6, 1.4, 0x2e2a28, 1); pintada(e, 13.4, 14, 1.35, 0xe3ded2, 1); e.derecha(14.69, 7.5, 0, (m) => m.pano(0, 7.5, 3.5, H, tinte(salmon, .9), .01))
})

export const fachadasSanFelipePotosi = { salmonFelipeSfeS, salmonPotosiSfeS, salmonAltaSfeS }
