import { ventana } from '../carpinteria'
import { random } from '../path'
import { tinte } from '../piezasBolivarEste'
import { mata, remiendo } from '../fachadasMurguiaColegios'
import { caja, cantos, elige, pano, terreno } from './casas'

// Mirador de la Washington, acera sur: desde la calle se ven los tejados de abajo
// y la ciudad por encima de muretes y casas hundidas en la ladera. Medido en los
// panoramas de la propia calle. a crece de este a oeste; las alturas parten de la acera.
const { max, min, round } = Math
const salmon = 0xc08a73, junta = 0x9d6b58
const adobe = 0xa98b6c, piedra = 0x9c8765, cemento = 0xaaa296, oxido = [0x7a4c3c, 0x84584a, 0x744a3e, 0x8a6456, 0x8c6d60, 0x7f5a4e], cinc = [0xa3a19d, 0x8f8f8d, 0xb4b0aa, 0x7d6a62]

// Ladrillo salmón visto: el paño y, de cerca, sus hiladas.
function hiladas(l, detalle, x, y, b, h, d = .02) {
  if (!detalle) { l.panel(x, y, d, b, h, salmon); return }
  for (let k = 1, n = round(h / .24); k < n; k++) l.panel(x, y - h / 2 + k * h / n, d + .012, b, .022, junta)
  for (let k = 1, n = round(b / .5); k < n; k++) l.panel(x - b / 2 + k * b / n, y, d + .01, .016, h, 0xad7a66)
}
// Chapa ondulada a un agua: planchas de tono desigual entre dos aristas.
export function chapa(g, a0, a1, [d0, y0], [d1, y1], tonos, r, z0 = y0, z1 = y1) {
  const n = max(2, round((a1 - a0) / .85)), f = (i) => i / n, m = (p, q, t) => p + (q - p) * t
  for (let i = 0; i < n; i++) for (const [s, t] of [[0, .52], [.5, 1]]) {
    const P = (k, u) => [m(a0, a1, f(k)), m(m(y0, z0, f(k)), m(y1, z1, f(k)), u) + (s ? 0 : .012), m(d0, d1, u)]
    g.quad(P(i, s), P(i + 1, s), P(i + 1, t), P(i, t), tinte(elige(r, tonos), .92 + .16 * r()))
  }
}
// Cuerpo con el pie en el terreno y la coronación en y; e es el grueso hacia atrás.
export function cuerpo(g, a0, a1, y0, y1, d0, d1, c, l = tinte(c, .9)) {
  const T = terreno(g), b = min(T(a0, d0), T(a1, d0), T(a0, d1), T(a1, d1)) - .6, q = (p, u, s, t, k) => g.quad(p, u, s, t, k)
  q([a0, b, d0], [a1, b, d0], [a1, y1, d0], [a0, y0, d0], c); q([a1, b, d0], [a1, b, d1], [a1, y1, d1], [a1, y1, d0], l)
  q([a1, b, d1], [a0, b, d1], [a0, y0, d1], [a1, y1, d1], l); q([a0, b, d1], [a0, b, d0], [a0, y0, d0], [a0, y0, d1], l)
  q([a0, y0, d0], [a1, y1, d0], [a1, y1, d1], [a0, y0, d1], tinte(c, 1.06))
}

function miradorWashOe(g, detalle) {
  const { W } = g, s = W / 31, T = terreno(g), r = random(171), A = (a) => a * s
  // Murete por tramos: [a, alto] con la coronación desigual.
  const murete = (P, c, grueso = .42) => { for (let k = 1; k < P.length; k++) { const [a, h] = P[k - 1], [b, H] = P[k]; cuerpo(g, A(a), A(b), T(A(a)) + h, T(A(b)) + H, 0, -grueso, tinte(c, .93 + .12 * r())) } }
  const casa = [A(5.6), A(14.6)], Y0 = T(casa[0]) + 1.45, Y1 = T(casa[1]) + 1.75, D = -3.7
  if (!detalle) {
    // Pilar de la reja vecina, con sus medidores.
    cuerpo(g, 0, A(1.5), T(0) + 2.3, T(A(1.5)) + 2.2, 0, -.5, 0xa4937f); pano(g, A(.35), A(.8), T(A(.6)) + 1.2, T(A(.6)) + 1.75, 0x6f7370, .03); pano(g, A(.8), A(1.25), T(A(1)) + .45, T(A(1)) + 1, 0x7a7d78, .03)
    murete([[1.5, .75], [2.4, .5], [3.6, .42], [4.7, .5], [5.6, .95]], adobe)
    // Casa de piedra: la chapa cae hacia el patio.
    cuerpo(g, casa[0], casa[1], Y0 - .1, Y1 - .1, 0, -.45, piedra); cuerpo(g, casa[0], casa[0] + .4, Y0 - .5, Y0 - .5, -.4, D, piedra); cuerpo(g, casa[1] - .4, casa[1], Y1 - .5, Y1 - .5, -.4, D, piedra)
    chapa(g, casa[0] - .1, casa[1] + .1, [-.3, Y0 + .02], [D - .3, Y0 - 1.25], oxido, r, Y1 + .02, Y1 - 1.1)
    murete([[14.6, 1], [16, .8], [18, .72], [20.4, .6], [22.6, .66], [24.6, .85]], adobe)
    // Patio y tejados por debajo de la acera.
    for (const [a0, a1, d0, d1, y0, y1, c] of [[1.6, 5.4, -3.2, -7.4, -1.1, -2, cinc], [5.8, 11, -4.6, -9.4, -1.2, -2.3, cinc], [11.4, 15.6, -4.6, -9.6, -1.4, -2.2, [0x6f8f7e, 0x7d9a88, 0x65806f]], [15.2, 19.8, -.9, -5.6, -.35, -1.3, oxido], [20, 24.4, -.9, -6.4, -.3, -1.1, oxido], [16, 23.6, -7.2, -12.6, -2, -3.2, oxido], [2, 9.6, -10.4, -15.4, -3, -4, oxido]]) {
      const Z = min(T(A(a0)), T(A(a1)))
      cuerpo(g, A(a0) + .2, A(a1) - .2, Z + y1 - .15, Z + y1 - .15, d0 - .2, d1 + .2, elige(r, [adobe, 0x9f8163, 0xb39a7c]))
      chapa(g, A(a0), A(a1), [d0, Z + y0], [d1, Z + y1], c, r)
    }
    // Casita de cemento con pretil y chapa oxidada.
    const c0 = A(24.6), c1 = A(27.8), h = T(c1) + .95
    cuerpo(g, c0, c1, h, h, 0, -7.5, cemento); chapa(g, c0 - .1, c1 - .3, [.08, h + .06], [-7.6, h + .42], oxido, r); caja(g, c1 - .32, c1, h, h + .5, -7.5, .02, 0xb7b0a4)
    murete([[27.8, .16], [31, .16]], cemento, .25)
    return
  }
  // Mampostería a la vista; la coronación queda rota.
  for (let k = 0, n = 6; k < n; k++) { const a = casa[0] + (casa[1] - casa[0]) * k / n, b = casa[0] + (casa[1] - casa[0]) * (k + 1) / n, t = max(T(a), T(b)); cantos(g, r, a, b, min(T(a), T(b)) - .05, t + 1.42 + .05 * k, .012) }
  cantos(g, r, A(4.7), casa[0], T(A(5)) - .05, T(A(5)) + .6, .012)
  for (let a = 1.6; a < 24.5; a += .5 + .7 * r()) { if (a > 5.4 && a < 14.7) { if (r() < .6) caja(g, A(a), A(a) + .3 + .3 * r(), Y0 + (Y1 - Y0) * (a - 5.6) / 9 - .12, Y0 + (Y1 - Y0) * (a - 5.6) / 9 + .1 + .1 * r(), -.4, .02, elige(r, [0xa88f66, 0x8c7657, 0xb9a27c])) } else remiendo(g, A(a), T(A(a)) + .3, .4 + .5 * r(), .2 + .2 * r(), elige(r, [0x8d7258, 0xb99f80, 0x98806a]), .02, a * 5) }
  for (let k = 0; k < 9; k++) { const a = A(6 + 8 * r()); caja(g, a, a + .24, Y0 - .5 - r(), Y0 - .3, -1 - 2 * r(), -1.3 - 2 * r(), 0x9a8a72) }
  mata(g, false, A(3), T(A(3)) - .2, -1.2, .5, .7, 0x7a7a45); mata(g, false, A(15.2), T(A(15.2)) - .1, .12, .3, .45, 0x6f7c42)
}

// Edificio crema con esquinas y paños de ladrillo naranja, en la esquina de las
// gradas. Desde la calle asoman tres plantas; hacia abajo tiene cinco.
function edificioWashOe(g, detalle) {
  const { W, panel, quad } = g, s = W / 14, T = terreno(g), B = T(W / 2), H = B + 8.7, crema = 0xeadfc8, coping = 0xb8633f, F = -2.1, D = -16, A = (a) => a * s, marco = 0xf1eee6
  const y0 = min(T(0, D), T(W, D), T(0), T(W)) - .6, losa = 0x8f8b84
  const este = g.plano(0, D, 0, F), oeste = g.plano(W, F, W, D), L = F - D
  if (!detalle) {
    quad([0, y0, F], [A(6.3), y0, F], [A(6.3), H, F], [0, H, F], crema); quad([A(7.7), y0, F], [W, y0, F], [W, H + .3, F], [A(7.7), H + .3, F], crema)
    quad([A(6.3), y0, F - 1.3], [A(7.7), y0, F - 1.3], [A(7.7), H, F - 1.3], [A(6.3), H, F - 1.3], 0xcdb98f)
    quad([A(6.3), y0, F], [A(6.3), y0, F - 1.3], [A(6.3), H, F - 1.3], [A(6.3), H, F], 0xdccba6); quad([A(7.7), y0, F - 1.3], [A(7.7), y0, F], [A(7.7), H, F], [A(7.7), H, F - 1.3], 0xdccba6)
    quad([W, y0, F], [W, y0, D], [W, H, D], [W, H, F], 0xdfd2b8); quad([W, y0, D], [0, y0, D], [0, H, D], [W, H, D], 0xdfd2b8); quad([0, y0, D], [0, y0, F], [0, H, F], [0, H, D], 0xe4d8c0)
    quad([0, H - .1, F], [W, H - .1, F], [W, H - .1, D], [0, H - .1, D], losa)
    for (const [a0, a1, d0, d1] of [[0, 6.3, F, F - .22], [7.7, 14, F, F - .22], [0, .22, F, D], [13.78, 14, F, D], [0, 14, D + .22, D]]) caja(g, A(a0), A(a1), H - .1, H + .28, d0 + .03, d1, coping)
    // Ático con cubierta verde a dos aguas.
    const p0 = A(3.2), p1 = A(10.4), d0 = -7, d1 = -13, m = (d0 + d1) / 2, y = H + 1.9
    caja(g, p0, p1, H - .1, y, d0, d1, 0xcf8f5d)
    for (const [d, e] of [[d0 + .7, m], [d1 - .7, m]]) quad([p0 - .5, y - .1, d], [p1 + .5, y - .1, d], [p1 + .5, y + 1.7, e], [p0 - .5, y + 1.7, e], d > m ? 0x6f8f76 : 0x5f7d67)
    for (const a of [p0, p1]) quad([a, y, d0], [a, y, d1], [a, y + 1.6, m], [a, y + 1.6, m], 0xd9a878)
    caja(g, p0 + 1.4, p0 + 1.8, y + 1, y + 2.5, m + .2, m - .2, 0x4b4f4c); panel(p1 - 1.4, H + .95, d0 + .02, 1.1, 1, 0xffffff, 'cristal')
  }
  const f = g.plano(0, F, W, F)
  const lienzo = (x, y, b, h) => hiladas(f, detalle, x, y, b, h)
  // Tres plantas a la calle: ventanal y paño de ladrillo, simétricos.
  for (const y of [B + 1, B + 4.05, B + 7.05]) {
    lienzo(A(4.8), y + .05, 2, 2.3); lienzo(A(2.4), y - 1.15, 2.9, .42); lienzo(A(9.1), y + .05, 1.9, 2.3); lienzo(A(11.4), y - 1.15, 2.6, .42)
    ventana(f, detalle, A(2.4), y + .1, 2.7, 1.95, marco, 'visillo', .03, 3); ventana(f, detalle, A(11.4), y + .1, 2.4, 1.95, marco, 'visillo', .03, 3)
    if (!detalle) g.panel(A(7), y + .2, F - 1.27, 1, 1.9, 0xffffff, 'cristal')
    else f.panel(A(2.4), y + .28, .11, 1.25, .9, 0xb5714d), f.panel(A(2.4), y + .28, .115, 1.1, .76, 0xdfe3df, 'visillo')
  }
  if (!detalle) for (const a of [.32, .56, 13.6]) g.round(A(a), y0, H + .1, F + .07, .06, 0xc27556)
  // Costado de las gradas: x va del fondo a la calle.
  const x = (d) => L - d
  if (!detalle) {
    for (const d of [.25, L - .25]) este.panel(d, (y0 + H) / 2, .03, .24, H - y0, 0xbf6a48)
    // Cuerpo volado de ladrillo con tejadillos grises.
    const a = x(8.2), b = x(4)
    for (const [y, h] of [[B + 5.7, 2.2], [B + 2.4, 2.3], [B - .8, 2.2]]) {
      este.box((a + b) / 2, y, .45, b - a, h, .9, 0xc5714f); este.box((a + b) / 2, y - h / 2 - .28, .42, b - a, .55, .84, 0x8c8d80)
      for (const e of [a - .03, b + .03]) este.box(e, y, .45, .06, 1.7, .6, 0xc9d0d0)
    }
    este.quad([a - .3, B + 6.95, 1.3], [b + .3, B + 6.95, 1.3], [b + .3, B + 7.6, 0], [a - .3, B + 7.6, 0], 0x7d7a74)
    este.panel((x(8.8) + x(10.8)) / 2 - .1, B + 3.9, .03, 2.2, 2.3, 0xc5714f)
    este.panel(x(12.6), B + .3, .03, 2.4, 1.3, 0xc5714f); este.panel(x(12.6), B - 2.8, .03, 2.4, 1.3, 0xc5714f)
    for (const y of [B + 2.35, B - .75]) este.panel(L / 2, y, .025, L - .5, .06, 0x6b6257)
  }
  for (const d of [9, 10.7, 12.4]) ventana(este, detalle, x(d), B + 6.5, 1.1, .85, 0xd9d6cc, 'cristal', .03, 1)
  for (const k of [-.68, 0, .68]) ventana(este, detalle, x(9.9) + k, B + 3.95, .42, 2, marco, 'visillo', .04, 1)
  ventana(este, detalle, x(9.8), B + .6, 2, 1.9, marco, 'visillo', .03, 3); ventana(este, detalle, x(9.8), B - 2.6, 2, 1.7, marco, 'visillo', .03, 3)
  ventana(este, detalle, x(2.1), B + 6, .6, 2.1, marco, 'visillo', .03, 1); ventana(este, detalle, x(2.1), B + 2.8, .8, 1.9, marco, 'visillo', .03, 1)
  for (const y of [B + 5.2, B + 1.2, B - 1.7]) ventana(este, detalle, x(13.3), y, .45, .6, marco, 'cristal', .03, 1)
  for (let y = H - 1.6; y > T(W, D) + 1; y -= 3.05) for (const d of [3, 7, 11]) if (!detalle) oeste.panel(d, y, .03, 1.3, 1.2, 0xb9c2c6, 'cristal')
  // Verja: ladrillo por tramos a nivel, con pilares, y puerta de hierro verde.
  for (const [a, b, pilares] of [[0, 2.7, [.15, 2.55]], [2.7, 5.6, [5.45]], [5.6, 6.6, [6.45]], [8.1, 11, [8.25, 10.85]], [11, 14, [13.85]]]) {
    const t = max(T(A(a)), T(A(b))) + 1.3, z = min(T(A(a)), T(A(b))) - .4
    hiladas(g, detalle, A((a + b) / 2), (z + t) / 2, A(b - a), t - z, .012)
    if (detalle) continue
    caja(g, A(a), A(b), z, t, -.22, 0, salmon); caja(g, A(a), A(b), t, t + .1, -.28, .06, 0xc77f68)
    for (const e of pilares) caja(g, A(e) - .17, A(e) + .17, z, t + .42, -.3, .05, 0xc58a76)
    panel(A((a + b) / 2), min(T(A(a)), T(A(b))) + .1, .02, A(b - a), .5, 0x9b9a90)
  }
  const v = A(7.35), t = T(v)
  if (!detalle) { panel(v, t + 1.05, -.1, A(1.4), 2, 0x2c5b4b); return }
  for (let k = 0; k < 8; k++) panel(v - A(.62) + k * A(1.24) / 7, t + 1.1, -.06, .04, 2.1, 0x3b7a63)
  for (const y of [.2, 1.1, 2.05]) panel(v, t + y, -.05, A(1.4), .06, 0x3b7a63)
}

// Las dos orillas de las gradas que bajan a la Caro. Al este, la casita de cemento
// de la esquina y tapias bajas escalonadas; al oeste, el murete del edificio.
function bajadaWashOe(g, detalle) {
  const { W, panel } = g, s = W / 14, T = terreno(g), r = random(211), h = T(0) + .95
  if (!detalle) {
    cuerpo(g, 0, 5.2 * s, h, h - .1, 0, -.4, cemento); caja(g, -.05, 5.3 * s, h - .1, h + .06, -.5, .1, 0x948d82)
    for (const [a, b] of [[5.2, 8.4], [8.4, 11.2], [11.2, 14]]) { const y = T(a * s) + 1.35; cuerpo(g, a * s, b * s, y, y - .15, 0, -.35, elige(r, [0xb0a596, adobe, 0xa3917c])) }
    panel(2.9 * s, h - 1.25, .03, 1.5, .95, 0x4a4541); panel(2.9 * s, h - 1.25, .04, 1.36, .82, 0x8f9a9c, 'cristal')
    return
  }
  for (let k = 0; k < 7; k++) panel(2.9 * s - .6 + k * .2, h - 1.25, .07, .035, .84, 0x6f726f)
  for (let k = 0; k < 7; k++) remiendo(g, (.5 + 13 * r()) * s, T(W * k / 7) + .5 + .4 * r(), .5 + .8 * r(), .3 + .3 * r(), elige(r, [0x958c80, 0xb8ae9f]), .02, k * 9)
}
function gradasWashOe(g, detalle) {
  const { W, quad } = g, T = terreno(g), n = round(W / 3)
  if (detalle) return
  for (let k = 0; k < n; k++) {
    const a = W * k / n, b = W * (k + 1) / n, y = T(a) + .95, Y = T(b) + .95
    cuerpo(g, a, b, y, Y, 0, -.22, salmon); quad([a, y + .08, .05], [b, Y + .08, .05], [b, Y + .08, -.28], [a, y + .08, -.28], 0xc77f68); quad([a, y - .04, .05], [b, Y - .04, .05], [b, Y + .08, .05], [a, y + .08, .05], 0xb8725c)
    caja(g, b - .3, b, T(b) - .4, Y + .3, -.3, .05, 0xc58a76)
  }
}

export const mirador = { bajadaWashOe, edificioWashOe, gradasWashOe, miradorWashOe }
