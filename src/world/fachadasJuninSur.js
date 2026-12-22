import { volumen } from './colegiosPiezas'
import { tinte } from './mierPetotPiezas'
import { caja } from './piezasBolivarEste'
import { afiche, casaJunM, eje } from './piezasJuninMercado'

// Junín, acera sur entre Camacho y Washington. Panorámicas de agosto de 2015
// rectificadas sobre la acera (ver fuentes-centro.md). S(s) pasa los metros
// medidos en la calle al alzado.
const cal = 0xeceae3, chapaGris = 0xb4b6b2

// Alero corto de calamina ondulada sobre una puerta.
function alerillo(g, detalle, a0, a1, y, c = chapaGris, sale = .75) {
  if (!detalle) {
    g.quad([a0, y, sale], [a1, y, sale], [a1, y + .22, .02], [a0, y + .22, .02], c)
    g.quad([a1, y - .02, sale], [a0, y - .02, sale], [a0, y + .2, .02], [a1, y + .2, .02], tinte(c, .6))
  } else for (let a = a0 + .06; a < a1; a += .16) g.quad([a, y + .01, sale + .005], [a + .06, y + .01, sale + .005], [a + .06, y + .235, .03], [a, y + .235, .03], tinte(c, .78))
}

// Casas bajas de cornisa de dentículos: la blanca de las tiendas y la verde.
// p.cornisa da los tonos [fondo, moldura]; p.dados, los pedestales del pretil.
function denticulosJunS(g, detalle) {
  const { W, H, p, box, panel, r } = g, S = eje(g), [fondo, moldura] = p.cornisa
  casaJunM(g, detalle)
  if (!detalle) {
    panel(W / 2, 3.17, .012, W, .46, fondo)
    for (const [y, h, d] of [[2.92, .1, .14], [3.44, .08, .2], [3.55, .09, .27], [3.67, .1, .32]]) box(W / 2, y, d / 2, W, h, d, moldura)
    for (let a = .22; a < W - .1; a += .47) box(a, 3.2, .08, .24, .38, .16, tinte(moldura, .93 + r() * .08))
    box(W / 2, H + .03, -.08, W, .1, .34, tinte(moldura, .96))
    for (const s of p.dados || []) { box(S(s), H - .3, .03, .85, .95, .16, p.color); box(S(s), H + .2, 0, 1.05, .13, .34, moldura) }
    if (p.ladrillo) {
      // Pretil recrecido con ladrillo hueco sin revocar.
      const [s0, s1] = p.ladrillo; caja(g, S(s0), S(s1), H + .08, H + .56, -.3, -.02, 0xc79a86)
    }
  } else if (p.ladrillo) {
    const [a0, a1] = p.ladrillo.map(S)
    for (let k = 0; k < 4; k++) { panel((a0 + a1) / 2, H + .1 + k * .13, -.014, a1 - a0, .016, 0xe0d3c6); for (let a = a0 + (k % 2) * .16; a < a1; a += .33) panel(a, H + .16 + k * .13, -.013, .014, .12, 0xe0d3c6) }
    for (let k = 0; k < 16; k++) panel(a0 + .2 + r() * (a1 - a0 - .4), H + .17 + Math.floor(r() * 3) * .13, -.0135, .3, .11, tinte(0xb9614a, .9 + r() * .3))
  }
  for (const [s, b, y] of p.alerillos || []) alerillo(g, detalle, S(s) - b / 2, S(s) + b / 2, y)
  if (p.pension) {
    // Valla en ángulo de la pensión, sobre dos ménsulas.
    const a = S(p.pension), V = 1.05, y0 = 3.95, y1 = 4.75
    for (const [u, v] of [[a - 1.55, a], [a, a + 1.35]]) {
      const izq = u < a, q = izq ? g.plano(u, .12, v, V) : g.plano(u, V, v, .12)
      if (!detalle) { q.box(q.W / 2, (y0 + y1) / 2, -.03, q.W, y1 - y0, .06, 0x1f6a3a); q.panel(q.W / 2, y0 + .12, .006, q.W, .2, 0x2f8a44); continue }
      const m = q.W / 2
      q.label('PENSIÓN', m, y1 - .15, .012, q.W * .55, .2, 0xd9402f); q.label('NARUTITO de WIL-PAL', m, y1 - .34, .012, q.W * .84, .15, 0xf2f2ee)
      q.label('Almuerzo y Cena', m, y1 - .5, .012, q.W * .66, .11, 0xe8b0b0); q.label('Platos extras y platos en gral.', m, y1 - .64, .012, q.W * .7, .08, 0xe6e6b4)
      for (const s of [-1, 1]) q.ring(m + s * q.W * .43, y1 - .42, .014, 0, 0, .09, 0xe9ded0, 12)
    }
    if (!detalle) for (const s of [-1, 1]) box(a + s * .8, y0 - .06, .3, .05, .05, .6, 0x6d6a64)
  }
}

const carteles = [0x3a3f6a, 0xa0507a].map((c) => [['o', .3, .62, .2, 0, 0x6a4a3c], ['p', .3, .26, .4, .34, 0x23242c], ['p', .72, .7, .4, .14, c], ['p', .72, .42, .4, .1, 0x8a8a90]])
// Solar derruido tras una valla de calaminas oxidadas llena de carteles.
function solarCalaminasJunS(g, detalle) {
  const { W, box, quad, panel, r } = g, oxido = 0xa07a68, muro = 0xd9d4c8
  if (!detalle) {
    volumen(g, 0, .42, 0, -5, 0, 3.55, muro); volumen(g, .42, .9, -1.2, -3.4, 0, 3.2, 0xcfc3ae)
    for (let a = .9; a < W; a += .7) volumen(g, a, Math.min(W, a + .72), -11, -11.4, 0, 1.7 + r() * 1.2, tinte(0xb9a184, .9 + r() * .18))
    box(W / 2 + .1, 3.5, -.12, W, .1, .1, 0xb08a60); g.line(.35, 3.3, .3, 4.5, -.1, .07, 0x9a4a38)
    volumen(g, .42, W - .35, .02, -.04, .05, 2.6, oxido)
    // Chapas de distinto óxido, clavadas a tope.
    for (let a = .42, k = 0; a < W - .4; k++) { const b = Math.min(.82, W - .35 - a); panel(a + b / 2, 1.32 + (k % 3) * .02, .03, b - .02, 2.5, tinte([0xa9806c, 0xc0aba2, 0x94685a, 0xb79a8c][k % 4], .95 + r() * .1)); a += b }
    // Machón roto de la casa vecina.
    for (let k = 0; k < 7; k++) box(W - .2 - r() * .14, .3 + k * .55, -.25, .42 + r() * .16, .56, .5, tinte(0xcfc5b2, .88 + r() * .14))
    for (const y of [1.2, 2.55]) box(W - .22, y, .03, .55, .1, .06, 0x8a765c)
  } else {
    for (let a = .46; a < W - .36; a += .11) panel(a, 1.32, .036, .035, 2.5, 0x7a564a)
    for (let k = 0; k < 46; k++) { const a = .5 + r() * (W - 1.1), y = .3 + r() * 1.2; quad([a, y, .042], [a + .05 + r() * .12, y + .04, .042], [a + .1, y + .22 + r() * .2, .042], [a - .02, y + .2, .042], tinte(0xe4ddd8, .85 + r() * .15)) }
    // Tres filas de carteles políticos y de grupos: retratos sin nombre legible.
    for (let f = 0; f < 3; f++) for (let a = .56, k = 0; a < W - .8; a += .335, k++) {
      const y = 1.72 + f * .28 + (a > W / 2 ? .05 : 0), rosa = a < W / 2
      for (const capa of [false, true]) afiche(g, capa, a, a + .32, y, y + .265, rosa ? 0xe2cdd8 : 0xd3d6e0, carteles[+rosa], .046 + (k % 2) * .002)
    }
  }
}

// Sede blanca de pretil escalonado, molduras de tres listones, ménsulas de
// flores secas, pilastra celeste y bandera sobre la puerta.
function sedeBanderaJunS(g, detalle) {
  const { W, H, box, panel, round, r } = g, S = eje(g), celeste = 0x9fb4c0, verdoso = 0xa9b3b0
  const a = S(38.95), b = S(40.45), c = S(44.3)
  casaJunM(g, detalle)
  if (!detalle) {
    // Tres cuerpos avanzados; el de la puerta queda más bajo.
    for (const [x0, x1] of [[0, a], [b, W]]) { caja(g, x0, x1, 2.74, H, 0, .12, cal); box((x0 + x1) / 2, H + .05, .02, x1 - x0 + .08, .11, .42, 0xd3d5d1); panel((x0 + x1) / 2, 2.78, .135, x1 - x0, .11, celeste) }
    box((a + b) / 2, H - .32, -.02, b - a, .09, .32, 0xc3c6c2); caja(g, a, b, H - .28, H + .02, -.3, -.2, 0xe2e0d8)
    round(a - .04, .1, H - .02, .1, .12, 0xe4e2da, .12, 8)
    box((a + b) / 2, 2.85, .32, b - a + .3, .13, .5, 0xd6dad8)
    for (const x of [S(39.12), S(40.1)]) box(x, 1.4, .06, .12, 2.7, .1, 0x7f9fb8)
    // Pilastra acanalada que remata sobre el pretil.
    box(c, (2.55 + H + .2) / 2, .2, .42, H - 2.3, .16, celeste); box(c, 2.5, .21, .36, .14, .2, 0x8aa3b2)
    for (const [s, u] of [[36.2, 1], [42.4, 1], [46.2, 1]]) for (const [y, l, q] of [[3.98, 1.5, -.1], [3.74, 2.3, 0], [3.5, 1.7, -.15]]) box(S(s) + q * u, y, .16, s < 40 ? l : l + .5, .075, .1, verdoso)
    for (const s of [41.35, 43.5]) box(S(s), 1.4, .15, .11, 2.7, .06, 0x86a0b2)
    for (const s of [44.95, 47.65, 34.98, 37.1]) box(S(s), 2.05, .15, .09, 1.55, .06, celeste)
  } else {
    for (const x of [c - .12, c + .12]) panel(x, (2.6 + H) / 2, .285, .03, H - 2.6, 0x7f95a3)
    // Asta y tricolor recogida; ramos secos bajo las molduras.
    g.line(S(39.75), 2.95, S(39.7), 6.6, .4, .05, 0xb08a5a)
    for (const [y, h, col] of [[5.95, .5, 0x1e7d4b], [6.35, .38, 0xf2c230], [6.65, .3, 0xc22b32], [5.5, .5, 0xc9a030], [5.1, .34, 0x1e7d4b]]) g.quad([S(39.7) - .1, y - h / 2, .42], [S(39.7) + .1, y - h / 2 + .05, .47], [S(39.7) + .08, y + h / 2, .47], [S(39.7) - .06, y + h / 2, .42], col)
    for (const s of [36.35, 43.05]) for (let k = 0; k < 18; k++) { const t = r() * Math.PI * 2, l = .1 + r() * .26; g.line(S(s), 3.42, S(s) + Math.cos(t) * l, 3.3 + Math.sin(t) * l * .9, .2, .025, [0xb98f4a, 0x8a6a3a, 0xd0ab63][k % 3]) }
  }
}

// Casa rosada: pretil alto de paneles con el revoque caído sobre un bajo de
// puertas granates y zócalo de sillarejo.
function pretilRosaJunS(g, detalle) {
  const { W, H, box, panel, quad, r } = g, rosa = 0xc2958e, y0 = 4.15
  casaJunM(g, detalle)
  if (!detalle) {
    caja(g, 0, W, y0, H, 0, .34, 0xd9d0c2); box(W / 2, y0, .24, W + .04, .14, .5, 0xe6e2d8); box(W / 2, H + .05, .12, W + .06, .12, .56, 0xf0eee8)
    const n = 11, q = W / n
    for (let k = 0; k < n; k++) for (const [a, b] of [[y0 + .1, y0 + .74], [y0 + .8, H - .08]]) panel(q * (k + .5), (a + b) / 2, .35, q - .07, b - a, tinte(rosa, .96 + r() * .08))
    for (const a of [.05, W - .05]) box(a, (y0 + H) / 2, .19, .12, H - y0, .4, 0xefece4)
  } else {
    for (let k = 0; k < 30; k++) { const a = .1 + r() * (W - .9), y = H - .14 - r() * .34; quad([a, y - .18, .358], [a + .35 + r() * .3, y - .1 - r() * .2, .358], [a + .4, y + .06, .358], [a + .05, y + .08, .358], tinte(0xc2b39c, .88 + r() * .16)) }
    // Rosa deslavado que sube del zócalo.
    for (let k = 0; k < 26; k++) { const a = .1 + r() * (W - .8), y = 1.0 + r() * r() * 1.3; quad([a, y, .012], [a + .5, y + .05, .012], [a + .42, y + .34, .012], [a + .06, y + .3, .012], tinte(0xdca6a0, .95 + r() * .1)) }
  }
}

export const fachadasJuninSur = { denticulosJunS, solarCalaminasJunS, sedeBanderaJunS, pretilRosaJunS }
