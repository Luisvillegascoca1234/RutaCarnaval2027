import { garabato } from './potosiNorteCasas'
import { volumen, cuatroAguas, suelo } from './colegiosPiezas'
import { lados, tinte, pano, caja, vano, hoja, marquesina } from './piezasBolivarEste'
import { vidriera, cierro, ventanas } from './fachadasSucreColegios'

// Murguía entre Linares y Petot, frente al parque Postel: tapias de adobe y
// chalés al norte, muros de jardín al sur. Al final, las bocacalles de
// Petot, Camacho y Linares y el edificio naranja del parque. Panorámicas de agosto de 2015
// (ver fuentes-centro.md). `a` va de izquierda a derecha mirando desde la
// calle y d es positivo hacia ella.
const teja = 0xb06d55, adobe = 0xa98c6d, cemento = 0x9b968c, blanco = 0xf0ede4, verde = 0x1f5a40
const azar = (k) => ((Math.sin(k * 78.233) * 43758.5453) % 1 + 1) % 1

// Mampostería de junta blanca: hiladas regulares con las llagas trabadas.
export function juntas({ panel }, a0, a1, y0, y1, d, b = .36, h = .24, c = 0xe9e4d8) {
  const n = Math.max(1, Math.round((y1 - y0) / h)), m = Math.max(1, Math.round((a1 - a0) / b)), bh = (y1 - y0) / n, ba = (a1 - a0) / m
  for (let j = 0; j <= n; j++) panel((a0 + a1) / 2, y0 + j * bh, d, a1 - a0, .032, c)
  for (let j = 0; j < n; j++) for (let k = 0; k <= m; k++) { const x = a0 + (k + (j % 2 ? .5 : 0)) * ba; if (x <= a1 + .01) panel(x, y0 + (j + .5) * bh, d, .032, bh, c) }
}

// Laja negra irregular con la junta blanca a la vista.
export function pizarra(g, detalle, a0, a1, y0, y1, d) {
  if (!detalle) return pano(g, a0, a1, y0, y1, 0x30363a, d)
  const n = Math.max(1, Math.round((a1 - a0) / .55)), m = Math.max(1, Math.round((y1 - y0) / .48))
  const P = (i, j) => [a0 + (a1 - a0) * Math.min(1, Math.max(0, (i + (i > 0 && i < n ? .7 * azar(i * 7 + j * 3 + a0) - .35 : 0)) / n)), y0 + (y1 - y0) * (j + (j > 0 && j < m ? .7 * azar(i * 5 + j * 11 + a0) - .35 : 0)) / m]
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    const p = P(i, j)
    if (j < m && i > 0 && i < n) { const q = P(i, j + 1); g.line(p[0], p[1], q[0], q[1], d + .008, .03, 0xe4e4de) }
    if (i < n && j > 0 && j < m && azar(i + j * 13 + a1) > .2) { const q = P(i + 1, j); g.line(p[0], p[1], q[0], q[1], d + .008, .03, 0xe4e4de) }
  }
}

// Arbusto o ciprés recortado: lóbulos lisos de lejos y hojas sueltas que
// siguen el contorno de cerca. y0 es la cota de arranque del follaje.
export function mata(g, detalle, x, y0, d, r, h, c = 0x55703a) {
  const perfil = (v) => r * Math.sin(Math.PI * (.2 + .72 * v)) ** .7
  if (!detalle) {
    for (const [v0, v1, k] of [[0, .3, .68], [.3, .62, .78], [.62, .86, .88], [.86, 1, .96]]) g.round(x, y0 + v0 * h, y0 + v1 * h, d, perfil(v0) * .9, tinte(c, k), v1 === 1 ? r * .12 : perfil(v1) * .9, 9)
    for (const s of lados) g.round(x + s * r * .42, y0 + h * .18, y0 + h * .66, d + r * .3, r * .5, tinte(c, .74), r * .3, 7)
    return
  }
  const n = Math.min(240, Math.max(60, Math.round(r * h * 62)))
  for (let k = 0; k < n; k++) {
    const t = -.25 + azar(k + x) * (Math.PI + .5), v = azar(k * 3 + 7 + x), w = perfil(v) * (.93 + .13 * azar(k + 5)), q = .035 + .05 * azar(k + 9), b = azar(k + 21) * 6.3
    const X = x + Math.cos(t) * w, Y = y0 + v * h, D = d + Math.sin(t) * w, p = (e, l) => [X + Math.cos(b + e) * q * l, Y + Math.sin(b + e) * q * l * 1.3, D + .02 * Math.sin(e)]
    g.quad(p(0, 1.9), p(1.57, .8), p(3.14, 1.6), p(4.71, .8), tinte(c, .7 + .45 * v + .2 * azar(k + 13)))
  }
}

// Coronación de tejas sobre una tapia, con las bocas a la vista.
function albardilla({ box, quad }, detalle, a0, a1, y, c = teja) {
  if (!detalle) return quad([a0, y - .05, .22], [a1, y - .05, .22], [a1, y + .22, -.3], [a0, y + .22, -.3], c)
  for (let a = a0 + .14; a < a1; a += .28) box(a, y + .02, .14, .17, .11, .24, tinte(c, .85 + .3 * azar(a)))
}

// Ladera de tejas o chapa entre dos puntos del frente, con su canto.
function faldon({ quad, line }, [x0, y0], [x1, y1], d0, d1, c, canto = 0xe9e4d8) {
  quad([x0, y0, d0], [x1, y1, d0], [x1, y1, d1], [x0, y0, d1], c); quad([x1, y1 - .05, d0], [x0, y0 - .05, d0], [x0, y0 - .05, d1], [x1, y1 - .05, d1], tinte(c, .7))
  line(x0, y0 - .06, x1, y1 - .06, d0 + .01, .18, canto)
}

// Remiendo de revoque: mancha de contorno irregular en lugar de un paño recto.
export function remiendo({ quad }, x, y, b, h, c, d = .014, k0 = x * 3 + y) {
  const n = 9, P = Array.from({ length: n }, (_, k) => { const t = k * 2 * Math.PI / n, q = .32 + .2 * azar(k0 + k * 2.3); return [x + Math.cos(t) * b * q, y + Math.sin(t) * h * q, d] })
  for (let k = 1; k < n - 1; k += 2) quad(P[0], P[k], P[k + 1], P[Math.min(n - 1, k + 2)], c)
}

const bandera = (g, x, y, d) => { g.line(x, y - .9, x + .35, y + .5, d, .035, 0x8a8a84); for (const [k, c] of [0xc22f2c, 0xe3bd2e, 0x2f7d42].entries()) g.quad([x + .3 - .02 * k, y + .42 - .3 * k, d], [x + .72 - .04 * k, y + .2 - .36 * k, d + .1], [x + .7 - .04 * k, y - .14 - .36 * k, d + .1], [x + .28 - .02 * k, y + .12 - .3 * k, d], c) }

// Acera norte ─────────────────────────────────────────────────────────

// Casa de adobe de la esquina de Linares y su larga tapia: tramos de
// distinta altura coronados de teja y un cuerpo alto con una sola ventana.
function adobeMgu(g, detalle) {
  const { W, panel, box, quad } = g, claro = 0xc3bbad
  if (!detalle) {
    // Linares entra en diagonal: el costado sigue su línea (.6 m en 7 m).
    volumen(g, .42, 7.4, 0, -4.8, 0, 5.8, adobe); quad([0, 0, 0], [.42, 0, 0], [.42, 5.8, 0], [0, 5.8, 0], adobe); quad([.42, 0, -4.8], [0, 0, 0], [0, 5.8, 0], [.42, 5.8, -4.8], adobe); panel(2.15, 3.1, .012, 4.2, 5.3, claro); caja(g, 0, 7.4, 4.35, 4.55, 0, .12, 0xbda98d); caja(g, 0, 7.4, 5.75, 5.9, 0, .2, 0xb39b80)
    quad([0, 5.9, .25], [7.5, 5.9, .25], [7.5, 6.7, -2.4], [.22, 6.7, -2.4], teja); quad([7.5, 6.7, -2.4], [.22, 6.7, -2.4], [.44, 5.9, -5], [7.5, 5.9, -5], teja); quad([.42, 5.8, -4.8], [0, 5.8, 0], [.22, 6.65, -2.4], [.22, 6.65, -2.4], adobe); quad([7.4, 5.9, 0], [7.4, 5.9, -4.8], [7.4, 6.65, -2.4], [7.4, 6.65, -2.4], adobe)
    volumen(g, 7.4, 18, 0, -5.5, 0, 4.15, adobe); quad([7.4, 4.2, .1], [18.1, 4.2, .1], [18.1, 5.1, -5.6], [7.4, 5.1, -5.6], teja)
    volumen(g, 18, 19.4, 0, -.4, 0, 3.55, tinte(adobe, 1.05)); volumen(g, 19.4, 27.2, 0, -8, 0, 6.1, adobe); panel(23.3, 4.9, .012, 7.8, 2.3, 0xb3a184)
    quad([19.2, 6.12, .15], [27.4, 6.3, .15], [27.4, 6.5, -8.2], [19.2, 6.32, -8.2], 0x8f8478)
    volumen(g, 27.2, W, 0, -.45, 0, 3.45, tinte(adobe, 1.02)); pano(g, 27.3, W, .05, .75, 0xa39788, .012, 'piedra')
    suelo(g, 27.2, W, -.45, -7, .04, 0x9d8b72); caja(g, 21.4, 23.5, 3.3, 3.45, 0, .1, 0x9d8263)
  } else {
    for (const [x, y, b, h, k] of [[5.4, 2.4, 1.2, 1.8, .93], [10.2, 2.8, 2.6, 1.1, 1.06], [14.6, 3.2, 2.2, .9, .94], [16.6, 1.3, 1.9, 1.2, .95], [21.2, 2.3, 2.4, 1.3, 1.05], [25.6, 2.9, 2, 1.4, .9], [30.4, 2, 2.8, 1.4, .94], [35, 2.4, 2.2, 1.3, 1.06], [3.4, 5.1, 1.5, 1, .8]]) for (let i = 0; i < 3; i++) remiendo(g, x + .6 * Math.sin(i * 2.2), y + .3 * Math.cos(i * 1.7), b * 1.2, h * 1.2, tinte(adobe, k), .014 + .002 * i, x + i * 5)
    for (const [a0, a1, y, c] of [[.9, 3.6, .9, 0x2d2e33], [8, 9.8, 1.1, 0x2f3035], [10.2, 12, .9, 0x2c6f8c], [12.4, 14.6, 1.1, 0xd9d7cf], [15.2, 16.6, 1.2, 0x2a2b2f], [16.9, 19.2, 1, 0x26282d], [20.4, 23.6, 1.2, 0x2d2e33], [23.9, 26.7, .95, 0x3a8494], [30.2, 32.6, 1, 0x3a3b40], [33, 36.6, 1.2, 0x34353a]]) garabato(g, a0, a1, y, c, .03)
    box(29, 1.5, .06, .04, 3.6, .05, 0xc9c5ba); box(29.1, 1.5, .08, .4, .5, .1, 0xb9b6ad)
  }
  albardilla(g, detalle, 7.4, 18, 4.2); albardilla(g, detalle, 18, 19.4, 3.6); albardilla(g, detalle, 27.2, W, 3.5)
  vano(g, detalle, 5.75, 7.05, .8, 2.85, 0x7a5a3a, { tile: 'cristal', reja: 0x6d5a48 }); vano(g, detalle, 21.5, 23.4, 3.5, 4.55, 0x8f4e2f, { tile: 'cortina', hojas: 3 })
  hoja(g, detalle, 27.6, 28.3, 2, 0x5d4b38)
}

// Casa ocre de cubierta inclinada: ala de cochera en la línea y planta alta
// de antepecho de listones sobre un muro de sillarejo.
function ocreMgu(g, detalle) {
  const { W, panel } = g, ocre = 0xd9b26c, f = -2.4, listones = 0x8f5a35
  if (!detalle) {
    volumen(g, 0, 4, 0, -9, 0, 5.3, ocre); caja(g, 0, 4.1, 2.95, 3.08, 0, .16, blanco); caja(g, 0, 4.1, 4.95, 5.08, 0, .2, blanco); caja(g, 2.4, 4.2, 2.35, 2.45, 0, .6, blanco)
    volumen(g, 4, W, 0, -.3, 0, 2.3, 0x8f8a80); caja(g, 3.95, W + .05, 2.3, 2.42, -.4, .15, blanco); suelo(g, 4, W, -.3, f, .05, 0xa79f92)
    volumen(g, 4, W - .1, f, -9, 0, 4.55, ocre); g.quad([4, 4.5, f + .01], [W - .1, 4.5, f + .01], [4, 5.55, f + .01], [4, 5.55, f + .01], ocre)
    volumen(g, 4.1, W - .1, f + .45, f, 2.45, 3.25, listones)
    faldon(g, [3.6, 5.75], [W + .3, 4.65], f + .8, -9.2, 0xb7a58d)
    for (let j = 0; j < 7; j++) for (let k = 0; k < 13; k++) panel(4.25 + k * .48, .22 + j * .32, .008, .42, .27, [0x7b7971, 0xa29b8e, 0x8a837a, 0x6e6b66][Math.floor(azar(j * 13 + k) * 4)])
  } else {
    for (let x = 4.2; x < W - .15; x += .16) panel(x, 2.85, f + .46, .02, .78, tinte(listones, .7))
    garabato(g, 1.2, 3.2, 2.65, 0x2f7d7a); garabato(g, 5.2, 8.6, 1.4, 0x43423f, .02); panel(8.7, 1.2, .02, .35, .5, 0xcfccc2)
  }
  vano(g, detalle, .5, 2, 3.45, 4.7, 0x33302e, { tile: 'cortina', reja: 0x2f2d2c, hojas: 3 })
  hoja(g, detalle, .35, 2.1, 2.25, 0x2d2a29, { marco: 0x1f1d1c, hojas: 3 }); hoja(g, detalle, 2.75, 3.5, 2.25, 0x33291f)
  ventanas(g, detalle, [[4.5, 6, 3.35, 4.3], [6.7, 9.6, 3.35, 4.3]], 0x33302e, { d: f + .04, tile: 'cortina', hojas: 4 })
}

// Portón blanco del garaje y la rampa que baja junto a la casa crema.
function rampaMgu(g, detalle) {
  const { W } = g
  if (!detalle) {
    suelo(g, 0, W, -.1, -14, .04, 0xb1aba0); pano(g, .05, W - .05, .08, 1.1, 0xe9e9e6, 0); volumen(g, 0, W, -14, -14.3, 0, 4.2, 0xd8b98a)
    for (const x of [.06, W - .06]) g.box(x, 1, 0, .12, 2, .12, 0xe9e9e6); caja(g, W - 1.1, W - 1, .05, .9, -13, -.4, blanco)
  } else garabato(g, .4, 1.6, .6, 0x3b3c40)
  cierro(g, detalle, .1, W - .1, 1.1, 1.95, 0, 0xe4e4e0, { paso: .17 })
}

// Casa crema de bandas terracota bajo un gran faldón de chapa: portal de
// celosía blanca, zócalo de piedra y cochera roja de cuarterones.
function terracotaMgu(g, detalle) {
  const { W, panel, quad, line } = g, crema = 0xead6b0, barro = 0xbd7a63, f = -.7, Y = (a) => 5.35 + a * .165
  if (!detalle) {
    volumen(g, 0, W, 0, -.2, 0, 2.75, crema); volumen(g, 0, W, f, -9, 0, 5.2, crema); suelo(g, 0, W, -.2, f, 2.6, crema)
    quad([0, 5.2, f], [W, 5.2, f], [W, Y(W) - .1, f], [0, Y(0) - .1, f], crema); quad([W, 5.2, f], [W, 5.2, -9], [W, Y(W) - .1, -9], [W, Y(W) - .1, f], crema)
    pano(g, .05, 7.4, .05, 1.3, 0xa08d68, .012, 'piedra'); pano(g, 10.35, W, .05, 1.3, 0xa08d68, .012, 'piedra')
    faldon(g, [-.6, Y(-.6)], [W + .35, Y(W + .35)], .75, -9.3, 0xc9c2b4, blanco)
    marquesina(g, 0, 7.3, 2.65, 2.98, .45, 0xb5604a); caja(g, 0, 7.3, 3.02, 3.14, f, f + .05, barro); caja(g, 0, 7.3, 5.02, 5.12, f, f + .05, barro)
    volumen(g, 7.3, 10.5, .4, f, 2.75, 5.75, crema); marquesina(g, 7.2, 10.6, 2.72, 3, .85, 0xb5604a)
    for (const y of [3.05, 5.6]) caja(g, 7.3, 10.5, y, y + .1, .4, .45, barro)
    // Costado de la rampa: machones de ladrillo y ventanas altas.
    for (const d of [-2.6, -4.6, -6.6, -8.4]) volumen(g, -.14, 0, d, d + .4, 0, 5.1, barro); for (const d of [-1.9, -3.9, -5.9]) volumen(g, -.04, 0, d - .5, d + .6, 3.4, 4.5, 0x6b4a38)
    for (const [a0, a1] of [[.9, 1.9], [3.7, 5.3], [5.7, 7.1]]) panel((a0 + a1) / 2, 1.85, .012, a1 - a0, .85, 0x4a4640)
    for (const [a0, a1, y, d] of [[3.9, 6.3, 3.42, f], [7.55, 8.65, 4, .4], [8.9, 10.2, 4, .4]]) caja(g, a0, a1, y - .1, y + .03, d, d + .12, barro)
  } else {
    for (const [a0, a1] of [[.9, 1.9], [3.7, 5.3], [5.7, 7.1]]) { for (let x = a0 - .8; x < a1; x += .16) for (const s of lados) { const p = s > 0 ? [Math.max(a0, x), Math.min(a1, x + .85)] : [Math.max(a0, x), Math.min(a1, x + .85)]; if (p[1] > p[0]) s > 0 ? line(p[0], 1.43 + p[0] - x, p[1], 1.43 + p[1] - x, .03, .02, blanco) : line(p[0], 2.28 - p[0] + x, p[1], 2.28 - p[1] + x, .032, .02, blanco) } g.frame((a0 + a1) / 2, 1.85, .05, a1 - a0, .85, blanco, .05, .04) }
    for (let y = .3; y < 2.5; y += .52) for (const x of [7.95, 8.5, 9.05, 9.6]) g.frame(x + .1, y + .15, .06, .42, .4, 0x86403a, .03, .02)
  }
  hoja(g, detalle, 2.15, 2.95, 2.3, 0xe9e7e0, { marco: 0xd9d5cb, paneles: 0xc9c5bb }); hoja(g, detalle, 7.65, 10.15, 2.6, 0xa9544c, { marco: 0x7d3a35, hojas: 4, paneles: 0x95463f })
  ventanas(g, detalle, [[3.95, 6.25, 3.45, 4.4]], 0x7a4a36, { d: f + .04, tile: 'cortina', hojas: 4 }); ventanas(g, detalle, [[7.6, 8.6, 4.03, 5.1], [8.95, 10.15, 4.03, 5.1]], 0x7a4a36, { d: .44, tile: 'cristal' })
}

// Cochera de tablas en espiga y tapia de cemento; al fondo, el costado de
// ladrillo de la casa de atrás.
function espigaMgu(g, detalle) {
  const { W, panel, line } = g, tabla = 0xa8693c
  if (!detalle) {
    volumen(g, 0, .25, .06, -.3, 0, 3.05, cemento); volumen(g, 3.4, 3.65, .06, -.3, 0, 3.05, cemento); volumen(g, 0, 3.65, .1, -.45, 3.05, 3.3, 0xb1aca1); pano(g, .25, 3.4, .06, 3.05, tabla, 0)
    volumen(g, 3.65, W, 0, -.3, 0, 3.15, 0x8d8b86); pano(g, 3.65, W, 1.55, 1.95, 0xc9bca8, .01); suelo(g, 0, W, -.4, -6, .04, 0xa79f92)
    volumen(g, 0, 4.6, -6, -13, 0, 5.4, 0x8f8c87); g.mosaico(1.5, 4.2, -5.985, 3, 2.3, 0xc9d0ca, 'ladrillo', 2.3, 2.1); faldon(g, [-.3, 6.2], [4.9, 5.1], -5.6, -13.2, 0x9d9a94)
  } else {
    for (const m of [1.05, 2.6]) for (let k = -9; k < 10; k++) for (const s of lados) {
      const t = (a) => 1.55 + k * .24 + Math.abs(a) * 1, y0 = t(0), y1 = t(.75)
      if (y1 < .1 || y0 > 3) continue
      const a = y0 < .1 ? .1 - y0 : 0, b = y1 > 3 ? 3 - y0 : .75
      line(m + s * a, y0 + a, m + s * b, y0 + b, .012, .018, tinte(tabla, .62))
    }
    for (const x of [.28, 1.82, 3.36]) panel(x, 1.55, .014, .05, 2.95, tinte(tabla, .5)); g.frame(2.3, 1.15, .02, .85, 1.9, tinte(tabla, .45), .03, .03)
    garabato(g, 3.9, 5.4, 1.1, 0x34363c); garabato(g, 5.1, 5.9, 1.5, 0x2c6f8c); panel(5.4, .55, .02, .4, .5, 0xd9d7d0)
  }
}

// Casa crema de hastial ancho: dos plantas de ventanas de madera rasgadas,
// revoque remendado de cemento y tanque en la cubierta.
function hastialMgu(g, detalle) {
  const { W, panel, quad, round, box } = g, crema = 0xdcc6a6, m = 7.6, pie = 5.05, cima = 7.6
  if (!detalle) {
    volumen(g, 0, W, 0, -10, 0, pie, crema); for (const d of [0, -10]) quad([0, pie, d], [W, pie, d], [m, cima, d], [m, cima, d], crema)
    faldon(g, [-.6, pie - .1], [m, cima + .1], .55, -10.3, 0xb5a591, blanco); faldon(g, [m, cima + .1], [W + .6, pie - .1], .55, -10.3, 0xb5a591, blanco)
    for (const y of [2.05, 2.95, 4.95]) caja(g, 0, W, y, y + .07, 0, .06, 0xcdb594); pano(g, 0, W, .05, .5, cemento, .012); caja(g, 9, 11, 3.2, 4.9, 0, .07, 0xd6bf9f)
    round(4.7, 6.7, 7.9, -1.6, .55, 0x1f2022, .5, 12); box(4.7, 6.6, -1.6, 1.3, .15, 1.3, cemento); volumen(g, 9.6, 10.2, -1.2, -1.8, 6.4, 7.9, 0xc9b190)
  } else {
    for (const [x, y, b, h] of [[1.2, 3, 1.6, .7], [2.6, 2.75, 1.6, .4], [.6, 2.4, .8, .9], [6, 2.9, 1.8, .22], [4.2, 5.9, 2.6, .35], [6.2, 6.8, 1.6, .4], [9.4, 6.5, 1.7, .35], [12.4, 5.3, 1.7, .4]]) for (let i = 0; i < 2; i++) remiendo(g, x + .5 * i, y + .12 * i, b * 1.3, h * 1.5, 0xa39b8e, .014 + i * .002, x + i * 7)
    garabato(g, .1, .9, 1, 0x2c6f8c); garabato(g, 2.2, 3.4, 1.72, 0x2c86a8); garabato(g, 3.9, 5.6, 1.2, 0x2b2c30); garabato(g, 8.2, 9, 1.2, 0x2c6f8c); panel(6.1, 5.7, .02, .7, .25, 0x8d8579)
  }
  const madera = 0x7d5238
  ventanas(g, detalle, [[1, 3.6, 3.3, 4.75], [5.6, 8.1, 3.3, 4.75], [12, 14.3, 3.3, 4.75]], madera, { tile: 'cortina', hojas: 3 })
  ventanas(g, detalle, [[1.1, 3.7, .6, 1.85], [5.7, 8.1, .6, 1.85], [9, 11.6, .6, 1.85], [12.2, 14.4, .6, 1.85]], madera, { tile: 'cristal', reja: 0x4a3f38, hojas: 3 })
}

// Muro de postes de la esquina de Petot, con la casa crema de dos plantas
// al fondo. El volumen de la casa se levanta una sola vez desde Petot (flanco)
// con sus ventanas en ambas caras para evitar solapes en la esquina.
function postesMgu(g, detalle) {
  const { W, panel, box, quad } = g, f = -1.9, n = Math.max(2, Math.round(W / 1.65)), paso = (W - .36) / n, flanco = g.p.lateral
  const caraSur = flanco ? g.plano(1.9, -9.2, 1.9, f) : null
  if (!detalle) {
    volumen(g, 0, W, 0, -.25, 0, 1.4, cemento); volumen(g, -.05, W + .05, .06, -.32, 2.7, 2.88, 0xb5b0a4)
    for (let k = 0; k <= n; k++) { const x = .18 + k * paso; volumen(g, x - .18, x + .18, .03, -.28, 0, 2.75, 0xa7a297) }
    suelo(g, 0, W, -.25, f, .08, 0x9f998e)
    if (flanco) {
      // Base enchapada de piedra pizarra y portón rojizo hacia Petot.
      pano(g, 0, W - 2, .05, 1.32, 0x5c646b, .012, 'piedra')
      volumen(g, W - 2.1, W - .2, .02, -.24, 0, 2.7, 0x8f8a80)
      panel(W - 1.15, 1.25, .035, 1.45, 2.35, 0x6f392d)
      // Casa crema completa de la esquina, con cubierta de chapa y cenefa blanca.
      volumen(g, 1.9, W - .25, f, -9.2, 0, 5.45, 0xe0d2b6)
      caja(g, 1.65, W - .15, 5.38, 5.56, -9.3, f + .32, 0xd8d2c6)
      quad([1.65, 5.56, f + .32], [W - .15, 5.56, f + .32], [W - .15, 6.22, -9.3], [1.65, 6.22, -9.3], 0x9ea29e)
      quad([1.9, 5.45, f], [1.9, 5.45, -9.2], [1.9, 6.18, -9.2], [1.9, 5.54, f], 0xe0d2b6)
      quad([W - .25, 5.45, -9.2], [W - .25, 5.45, f], [W - .25, 5.54, f], [W - .25, 6.18, -9.2], 0xe0d2b6)
      box(4.8, 6.45, -7.2, 1.0, .95, 1.0, 0x26282b)
    } else {
      pano(g, 0, W, .05, .75, 0x676d72, .012, 'piedra')
    }
  } else {
    garabato(g, W * .12, W * .46, .95, 0xb23b3b); garabato(g, W * .5, W * .82, 1.05, 0xb23b3b); garabato(g, W * .25, W * .68, .55, 0x2f86ab)
    for (let k = 0; k < n; k++) {
      if (flanco && k === n - 1) continue
      const a0 = .36 + k * paso, b = paso - .36
      for (let i = 0; i < 4; i++) {
        g.line(a0 + i * b / 4, 1.4, a0 + (i + 1) * b / 4, 2.7, -.1, .022, 0x4b4844)
        g.line(a0 + (i + 1) * b / 4, 1.4, a0 + i * b / 4, 2.7, -.1, .022, 0x4b4844)
      }
    }
  }
  if (flanco) {
    ventanas(g, detalle, [[2.9, 5.3, 3.55, 4.75], [6.8, 7.9, 3.65, 4.65]], 0x4a2f28, { d: f + .04, tile: 'cortina', hojas: 3 })
    ventanas(caraSur, detalle, [[1.8, 4.4, 3.55, 4.75], [5.4, 6.4, 3.65, 4.65]], 0x4a2f28, { d: .04, tile: 'cortina', hojas: 3 })
  }
}

// Acera sur ───────────────────────────────────────────────────────────

// Casa blanca de mirador curvo y tablas simuladas, detrás de un muro de
// cemento, ladrillo y laja negra a medio terminar.
function curvaMgu(g, detalle) {
  const { W, panel, round, railing, box, mosaico } = g, cal = 0xf0eee8, tejado = 0x8f5f52
  const tramos = [[0, 2], [2.2, 6.1], [10.8, 14.8], [15, 18.9]]
  if (!detalle) {
    suelo(g, 0, W, -.2, -14, .05, 0x9d927e)
    for (const [i, [a0, a1]] of tramos.entries()) { volumen(g, a0, a1, 0, -.22, 0, 2.55, 0x9d9890); volumen(g, a0 - .02, a1 + .02, .05, -.28, 2.55, 2.68, 0xb0aba1); if (i !== 1 && i !== 2) mosaico((a0 + a1) / 2, 1.25, .012, a1 - a0 - .3, 1.5, 0xc9d0ca, 'ladrillo', 2.3, 2.1); else mosaico((a0 + a1) / 2, 1.75, .012, a1 - a0 - .5, .5, 0xc9d0ca, 'ladrillo', 2.3, 2.1) }
    for (const x of [2.1, 6.3, 14.9, 19]) volumen(g, x - .14, x + .14, .08, -.3, 0, 2.95, 0xb0aba1)
    volumen(g, 6.4, 7.2, 0, -.2, 0, 2.2, 0x8d8880); volumen(g, 19.1, W, 0, -.2, 0, 2.6, 0x9d9890)
    for (const [a0, a1] of [[7.2, 8], [10.1, 10.8]]) { volumen(g, a0, a1, .12, -.6, 0, 2.55, 0xb3a894); pano(g, a0, a1, .05, 2.5, 0xb9ae9a, .13, 'piedra'); volumen(g, a0 - .05, a1 + .05, .18, -.65, 2.55, 2.68, 0xa8604a) }
    // Casa: bloque de la izquierda, balcón y mirador curvo.
    volumen(g, -1.4, 6.2, -2.2, -10.2, 0, 6.1, cal); cuatroAguas(g, -1.4, 6.2, -2.2, -10.2, 6.1, 1, tejado, .7); caja(g, -2, 6.8, 5.98, 6.12, -10.2, -1.55, 0xe3ddd0)
    volumen(g, 6.2, 11, -3.8, -10.2, 0, 5.8, cal); volumen(g, 6.2, 11.4, -2.8, -3.8, 3, 3.18, cal); g.quad([6.2, 5.8, -4.5], [11, 5.8, -4.5], [11, 6.7, -8.5], [6.2, 6.7, -8.5], tejado); round(8.4, 0, 3, -3, .14, cal, .14, 10)
    round(13.6, 0, 5.8, -5.6, 2.9, cal, 2.9, 20); round(13.6, 5.8, 5.95, -5.6, 3.5, 0xe3ddd0, 3.5, 20); round(13.6, 5.95, 7.2, -5.6, 3.5, tejado, .1, 14)
    volumen(g, 15, 19.4, -6.4, -11.2, 0, 5.4, cal); g.quad([15, 5.4, -7.8], [19.8, 5.4, -7.8], [19.8, 6.2, -13.2], [15, 6.2, -13.2], tejado); volumen(g, -.2, .5, -1.9, -2.7, 3.4, 7.4, cal)
    caja(g, .3, 3.4, 3.1, 3.3, -2.6, -1.6, cal)
  } else {
    pizarra(g, true, 2.4, 6, .35, 1.4, .012); pizarra(g, true, 11, 14.7, .35, 1.55, .012); railing(8.7, 3.18, -2.85, 4.8, .9, 0x4a4643)
    for (const [x, c] of [[7.6, 0xb23a5a], [9, 0x4a3b36], [10.2, 0xc23a5a]]) panel(x, 3.75, -2.78, .55, .6, c)
    for (let y = .5; y < 5.7; y += .34) round(13.6, y, y + .035, -5.6, 2.915, 0xcfccc4, 2.915, 20)
    garabato(g, 3, 5.4, .95, 0xe4e4de, .03); garabato(g, 11.4, 13.9, 1, 0xe4e4de, .03); garabato(g, 15.6, 18.2, 1.3, 0x4a86a8, .03); panel(18.3, 2, .03, .55, .6, 0xe4e4de); panel(18.3, 2, .034, .38, .42, 0x3a3b3e)
    box(8.6, 2.9, -2.9, .3, .2, .1, 0x3a3533)
  }
  hoja(g, detalle, 8.05, 10.05, 2.35, 0x84443a, { marco: 0x5f302a, hojas: 2, d: .02 })
  if (detalle) for (const m of [8.55, 9.55]) for (const s of lados) { g.line(m - .4, 1.95 - s * .3, m + .4, 1.95 + s * .3, .06, .05, 0x6d372f) }
  vidriera(g, detalle, [[.5, -3.97], [3.2, -3.97]], 4, 5.3, blanco, { paso: .7, barras: [.7], tela: 0xc9ccc6 })
  vano(g, detalle, 6.7, 8.1, 4, 5, blanco, { d: -3.76, tile: 'cortina' }); hoja(g, detalle, 8.9, 9.7, 5.2, 0x9d7a42, { y0: 3.2, d: -5.56 })
  // Ventanas del mirador, tangentes a la curva.
  for (const y of [.9, 4]) for (const t of [-.75, -.25, .28]) { const R = 2.93, a = t - .2, b = t + .2; vidriera(g, detalle, [[13.6 + R * Math.sin(a), -5.6 + R * Math.cos(a)], [13.6 + R * Math.sin(b), -5.6 + R * Math.cos(b)]], y, y + 1.3, blanco, { paso: .55, barras: [.72], tela: 0xc2c8c6 }) }
}

// Cochera de tablones bajo tejas verdosas y gran portón de chapa oxidada
// entre pilares de piedra.
function oxidoMgu(g, detalle) {
  const { W, panel, r } = g, oxido = 0x6f4c42, piedra = 0xb3a894
  if (!detalle) {
    volumen(g, 0, 2.35, 0, -4.5, 0, 2.2, blanco); marquesina(g, -.15, 2.5, 2.15, 2.6, .55, 0x9aa596); g.quad([-.15, 2.6, 0], [2.5, 2.6, 0], [2.5, 2.4, -4.6], [-.15, 2.4, -4.6], 0x9aa596)
    for (const [a0, a1, h] of [[2.35, 3.05, 2.85], [6.75, 7.7, 2.6]]) { volumen(g, a0, a1, .12, -.6, 0, h, piedra); pano(g, a0, a1, .05, h, 0xc9bea8, .13, 'piedra'); volumen(g, a0 - .05, a1 + .05, .18, -.65, h, h + .12, 0xb9ae9c) }
    volumen(g, 7.7, W, 0, -.2, 0, 2.55, 0x9d9890); volumen(g, 3.05, 6.75, 0, -.08, .05, 2.45, oxido); suelo(g, 2.35, W, -.1, -9, .05, 0x9d927e)
  } else {
    for (const x of [3.1, 4.9, 6.7]) panel(x, 1.25, .012, .07, 2.4, tinte(oxido, .7)); for (const y of [.12, 1.6, 2.4]) panel(4.9, y, .012, 3.6, .06, tinte(oxido, .7))
    for (let k = 0; k < 14; k++) panel(3.3 + 3.2 * r(), .4 + 1.8 * r(), .014, .1 + .3 * r(), .06 + .16 * r(), k % 4 ? tinte(oxido, 1.25) : 0xd9d5cb)
    for (const x of [.22, 2.12]) for (let k = 0; k < 4; k++) panel(x + (k % 2 ? .08 : -.05), .3 + k * .42, .02, .3, .34, 0x3a3c40)
  }
  hoja(g, detalle, .5, 1.95, 1.95, 0x5a443e, { marco: 0x3f302b, hojas: 4 })
}

// Casa salmón de dos plantas tras una verja blanca con portillo tejado.
function salmonMgu(g, detalle) {
  const { W, panel } = g, salmon = 0xcd9079, f = -2.4
  if (!detalle) {
    suelo(g, 0, W, -.1, f, .06, 0x8b8a5c); volumen(g, .1, 6.4, f, -11, 0, 5.6, salmon); volumen(g, -.2, 6.8, f + .5, -11.2, 5.6, 5.78, 0xdadcd6); volumen(g, .1, 6.4, f + .06, f, 2.75, 2.9, tinte(salmon, .85))
    volumen(g, 0, W, .05, -.15, 0, .35, blanco); for (const x of [.15, 3.2, 6.1, W - .15]) volumen(g, x - .15, x + .15, .08, -.25, 0, 2.15, blanco)
    volumen(g, 3.05, 3.6, .1, -.9, 0, 2.2, blanco); volumen(g, 5.7, 6.25, .1, -.9, 0, 2.2, blanco); marquesina(g, 2.8, 6.5, 2.2, 2.6, .5, 0xa8654e); g.quad([6.5, 2.6, 0], [2.8, 2.6, 0], [2.8, 2.2, -1.1], [6.5, 2.2, -1.1], 0xa8654e)
    panel(1.6, 1.5, -.3, 1.7, .75, 0x8fb0b8)
  } else { bandera(g, 2.4, 4.4, f + .7); for (let x = 3; x < 6.5; x += .26) g.box(x, 2.22, .46, .15, .09, .1, tinte(0xa8654e, .85 + .3 * azar(x))) }
  cierro(g, detalle, .3, 3.05, .35, 2, -.05, 0xeceae4, { paso: .2 }); cierro(g, detalle, 6.25, W - .3, .35, 2, -.05, 0xeceae4, { paso: .2 }); hoja(g, detalle, 3.75, 4.6, 2.05, 0xe4e2da, { d: -.2, marco: blanco }); cierro(g, detalle, 4.7, 5.65, .35, 2, -.1, 0xeceae4, { paso: .16 })
  ventanas(g, detalle, [[.6, 2.4, 3.6, 4.9], [3.7, 5.8, 3.6, 4.9]], blanco, { d: f + .04, tile: 'cortina', hojas: 3 }); ventanas(g, detalle, [[.8, 2.3, .9, 2.2], [3.9, 5.6, .9, 2.2]], blanco, { d: f + .04, tile: 'cortina', reja: blanco })
}

// Casa amarilla de aleros verdes tras un muro de laja negra y chapa verde;
// el portón blanco en espiga lleva pintado el emblema de una imprenta.
function pizarraMgu(g, detalle) {
  const { W, panel, box, line, ring, label } = g, amarillo = 0xdfc896, f = -3.6
  if (!detalle) {
    suelo(g, 0, W, -.2, f, .06, 0x7f8a55)
    volumen(g, 1.6, 11.4, f, -12, 0, 5.8, amarillo); volumen(g, 1.1, 11.8, f + .7, -12.3, 5.8, 5.98, 0x55705c); volumen(g, 9.6, 14.6, f + 1.1, f - 6, 0, 5.4, amarillo); volumen(g, 9.2, 15, f + 1.7, f - 6.2, 5.4, 5.56, 0x55705c)
    volumen(g, 9.6, 14.6, f + 1.5, f + 1.1, 2.75, 2.95, 0x55705c); box(1.7, 2.9, f + .1, .12, 5.8, .12, 0x55705c)
    volumen(g, 1.2, 12.8, 0, -.25, 0, .95, 0x30363a); caja(g, 1.2, 12.8, .92, 1.02, -.28, .06, 0xb9b3a5)
    for (const [a0, a1] of [[1.2, 1.5], [3.7, 4.1], [6.3, 6.8], [8.4, 8.8], [9.8, 10.3], [12.5, 13.2], [15.2, W]]) volumen(g, a0, a1, .08, -.35, 0, 2.65, 0x30363a)
    for (const [a0, a1] of [[1.5, 3.7], [4.1, 6.3], [8.8, 9.8], [10.3, 12.5]]) volumen(g, a0, a1, -.02, -.06, 1.02, 2.5, verde)
    marquesina(g, 6.2, 9, 2.55, 2.85, .6, 0x8d9c8a); marquesina(g, 12.3, W + .2, 2.55, 3.05, .7, 0xb87863); g.quad([W + .2, 3.05, 0], [12.3, 3.05, 0], [12.3, 2.6, -.9], [W + .2, 2.6, -.9], 0xb87863); caja(g, 12.4, W, 2.4, 2.56, -.8, .55, 0x55403a)
    volumen(g, 0, 1.2, 0, -.2, 0, 1.9, 0xb9b3a5); volumen(g, .35, .95, .16, 0, 1.2, 1.85, 0xcfccc2); pano(g, 13.2, 15.2, .1, 2.42, 0xeae8e1, 0)
    // Pino del jardín.
    g.round(5.6, 0, 5, -2, .16, 0x5d4a3a, .09, 8)
  } else {
    for (const [a0, a1] of [[1.5, 6.3], [8.8, 12.5]]) pizarra(g, true, a0, a1, .06, .92, .012); for (const [a0, a1] of [[3.7, 4.1], [6.3, 6.8], [12.5, 13.2], [15.2, W]]) pizarra(g, true, a0, a1, .06, 2.6, .09)
    for (const [a0, a1] of [[1.5, 3.7], [4.1, 6.3], [8.8, 9.8], [10.3, 12.5]]) for (let x = a0 + .12; x < a1; x += .16) panel(x, 1.76, 0, .02, 1.46, tinte(verde, .7))
    for (const s of lados) for (let k = -10; k < 12; k++) { const y0 = .1 + k * .2, a = Math.max(0, .1 - y0), b = Math.min(1, 2.42 - y0); if (b > a) line(14.2 + s * a, y0 + a, 14.2 + s * b, y0 + b, .008, .012, 0xc4c1b8) }
    ring(14.2, 1.3, .02, .42, .4, .09, 0x4f9a58, 3 * 6); line(13.72, 1.05, 14.68, 1.05, .024, .14, 0x2a5f9c); label('TECNOART', 14.2, .82, .03, 1, .17, 0x2a5f9c)
    for (let x = 12.4; x < W + .15; x += .26) box(x, 2.57, .68, .15, .09, .1, tinte(0xb87863, .85 + .3 * azar(x))); bandera(g, 10.8, 3.9, f + 1.9); label('1163', 12.85, 2.2, .1, .4, .16, blanco)
    for (let k = -4; k <= 4; k++) panel(7.6 + k * .16, 1.5, .02, .025, 1.7, 0x4fa07a); for (let k = 0; k < 6; k++) ring(7.15 + (k % 3) * .45, 1.4 + Math.floor(k / 3) * .55, .026, .13, .13, .02, 0x4fa07a, 10)
  }
  for (const [k, [x, y, r, h]] of [[5.3, 2.7, 1.3, 1.5], [6.6, 3.5, 1.2, 1.4], [4.5, 4.1, 1.1, 1.3], [6.1, 4.8, 1.1, 1.4], [5.3, 5.6, .8, 1.3]].entries()) {
    if (!detalle) { g.round(x, y, y + h * .45, -2, r * .55, 0x46562f, r, 7); g.round(x, y + h * .45, y + h, -2, r, 0x55683c, r * .25, 7); continue }
    for (let i = 0; i < 95; i++) {
      const t = azar(i + k * 50) * 6.3, v = azar(i * 3 + k), w = r * (1.1 - .75 * Math.abs(v - .45)), X = x + Math.cos(t) * w, D = -2 + Math.abs(Math.sin(t)) * w, Y = y + v * h, b = azar(i + 31) * 6.3, l = .16 + .14 * azar(i + 9)
      for (const e of [0, .5, 1, 1.6]) { const c = Math.cos(b + e) * l, q = Math.sin(b + e) * l * .8 + .06; g.quad([X - .018, Y, D], [X + .018, Y - .02, D], [X + c + .01, Y + q, D + .05], [X + c - .02, Y + q + .02, D + .05], tinte(0x5f7444, .7 + .6 * azar(i * 7 + k))) }
    }
  }
  if (!detalle) panel(7.6, .65, .012, 1.55, 1.1, verde)
  ventanas(g, detalle, [[2.6, 4.2, 3.6, 4.9], [5.6, 7.2, 3.6, 4.9]], 0x3f5a48, { d: f + .04, tile: 'cortina' }); ventanas(g, detalle, [[9.9, 11.4, 3.5, 4.8], [12.4, 14, 3.5, 4.8]], 0x3f5a48, { d: f + 1.14, tile: 'cortina' })
}

// Muro rosado de recuadros blancos sobre sillares, con el portón granate
// entre machones de ladrillo pintado; la casa rosa queda al fondo.
function rosaMgu(g, detalle) {
  const { W, panel, box, line } = g, rosa = 0xbb7370, blanca = 0xf1eee6, granate = 0x7d4642
  if (!detalle) {
    suelo(g, 0, W, -.2, -13, .06, 0x8b8a5c); volumen(g, 0, 3.1, 0, -.25, 0, 3.3, rosa); volumen(g, 3.1, 3.95, .12, -.35, 0, 3.15, rosa); volumen(g, 7.1, 7.95, .12, -.35, 0, 3.15, rosa); volumen(g, 7.95, 14.7, 0, -.25, 0, 3.3, rosa); volumen(g, 14.7, W, .05, -.3, 0, 3.4, rosa)
    volumen(g, -.05, 3.1, .08, -.32, 3.3, 3.48, blanca); volumen(g, 2.9, 8.1, .35, -.6, 3.15, 3.4, 0xd9d6cc); volumen(g, 7.95, 14.7, .08, -.32, 3.3, 3.48, blanca); volumen(g, 14.6, W + .05, .14, -.38, 3.4, 3.6, blanca)
    for (const [a0, a1] of [[0, 3.1], [7.95, 14.7]]) pano(g, a0, a1, .05, .95, 0xb0a792, .012)
    volumen(g, 3.95, 7.1, -.05, -.12, .06, 2.35, granate)
    for (const [a0, a1] of [[.1, 1.5], [1.65, 3], [8.1, 9.5], [9.65, 11.2], [11.45, 12.8], [12.95, 14.6]]) { for (const x of [a0, a1]) panel(x, 2.15, .014, .1, 2.2, blanca); for (const y of [1.06, 3.2]) panel((a0 + a1) / 2, y, .014, a1 - a0, .1, blanca) }
    for (const [a0, a1] of [[.1, 1.5], [8.1, 9.5], [11.45, 12.8]]) panel((a0 + a1) / 2, 2.2, .014, a1 - a0, .1, blanca)
    panel(16, 1.2, .062, 1.75, 2.25, 0x7a3634, 'cortinaMetal'); for (const s of lados) panel(16 + s * .95, 1.25, .065, .14, 2.4, blanca); panel(16, 2.42, .065, 2, .12, blanca)
    // Casa rosa del fondo.
    volumen(g, 1.5, 12.5, -13, -20, 0, 5.4, 0xc9726c); volumen(g, 1.3, 12.7, -12.8, -20.2, 5.4, 5.6, blanca)
    for (const x of [3, 5.2, 7.4, 9.6]) { panel(x + .6, 4.1, -12.98, 1.4, 1.1, 0x5d6b72); panel(x + .6, 4.1, -12.97, .08, 1.1, blanca) }
  } else {
    for (const [a0, a1] of [[0, 3.1], [7.95, 14.7]]) juntas(g, a0, a1, .05, .95, .02); for (const [a0, a1] of [[3.1, 3.95], [7.1, 7.95]]) juntas(g, a0, a1, .05, 3.1, .13, .42, .26)
    for (const x of [4, 5.05, 6.05, 7.05]) panel(x, 1.2, -.035, .06, 2.3, tinte(granate, .7)); for (const y of [.12, 1.2, 2.3]) panel(5.5, y, -.035, 3.1, .06, tinte(granate, .7)); for (const x of [4.05, 5.05, 6.05]) line(x, .15, x + 1, 1.18, -.03, .04, tinte(granate, .7))
    for (let x = 4.05; x < 7.1; x += .19) box(x, 2.72, -.08, .035, .75, .035, 0x2f2a2a)
  }
}

// Transversales: Petot, Camacho y Linares ─────────────────────────────

// Costado de la casa blanca de la esquina de Sucre y tapia de adobe.
function adobePetotMgu(g, detalle) {
  const { W } = g, m = W - 3.2
  if (!detalle) {
    volumen(g, m, W, 0, -7, 0, 6.6, blanco); volumen(g, m - .15, W, .3, -7.2, 6.6, 6.75, 0xa9a59b); volumen(g, 0, m, 0, -6, 0, 4.3, 0xd6c7a9); g.quad([-.05, 4.35, .3], [m, 4.35, .3], [m, 5.4, -3.2], [-.05, 5.4, -3.2], teja); g.quad([m, 5.4, -3.2], [-.05, 5.4, -3.2], [-.05, 4.35, -6.2], [m, 4.35, -6.2], teja)
    pano(g, 0, W, .05, .75, 0x9a8069, .012)
  } else { for (const [x, y, b, h] of [[2, 2.6, 2, 1.4], [5.2, 3.4, 1.8, .8], [8.4, 2.2, 1.5, 1.5]]) remiendo(g, x, y, b, h, 0xc3b291); garabato(g, m - 1.6, m - .2, 1.6, 0x2f86ab); garabato(g, W - 2.8, W - .5, 1.2, 0x2a2b2e) }
  albardilla(g, detalle, 0, m, 4.38); vano(g, detalle, m + .9, m + 2, 4.7, 5.8, 0x7a5a3a, { tile: 'cortina' })
  for (const x of [m - 1.9, m - 4.7]) vano(g, detalle, x - .28, x + .28, 1.5, 3.2, 0x3a2c25, { tile: 'cristal', hojas: 1 })
}

// Casa de tres buhardillas: nervios blancos en cabrio sobre paños de ladrillo
// anaranjado; la medianera sur hacia la esquina lleva ladrillo visto y forjados.
function almenasPetotMgu(g, detalle) {
  const { W, panel, quad } = g, H = 8.2, naranja = 0xc4744f, ladrillo = 0xb1694a, n = 3, b = W / n
  const sur = g.plano(0, -9, 0, 0)
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, 0xefebe2); pano(g, 0, W, .05, 2.65, 0x9a5a44, .01); caja(g, 0, W, 2.65, 2.88, 0, .42, 0xefebe2); caja(g, 0, W, H - .06, H + .1, -9, .22, 0xefebe2)
    for (let k = 0; k < n; k++) {
      const m = (k + .5) * b
      for (const [x, w] of [[m - b * .32, b * .22], [m + b * .32, b * .22]]) { panel(x, 4.55, .015, w, 3.1, naranja) }
      for (const x of [k * b, (k + 1) * b]) { const [u, v] = [Math.max(0, x - b * .34), Math.min(W, x + b * .34)]; quad([x, 6.25, .02], [x, 6.25, .02], [v, H - .1, .02], [u, H - .1, .02], 0xa8583f) }
      quad([m - .72, 6.55, .03], [m + .72, 6.55, .03], [m + .38, 7.48, .03], [m - .38, 7.48, .03], 0x59666c)
    }
    for (let k = 0; k <= n; k++) caja(g, Math.max(0, k * b - .13), Math.min(W, k * b + .13), 0, 6.25, 0, .2, 0xefebe2)
    // Medianera sur de ladrillo con forjados de cemento y ventanucos altos.
    sur.mosaico(4.5, H / 2, .015, 9, H, 0xd8a892, 'ladrillo', 2.3, 2.1)
    for (const y of [2.75, 5.5, H - .15]) sur.panel(4.5, y, .022, 9, .22, 0xc7bfb2)
    for (const x of [.15, 4.5, 8.85]) sur.panel(x, H / 2, .022, .26, H, 0xc7bfb2)
  } else for (let k = 0; k < n; k++) { const m = (k + .5) * b; panel(m, 7.02, .04, .05, .92, 0xefebe2); for (let y = 3.1; y < 6.0; y += .22) for (const s of lados) panel(m + s * b * .32, y, .02, b * .22, .02, tinte(naranja, .8)) }
  ventanas(sur, detalle, [[2.0, 3.1, 6.2, 7.05], [5.8, 6.9, 6.2, 7.05]], 0x54382f, { tile: 'cristal' })
  for (let k = 0; k < n; k++) { const m = (k + .5) * b; for (const y of [3.1, 4.75]) vano(g, detalle, m - .55, m + .55, y, y + 1.25, 0x54382f, { tile: 'cortina' }); if (k < 2) hoja(g, detalle, m - 1.4, m + 1.4, 2.38, 0x8f4a34, { marco: 0x5f3024, hojas: 4 }); else hoja(g, detalle, m - .5, m + .5, 2.35, 0x5f3024) }
}

// Medianera del muro de cemento y la casa blanca, calle arriba.
function flancoMgu(g, detalle) {
  const { W, box, quad, mosaico } = g
  if (!detalle) {
    suelo(g, 0, W, -.2, -9, .05, 0x9d927e); volumen(g, 0, 5.4, 0, -.22, 0, 2.55, 0x9d9890); mosaico(2.7, 1.25, .012, 5, 1.5, 0xc9d0ca, 'ladrillo', 2.3, 2.1); volumen(g, -.05, 5.5, .05, -.28, 2.55, 2.68, 0xb0aba1)
    volumen(g, 5.4, 11.4, 0, -5, 0, 3, blanco); quad([5.3, 3.9, .25], [11.6, 2.9, .25], [11.6, 2.9, -5.2], [5.3, 3.9, -5.2], 0x8f5f52); quad([5.4, 3, 0], [11.4, 3, 0], [5.4, 3.85, 0], [5.4, 3.85, 0], blanco)
    volumen(g, 11.4, W, 0, -7, 0, 5.8, 0xe9e4d8); volumen(g, 11.2, W + .1, .3, -7.2, 5.8, 5.95, 0x8f5f52); box(5.45, 2.2, .06, .24, 4.4, .24, 0xb0aba1)
  } else garabato(g, 1.6, 4.4, 1.3, 0x4a86a8, .03)
  if (W > 13) ventanas(g, detalle, [[12.2, 13.8, 3.6, 4.8], [12.2, 13.8, 1, 2.2]], 0x4a3b36, { tile: 'cortina' })
}

// Ladera baldía con matorral seco sobre un bordillo de tierra.
function laderaMgu(g, detalle) {
  const { W, quad } = g, n = Math.max(4, Math.round(W / 3.2)), D = [.05, -1.2, -3.6, -7, -12]
  const Y = (i, j) => [.06, .7, 1.9, 2.9, 3.8][j] * (.75 + .5 * azar(i * 3 + j * 7)), X = (i) => i * W / n
  if (!detalle) for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) quad([X(i), Y(i, j), D[j]], [X(i + 1), Y(i + 1, j), D[j]], [X(i + 1), Y(i + 1, j + 1), D[j + 1]], [X(i), Y(i, j + 1), D[j + 1]], tinte(0xb39d78, .88 + .24 * azar(i * 5 + j)))
  for (let k = 0; k < Math.round(W / 2); k++) mata(g, detalle, (k + .5) * 2 + .7 * azar(k), .3 + 1.5 * azar(k + 3), -1.6 - 3.2 * azar(k + 3), .55 + .6 * azar(k + 8), .8 + .9 * azar(k + 5), [0xa58f5c, 0x94804f, 0x8a8a55][k % 3])
}

// Bloques de departamentos de la ladera, retirados tras una empalizada.
function condominioMgu(g, detalle) {
  const { W, panel, quad } = g, f = -5, blocs = [[1.5, W * .42, 0xe4e2dc, 0x9a8a78], [W * .54, W - 1, 0xb0483f, 0xe4e2dc]]
  if (!detalle) {
    suelo(g, 0, W, 0, f, .1, 0xb39d78)
    for (const [a0, a1, c, c2] of blocs) {
      volumen(g, a0, a1, f, -14, 0, 14.4, c); volumen(g, a0 - .2, a1 + .2, f + .3, -14.2, 14.4, 14.7, 0xd5d2ca); const L = a1 - a0
      for (const t of [.12, .5, .88]) volumen(g, a0 + L * t - .8, a0 + L * t + .8, f + .25, f, 0, 14.4, c2)
      for (let k = 0; k < 5; k++) for (const t of [.31, .69]) { const x = a0 + L * t; volumen(g, x - 1.2, x + 1.2, f + 1, f, .9 + k * 2.8, 1.8 + k * 2.8, 0xf0eee8); panel(x, 2.35 + k * 2.8, f + .02, 2.1, 1.2, 0x53626a) }
    }
  } else for (let x = .2; x < W; x += .32) quad([x - .06, .05, 0], [x + .06, .05, 0], [x + .06 + .1 * azar(x), 1.5 + .4 * azar(x), 0], [x - .06 + .1 * azar(x), 1.5 + .4 * azar(x), 0], 0x8a765c)
  if (!detalle) for (const y of [.6, 1.25]) caja(g, 0, W, y, y + .08, -.05, 0, 0x7a6850)
}

// Edificio anaranjado de la esquina del parque (hastial rebajado, fajas
// blancas, balcón curvo y zócalo negro) y, a su izquierda, el chalé crema
// de cubierta inclinada parda, puerta en arco y recercos de ladrillo.
function naranjaPos(g, detalle) {
  const { W, panel, quad, round, box, arch } = g, naranja = 0xcf7a45, b0 = 13.9, b1 = 22.9, m = (b0 + b1) / 2, H = 9.4
  const chale = 0xe5ddc8, mansarda = 0x623b2c, ladrillo = 0xa35339
  if (!detalle) {
    // Chalé crema de cubierta amansardada parda (panorámica 2025).
    volumen(g, 0, 11.6, 0, -9.5, 0, 4.1, chale)
    volumen(g, 0, 11.6, -2.1, -9.5, 4.1, 7.9, chale)
    caja(g, -.05, 11.65, 3.96, 4.12, 0, .34, 0xf0ebe0)
    quad([-.05, 4.12, .34], [11.65, 4.12, .34], [11.65, 7.9, -2.1], [-.05, 7.9, -2.1], mansarda)
    quad([-.05, 7.9, -2.1], [11.65, 7.9, -2.1], [11.65, 7.9, -9.6], [-.05, 7.9, -9.6], 0x7b5446)
    pano(g, 0, 11.6, .05, .82, 0x947c64, .014, 'piedra')
    // Recercos de ladrillo en la puerta en arco y ventanas bajas.
    arch(6.2, 2.25, .05, .72, .72, .22, ladrillo, 0x5c3629, 14)
    panel(6.2, 1.15, .03, 1.44, 2.2, 0x5c3629)
    for (const x of [1.5, 3.6, 8.9]) caja(g, x - .85, x + .85, 1.15, 2.55, 0, .06, ladrillo)
    // Dos buhardillas en la cubierta parda.
    for (const x of [4.2, 7.6]) { volumen(g, x - .75, x + .75, -.5, -2.2, 4.8, 6.8, chale); quad([x - .85, 6.75, -.35], [x + .85, 6.75, -.35], [x, 7.35, -1.6], [x, 7.35, -1.6], mansarda) }

    volumen(g, 11.6, b0, 0, -7, 0, 4, naranja); caja(g, 11.6, b0, 3.9, 4.06, 0, .08, blanco)
    volumen(g, b0, b1, .1, -9.5, 0, H, naranja); for (const d of [.1, -9.5]) { quad([b0, H, d], [b1, H, d], [m + 2.2, H + .95, d], [m - 2.2, H + .95, d], naranja); quad([m - 2.2, H + .95, d], [m + 2.2, H + .95, d], [m, H + 1.12, d], [m, H + 1.12, d], naranja) }
    const T = [[b0 - .15, H], [m - 2.2, H + 1], [m, H + 1.18], [m + 2.2, H + 1], [b1 + .15, H]]; for (let k = 1; k < T.length; k++) faldon(g, T[k - 1], T[k], .35, -9.8, 0xb9b2a6, blanco)
    for (const y of [2.95, 5.85, 8.75]) { caja(g, b0, b1, y, y + .22, .1, .16, blanco); if (y < 8) caja(g, b1, W - .2, y, y + .22, 0, .12, blanco) }
    volumen(g, b1, W - .4, 0, -8, 0, 7.6, naranja); volumen(g, b1, W, 0, -8, 0, 3, naranja); round(W - 1.35, 3.17, 4.05, -.35, 1.35, naranja, 1.35, 16); volumen(g, b1 - .1, W - .1, .15, -8, 7.6, 7.75, blanco)
    pano(g, 11.6, W, .05, .85, 0x3a3d40, .115); box(b1 - .7, 10.6, -2, 1, 1.1, 1, 0x232426); panel(b1 - .2, 6.5, .12, .07, 6.4, 0x8a4a32)
  } else {
    juntas(g, 11.6, W, .05, .85, .125, .42, .27); garabato(g, 7.8, 10.2, 1.25, 0x3a3b40)
    for (let k = 0; k < 4; k++) g.frame(b1 + .35 + k * .55, 1.6, .06, .38, .9, 0x6d3a28, .05, .04)
  }
  const o = { tile: 'cortina', hojas: 3, d: .14 }
  for (const y of [1.25, 4, 6.95]) ventanas(g, detalle, [[b0 + 1.4, b0 + 3.8, y, y + 1.2], [b1 - 3.4, b1 - 1.2, y, y + 1.2]], blanco, y < 2 ? { ...o, reja: blanco } : o)
  vano(g, detalle, b1 + .7, b1 + 1.7, 4.2, 5.7, blanco, { tile: 'cortina' }); hoja(g, detalle, 12.2, 13.2, 2.3, 0x8a4a32)
  ventanas(g, detalle, [[.9, 2.1, 1.35, 2.38], [3.0, 4.2, 1.35, 2.38], [8.3, 9.5, 1.35, 2.38]], 0x5c3629, { d: .07, tile: 'cristal', reja: 0x3f322c })
  ventanas(g, detalle, [[3.7, 4.7, 5.3, 6.5], [7.1, 8.1, 5.3, 6.5]], 0x5c3629, { d: -.46, tile: 'cortina' })
}

// Camacho, acera este al sur de Sucre: casa blanca de planta alta corrida
// sobre un zócalo de sillares.
function blancaCam(g, detalle) {
  const { W } = g
  if (!detalle) {
    volumen(g, 0, 4.4, 0, -8, 0, 6.9, blanco); volumen(g, -.05, 4.5, .15, -8.2, 6.9, 7.02, 0x9c8a80)
    volumen(g, 4.4, W, 0, -8, 0, 5.9, blanco); volumen(g, 4.4, W, .55, 0, 2.75, 5.9, blanco); volumen(g, 4.35, W + .05, .6, -.05, 2.66, 2.8, 0xa98a80); g.quad([4.3, 5.95, .75], [W + .1, 5.95, .75], [W + .1, 6.6, -8.2], [4.3, 6.6, -8.2], 0x8d6f66)
    pano(g, 0, W, .05, 1.25, 0xbfae92, .012, 'piedra')
  } else { garabato(g, .8, 2.4, 1.9, 0x2c2d30); garabato(g, 6.6, 8.2, 1.5, 0x2f86ab); garabato(g, 2.8, 4, 1.6, 0x3a3b3e) }
  ventanas(g, detalle, [[7.4, 9, 3.85, 5.15], [11.8, 13.4, 3.85, 5.15], [16.4, 18, 3.85, 5.15], [20.8, 22.4, 3.85, 5.15]], 0x9a7a52, { tile: 'cortina', d: .59 })
  ventanas(g, detalle, [[5.4, 6.4, 1.35, 2.45], [14.4, 15.4, 1.35, 2.45], [17, 18, 1.35, 2.45], [22.4, 23.6, 1.35, 2.45]], 0x4a3a32, { tile: 'cristal', reja: 0x3a3230 }); hoja(g, detalle, 9.8, 11, 2.45, 0x4e3428); hoja(g, detalle, 19.4, 21.4, 2.45, 0x5d4a3e)
}

// Edificio claro de recercados rosados, tres columnas de ventanas gemelas.
function rosadaCam(g, detalle) {
  const { W, H } = g, rosado = 0xc98f86, n = 4, b = W / n
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, 0xefe6dc); for (let k = 0; k <= n; k++) caja(g, Math.max(0, k * b - .14), Math.min(W, k * b + .14), 0, H, 0, .16, rosado)
    for (let y = 2.85; y < H; y += 2.75) caja(g, 0, W, y, y + .2, 0, .22, rosado); caja(g, -.05, W + .05, H - .1, H + .12, -9, .3, rosado); pano(g, 0, W, .05, .6, 0x8f6a60, .012)
  }
  for (let k = 0; k < n; k++) { const m = (k + .5) * b; for (let y = 3.75; y + 1.3 < H; y += 2.75) vano(g, detalle, m - .85, m + .85, y, y + 1.35, 0x8a5a4c, { tile: 'cortina' }); if (k === 1) hoja(g, detalle, m - .55, m + .55, 2.5, 0x5a332c); else hoja(g, detalle, m - 1.05, m + 1.05, 2.45, 0x8f3a34, { marco: 0x5d2622, hojas: 4 }) }
}

// Esquina de Murguía: casa baja de teja pintada de verde y blanco por una
// telefónica, con la puerta de la ochava.
function verdeCam(g, detalle) {
  const { W, quad, label } = g, lima = 0x8cc63f
  if (!detalle) {
    volumen(g, 0, W - .25, 0, -7, 0, 4.1, 0xf0efec); volumen(g, W - .25, W - .02, 0, -.25, 0, 4.1, 0xf0efec); quad([0, .05, .012], [W, .05, .012], [W, 1.5, .012], [0, 1, .012], lima); quad([0, .05, .014], [.7, .05, .014], [.5, 4, .014], [0, 4, .014], lima); caja(g, .9, W - .3, 3.35, 3.46, 0, .09, 0xdedbd2)
    quad([-.05, 4.1, .5], [W + .3, 4.1, .5], [W - 3, 5.3, -3.6], [-.05, 5.3, -3.6], 0xb8957a)
  } else {
    for (let a = 0; a < W + .3; a += .26) g.box(a, 4.12, .48, .16, .1, .1, tinte(0xb8957a, .85 + .35 * azar(a))); label('VIVA', W * .3, 2.85, .02, 1.5, .5, 0x6fae2c); label('VIVA', W * .72, 2.85, .02, 1.7, .55, 0x6fae2c)
  }
  hoja(g, detalle, W * .5, W * .5 + .8, 2.35, 0x3f2620); vano(g, detalle, 1.1, 1.8, 1.4, 2.5, 0x4a3a32, { tile: 'cristal', hojas: 1 })
}

// Jardín de la esquina del Postel sobre Petot: el bloque de aulas (con su cara
// oeste unificada) lo dibuja postelAulas; los árboles de copa y la farola van
// en parquePostel. Aquí van el muro norte del patio, el césped en escuadra, la
// verja verde de arquillos dentro de la línea municipal y los setos recortados.
function flancoPostelPet(g, detalle) {
  const { W, line } = g, a0 = 3.0, reja = 0x2f7d4a
  if (!detalle) {
    // Muro del patio al norte de las aulas.
    volumen(g, 0, a0, 0, -.32, 0, 3.35, 0xd8ccb4)
    caja(g, -.02, a0 + .02, 3.35, 3.48, -.38, .06, 0xb8ac96)
    // Césped sobre el suelo del bloque (0,145 > 0,13) enlazando con el parque Postel.
    suelo(g, a0, W, -.05, -2.5, .145, 0x6f9150)
    caja(g, a0, W, .13, .24, -.16, -.02, 0xb7b1a5)
    caja(g, a0, W, .29, .34, -.08, -.03, reja)
  } else {
    for (let x = a0 + .15; x < W - .25; x += .46) {
      for (let k = 0; k < 4; k++) {
        const t = k * Math.PI / 4, u = (k + 1) * Math.PI / 4
        line(x + .23 - .23 * Math.cos(t), .48 + .27 * Math.sin(t), x + .23 - .23 * Math.cos(u), .48 + .27 * Math.sin(u), -.05, .024, reja)
      }
      line(x, .22, x, .48, -.05, .024, reja)
    }
  }
  // Setos redondeados bien retirados dentro del jardín.
  for (const [x, d, r, h, c] of [
    [17.6, -1.35, .58, 1.25, 0x456334],
    [20.2, -1.35, .62, 1.32, 0x4d6b38],
    [23.0, -1.35, .58, 1.22, 0x456334],
    [25.6, -1.35, .6, 1.28, 0x4d6b38],
  ]) mata(g, detalle, x, .16, d, r, h, c)
}
const jardinPostelPet = () => {}

export const fachadasMurguiaColegios = {
  adobeMgu, ocreMgu, rampaMgu, terracotaMgu, espigaMgu, hastialMgu, postesMgu,
  curvaMgu, oxidoMgu, salmonMgu, pizarraMgu, rosaMgu,
  adobePetotMgu, almenasPetotMgu, flancoMgu, laderaMgu, condominioMgu, naranjaPos, flancoPostelPet, jardinPostelPet, blancaCam, rosadaCam, verdeCam,
}
