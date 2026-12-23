import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { sobreMuro } from './surtidoTiendas'
import { balda, filas } from './puestosHospital'
import { banquito, botella, carton, estuche, golosinas, java, lona, panes, refrescos, ristra } from './generoCalle'
import { abscisa, bloque, faldones, hierro, hueco, lados, lienzo, prisma, tono, vidriera } from './piezasSucreMontes'

// Colegio Evangélico William Booth (Ejército de Salvación), esquina suroeste
// de Sucre y Washington: ladrillo pintado de malva, fajas y bajantes blancas,
// miradores trapeciales a cada lado de una pareja de pilastras y planta baja
// ciruela sobre zócalo azul. Abscisas desde Washington hacia Camacho (a=0 al
// este). El colegio está retirado de la línea de las casas del oeste.
const malva = 0x8a7075, ciruela = 0x6a434f, frambuesa = 0x803f51, azul = 0x5c7e96, faja = 0xefece6
const alero = 0x8a7768, azulTorre = 0x557a9d, guinda = 0x8f5361
const PB = 3.7, V = .78
// Suelo de cada planta y banda de ventanas.
const plantas = [[4.1, 4.95, 6.35], [7.25, 8, 9.35], [10.2, 10.95, 12.2]]
const cielo = tono(0x8db4bd, 'visillo'), crudo = tono(0xb3ac9d, 'visillo')

function muroBajo(g, a0, a1, base = .6, d = 0) {
  lienzo(g, a0, a1, 2.2, PB, d + .006, ciruela, 'pintado')
  lienzo(g, a0, a1, base, 2.2, d + .006, frambuesa, 'pintado')
  lienzo(g, a0, a1, 0, base, d + .012, azul)
}
// Vitral con cerco dorado y cuadros azules y ámbar.
function vitral(g, detalle, a0, a1, y0, y1) {
  const { panel, box } = g, x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  if (!detalle) {
    panel(x, y, .02, b, h, 0x463a26)
    panel(x, y, .03, b * .64, h * .76, tono(0x8f9399, 'visillo'), 'visillo')
    box(x, y0 - .07, .1, b + .4, .13, .22, 0x5d3a4a)
    return
  }
  for (let j = 0; j < 9; j++) for (const s of lados)
    panel(x + s * b * .41, y0 + h * (j + .5) / 9, .032, b * .12, h * .075, j % 3 ? 0x2c4168 : 0x8f6a34)
  for (let i = 0; i < 4; i++) for (const s of lados)
    panel(x + b * (i - 1.5) * .17, y + s * h * .43, .032, b * .12, h * .075, i % 2 ? 0x2c4168 : 0x8f6a34)
  for (let i = 0; i <= 5; i++) panel(x + b * (i / 5 - .5), y, .045, .035, h, 0x8a6f3a)
  for (let i = 0; i <= 7; i++) panel(x, y + h * (i / 7 - .5), .047, b, .03, 0x8a6f3a)
}
function ventanaBaja(g, detalle, a0, a1, y0 = 1.9, y1 = 3.3) {
  vidriera(g, detalle, (a0 + a1) / 2, (y0 + y1) / 2, a1 - a0, y1 - y0, .02, { marco: 0xa7a296, tile: 'cortina', tinte: 0xffffff, hojas: 4, cruz: 0, alf: 0x5d3a4a })
}

// Cuerpo volado de tres paños alrededor de la pareja de pilastras: ventana
// hundida, plano oblicuo y frente, a cada lado.
function mirador(g, detalle, [r0, r1, f0, p0, p1, f1, s0, s1], cima, n) {
  const caras = [[r1, 0, f0, V, .06], [f1, V, s0, 0, -.06]].filter(([a, , b]) => b - a > .15)
  if (!detalle) {
    prisma(g, [[r1, 0], [f0, V], [f1, V], [s0, 0]], PB + .02, cima, malva, null)
    prisma(g, [[r1, 0], [f0, V], [f1, V], [s0, 0]], PB, PB + .02, faja, null)
    lienzo(g, f0, f1, PB + .4, cima, V + .004, malva, 'pintado')
    for (const [a, d, b, e] of caras) {
      const c = g.plano(a, d, b, e)
      lienzo(c, 0, c.W, PB + .4, cima, .004, malva, 'pintado')
    }
    // Fajas de losa que siguen el quiebro del mirador.
    for (const y of [PB + .2, ...plantas.slice(1, n).map(([s]) => s - .2)]) {
      const v = .1
      prisma(g, [[r1 - .1, v], [f0 - .04, V + v], [f1 + .04, V + v], [s0 + .1, v]], y - .2, y + .2, faja)
    }
    for (const p of [p0, p1]) bloque(g, p - .14, p + .14, V, V + .2, PB + .3, cima + .15, 0x7d6b77)
  }
  for (const [s, y0, y1] of plantas.slice(0, n)) {
    const y = (y0 + y1) / 2, h = y1 - y0, tinte = s < 5 && g.p.o < 40 ? cielo : crudo
    const o = { tinte, alf: 0x5d3a4a }
    if (r1 - r0 > .3) vidriera(g, detalle, (r0 + r1) / 2 + .02, y, r1 - r0 - .06, h, .015, o)
    if (s1 - s0 > .3) vidriera(g, detalle, (s0 + s1) / 2 - .02, y, s1 - s0 - .06, h, .015, o)
    if (p0 - f0 > .3) vidriera(g, detalle, (f0 + p0 - .14) / 2, y, p0 - f0 - .2, h, V + .015, o)
    if (f1 - p1 > .3) vidriera(g, detalle, (p1 + .14 + f1) / 2, y, f1 - p1 - .2, h, V + .015, o)
    for (const [a, d, b, e] of caras) {
      const c = g.plano(a, d, b, e)
      vidriera(c, detalle, c.W / 2, y, c.W - .08, h, .015, o)
    }
  }
  // Pie derecho blanco bajo la pilastra este.
  if (!detalle) bloque(g, p0 - .16, p0 + .14, V - .3, V - .02, 0, PB, faja)
}

const escudoPts = [[-.5, .38], [-.3, .5], [0, .42], [.3, .5], [.5, .38], [.47, -.05], [.3, -.32], [0, -.5], [-.3, -.32], [-.47, -.05]]
function escudo(g, x, y, d, b, h, c) {
  const p = escudoPts.map(([a, t]) => [x + a * b, y + t * h, d])
  const o = [x, y, d]
  for (let i = 0; i < p.length; i++) g.quad(o, p[(i + 1) % p.length], p[i], p[i], c)
}

function porton(g, detalle, a0, a1) {
  const { panel, label, line } = g, x = (a0 + a1) / 2
  if (!detalle) {
    panel(x, 1.62, .02, a1 - a0, 3.24, tono(0x252b4c, 'metal'), 'metal')
    panel(x, 3.46, .02, a1 - a0, .46, 0x2a2628)
    escudo(g, x, 1.72, .03, 2.5, 2.75, 0xc6442f)
    escudo(g, x, 1.76, .036, 1.72, 1.95, 0x23284a)
    escudo(g, x, 1.82, .042, 1.2, 1.3, 0xf1ebe0)
    escudo(g, x, 1.82, .048, 1.08, 1.18, 0xb9282c)
    return
  }
  label('WILLIAM BOOTH', x, 2.72, .06, 1.9, .27, 0xf0c94d)
  label('COLEGIO', x - .98, 1.75, .06, 1.35, .27, 0xf0c94d, 0, -1.33)
  label('EVANGÉLICO', x + .96, 1.62, .06, 1.55, .25, 0xf0c94d, 0, 1.3)
  label('EJÉRCITO', x, 2.08, .06, .8, .17, 0xf6f1e4)
  label('DE', x, 1.83, .06, .3, .15, 0xf6f1e4)
  label('SALVACIÓN', x, 1.58, .06, .74, .15, 0xf6f1e4)
  // Celosía de hierro sobre el portón.
  const n = 9, b = (a1 - a0) / n
  for (let i = 0; i < n; i++) {
    line(a0 + i * b, 3.26, a0 + (i + .5) * b, 3.66, .06, .035, faja)
    line(a0 + (i + .5) * b, 3.66, a0 + (i + 1) * b, 3.26, .06, .035, faja)
  }
  for (const [a, y] of [[a0 + .3, 1.7], [a1 - .25, 2.5], [a1 - .28, 1.8], [a0 + .55, 1.55]]) panel(a, y, .055, .28, .36, 0xe9e6df)
}

// Reparto de los módulos entre bajantes: [r0,r1] ventana hundida, f0 inicio
// del frente, p0 y p1 pilastras, f1 fin del frente, [s0,s1] hundida.
const modulos = [
  [5.45, 7.05, 8.15, 9.1, 10.6, 11.55, 12.05, 12.95],
  [14.4, 15.15, 15.6, 16.3, 17.75, 18.6, 19.2, 20.3],
  [28.8, 29.9, 30.65, 31.7, 32.7, 33.7, 34.1, 35.1],
  [37.3, 38.2, 38.5, 39.5, 40.4, 41.35, 42.25, 43.2],
  [45.2, 46.2, 46.75, 47.7, 48.6, 49.6, 50.6, 51.6],
  [52.95, 53.6, 53.75, 55, 55.65, 56.9, 57.9, 59],
]
const bajantes = [4.33, 13.27, 21.45, 25.15, 27.75, 36.15, 44.2]
const vitrales = [[6.05, 7.4], [10.75, 12.05], [14.5, 15.8], [18.55, 19.95]]
const bajas = [[28.9, 30.8], [32.95, 34.9], [37.3, 39], [41.2, 43], [45, 46.8], [49.8, 51.5], [55.2, 56.5], [57.85, 58.6]]

function boothSucM(g, detalle) {
  const { W, H, p, box, panel, label, ring } = g, en = abscisa(g), o = p.o, fin = o + p.width
  const dentro = a => a >= o - .1 && a < fin - .02
  const n = p.pisos || 4, cima = H
  if (!detalle) {
    // Planta baja más hundida bajo la losa en el tramo oeste.
    muroBajo(g, 0, W, o > 26 ? .95 : .55)
    lienzo(g, 0, W, PB, cima, .006, malva, 'pintado')
    for (const y of [PB + .2, ...plantas.slice(1, n - 1).map(([s]) => s - .2), cima - .12]) bloque(g, 0, W, 0, .1, y - .2, y + .2, faja)
    faldones(g, { d0: V + .75, d1: -8.4, y: cima + .22, alto: 1.5, cumbre: .5, c: alero })
    if (o > 26) bloque(g, 0, W, 0, V + .12, PB, PB + .3, faja)
  } else for (let a = .5; a < W; a += 1.25) box(a, cima + .12, .55, .1, .14, 1.7, 0x5d4a3f)
  for (const m of modulos) if (dentro(m[3])) mirador(g, detalle, m.map(a => en(a)), cima, n - 1)
  for (const [a0, a1] of vitrales) if (dentro(a0)) vitral(g, detalle, en(a0), en(a0) + a1 - a0, 1.85, 3.45)
  for (const [a0, a1] of bajas) if (dentro(a0)) ventanaBaja(g, detalle, en(a0), en(a0) + a1 - a0)
  if (!detalle) for (const a of bajantes) if (dentro(a)) bloque(g, en(a) - .15, en(a) + .15, 0, .13, 0, cima + .1, faja)
  if (dentro(21.6)) {
    // Zaguán: portón con el escudo y corredores abiertos con malla encima.
    const a0 = en(21.62), a1 = en(24.98), x = (a0 + a1) / 2
    porton(g, detalle, a0, a1)
    if (!detalle) for (const [y, h] of [[6.2, .7], [9.1, .75], [12, .85]]) {
      panel(x, y, .015, a1 - a0, h, 0x3b3531)
      panel(x, y, .025, a1 - a0, h, 0xb7b0a4, 'malla')
    }
    // Paño del emblema junto al portón.
    const b0 = en(25.45), b1 = en(27.5), z = (b0 + b1) / 2
    if (!detalle) {
      bloque(g, b0 - .1, b1 + .1, 0, .08, 5.55, 5.75, faja)
      panel(z, 8.3, .03, b1 - b0, 3.1, 0x3f6357)
      escudo(g, z, 8.3, .04, 1.65, 2.3, 0xf1f0ea)
      panel(z, 12, .015, b1 - b0, .9, 0x3b3531)
    } else {
      label('EJÉRCITO DE SALVACIÓN', z, 9, .06, 1.35, .15, 0x4b5b57)
      label('WILLIAM', z, 8.45, .06, .8, .2, 0x4b5b57)
      label('BOOTH', z, 8.18, .06, .65, .2, 0x4b5b57)
      ring(z, 8.32, .05, .5, .42, .03, 0xc9a13f, 16)
      label('ORURO', z - .32, 7.72, .06, .4, .1, 0x4b5b57, 0, -.6)
      label('BOLIVIA', z + .32, 7.75, .06, .45, .1, 0x4b5b57, 0, .6)
    }
  }
  if (!detalle && dentro(28) && o < 28) puestoBase(sobreMuro(g, en(28.9)))
  if (detalle && dentro(31)) aerosol(g, en(31.2), .5, .34)
  if (detalle && dentro(35)) aerosol(g, en(35), .44, .4)
  if (dentro(53.1)) {
    // Ingreso al colegio con reja plegable, y segunda reja del extremo.
    const a = en(53.95)
    hueco(g, detalle, ['x', a - .88, a + .88, .08, 3, { col: 0x1f1b1b }])
    if (detalle) for (const s of lados) for (let i = 0; i < 5; i++) panel(a + s * (.85 - i * .09), 1.55, .06, .03, 2.9, 0x6d3f34)
    else box(a - 1.15, 1.75, .07, .34, 1.7, .12, faja)
    const b = en(59.6)
    hueco(g, detalle, ['p', b - .55, b + .55, .08, 3, { col: 0x5a3a33, tile: 'malla' }])
    for (const v of [59.25, 59.85]) for (const [, y0, y1] of plantas.slice(0, 2)) vidriera(g, detalle, en(v), (y0 + y1) / 2, .3, y1 - y0, .015, { hojas: 1, cruz: null })
  }
}

// «TE AMO» con aerosol, a mano alzada como en la foto: trazos y no letra de molde.
const letras = [[[[-.05, .95], [.75, 1]], [[.36, 1], [.3, 0]]], [[[.62, 1.02], [.05, .92], [.02, .04], [.66, .1]], [[.04, .5], [.5, .55]]], [], [[[0, -.02], [.3, .98], [.42, .95], [.62, .02]], [[.1, .34], [.56, .4]]], [[[0, 0], [.1, .96], [.42, .3], [.72, 1.02], [.84, -.04]]], [[[.36, .98], [.08, .8], [.02, .3], [.3, 0], [.62, .22], [.64, .76], [.3, 1]]]]
function aerosol(g, x, y, h) {
  letras.forEach((trazos, i) => trazos.forEach((t) => { for (let k = 1; k < t.length; k++) g.line(x + (i - 3) * h * .86 + t[k - 1][0] * h * .9, y + (t[k - 1][1] - .5 + .05 * (i % 3)) * h, x + (i - 3) * h * .86 + t[k][0] * h * .9, y + (t[k][1] - .5 + .05 * (i % 3)) * h, .04 + k * .001, .032, 0x2a2c31) }))
}
// Puesto de golosinas arrimado al muro: lona azul vencida sobre palos, mesa
// forrada y las ristras colgando del borde (vista de calle, marca de 2022).
function puestoBase(k) {
  const palo = 0x6b5238, r = random(28)
  k.caja(0, 1.42, .1, 2.5, 2.1, .06, 0x2b2c31)
  lona(k, [[-1.62, 1.98, 1.82], [1.5, 1.9, 1.78], [1.42, 2.62, .1], [-1.5, 2.66, .1]], 0x2f5088, { cae: .2, nu: 14, nv: 5, seed: 5, polvo: .09 })
  for (const [a, b] of [[[-1.58, 0, 1.76], [-1.6, 2.02, 1.8]], [[1.45, 0, 1.72], [1.48, 1.94, 1.76]], [[-1.6, 2, 1.8], [1.48, 1.92, 1.76]], [[-1.45, 0, .2], [-1.48, 2.6, .14]], [[1.38, 0, .2], [1.4, 2.58, .14]]]) k.viga(a, b, .045, palo)
  // Mesa forrada de hule, con el cajón de abajo a la vista.
  k.caja(0, .84, .82, 2.5, .05, .86, 0x7d5a3b)
  k.paño([-1.25, .3, 1.262], [1.25, .3, 1.262], [1.25, .87, 1.255], [-1.25, .87, 1.255], 0x9c3440)
  for (const s of lados) k.paño([s * 1.255, .3, .42], [s * 1.255, .3, 1.25], [s * 1.255, .87, 1.25], [s * 1.255, .87, .42], 0x8a2d39)
  for (const s of lados) k.caja(s * 1.15, .16, 1.15, .06, .32, .06, palo)
  balda(k, -1.2, 1.2, 1.16, .52, .3, 0x8a6240, r); balda(k, -1.2, 1.2, 1.5, .36, .26, 0x8a6240, r); balda(k, -1.2, 1.2, 1.84, .28, .22, 0x8a6240, r)
}
function puestoGenero(k) {
  const r = random(29), amarillas = [[0xe6bd2a, 0xf7efc0], [0xeed02a, 0xc9302b], [0xd8a81f, 0xf5ea9a]]
  for (let i = 0; i < 12; i++) { const a = -1.25 + i * 2.5 / 12, b = a + 2.5 / 12, e = i % 2 ? .012 : 0; k.paño([a, .3, 1.27 + e], [b, .3, 1.282 - e], [b, .872, 1.268], [a, .872, 1.268], tinte(0x9c3440, i % 2 ? .9 : 1.08)) }
  k.paño([-1.27, .868, 1.27], [1.27, .868, 1.27], [1.27, .868, .4], [-1.27, .868, .4], 0xb5444f)
  filas(k, r, -1.18, 1.18, .87, 1.02, .16, .2, golosinas, { capas: 3, atras: .12, alto: .035 })
  filas(k, r, -1.18, 1.18, 1.16, .5, .17, .24, [...golosinas, ...panes]); filas(k, r, -1.18, 1.18, 1.5, .34, .17, .25, golosinas); filas(k, r, -1.18, 1.18, 1.84, .26, .18, .26, panes, { capas: 1 })
  for (let i = 0; i < 6; i++) estuche(k, -.98 + i * .39, .875, 1.22, .3, .15, golosinas[(i * 5) % 12], 7)
  for (let i = 0; i < 9; i++) { const s = -1.4 + i * .35; if (i !== 4) ristra(k, s, 1.86 - .1 * Math.sin(Math.PI * i / 8), 1.66, i < 2 || i > 6 ? 6 : 2 + i % 2, .16, .2, i % 3 === 1 ? golosinas[(i * 7) % 12] : amarillas[i % 3], r) }
  java(k, -.8, 0, 1.0, .4, .27, .3, 0x9c2f2b); java(k, -.35, 0, 1.0, .4, .27, .3, 0x2c5da0)
  for (let i = 0; i < 4; i++) botella(k, .84 + i * .11, .872, .92, .045, .32, refrescos[(i * 3) % 8])
  banquito(k, 1.85, 0, 1.1, .32, .42, 0x3f6f9f)
  carton(k, .5, .02, 1.0, .42, .26, .32, { abierto: true })
}
boothSucM.menudo = (g, comun) => {
  comun()
  const { p } = g
  if (28 >= p.o && 28 < p.o + p.width && p.o < 28) puestoGenero(sobreMuro(g, abscisa(g)(28.9)))
}

// Chaflán de la torre azul: portón guindo con malla dorada encima, gran
// ventana en arco, escudo rojo del Ejército de Salvación y ventana alta.
const CH = 2.55
function esquinaBoothSucM(g, detalle) {
  const { W, H } = g, en = abscisa(g), F = -9
  if (!detalle) {
    // El fondo se cierra hacia dentro: el costado de Washington es otro lote.
    prisma(g, [[.42, -CH - .1], [CH + .1, -.42], [W, -.02], [W, F], [1.6, -CH - 1.2]], 0, PB, ciruela)
    prisma(g, [[0, -CH], [CH, 0], [W, 0], [W, F], [.9, -CH - .5]], PB, H, malva, 0x8f8a83)
    lienzo(g, CH, W, PB + .4, H, .006, malva, 'pintado')
    muroBajo(g, CH + .1, W, .55, -.01)
    for (const y of [PB + .2, 7.05, 10, H - .12]) bloque(g, CH, W, 0, .1, y - .2, y + .2, faja)
    faldones(g, { a0: CH + .2, d0: V + .4, d1: -8.4, y: H + .22, alto: 1.5, cumbre: .5, c: alero })
  }
  vitral(g, detalle, en(3.1), en(4.05), 1.85, 3.45)
  for (const [, y0, y1] of plantas) vidriera(g, detalle, en(3.55), (y0 + y1) / 2, 1.05, y1 - y0, .015, { alf: 0x5d3a4a })
  const abajo = g.plano(.42, -CH - .1, CH + .1, -.42), B = abajo.W / 2
  const c = g.plano(0, -CH, CH, 0), C = c.W / 2
  if (!detalle) {
    muroBajo(abajo, 0, abajo.W, .5)
    for (const s of lados) bloque(abajo, B + s * .95 - .07, B + s * .95 + .07, 0, .08, 0, PB, faja)
    abajo.panel(B, 3.15, .02, 1.7, 1, 0x2a2524)
    lienzo(c, 0, c.W, PB, H, .006, azulTorre, 'pintado')
    for (const y of [PB + .2, 7.7, 10.4, H - .12]) bloque(c, -.06, c.W + .06, 0, .13, y - .16, y + .16, faja)
    c.panel(C, 5.35, .02, 1.7, 1.75, 0x3a3027)
    c.arch(C, 6.2, .06, .85, .85, .1, azulTorre, 0x3a3027, 14, .05)
    c.panel(C, 11.65, .02, 1.7, .95, 0x3a3027)
    escudo(c, C, 9.1, .05, 1.42, 1.65, 0xf1ebe0)
    escudo(c, C, 9.1, .06, 1.3, 1.52, 0xc03a37)
    bloque(abajo, B + 1.12, B + 1.62, .01, .04, 1.55, 2.25, 0xb5303a)
  } else {
    for (const [y0, y1, m] of [[2.7, 3.62, abajo], [4.5, 6.2, c], [11.2, 12.1, c]]) {
      const x = m === c ? C : B, n = Math.round((y1 - y0) / .28)
      for (let i = 0; i <= 6; i++) m.panel(x - .82 + i * 1.64 / 6, (y0 + y1) / 2, .05, .035, y1 - y0, 0xc79f4b)
      for (let i = 0; i <= n; i++) m.panel(x, y0 + (y1 - y0) * i / n, .052, 1.68, .035, 0xc79f4b)
    }
    for (let j = 1; j < 6; j++) c.line(C, 6.2, C + .82 * Math.cos(j * Math.PI / 6), 6.2 + .82 * Math.sin(j * Math.PI / 6), .06, .035, 0xc79f4b)
    c.label('EJÉRCITO', C, 9.42, .075, 1, .22, 0xf7e9c8, 0, .1)
    c.label('DE', C, 9.13, .075, .35, .18, 0xf7e9c8, 0, .1)
    c.label('SALVACIÓN', C, 8.84, .075, .98, .2, 0xf7e9c8, 0, .1)
    abajo.box(B, 2.55, .05, .9, .16, .06, 0xe8e4da)
  }
  hueco(abajo, detalle, ['p', B - .84, B + .84, .06, 2.4, { col: 0x4a241d, hojas: 2, rec: null }])
}

// Costado de Washington: las mismas cuatro plantas sin miradores, con las
// ventanas hundidas entre pies derechos. Sólo se ve en escorzo desde la
// esquina; el número de módulos sigue el largo de la cubierta en el satélite.
function costadoBoothSucM(g, detalle) {
  const { W, H, box } = g, n = Math.round(W / 4.1), b = W / n
  if (!detalle) {
    lienzo(g, 0, W, 2.1, H, .006, guinda, 'pintado')
    lienzo(g, 0, W, .5, 2.1, .006, 0x7e3a4b, 'pintado')
    lienzo(g, 0, W, 0, .5, .012, azul)
    for (const y of [PB + .2, 7.05, 10, H - .12]) bloque(g, 0, W, 0, .12, y - .16, y + .16, faja)
    for (let i = 0; i <= n; i++) bloque(g, Math.max(0, i * b - .13), Math.min(W, i * b + .13), 0, .15, 0, H, faja)
    faldones(g, { d0: .75, d1: -8.4, y: H + .22, alto: 1.5, cumbre: .5, c: alero })
  } else for (let a = .5; a < W; a += 1.4) box(a, H + .12, .4, .1, .14, .9, 0x5d4a3f)
  for (let i = 0; i < n; i++) {
    const x = (i + .5) * b
    for (const [, y0, y1] of plantas) for (const s of lados)
      vidriera(g, detalle, x + s * b * .22, (y0 + y1) / 2, b * .36, y1 - y0, .015, { hojas: 2 })
    if (i % 4 === 2) hueco(g, detalle, ['p', x - .75, x + .75, .06, 2.7, { col: 0x5a3329, hojas: 2, rec: null }])
    else ventanaBaja(g, detalle, x - .85, x + .85, 1.7, 2.9)
  }
}

export const fachadasBooth = { boothSucM, esquinaBoothSucM, costadoBoothSucM }
