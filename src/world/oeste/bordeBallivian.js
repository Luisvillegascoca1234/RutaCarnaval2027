import { ventana } from '../carpinteria'
import { random } from '../path'
import { tinte } from '../piezasBolivarEste'
import { mata, remiendo } from '../fachadasMurguiaColegios'
import { caja, cantos, elige, pano, porton, puerta, terreno } from './casas'
import { chapa, cuerpo } from './mirador'

// Final de Ballivián y primera cuesta de Presidente Montes: se ven desde el
// límite del paseo y no se pisan. Anchos y alturas de la ortofoto de los
// panoramas; a crece de izquierda a derecha mirando la fachada y las alturas
// parten del terreno bajo cada predio.
const { max, min, round } = Math
export const zinc = [0x9ba3a6, 0x8d979c, 0xa6abab, 0x7f8b92], oxidado = [0x9ba3a6, 0x8a5f4c, 0x8f979b, 0x7c5344, 0xa09a92, 0x94705d]
const gambote = 0xccd6cc, hormigon = 0xaaa49a, junta = 0x8f887c, hondo = 0x5a463b, madera = 0xb98f58, viga = 0xc9a468

export const ladrillo = (l, a0, a1, y0, y1, d = .02, c = gambote) => { if (y1 - y0 > .05 && a1 - a0 > .05) l.mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, 'ladrillo', 2.1, 1.25) }
// Cerco de calaminas de pie, cada plancha con su altura y su tono.
export function zincs(g, detalle, a0, a1, alto, semilla, tonos, salto = .2, d = .06) {
  const T = terreno(g), r = random(semilla), n = max(1, round((a1 - a0) / .86))
  for (let k = 0; k < n; k++) {
    const x = a0 + (a1 - a0) * k / n, X = a0 + (a1 - a0) * (k + 1) / n + .05, t = min(T(x), T(X)) - .15, y = max(T(x), T(X)) + alto + (r() - .5) * 2 * salto, c = tinte(elige(r, tonos), .88 + .22 * r()), z = d + .05 * r(), otra = r(), q = tinte(elige(r, tonos), .95), f = .3 + .3 * r()
    if (!detalle) {
      g.quad([x, t, z], [X, t, z], [X, y, z], [x, y, z], c); g.quad([X, t, z - .02], [x, t, z - .02], [x, y, z - .02], [X, y, z - .02], tinte(c, .7))
      if (otra < .35) g.quad([x, t, z + .012], [X, t, z + .012], [X, t + (y - t) * f, z + .012], [x, t + (y - t) * f, z + .012], q)
    } else for (let j = 1; j < 6; j++) g.panel(x + (X - x) * j / 6, (t + y) / 2, z + .022, .035, y - t - .06, tinte(c, .8))
  }
}
// Esperas de hierro sobre un pilar.
const esperas = (g, a, y, d, h = 1.1) => { for (const [e, f] of [[-.09, 0], [.09, 0], [-.05, -.16], [.05, -.16]]) g.box(a + e, y + h / 2, d + f, .022, h, .022, 0x7a4736) }

// Casas de una planta y muro de la estación de bombeo.
function bajosBallCn(g, detalle) {
  const { W, quad } = g, s = W / 28.9, T = terreno(g), r = random(401), A = (a) => a * s, D = 7
  const B = [5, 14.4, 21.8, 26.9].map((a) => T(A(a))), crema = 0xdfd6bf, granate = 0x74433f, gris = 0xa6aba0, adobe = 0xa08b76, cinta = 0xe6dcc0, rosa = 0xc0868c
  if (!detalle) {
    cuerpo(g, 0, A(10), B[0] + 5.3, B[0] + 5.3, 0, -D, crema, 0xa98c70); caja(g, 0, A(10), B[0] + 5.28, B[0] + 5.42, -.3, .1, 0x9d5b4c)
    for (const [a, b, h] of [[2.7, 1.15, 2.45], [5.6, .95, 2.35]]) pano(g, A(a) - b / 2 - .12, A(a) + b / 2 + .12, B[0] - .1, B[0] + h + .14, rosa, .02)
    pano(g, A(6.3), A(9.7), B[0] - .1, B[0] + 3.62, rosa, .02)
    // Casa granate: zócalo, dos cintas y la chapa que sigue sobre la casa gris.
    const H = B[1] + 5.3
    cuerpo(g, A(10), A(18.8), H, H, 0, -D, granate, 0xa07f69); cuerpo(g, A(18.8), A(24.9), B[2] + 5, B[2] + 4.7, 0, -D, gris, 0x9f8d78)
    caja(g, A(10), A(18.8), B[1] + 3.92, B[1] + 4.12, 0, .05, cinta); caja(g, A(10), A(16.8), B[1] + .62, B[1] + .84, 0, .06, cinta)
    chapa(g, A(9.9), A(25), [.42, H - .12], [-D - .2, H + 1.2], [0xa5a29a, 0x98948b, 0xb0ada3, 0x8c857b], r, B[2] + 4.75, B[2] + 6)
    quad([A(24.9), B[2] + 4.7, 0], [A(24.9), B[2] + 4.7, -D], [A(24.9), B[2] + 6, -D], [A(24.9), B[2] + 4.75, 0], 0x9f8d78)
    pano(g, A(12.75), A(14.35), B[1] + 1.22, B[1] + 3.32, cinta, .02); pano(g, A(16.85), A(18.6), B[1] - .1, B[1] + 2.95, cinta, .02)
    // Tejadillo de la puerta y grada roja.
    quad([A(16.5), B[1] + 3.02, .7], [A(19), B[1] + 3.02, .7], [A(18.9), B[1] + 3.6, 0], [A(16.6), B[1] + 3.6, 0], 0xa27868); caja(g, A(16.95), A(18.4), B[1] - .2, B[1] + .2, 0, .4, 0x7d3f38)
    g.mosaico(A(21.8), B[2] + .3, .02, A(6.1), .75, 0xb8ab98, 'piedra', 2.2, 1.6)
    // Tapial descarnado con la puerta de la estación.
    for (let k = 0; k < 7; k++) { const a = 24.9 + 4 * k / 7, b = 24.9 + 4 * (k + 1) / 7, h = 3.55 + .45 * r(); cuerpo(g, A(a), A(b), B[3] + h, B[3] + h - .2 * r(), 0, -.55, tinte(adobe, .95 + .1 * r())) }
    mata(g, false, A(25.3), B[3] + 3.1, -.5, .75, 1.5, 0x5f7340)
    caja(g, A(27.15), A(28.35), B[3] + 2.62, B[3] + 3.42, 0, .07, 0xdfe6e4)
  } else {
    for (let k = 0; k < 7; k++) g.box(A(10.5 + k * 1.25), B[1] + 5, .22, .12, .12, .4, 0x5b4335)
    for (let k = 0; k < 14; k++) remiendo(g, A(.5 + 9 * r()), B[0] + .5 + 4.4 * r(), .25 + .5 * r(), .2 + .3 * r(), elige(r, [0xd6ccb6, 0xe3dac5, 0xd2c7ae]), .018, k * 7)
    for (let k = 0; k < 9; k++) remiendo(g, A(10.4 + 8 * r()), B[1] + 1 + 2.7 * r(), .4 + .6 * r(), .25 + .35 * r(), elige(r, [0x79473f, 0x6f3f3b]), .012, k * 5)
    for (let k = 0; k < 9; k++) remiendo(g, A(19.2 + 5.3 * r()), B[2] + 1 + 3.2 * r(), .3 + .5 * r(), .2 + .3 * r(), elige(r, [0x9da298, 0xaeb2a7]), .016, k * 3)
    for (let k = 0; k < 16; k++) remiendo(g, A(25.1 + 3.6 * r()), B[3] + .3 + 3 * r(), .25 + .5 * r(), .15 + .3 * r(), elige(r, [0x937e69, 0xac9680, 0x89745f]), .015, k * 11)
    g.label('ESTACIÓN DE BOMBEO', A(27.75), B[3] + 3.27, .085, 1.12, .13, 0x2f5f86); g.label('FINAL BALLIVIÁN', A(27.8), B[3] + 3.05, .085, 1, .15, 0x2f5f86); g.label('SeLA ORURO', A(27.8), B[3] + 2.79, .085, .95, .18, 0x2f5f86)
    g.box(A(5.0), B[0] + 1.85, .1, .3, .36, .14, 0xb9b9b2); g.box(A(5), B[0] + .75, .05, .55, .6, .06, 0x4a4a48)
  }
  puerta(g, detalle, A(2.7), B[0] + .05, 1.1, 2.4, 0x8a8172); puerta(g, detalle, A(5.6), B[0] + .1, .9, 2.25, 0x6f5a43); porton(g, detalle, A(8), B[0] + .05, A(3.2), 3.45, 0x8b9087)
  ventana(g, detalle, A(13.5), B[1] + 2.27, .85, 1.65, 0x3a3a38, 'visillo', .05, 2); puerta(g, detalle, A(17.4), B[1] + .2, .85, 2.35, 0x2f2b28)
  if (detalle) for (let k = 0; k < 6; k++) g.panel(A(13.5) - .4 + k * .16, B[1] + 2.27, .15, .03, 1.65, 0x2f2f2e)
  puerta(g, detalle, A(20.1), B[2] + .1, .8, 2, 0x6a3f42); puerta(g, detalle, A(27.75), B[3] + .05, .95, 2.15, 0x7b6750)
}

// Tres obras sin terminar: ladrillo con pilastras, tramos de forjado y losas
// en vuelo sobre puntales, tras un cerco de calaminas.
function obrasBallCn(g, detalle) {
  const { W, mosaico } = g, s = W / 30.5, T = terreno(g), B = T(W / 2), A = (a) => a * s, F = -3.2, r = random(433)
  const p1 = A(7.2), p2 = A(14.9), losa = (a0, a1, y0, y1, d0 = F, d1 = .03, c = hormigon) => caja(g, A(a0), A(a1), B + y0, B + y1, d0, d1, c)
  if (!detalle) {
    // Primera obra.
    cuerpo(g, 0, p1, B + 13.2, B + 13.2, F, -9, hondo, 0xa98a72); caja(g, p1 - .22, p1, B - .5, B + 13.2, F, 0, 0xa5796a); caja(g, 0, A(.3), B - .5, B + 13.2, F, 0, hormigon)
    for (const [a, b] of [[3.1, 3.8], [7.1, 7.6], [10.5, 11]]) losa(0, 7.2, a, b)
    for (const y of [7.1, 10.5]) for (let k = 0; k < 9; k++) caja(g, A(.4 + k * .75), A(.6 + k * .75), B + y - .1, B + y, F, 0, viga)
    for (const [a0, a1] of [[.3, 4.5], [5.3, 6.5]]) for (const [y, Y] of [[3.8, 4.7], [7.6, 8.6], [11, 12]]) { const v = a0 < 1 && y > 7 && y < 8 ? .55 : 0; caja(g, A(a0), A(a1), B + y, B + Y, -.15, v, 0xa5796a); ladrillo(g, A(a0), A(a1), B + y, B + Y, v + .02) }
    for (const [a0, a1] of [[4.5, 5.3], [6.5, 7.2]]) { caja(g, A(a0), A(a1), B + 3.8, B + 14, -.3, .2, 0xa5796a); ladrillo(g, A(a0), A(a1), B + 3.8, B + 14, .22) }
    g.panel(A(2.4), B + 12.6, -.1, A(4), 1.15, 0xb4bdba)
    pano(g, A(.3), A(3.4), B - .4, B + 3.1, 0xd8d4c9, .03); pano(g, A(3.4), A(7.2), B - .4, B + 3.1, 0x9e998c, .02)
    // Ladrillo apilado y bolsas junto al portón.
    caja(g, A(3.2), A(3.9), B - .2, B + 1.1, .4, 1.2, 0xb06a4c); for (const [a, y, d] of [[4.5, .15, .9], [5.2, .2, 1], [5.9, .15, .8], [4.9, .5, .8], [5.6, .5, .8]]) g.box(A(a), B + y, d, .8, .4, .6, 0xdedcd4)
    // Segunda obra.
    cuerpo(g, p1, p2, B + 9.9, B + 9.9, F, -9, hondo, 0xa98a72); caja(g, p2 - .22, p2, B - .5, B + 9.8, F, 0, 0xa5796a)
    for (const a of [7.3, 9.9]) caja(g, A(a), A(a + .3), B - .4, B + 9.8, -.3, .02, hormigon)
    for (const [a, b] of [[3.4, 3.8], [6.35, 6.8], [9.8, 10.3]]) losa(7.2, 10.2, a, b)
    for (const y of [6.35, 9.8]) for (let k = 0; k < 4; k++) caja(g, A(7.7 + k * .65), A(7.85 + k * .65), B + y - .09, B + y, F, -.1, viga)
    losa(10.1, 14.9, 3.2, 3.7); losa(10.1, 14.9, 6.9, 7.4); losa(10.1, 14.9, 9.8, 10.3)
    for (const [a0, a1, y, Y] of [[10.1, 14.9, 3.7, 5.4], [10.1, 11.1, 5.4, 6.9], [14.2, 14.9, 5.4, 6.9], [10.1, 14.9, 7.4, 8.2], [10.1, 11.1, 8.2, 9.8], [14.2, 14.9, 8.2, 9.8]]) { caja(g, A(a0), A(a1), B + y, B + Y, -.15, 0, 0xa5796a); ladrillo(g, A(a0), A(a1), B + y, B + Y) }
    // Montacargas de obra.
    g.line(A(8), B + 10.3, A(9.6), B + 12.9, -.5, .12, 0xc2563a); g.line(A(8.4), B + 10.3, A(8.4), B + 11.9, -.5, .12, 0xc2563a); g.round(A(9.6), B + 11.3, B + 12.4, -.5, .32, 0xd9d2bd)
    // Losas voladas.
    cuerpo(g, A(15.3), A(30.2), B + 14.2, B + 14.2, -7, -11, 0x7d766c, 0x99938a)
    for (const [y, e, a0, a1] of [[5, .28, 15, 30.4], [8, .28, 15, 30.4], [11.4, .3, 15.2, 30.4]]) caja(g, A(a0), A(a1), B + y, B + y + e, -8, 1.25, 0xb3ada1)
    caja(g, A(17.3), A(25.2), B + 14.2, B + 14.42, -8, 1.3, madera); caja(g, A(26), A(30.5), B + 11.1, B + 11.38, -5, 1.3, madera)
    for (const [a0, a1] of [[17.4, 18.9], [23.6, 24.6], [28.4, 29.5]]) caja(g, A(a0), A(a1), B - .5, B + 11.4, -1.8, -1.2, hormigon)
    for (const [y, Y] of [[5.28, 8], [8.28, 11.4], [11.7, 14.2]]) for (let k = 0; k < 13; k++) { const a = 15.6 + k * 1.17; if (y > 11 && (a < 17.4 || a > 25)) continue; g.box(A(a), B + (y + Y) / 2, .9 + .2 * r(), .07, Y - y, .07, elige(r, [0xb9743c, 0xd8c39c, 0xc78a4c])) }
  } else {
    for (let k = 1; k < 13; k++) g.panel(A(1.85), B - .3 + k * .26, .04, A(3), .02, 0xa9a598)
    for (const [a, y, d] of [[10.4, 10.3, -.15], [12.6, 10.3, -.15], [14.6, 10.3, -.15], [5, 14, 0], [24, 11.7, -1.5], [28.9, 11.7, -1.5]]) esperas(g, A(a), B + y, d)
    // Tablas del encofrado asomadas al borde.
    for (let k = 0; k < 16; k++) g.box(A(15.3 + k), B + 11.32, 1.35, .09, .09, .5, 0xc9a35c)
    for (let k = 0; k < 8; k++) g.box(A(17.6 + k), B + 14.15, 1.4, .09, .09, .6, 0xc9a35c)
    for (let k = 0; k < 10; k++) remiendo(g, A(15.5 + 14 * r()), B + 5.1, .4 + .8 * r(), .2, junta, 1.262, k)
  }
  puerta(g, detalle, A(2.2), B + .05, .95, 2, 0x5a4636); porton(g, detalle, A(5.3), B + .05, 2.9, 2.6, 0x66383a)
  zincs(g, detalle, A(7.3), A(14.9), 2.9, 441, zinc, .06, .3); zincs(g, detalle, A(14.9), W + .02, 2.55, 449, oxidado, .28, .3)
  if (!detalle) caja(g, W - .06, W + .06, T(W) - .5, T(W) + 2.75, -.1, .42, 0x8a7355)
}

// Edificio de miradores ochavados entre dos pilastras rosadas.
function rosaBallCn(g, detalle) {
  const { W } = g, s = W / 12.5, T = terreno(g), B = T(W / 2), A = (a) => a * s, crema = 0xeee5cf, miel = 0xe6cc94, rosa = 0xcd8d79, v = .9, D = 12
  const pisos = [[3.9, 6.3], [7.3, 9.5], [10.5, 12.5]]
  if (!detalle) {
    cuerpo(g, 0, W, B + 13.4, B + 13.4, 0, -D, 0xded7c9, 0xa39d92)
    caja(g, 0, W, B + 2.82, B + 2.95, 0, v, tinte(crema, .85))
    // Medianeras: enlucido gris delante y ladrillo con su estructura detrás.
    for (const l of [g.plano(0, -D, 0, 0), g.plano(W, 0, W, -D)]) { const izq = l === undefined; if (izq) continue; ladrillo(l, 0, D, B + 2, B + 13.4, .02); for (const y of [5.6, 9.3, 12.9]) pano(l, 0, D, B + y, B + y + .4, hormigon, .035); for (const a of [0, 3.6, 7.2]) pano(l, a, a + .3, B + 1, B + 13.4, hormigon, .035) }
    g.plano(0, -D, 0, 0).panel(D - 2.6, B + 7.4, .05, 5.2, 12.6, 0x9c978d)
    for (const a of [3.7, 7.9]) { const b = a < 5 ? 1.1 : 1.4; caja(g, A(a), A(a) + b, B + 2.82, B + 14.1, 0, 1.12, rosa) }
    // Coronación.
    for (const [a, b] of [[0, 3.7], [4.8, 7.9], [9.3, 12.5]]) caja(g, A(a) + (a ? 0 : .9), A(b) - (b > 12 ? .9 : 0), B + 13.7, B + 13.82, -.2, v + .06, 0xdcd3bd)
    // Letrero en bandera.
    caja(g, A(4.15), A(4.32), B + 4.3, B + 5.6, 1.2, 2.7, 0xe9ebe8)
  }
  for (const [a, d, X, E] of [[0, 0, A(1), v], [A(1), v, A(3.7), v], [A(4.8), v, A(7.9), v], [A(9.3), v, A(11.5), v], [A(11.5), v, W, 0]]) {
    const l = g.plano(a, d, X, E), L = Math.hypot(X - a, E - d), n = max(1, round(L / .8))
    if (!detalle) { l.panel(L / 2, B + 8.32, .0, L, 11, crema); for (const [y, Y] of pisos) { l.panel(L / 2, (y + Y) / 2 + B, .03, L - .06, Y - y, 0xffffff, 'cortina'); pano(l, 0, L, B + Y, B + Y + .4, miel, .02); caja(l, 0, L, B + y - .1, B + y, 0, .09, tinte(crema, .92)) } } else for (const [y, Y] of pisos) {
      for (let k = 0; k <= n; k++) l.panel(L * k / n, B + (y + Y) / 2, .05, .05, Y - y, 0x40464a)
      for (const f of [.02, .34, .98]) l.panel(L / 2, B + y + (Y - y) * f, .052, L, .045, 0x40464a)
    }
  }
  if (detalle) {
    for (const a of [3.7, 7.9]) for (const y of [3.4, 6.5, 7, 9.7, 10.2, 12.8]) g.panel(A(a) + (a < 5 ? .55 : .7), B + y, 1.13, a < 5 ? 1.1 : 1.4, .035, 0xefe9dd)
    for (const [l, x] of [[g.plano(A(4.14), 1.2, A(4.14), 2.7), 0], [g.plano(A(4.33), 2.7, A(4.33), 1.2), 0]]) { l.label('MEDICAMENTOS', .75 + x, B + 5.33, .02, 1.3, .17, 0x2d3550); l.panel(.3, B + 4.88, .02, .32, .4, 0x2f8f4e); l.label('IME', .92, B + 4.88, .02, .85, .38, 0x2b4a86) }
    for (const y of [.55, 1.2, 1.85]) g.panel(A(6.3), B + y, .11, 2.6, .05, 0x2b221c)
    for (let k = 1; k < 5; k++) g.panel(A(.5) + k * 2.4, B + 1.4, .012, .012, 2.8, 0xc9c1b1)
  }
  // Bajos: rejas de tijera a los lados y portón de madera.
  for (const [a, b] of [[2, 3.2], [10.4, 2]]) {
    if (!detalle) { g.panel(A(a), B + 1.3, .04, b, 2.3, 0x9aa09e, 'cortinaMetal'); continue }
    for (let k = 0, n = round(b / .24); k <= n; k++) g.panel(A(a) - b / 2 + b * k / n, B + 1.3, .13, .028, 2.4, 0x33302e)
    for (const y of [.15, 1.3, 2.48]) g.panel(A(a), B + y, .135, b, .04, 0x33302e)
  }
  porton(g, detalle, A(6.3), B + .05, 2.7, 2.45, 0x55392a)
}

// Solar de la esquina con La Plata: calaminas y los pilares de una obra parada.
function cercoBallCn(g, detalle) {
  const { W } = g, s = W / 9.6, T = terreno(g), A = (a) => a * s, B = T(W / 2), r = random(467)
  if (!detalle) {
    cuerpo(g, A(4.6), A(8.4), B + 5.4, B + 5.2, -4.4, -7.5, 0xa8a297, 0xa08d78); cuerpo(g, 0, A(3.6), B + 4.6, B + 4.2, -7, -9, 0xa38c73)
    for (const a of [6, 7.1, 8.9]) caja(g, A(a), A(a + .32), B - .4, B + (a === 7.1 ? 4.6 : 5.9), -1.4, -1.1, hormigon)
    caja(g, A(5.9), A(9.3), B + 5.6, B + 5.75, -1.5, -.9, madera); for (let k = 0; k < 5; k++) g.box(A(6.6 + k * .55), B + 4.7, -1.2, .07, 1.8, .07, 0xcab58d)
    for (const a of [1.6, 4.3]) caja(g, A(a), A(a + .3), B - .4, B + 3.9, -2.4, -2.1, hormigon)
    for (let k = 0; k < 6; k++) g.box(A(.8 + 8 * r()), B + .2, -1 - 2 * r(), .7, .4, .5, elige(r, [0x9a6e55, 0x8f8575]))
  } else for (const [a, y, d] of [[1.75, 3.9, -2.2], [4.45, 3.9, -2.2], [6.15, 5.9, -1.2]]) esperas(g, A(a), B + y, d, 2)
  zincs(g, detalle, 0, W, 3.6, 463, [...zinc, zinc[0], 0x8a6b58], .22, .02)
}

// Presidente Montes, acera este: el tapial de la estación dobla la esquina y,
// tras él, la torre de ladrillo con su caja de escalera pintada.
function tapialMontesCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(479), n = round(W / 1.1), adobe = 0xa08b76
  for (let k = 0; k < n; k++) {
    const a = W * k / n, b = W * (k + 1) / n, h = (a < W * .62 ? 3.3 : 2.1) + .5 * r(), y = max(T(a), T(b)) + h - .35 * (k % 3)
    if (!detalle) cuerpo(g, a, b, y, y - .25 * r(), 0, -.5, tinte(adobe, .93 + .12 * r())); else for (let j = 0; j < 3; j++) remiendo(g, a + (b - a) * r(), T(a) + .4 + (h - .9) * r(), .5 + .6 * r(), .3 + .4 * r(), elige(r, [0x8d7864, 0xb09a84, 0x7f6b58]), .015, k * 5 + j)
  }
  if (!detalle) for (const [a, d, q] of [[W * .7, .55, .8], [W * .82, .6, 1], [W * .6, -.9, .9]]) mata(g, false, a, T(a) + .1, d, q, 2.1 * q, elige(r, [0x66763f, 0x5d6e3d]))
}
function torreMontesCn(g, detalle) {
  const { W } = g, T = terreno(g), B = T(3), D = 19, H = B + 28, Y = (k) => B + 1.1 + k * 3.05, ocre = 0xe2b569, claro = 0xe6d5b3, c = 5.8, q = 4.6
  const norte = g.plano(0, -q, 0, 0), sur = g.plano(W, 0, W, -D), este = g.plano(c, -D, c, -q)
  if (!detalle) {
    // Caja de escalera, adelantada hacia Ballivián, y el cuerpo de viviendas.
    cuerpo(g, 0, c + .2, H, H, 0, -q, ocre, 0xaa7b64); cuerpo(g, c, W, H - 1.2, H - 1.2, 0, -D, ocre, 0xaa7b64)
    for (const l of [norte]) { pano(l, 0, q, B + 11, H, claro, .02); pano(l, 0, q, B - .5, B + 11, ocre, .02) }
    pano(g, 0, W, B + 11, H - 1.2, claro, .02)
    // Testero de ladrillo con su retícula de hormigón.
    ladrillo(este, 0, D - q, B - .5, H - 1.2, .02); ladrillo(sur, 0, D, B - .5, H - 1.2, .02)
    for (let k = 0; k < 10; k++) for (const [l, L] of [[este, D - q], [sur, D]]) if (Y(k) - .3 < H - 1.2) pano(l, 0, L, Y(k) - .4, Y(k), hormigon, .035)
    for (const [l, P] of [[este, [0, 4.6, 5.6, 9.8, 14]], [sur, [0, 4.6, 9.3, 14, 18.6]]]) for (const a of P) pano(l, a, a + .35, B - .5, H - 1.2, hormigon, .04)
    // Armazón de madera de la última cubierta.
    for (let k = 0; k < 7; k++) { const a = c + 2.2 + k * .75; g.quad([c, H - 1.15 + .15 * k, -q - 1.4 - k * 1.5], [W, H - 1.15 + .15 * k, -q - 1.4 - k * 1.5], [W, H - .75 + .15 * k, -q - 2.2 - k * 1.5], [c, H - .75 + .15 * k, -q - 2.2 - k * 1.5], a % 2 < 1 ? 0xd08a3c : 0xc67f38) }
  }
  for (let k = 0; k < 9; k++) {
    const y = Y(k) + 1.55
    ventana(norte, detalle, q - .75, y, 1.1, k ? 1.1 : 1.8, 0xd8c08c, 'cristal', .04, 1); if (k === 0) continue
    ventana(g, detalle, .8, y, 1.1, 1.1, 0xd8c08c, 'cristal', .04, 1)
    for (const a of [7.4, 10.6]) ventana(g, detalle, a, y, 1.5, 1.25, 0xd8d2c4, 'cristal', .04, 2)
    if (k < 9 && y + .8 < H - 1.3) { for (const [a, b] of [[12.3, 1.5], [7.9, 1.6], [5.1, .55]]) { ventana(este, detalle, a, y, b, 1.35, 0x8f8a80, 'cristal', .05, 2) } for (const a of [2.6, 7.2, 12, 16.4]) ventana(sur, detalle, a, y, 1.5, 1.3, 0x8f8a80, 'cristal', .05, 2) }
  }
}

// Presidente Montes, acera oeste: la casa verde sobre su muro de piedra.
function casaVerdeCn(g, detalle) {
  const { W, quad } = g, s = W / 18, T = terreno(g), A = (a) => a * s, r = random(487), verde = 0x86b18c, Z = T(W) + 3.3, q = -4.4, D = -13.5, H = Z + 4.2
  const tope = (a) => max(Z, T(a) + 1.1), tramos = [[0, 3.2], [3.2, 6.4], [6.4, 9.6], [11.2, 14.4], [14.4, 17.7]]
  if (!detalle) {
    for (const [a, b] of tramos) { const y = tope(A((a + b) / 2)); cuerpo(g, A(a), A(b), y, y, 0, -.5, 0x8d7a68); g.mosaico(A((a + b) / 2), (min(T(A(a)), T(A(b))) - .3 + y) / 2, .02, A(b - a), y - min(T(A(a)), T(A(b))) + .3, 0xb7a99d, 'piedra', 3.3, 2.5); caja(g, A(a), A(b), y - .02, y + .12, -.56, .06, 0x9d8f7e) }
    // Jardín sobre el muro, cancela y gradas.
    for (const [a, b] of tramos) { const y = tope(A((a + b) / 2)); quad([A(a), y - .06, -.4], [A(b), y - .06, -.4], [A(b), y - .06, q], [A(a), y - .06, q], 0x8a8a5c) }
    for (let k = 0; k < 7; k++) { const y = T(A(10.4)) + (tope(A(10.4)) - T(A(10.4))) * (k + 1) / 7; caja(g, A(9.6), A(11.2), T(A(10.4)) - .6, y, -.4 - k * .4 - .4, -.4 - k * .4, tinte(0xa89a86, 1 - .04 * (k % 2))) }
    for (const a of [.2, 3.2, 6.4, 9.5, 11.3, 14.4, 17.5]) { const y = tope(A(a)); caja(g, A(a) - .24, A(a) + .24, y, y + 1.75, -.5, .04, 0x8f7a67); caja(g, A(a) - .3, A(a) + .3, y + 1.7, y + 1.85, -.56, .1, 0xa1927f) }
    // Cuerpo de la casa y cubierta a cuatro aguas de calamina.
    cuerpo(g, A(1), W, H, H, q, D, verde, 0xd9d2c0)
    const m = (q + D) / 2, e = .5, R = H + 1.7, c = 0x8b8378, x0 = A(1) - e, x1 = W + 4.9
    quad([x0, H - .1, q + e], [x1, H - .1, q + e], [x1 - 3.6, R, m], [x0 + 3.6, R, m], c); quad([x1, H - .1, D - e], [x0, H - .1, D - e], [x0 + 3.6, R, m], [x1 - 3.6, R, m], tinte(c, .92))
    quad([x1, H - .1, q + e], [x1, H - .1, D - e], [x1 - 3.6, R, m], [x1 - 3.6, R, m], tinte(c, .96)); quad([x0, H - .1, D - e], [x0, H - .1, q + e], [x0 + 3.6, R, m], [x0 + 3.6, R, m], tinte(c, 1.05))
    caja(g, x0, x1, H - .24, H - .1, q + e - .06, q + e, 0x4f3a30)
    // Mirador de madera oscura.
    caja(g, A(13.2), A(15.6), Z + .5, Z + 3.9, q, q + 1.1, 0x5c4b3e); mata(g, false, A(12), Z, -2.2, 1.1, 2.6, 0x8d8468); mata(g, false, A(16.6), Z, -1.9, .9, 2.3, 0x9a907a); mata(g, false, A(5), tope(A(5)), -2.4, 1, 2.2, 0x55703a)
  } else {
    // Cerca de palos entre pilares.
    for (const [a, b] of tramos) { const y = tope(A((a + b) / 2)), n = round((b - a) * 4.4); for (let k = 1; k < n; k++) g.box(A(a + (b - a) * k / n), y + .72 + .08 * r(), -.24, .075, 1.35 + .2 * r(), .05, elige(r, [0x7c6c58, 0x8d7d67, 0x6b5c4b])); for (const h of [.35, 1.1]) g.box(A((a + b) / 2), y + h, -.29, A(b - a), .07, .05, 0x6b5c4b) }
    for (let k = 0; k < 7; k++) g.box(A(9.85) + k * .2, T(A(10.4)) + 1.1, -.25, .08, 2 + .1 * (k % 2), .05, 0x9c4a40)
    for (let k = 0; k < 7; k++) g.box(A(13.35) + k * A(2.1) / 6, Z + 2.2, q + 1.14, .05, 3.2, .04, 0x7a6857)
  }
  for (const a of [3, 6, 9.2, 11.6]) ventana(g, detalle, A(a), Z + 2, .95, 1.6, 0x5d6f5a, 'visillo', q + .05, 2)
}
// Costado de la casa verde sobre las gradas. La punta es el jardín, con su muro
// de piedra y su cerca; detrás, el testero blanco a juntas con tres ventanas y
// el tapial que sigue la escalera.
function costadoVerdeCn(g, detalle) {
  const { W } = g, T = terreno(g), p = 5.2, L = 14.3, Z = T(.78, -4.39) + 3.3, H = Z + 4.2, r = random(491), blanco = 0xe4decf, n = 5
  if (!detalle) {
    cuerpo(g, 0, L, Z, Z, 0, -4.5, 0x8d7a68, 0x8a8a5c); g.mosaico(L / 2, (T(0) - .6 + Z) / 2, .02, L, Z - T(0) + .6, 0xb7a99d, 'piedra', 3.3, 2.5)
    const e = g.plano(0, -4.5, 0, 0); e.mosaico(2.25, (T(0) - .6 + Z) / 2, .02, 4.5, Z - T(0) + .6, 0xb7a99d, 'piedra', 3.3, 2.5)
    caja(g, -.06, p, Z - .02, Z + .12, -4.5, .06, 0x9d8f7e)
    for (const [a, d] of [[.25, -.25], [.25, -4.2], [p - .3, -.25]]) { caja(g, a - .25, a + .25, Z, Z + 1.75, d - .25, d + .25, 0x8f7a67); caja(g, a - .3, a + .3, Z + 1.7, Z + 1.85, d - .3, d + .3, 0xa1927f) }
    cuerpo(g, p, L, max(H, T(L) + 3), max(H, T(L) + 3), -.05, -5, blanco); const v = g.plano(p, -5, p, -.05); pano(v, 0, 5, Z, H, 0x86b18c, .02); caja(g, p - .1, p + .22, Z, H, -.2, .06, 0x7aa782)
    caja(g, p, L, H - .3, H - .06, -.05, .45, 0x5b463a)
    for (let k = 0; k < n; k++) { const a = L + (W - L) * k / n, b = L + (W - L) * (k + 1) / n, y = T(b) + 2.4 + .35 * r(); cuerpo(g, a, b, y, y, 0, -.5, tinte(0xb79f83, .94 + .1 * r())) }
    mata(g, false, 2.4, Z, -2.3, 1.1, 2.2, 0x8d8468)
  } else {
    for (let k = 1; k < 20; k++) { const a = .3 + (p - .7) * k / 20; g.box(a, Z + .75 + .08 * r(), -.24, .08, 1.4 + .2 * r(), .05, elige(r, [0x7c6c58, 0x8d7d67, 0x6b5c4b])) }
    for (let k = 1; k < 17; k++) g.box(.24, Z + .75 + .08 * r(), -4.1 + 3.8 * k / 17, .05, 1.4 + .2 * r(), .08, elige(r, [0x7c6c58, 0x8d7d67, 0x6b5c4b]))
    for (const h of [.35, 1.1]) { g.box(p / 2, Z + h, -.29, p - .6, .07, .05, 0x6b5c4b); g.box(.29, Z + h, -2.2, .05, .07, 3.8, 0x6b5c4b) }
    for (let y = Z + .1; y < H - .4; y += .42) g.panel((p + L) / 2, y, -.035, L - p - .3, .025, 0xb8b1a1)
    for (let k = 0; k < 10; k++) { const a = L + .4 + (W - L - .8) * r(); remiendo(g, a, T(a) + .4 + 1.5 * r(), .3 + .5 * r(), .2 + .3 * r(), elige(r, [0xa58c70, 0xc7b094]), .015, k * 7) }
  }
  for (const a of [7.4, 9.9, 12.6]) ventana(g, detalle, a, max(Z + 1.95, T(a) + 1.7), .85, 1.75, 0x6b4b38, 'visillo', 0, 2)
}

// Bloques de departamentos rojos y blancos, escalonados cuesta arriba.
function bloque(g, detalle, x0, x1, d0, L, B, plantas) {
  // Cuerpo de x0 a x1 en la calle y L metros hacia el fondo, con su cara norte abalconada.
  const rojo = 0xa44d44, blanco = 0xe6e1d6, h = 2.75, H = B + plantas * h, n = g.plano(x1, d0, x1, d0 - L), calle = g.plano(x0, d0, x1, d0), b = x1 - x0
  const franjas = [[0, 3.2, blanco, 0], [3.2, 5.4, rojo, .7], [5.4, 9.4, 0xb8655a, -.9], [9.4, 11.8, rojo, .7], [11.8, L, blanco, 0]]
  if (!detalle) {
    cuerpo(g, x0, x1, H, H, d0, d0 - L, rojo, blanco)
    for (const [a, A, c, v] of franjas) { if (v > 0) { caja(n, a, A, B - 1, H + .3, 0, v, c) } else pano(n, a, A, B - 1, H, c, .02) }
    for (let k = 0; k < plantas; k++) { const y = B + k * h; caja(n, 5, 9.8, y - .12, y + .08, 0, 1.7, 0xe4dfd4); caja(n, 5, 7.5, y + .08, y + .95, 1.56, 1.7, blanco); caja(n, 5, 5.14, y + .08, y + .95, .5, 1.7, blanco); caja(calle, 0, b, y - .14, y + .04, 0, .06, blanco) }
    pano(calle, b * .38, b * .62, B - 1, H, blanco, .03); caja(g, x0 - .15, x1 + .15, H, H + .35, d0 - L, d0 + .1, 0xd9d3c6)
    // Cubiertas cruzadas de calamina gris.
    const m = (x0 + x1) / 2, c = 0x9fa6a8; g.quad([x0 - .3, H + .35, d0 + .3], [m, H + 1.6, d0 + .3], [m, H + 1.6, d0 - L], [x0 - .3, H + .35, d0 - L], c); g.quad([m, H + 1.6, d0 + .3], [x1 + .3, H + .35, d0 + .3], [x1 + .3, H + .35, d0 - L], [m, H + 1.6, d0 - L], tinte(c, .92))
    g.quad([x0, H + .3, d0 + .02], [x1, H + .3, d0 + .02], [m, H + 1.55, d0 + .02], [m, H + 1.55, d0 + .02], rojo)
  }
  for (let k = 0; k < plantas; k++) {
    const y = B + k * h + 1.35
    for (const a of [.2, .5, .8]) ventana(calle, detalle, b * a, y, 1.3, 1.15, 0xe9e6dc, 'cortina', .05, 2)
    ventana(n, detalle, 1.6, y, 1.6, 1.15, 0xe9e6dc, 'cortina', .05, 2); ventana(n, detalle, 13.4, y, 1.5, 1.15, 0xe9e6dc, 'cortina', .05, 2)
    ventana(n, detalle, 4.3, y, 1.6, 1.35, 0x7a3a34, 'cortina', .75, 2); ventana(n, detalle, 10.6, y, 1.6, 1.35, 0x7a3a34, 'cortina', .75, 2); ventana(n, detalle, 7.4, y - .1, 2.2, 1.9, 0x7a3a34, 'visillo', .05, 3)
    if (detalle) n.railing(8.65, B + k * h + .06, 1.62, 2.2, .85, 0xa44d44)
  }
}
function bloquesMontesCn(g, detalle) {
  const { W } = g, T = terreno(g), B = T(16)
  bloque(g, detalle, 7, 21, -.6, 15.5, T(20) + 1.2, 5); bloque(g, detalle, 8, 22, -18.5, 15.5, T(14, -20) + 1.4, 5)
  if (!detalle) {
    // Cochera y portada de hormigón junto a la casa verde; al otro lado, jardín en talud.
    const t = T(26); caja(g, 21.4, 28.6, t - 1.5, t + 2.8, -5.5, -.1, 0xd9d3c6); caja(g, 21.2, 28.8, t + 2.8, t + 3.25, -5.7, .7, 0xb0584e)
    cuerpo(g, 28.6, W, T(30) + 2.6, T(30) + 2.4, 0, -.3, 0xb4614f); cuerpo(g, 0, 7, T(3) + 1.6, T(3) + 1.4, 0, -.35, 0xb7afa1)
    for (const [a, d] of [[2, -3], [4.6, -2.2], [5.6, -5]]) mata(g, false, a, T(a, d) + .2, d, 1.2, 3.4, 0x55703a)
    g.panel(14, B + .3, -.55, 13.6, 1.8, 0xcfc8ba)
  }
  porton(g, detalle, 25.2, T(25.2) + .05, 3.2, 2.35, 0x8a6a4c); porton(g, detalle, 30.4, T(30.4) + .05, 1.9, 2.1, 0x9c4a40)
}

// Punta de la cuña: la cubre el muro de piedra de costadoVerdeCn.
const vacioCn = () => {}

export const bordeBallivian = { vacioCn, bajosBallCn, obrasBallCn, rosaBallCn, cercoBallCn, tapialMontesCn, torreMontesCn, casaVerdeCn, costadoVerdeCn, bloquesMontesCn }
