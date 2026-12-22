import { ventana } from '../carpinteria'
import { random } from '../path'
import { tinte } from '../piezasBolivarEste'
import { remiendo } from '../fachadasMurguiaColegios'
import { ladrillo } from './bordeBallivian'
import { caja, elige, pano, porton, puerta, terreno } from './casas'
import { cuerpo } from './mirador'

// Final de Washington al norte de la avenida Panorámica, acera oeste: once
// casas de adobe y ladrillo medidas sobre la ortofoto de los panoramas. No se
// pisa. a crece de izquierda (sur) a derecha mirando la fachada.
const hormigon = 0xa69f94, adobe = 0x9d7f67, pardo = 0x96806c, crema = 0xcfc1a9, rosa = 0xdb9a85, blanco = 0xe8e4da, azul = 0x4d6f86
const manchas = (g, r, a0, a1, y0, y1, n, tonos, k = 1) => { for (let i = 0; i < n; i++) remiendo(g, a0 + .4 + (a1 - a0 - .8) * r(), y0 + (y1 - y0) * r(), (.2 + .45 * r()) * k, (.12 + .25 * r()) * k, tinte(elige(r, tonos), 1), .014, i * 7) }
// Muro de ladrillo visto con su cuerpo detrás.
const obra = (g, a0, a1, B, H, D, d = 0) => { cuerpo(g, a0, a1, B + H, B + H - .3, d, -D, 0xa07a63, 0x9c8a78); ladrillo(g, a0, a1, B - .6, B + H, d + .02, 0xb3c4b8) }
// Celosía de bloques: huecos oscuros en damero.
const celosia = (g, a0, a1, y0, y1) => { const n = Math.round((a1 - a0) / .3), m = Math.round((y1 - y0) / .3); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2) g.panel(a0 + (i + .5) * (a1 - a0) / n, y0 + (j + .5) * (y1 - y0) / m, .035, .2, .22, 0x3b2f29) }
const cornisa = (g, a0, a1, y, h, v, c) => caja(g, a0, a1, y, y + h, 0, v, c)

// Casa crema y parda, prolongada hasta cerrar la esquina, y obra de tres plantas.
function washCremaCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(701), B = T(5), C = T(12), m = 10.4
  if (!detalle) {
    cuerpo(g, -3.4, m, B + 7.8, B + 7.2, 0, -9, crema, 0x8f7c69); pano(g, -3.4, m, B - 1, B + 3.35, pardo, .02); cornisa(g, -3.4, m, B + 7.7, .16, .12, 0x8d7763)
    obra(g, m, W, C, 8.7, 9); caja(g, m, W, C + 2.65, C + 2.85, 0, .05, hormigon); caja(g, m, W, C + 6.3, C + 6.5, 0, .05, hormigon)
    g.mosaico(m + .2, C + 1.2, .05, .5, 2.6, 0xb3a393, 'piedra', 1.4, 1.2); pano(g, m + .9, W - .7, C + 4.6, C + 5.6, 0x8b6a55, .03)
    for (let k = 0; k < 3; k++) caja(g, 4.1, 5.5, B - .5, B + .55 - k * .18, 0, .35 + k * .3, 0x9b9184)
  } else { manchas(g, r, -3, m, B + 3.6, B + 7.4, 16, [0xbbaa90, 0xdccfb9, 0xa8967e]); manchas(g, r, -3, m, B + .3, B + 3, 12, [0x877260, 0xa3907b]); celosia(g, m + .5, W - .3, C + 6.9, C + 8.3) }
  for (const [a, w] of [[-1.6, 1.8], [1.4, 1.9], [5, 2.5], [8.1, 2.6]]) ventana(g, detalle, a, B + 5.25, w, 1, 0x6a5747, 'cortina', .03, w > 2 ? 4 : 3)
  puerta(g, detalle, 4.8, B + .55, 1, 2.2, 0x7b8584); if (!detalle) pano(g, 6.95, 9.05, B + 1.45, B + 3, blanco, .03)
  if (!detalle) g.panel(8, B + 2.22, .05, 1.85, 1.35, 0x8f8a80, 'cortinaMetal'); porton(g, detalle, 12.1, C + .02, 3, 2.5, 0x7f3331)
}

// Obra, casa de los anuncios de cerveza, casa parda y arranque de la rosada.
function washHuariCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(709), A = T(2), B = T(8), C = T(15), D = T(21), rojo = 0xb23a3c, cal = 0xe3ddd0
  if (!detalle) {
    obra(g, 0, 4.2, A, 8.6, 9); for (const [a, b] of [[.3, 1.9], [2.5, 4]]) pano(g, a, b, A + 4.1, A + 5.4, 0x8b6a55, .03)
    for (let k = 0; k < 5; k++) g.mosaico(4 - .2 * (k % 2), A + .4 + k * .55, .05, .55 + .3 * (k % 2), .5, 0xb3a393, 'piedra', 1.2, 1.1)
    cuerpo(g, 4.2, 12, B + 8.6, B + 8.1, 0, -9, adobe, 0x8f7c69); cornisa(g, 4.2, 12, B + 8.5, .14, .12, 0x7f6552)
    // Anuncios pintados sobre la cal.
    pano(g, 6.1, 9.2, B + .5, B + 2.75, cal, .02); pano(g, 6.1, 11.9, B + 2.85, B + 4.95, 0x3c3431, .02); pano(g, 6.25, 11.75, B + 3, B + 4.8, cal, .03)
    pano(g, 6.15, 9.15, B + 1.72, B + 2.68, rojo, .03); pano(g, 4.6, 6.05, B + 2.9, B + 3.75, 0x7fb5b2, .03); g.round(11.6, B + 1.5, B + 1.53, .02, .01, rojo)
    for (const [x, q] of [[.62, rojo], [.5, 0x5d8f96]]) for (let k = 0; k < 6; k++) { const t = k * Math.PI / 6, u = (k + 1) * Math.PI / 6; g.quad([11.35, B + 1.9 - x * Math.cos(t), .03 + (.62 - x)], [11.35 + x * Math.sin(t), B + 1.9 - x * Math.cos(t), .03 + (.62 - x)], [11.35 + x * Math.sin(u), B + 1.9 - x * Math.cos(u), .03 + (.62 - x)], [11.35, B + 1.9 - x * Math.cos(u), .03 + (.62 - x)], q); g.quad([11.35 - x * Math.sin(t), B + 1.9 - x * Math.cos(t), .03 + (.62 - x)], [11.35, B + 1.9 - x * Math.cos(t), .03 + (.62 - x)], [11.35, B + 1.9 - x * Math.cos(u), .03 + (.62 - x)], [11.35 - x * Math.sin(u), B + 1.9 - x * Math.cos(u), .03 + (.62 - x)], q) }
    cuerpo(g, 12, 18, C + 8.1, C + 7.6, 0, -9, pardo, 0x8f7c69); cornisa(g, 12, 18, C + 8, .14, .12, 0x7f6b58)
    for (const a of [13.3, 16.2]) pano(g, a - .85, a + .85, C + 4.35, C + 5.85, blanco, .02)
    rosado(g, 18, W, D); caja(g, 18, 20.2, D - .6, D + .75, 0, .9, 0xa39888); for (let k = 0; k < 3; k++) caja(g, 20.2 + k * .35, 20.55 + k * .35, D - .6, D + .55 - k * .2, 0, .9, 0x9a8f80)
  } else {
    celosia(g, .3, 1.9, A + 7, A + 8.2); celosia(g, 2.5, 3.9, A + 7, A + 8.2); manchas(g, r, 4.4, 12, B + 5.1, B + 8.3, 14, [0x947660, 0xa88a72, 0x8e715b]); manchas(g, r, 12, 18, C + .4, C + 7.7, 18, [0x8e7a66, 0xa18b77, 0xa99480])
    g.label('HUARI', 9, B + 4.22, .045, 3.7, 1, rojo); g.label('Pureza de origen', 9, B + 3.4, .045, 3.2, .46, 0x6f7a80); g.label('PACEÑA', 7.65, B + 2.25, .045, 2.7, .66, cal); g.label('CERVEZA', 7.65, B + 1.45, .035, 2.2, .3, rojo)
    molduras(g, 18, W, D)
  }
  puerta(g, detalle, 5.5, B + .2, 1, 2.45, azul); puerta(g, detalle, 9.95, B + .1, 1.35, 2.4, azul)
  for (const a of [7.4, 11.1]) ventana(g, detalle, a, B + 5.6, 1.45, .95, 0x554438, 'visillo', .03, 3)
  for (const a of [13.3, 16.2]) ventana(g, detalle, a, C + 5.1, 1.4, 1.2, 0x5b4838, a < 15 ? 'visillo' : 'cortina', .03, 3)
  puerta(g, detalle, 12.6, C + .05, .85, 2, 0x5b2f28); ventana(g, detalle, 14.3, C + 1.45, .85, 1.3, blanco, 'cortina', .03, 2); puerta(g, detalle, 16.2, C + .05, 1.4, 2.25, 0x5d4030)
  puerta(g, detalle, 18.8, D + .75, .95, 2.35, 0x6b4a36); ventana(g, detalle, 21.2, D + 3.2, 1.5, 1.2, blanco, 'visillo', .03, 3); ventana(g, detalle, 21.7, D + 6.4, 1.75, 1.2, blanco, 'cortina', .03, 3); puerta(g, detalle, 23.1, D + .8, .85, 2.3, 0x6b4a36)
}
// Casa rosada: zócalo de piedra laja, dos plantas y azotea con balaustres.
function rosado(g, a0, a1, B) {
  cuerpo(g, a0, a1, B + 7.8, B + 7.6, 0, -9, rosa, 0x9c8a78); g.mosaico((a0 + a1) / 2, B + .85, .03, a1 - a0, 3, 0xd6d1ca, 'piedra', .9, .7)
  for (const y of [4.45, 7.55]) caja(g, a0, a1, B + y, B + y + .26, 0, .09, 0xb9b2aa)
}
const molduras = (g, a0, a1, B) => { for (const y of [4.5, 4.66, 7.6, 7.76]) g.panel((a0 + a1) / 2, B + y, .1, a1 - a0, .04, 0x8d8680) }

function washRosaCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(719), A = T(2), B = T(6.8), C = T(10.8), D = T(16.5), E = T(23.5), gris = 0xa3937e
  if (!detalle) {
    rosado(g, 0, 4, A); for (let k = 0; k < 5; k++) g.round(.25 + k * .34, A + 7.85, A + 8.6, -.1, .09, 0xe2ddd2); caja(g, 0, 1.9, A + 8.6, A + 8.72, -.25, .05, 0xe2ddd2); caja(g, 2, 4, A + 7.8, A + 9.4, -4, -.1, 0xa07a63); ladrillo(g, 2, 4, A + 7.8, A + 9.4, -.08, 0xb9c4b6)
    // Ladrillo con marquesina de hormigón y planta alta volada, toda de vidrio.
    obra(g, 4, 9.6, B, 5.6, 9); caja(g, 3.9, 9.7, B + 5.5, B + 6, -2, .95, hormigon); caja(g, 4, 9.6, B + 5.9, B + 10.4, -9, .8, 0xa07a63); ladrillo(g, 4, 9.6, B + 6, B + 7.4, .82, 0xb9c4b6)
    for (const a of [5, 7.1, 8.9]) pano(g, a - .85, a + .85, B + 4.45, B + 5.2, a > 6 && a < 8 ? 0x6b675f : 0x8d8878, .03)
    // Casita de ladrillo, adobe descarnado y casa parda.
    obra(g, 9.6, 12, C, 5.9, 8); caja(g, 9.6, 12, C + 5.2, C + 5.6, 0, .08, hormigon); pano(g, 9.75, 11.85, C + 2.5, C + 4.2, 0xdedbd2, .03)
    cuerpo(g, 12, 21, D + 5.8, D + 5.2, 0, -8, 0xa5866c, 0x8f7c69); for (const y of [4.35, 5.6]) caja(g, 12, 21, D + y, D + y + .16, 0, .1, 0xb39479)
    for (const a of [14.9, 18.6]) { pano(g, a - .75, a + .75, D - .5, D + 3.6, 0x94765f, .025); caja(g, a - .9, a + .9, D + 3.6, D + 3.8, 0, .12, 0xb39479) }
    parda(g, 21, W + .05, E, gris)
    // Bloque de ladrillo detrás, con la estructura vista.
    const t = g.plano(19.5, -5.2, 28.7, -5.8), n = g.plano(28.7, -5.8, 28.2, -14.8), s = g.plano(19, -14.2, 19.5, -5.2), Y = E
    g.box(24, Y + 9.5, -10, 8.9, 14.6, 8.4, 0xa07a63); g.box(21.7, Y + 18.1, -10, 4.4, 2.8, 8.4, 0xa07a63)
    for (const [l, L] of [[t, 9.2], [n, 9], [s, 9]]) { ladrillo(l, 0, l === t ? 4.6 : L, Y + 2.5, Y + (l === n ? 16.8 : 19.5), .02, 0xc2c8ba); if (l === t) ladrillo(l, 4.6, 9.2, Y + 2.5, Y + 16.8, .02, 0xc2c8ba); for (const y of [5.4, 8.3, 11.2, 14.1, 16.7]) pano(l, 0, L, Y + y, Y + y + .3, hormigon, .04) }
  } else {
    molduras(g, 0, 4, A); manchas(g, r, 12, 21, D + .3, D + 5.4, 34, [0x98795f, 0xb39479, 0xad8f76, 0xbba087, 0x927460], 1.5); manchas(g, r, 21, W, E + .3, E + 3, 5, [0xb3a48f, 0x94846f])
    for (let k = 0; k < 9; k++) g.panel(12.6 + k * .95, D + 5.05 + .1 * r(), .015, .5, .06, 0x8f6b55)
  }
  const t = g.plano(19.5, -5.2, 28.7, -5.8)
  for (let k = 0; k < 5; k++) for (const a of [1.3, 3.5, 6, 8.2]) if (k < 4 || a < 4) ventana(t, detalle, a, E + 4.2 + k * 2.9, 1.35, 1.25, blanco, 'cristal', .04, 1)
  ventana(g, detalle, 1.4, A + 6.1, 1.9, 1.15, blanco, 'cortina', .03, 3); ventana(g, detalle, 1.3, A + 3.1, 1.5, 1.15, blanco, 'visillo', .03, 3)
  puerta(g, detalle, 4.8, B + .1, .95, 2.4, 0x6d4d37); for (const a of [5.4, 7.2, 8.8]) ventana(g, detalle, a, B + 8.7, 1.6, 2, 0x4d443c, 'cristal', .84, 2)
  ventana(g, detalle, 10.8, C + 3.35, 1.8, 1.35, 0x7b4a31, 'cortina', .05, 3); puerta(g, detalle, 9.1, C + .1, .7, 2.5, 0x4a7263)
  for (const a of [14.9, 18.6]) ventana(g, detalle, a, D + 3, .95, .75, 0x6a4a36, 'visillo', .04, 2)
  puerta(g, detalle, 20.4, D + .3, .75, 2.1, 0x93918b); ventana(g, detalle, 23.4, E + 5, 1.4, .85, 0x6a4a36, 'visillo', .03, 2); ventana(g, detalle, 24.1, E + 2.9, 1, .9, 0x6a4a36, 'visillo', .06, 2)
}
function parda(g, a0, a1, B, c) {
  cuerpo(g, a0, a1, B + 5.9, B + 5.4, 0, -8, c, 0x8f7c69); caja(g, a0, a1, B + 5.7, B + 5.88, 0, .12, tinte(c, .85)); caja(g, a0, a1, B + 4.05, B + 4.15, 0, .05, tinte(c, 1.08))
}
function washGrisCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(727), B = T(3.5), c = 0xa3937e
  if (!detalle) { parda(g, -.05, W, B, c); pano(g, 3.05 - .72, 3.05 + .72, B - .3, B + 3.3, tinte(c, 1.1), .03); caja(g, 2.2, 3.9, B + 3.3, B + 3.5, 0, .14, tinte(c, 1.12)); caja(g, -.05, W, B - .8, B + .12, 0, .9, 0x9a8f80); cuerpo(g, W, W + 2.2, B + 2.6, B + 2.6, -.4, -.8, adobe) } else manchas(g, r, 0, W, B + .5, B + 3.6, 9, [0xb3a48f, 0x94846f, 0xbfb29e])
  puerta(g, detalle, 3.05, B + .15, .9, 2.35, 0x7d8890); ventana(g, detalle, 2.7, B + 5, 1.2, .8, 0x6a4a36, 'visillo', .03, 2)
}

export const bordeWashington = { washCremaCn, washHuariCn, washRosaCn, washGrisCn }
