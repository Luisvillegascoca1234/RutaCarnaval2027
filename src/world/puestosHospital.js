import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { balde, banquito, bolsa, botella, carton, estuche, golosinas, java, lata, lona, panes, plancha, refrescos, ristra, sobreAcera } from './generoCalle'

// Puestos de la acera del hospital en San Felipe, según la vista de calle: dos
// de plancha con toldo verde, uno de lonas sobre la malla, la mesa de desayunos
// bajo la lona celeste y el quiosco rojo de la esquina. s crece hacia 6 de
// Octubre y d hacia la calzada, desde la esquina de Tarija.
const { cos, sin } = Math, lados = [-1, 1], fierro = 0x4d5351, madera = 0x8a6240
const O = [-865.4, 1815.95], giro = Math.atan2(-16.75, -96.9), P = (s, d) => [O[0] + s * cos(giro) - d * sin(giro), O[1] + s * sin(giro) + d * cos(giro)]
const una = (r, l) => l[Math.floor(r() * l.length)]

export function puestosHospital(conjunto) {
  const puesto = (s, d, l, f, base, cercano, inscripciones) => conjunto(...P(s, d), giro, (bloqueo) => {
    for (let i = -l / 2; i <= l / 2; i += .35) bloqueo(i, 0, f / 2 + .1)
    return (g) => base(sobreAcera(g))
  }, { menudo: cercano && ((g) => cercano(sobreAcera(g), random(Math.round(s * 7)))), inscripciones })
  puesto(75.1, 1, 3.3, .95, lonasBase, lonasGenero)
  puesto(81.4, 1.05, 2.4, .9, verdeBase, verdeGenero)
  puesto(86.6, 1.05, 2.1, .9, azulBase, azulGenero)
  puesto(90.6, 1.2, 2.4, .8, desayunoBase, desayunoGenero)
  puesto(93.4, 1.35, 1.5, 1.3, quioscoBase, quioscoGenero)
  puesto(78.9, 1.05, .8, .5, escritorio, diarios)
  puesto(97, 1.7, .1, .1, senalBase, null, (escribir) => {
    const plano = (y) => (a, b) => [a, y + .122 + b, .052]
    escribir('NO TOCAR', .5, .1, 0x1d1f20, plano(2.02)); escribir('BOCINA', .4, .1, 0x1d1f20, plano(1.87))
  })
}

// Estante con manchas de color a lo lejos; de cerca lo tapa el género.
export function balda(g, s0, s1, y, d, f, c, r) {
  g.caja((s0 + s1) / 2, y - .015, d - f / 2, s1 - s0, .03, f, c)
  const n = Math.round((s1 - s0) / .22)
  for (let i = 0; i < n; i++) { const a = s0 + (i + .06) * (s1 - s0) / n, b = s0 + (i + .94) * (s1 - s0) / n; g.paño([a, y, d - f + .03], [b, y, d - f + .03], [b, y + .19, d - f + .02], [a, y + .19, d - f + .02], tinte(una(r, golosinas)[0], .8)) }
}
export function filas(g, r, s0, s1, y, d, w, h, gama, { capas = 2, atras = .1, alto = .05 } = {}) {
  for (let k = capas - 1; k >= 0; k--) {
    const n = Math.floor((s1 - s0) / w), c = []
    for (let i = 0; i < n; i++) c.push(i && r() < .55 ? c[i - 1] : una(r, gama))
    for (let i = 0; i < n; i++) bolsa(g, s0 + (i + .5) * (s1 - s0) / n + (r() - .5) * .02, y + k * alto, d - k * atras, w * (.9 + r() * .16), h * (.88 + r() * .24), c[i], { vira: (r() - .5) * .35, cae: .02 })
  }
}

// Puesto verde: costado y respaldo de plancha; el toldo abre hacia la izquierda.
function verdeBase(g) {
  const { caja, viga } = g, l = 2.4, c = 0x2a7442, r = random(41)
  plancha(g, [-l / 2, -.46], [l / 2, -.46], .04, 2.12, c); plancha(g, [l / 2, .44], [l / 2, -.46], .04, 2.24, c); plancha(g, [l / 2 - .03, -.44], [l / 2 - .03, .42], .06, 2.2, tinte(c, .8), { marco: false })
  for (const s of [-l / 2, l / 2 - .1]) for (const d of [-.38, .3]) caja(s + .05, .37, d, .05, .74, .05, madera)
  caja(-.05, .75, -.02, l - .14, .04, .8, 0x7d5a3b); caja(-.05, .6, .37, l - .16, .3, .02, 0x35628f)
  balda(g, -l / 2 + .06, l / 2 - .1, 1.02, .2, .3, madera, r); balda(g, -l / 2 + .06, l / 2 - .1, 1.32, .02, .28, madera, r); balda(g, -l / 2 + .06, l / 2 - .1, 1.62, -.14, .26, madera, r)
  const e = [[-1.72, 1.86, 1], [1.18, 2, .98], [1.3, 2.26, -.5], [-1.28, 2.22, -.52]]
  lona(g, e, 0x2f6250, { cae: .13, seed: 3 })
  // Segunda lona doblada encima, con el palo que la levanta.
  lona(g, [[-.55, 2.1, .3], [.5, 2.12, .32], [.42, 2.34, -.3], [-.4, 2.33, -.34]], 0x27483f, { cae: -.05, nu: 6, nv: 3, ruedo: .05, costuras: 0, seed: 8 })
  for (const [a, b] of [[e[0], [-1.7, 0, .98]], [[1.14, 2, .96], [1.14, 0, .94]]]) viga(a, b, .035, fierro)
  viga([-1.72, 1.88, .98], [1.2, 2.02, .96], .03, 0x6b5238); viga([1.18, 1.98, .98], [1.34, 2.36, -.56], .04, 0x6b5238); viga([1.1, 2.3, -.4], [1.52, 2.42, -.62], .035, 0x6b5238)
}
function verdeGenero(g, r) {
  g.sinSombra(() => {
    filas(g, r, -1.12, 1.02, .77, .3, .15, .2, golosinas, { capas: 3, atras: .11, alto: .035 })
    filas(g, r, -1.12, 1.06, 1.02, .16, .16, .24, golosinas); filas(g, r, -1.12, 1.06, 1.32, -.02, .17, .25, [...panes, ...golosinas.slice(4, 9)]); filas(g, r, -1.12, 1.06, 1.62, -.18, .18, .26, golosinas, { capas: 1 })
    // Ristras del costado: verdes, amarillas y rojas, como en la foto.
    for (const [i, c] of [[0xd8b81f, 0xf5ea9a], [0xeed02a, 0x3b8a3f], [0x8fc43a, 0xf2ec9c], [0x4f9d3f, 0xf0d43a]].entries()) ristra(g, .98 + .02 * i, 1.94 - .04 * i, .5 + i * .115, 7 - i % 2, .17, .2, c, r)
    ristra(g, .7, 1.92, .55, 6, .16, .2, [0xc23a31, 0xf0c9a0], r); ristra(g, .52, 1.93, .6, 5, .15, .19, [0xe9dfd2, 0xd8475a], r); ristra(g, -1.02, 1.86, .5, 4, .15, .19, [0x2a62ad, 0xf2f0ea], r)
    for (let i = 0; i < 5; i++) estuche(g, -.95 + i * .3, .775, .4, .26, .16, una(r, golosinas), 7)
  })
  // Carrito de baldas color hueso junto al costado.
  const s = 1.02, d = .66, h = 0xd9cda6
  for (const y of [.16, .42, .68, .92]) { g.caja(s, y, d, .44, .025, .3, h); for (const k of lados) g.caja(s, y + .035, d + k * .15, .44, .05, .012, tinte(h, .92)), g.caja(s + k * .22, y + .035, d, .012, .05, .3, tinte(h, .92)) }
  for (const a of lados) for (const b of lados) g.caja(s + a * .21, .5, d + b * .14, .022, .98, .022, tinte(h, .85))
  g.sinSombra(() => { filas(g, r, .84, 1.22, .7, .74, .12, .15, golosinas, { capas: 1 }); filas(g, r, .84, 1.22, .44, .74, .13, .16, panes, { capas: 1 }); for (let i = 0; i < 3; i++) estuche(g, .88 + i * .14, .945, .78, .12, .2, una(r, golosinas), 4) })
  // Bidones y bultos bajo la mesa.
  for (let i = 0; i < 4; i++) botella(g, -1.02 + i * .16, .03, .5, .055, .33, refrescos[i % 4])
  carton(g, -.2, .02, .42, .44, .3, .3, { giro: .12, abierto: true }); java(g, .34, .02, .42, .42, .26, .3, 0x2f5fa3)
}

// Puesto azul: mostrador a media altura, estante rojo y refrescos al pie.
function azulBase(g) {
  const { caja, viga } = g, l = 2.1, c = 0x2f6fa6, r = random(77)
  plancha(g, [-l / 2, -.46], [l / 2, -.46], .04, 2.16, c); plancha(g, [-l / 2, -.46], [-l / 2, .22], .04, 2.16, c); plancha(g, [l / 2, .22], [l / 2, -.46], .04, 2.16, c)
  // Techo de calamina con su piedra.
  g.paño([-l / 2 - .12, 2.2, .32], [l / 2 + .1, 2.2, .32], [l / 2 + .1, 2.27, -.56], [-l / 2 - .12, 2.27, -.56], 0x9c8a76)
  for (let i = 0; i < 14; i++) caja(-l / 2 - .08 + i * .165, 2.25, -.12, .06, .03, .88, i % 3 ? 0xa8957f : 0x8a7059, 0, .08)
  caja(-.42, 2.33, -.1, .3, .12, .2, 0x9a8672, .3)
  // Frente de tela verde plegada bajo el mostrador.
  caja(0, .98, 0, l - .04, .035, .66, 0x28453a)
  for (let i = 0; i < 26; i++) { const a = -l / 2 + .03 + i * (l - .06) / 26, b = a + (l - .06) / 26, e = i % 2 ? .015 : 0; g.paño([a, .74, .34 + e], [b, .74, .355 - e], [b, .97, .34 - e], [a, .97, .355 + e], i % 2 ? 0x224c37 : 0x1b3f2e) }
  balda(g, -l / 2 + .05, l / 2 - .05, 1.2, .1, .26, 0x5a4434, r); balda(g, -l / 2 + .05, l / 2 - .05, 1.42, -.08, .26, 0x5a4434, r); balda(g, -l / 2 + .05, l / 2 - .05, 1.68, -.2, .22, 0x5a4434, r)
  const e = [[-1.3, 1.98, .98], [1.5, 1.92, .96], [1.02, 2.3, -.3], [-1.12, 2.26, -.34]]
  lona(g, e, 0x34705f, { cae: .1, seed: 5 })
  viga([.12, 1.93, .92], [.12, 0, .92], .035, fierro); caja(.12, .05, .92, .4, .09, .32, 0x8d8a80, .3); viga([-1.3, 1.99, .96], [1.5, 1.93, .94], .028, fierro)
  viga(e[0], [-1.05, 1.5, .2], .012, 0xd8d3c4); viga(e[1], [1.05, 1.5, .2], .012, 0xd8d3c4)
}
function azulGenero(g, r) {
  g.sinSombra(() => {
    filas(g, r, -.99, .3, 1, .26, .16, .21, [...golosinas.slice(5), ...panes], { capas: 2, atras: .1 })
    filas(g, r, -.99, .5, 1.2, .06, .17, .22, panes); filas(g, r, -.99, .99, 1.42, -.12, .17, .24, [golosinas[1], golosinas[4], ...panes]); filas(g, r, -.99, .99, 1.68, -.24, .18, .27, golosinas, { capas: 1 })
    for (let i = 0; i < 8; i++) botella(g, .42 + (i % 4) * .11, 1, .22 - (i > 3 ? .12 : 0), .042, .27, i < 3 ? [0x3a93cf, 0xf3f1e6] : una(r, refrescos))
    for (let i = 0; i < 4; i++) botella(g, .6 + i * .11, 1.2, .04, .04, .22, una(r, refrescos))
    ristra(g, -.98, 1.92, .36, 5, .17, .2, golosinas, r); ristra(g, -.8, 1.93, .34, 3, .16, .19, golosinas, r); ristra(g, -.6, 1.94, .32, 2, .15, .18, golosinas, r)
    ristra(g, .94, .96, .44, 4, .15, .18, [0xe8d23a, 0x3b8a3f], r); ristra(g, .78, .95, .42, 4, .15, .18, [0x9a3a8c, 0xf2d36a], r)
    for (let i = 0; i < 3; i++) g.globo(.62 + i * .1, 1.86 - i * .03, .3, .055, 0xe6e8e4, .1)
  })
  // Estante rojo de caña metálica.
  const R = 0xb02a2a
  for (const s of [-1, -.5]) for (const d of [.4, .66]) g.caja(s, .39, d, .028, .78, .028, R)
  for (const y of [.18, .46, .74]) g.caja(-.75, y, .53, .52, .025, .28, y === .46 ? tinte(R, 1.1) : R)
  g.caja(-.75, .6, .4, .5, .26, .015, tinte(R, .85))
  g.sinSombra(() => { filas(g, r, -.97, -.53, .755, .62, .13, .15, [golosinas[4], golosinas[1], panes[1]], { capas: 1 }); filas(g, r, -.97, -.53, .475, .64, .14, .14, panes, { capas: 1 }); for (let i = 0; i < 3; i++) g.globo(-.9 + i * .14, .23, .6, .055, 0xd9a03a, .035) })
  // Java negra con refrescos, banquito con fuente de bolsas, cartones y baldes.
  java(g, -.2, .02, .6, .46, .24, .3, 0x3b3f44); for (let i = 0; i < 4; i++) botella(g, -.36 + i * .11, .25, .64, .05, .36, refrescos[[0, 1, 2, 3][i]])
  banquito(g, .2, 0, .62, .32, .42, 0x3f8a4a); balde(g, .2, .43, .64, .2, .13, 0x2f7fc4, { base: .7, dentro: 0x2a5f94 })
  g.sinSombra(() => { for (let i = 0; i < 6; i++) bolsa(g, .08 + (i % 3) * .12, .5 + (i > 2 ? .06 : 0), .74 - (i > 2 ? .12 : 0), .13, .17, i % 2 ? golosinas[3] : golosinas[9], { vira: (r() - .5) }) ; bolsa(g, .36, .6, .62, .24, .34, [0xd9742e, 0xf0c077], { cae: .1 }) })
  carton(g, .6, .32, .62, .3, .22, .24, { giro: -.15, abierto: true }); carton(g, .86, .1, .66, .26, .24, .24, { giro: .1 })
  balde(g, .84, .36, .66, .15, .26, 0x27936a, { asa: true })
  for (let i = 0; i < 4; i++) botella(g, .48 + (i % 2) * .12, .02, .74 - (i > 1 ? .12 : 0), .052, .31, refrescos[2 + i % 2])
  for (let i = 0; i < 4; i++) botella(g, .8 + (i % 2) * .11, .02, .9 - (i > 1 ? .12 : 0), .046, .25, refrescos[6])
}

// Dos lonas, guinda y verde, contra la malla: todo se apila en cartones.
function lonasBase(g) {
  const { caja, viga } = g, r = random(12), v = 0x1f9a4b
  // Respaldo de lona verde viva, colgada en pliegues.
  for (let i = 0; i < 20; i++) { const a = -.35 + i * .1, b = a + .1, e = .02 * sin(i * 2.1), f = .02 * sin(i * 2.1 + 2.1); g.paño([a, .1, -.42 + e], [b, .1, -.42 + f], [b, 1.98, -.44 + f * .4], [a, 1.98, -.44 + e * .4], tinte(v, .8 + .12 * (i % 3))) }
  for (let i = 0; i < 9; i++) { const a = -.42 + i * .1, e = .02 * sin(i * 1.9), f = .02 * sin(i * 1.9 + 1.9); g.paño([1.62 + e, .06, a + .1], [1.62 + f, .06, a], [1.6 + f, 1.95, a], [1.6 + e, 1.95, a + .1], tinte(v, .72 + .1 * (i % 3))) }
  caja(.75, .72, -.02, 1.75, .03, .66, 0x5f8d57); caja(-.95, .66, -.02, 1.35, .03, .66, 0x9b7752)
  // Repisa roja de varilla con dos baldas.
  for (const s of [.62, 1.42]) caja(s, 1.42, -.24, .02, .86, .02, 0xb8322c)
  balda(g, .62, 1.42, 1.52, -.1, .24, 0xb8322c, r); balda(g, .62, 1.42, 1.18, -.04, .24, 0xb8322c, r)
  const a = [[-1.95, 1.72, .86], [.1, 1.86, .9], [.02, 2.1, -.42], [-1.7, 2.02, -.44]], b = [[.02, 1.88, .92], [1.86, 2.02, .84], [1.72, 2.24, -.46], [.1, 2.12, -.42]]
  lona(g, a, 0x8c4a4e, { cae: .1, seed: 2, polvo: .1 }); lona(g, b, 0x477a6d, { cae: -.03, seed: 6, polvo: .09 })
  for (const [p, q] of [[a[0], [-1.93, 0, .84]], [b[0], [.06, 0, .88]], [b[1], [1.8, 0, .8]], [a[3], [-1.68, 0, -.44]], [b[2], [1.7, 0, -.46]]]) viga(p, q, .032, fierro)
  viga([-1.95, 1.73, .84], [.1, 1.87, .88], .026, fierro); viga([.02, 1.89, .9], [1.86, 2.03, .82], .026, fierro)
}
function lonasGenero(g, r) {
  g.sinSombra(() => {
    filas(g, r, .64, 1.4, 1.52, -.12, .15, .2, golosinas, { capas: 1 }); filas(g, r, .64, 1.4, 1.18, -.06, .15, .21, [golosinas[5], golosinas[11], golosinas[6], golosinas[0]], { capas: 2 })
    filas(g, r, .5, 1.55, .74, .14, .15, .19, golosinas, { capas: 2, atras: .12 }); filas(g, r, -.28, .5, .9, -.1, .16, .24, [golosinas[8], golosinas[4], panes[1]], { capas: 2, alto: .1 })
    for (let i = 0; i < 6; i++) estuche(g, -.12 + i * .29, .74, .3, .26, .15, una(r, golosinas), 6)
    // Cajitas altas de galletas y pasta, apiladas en el centro.
    for (let i = 0; i < 9; i++) { const c = una(r, [[0xe4ddcd, 0xc9302b], [0xc9302b, 0xf4d23c], [0x7a4326, 0xe9c27a], [0xf1c22e, 0x2a62ad]]), s = -.22 + (i % 5) * .13, y = 1.12 + (i > 4 ? .2 : 0); g.caja(s, y + .095, -.16, .11, .19, .09, c[0]); g.paño([s - .045, y + .05, -.11], [s + .045, y + .05, -.11], [s + .045, y + .14, -.11], [s - .045, y + .14, -.11], c[1]) }
    g.caja(.05, 1.1, -.16, .74, .02, .16, madera)
    // Fuente rosada de bolsitas y palangana de la izquierda.
    balde(g, .1, .75, .16, .21, .12, 0xe07a94, { base: .66 }); for (let i = 0; i < 7; i++) bolsa(g, -.04 + (i % 4) * .09, .8 + (i > 3 ? .07 : 0), .26 - (i > 3 ? .1 : 0), .11, .16, panes[i % 2], { vira: (r() - .5) })
    ristra(g, 1.5, 1.7, .5, 4, .14, .17, golosinas, r); ristra(g, 1.34, 1.72, .55, 3, .14, .17, golosinas, r); ristra(g, .52, 1.72, .5, 3, .14, .17, golosinas, r)
  })
  carton(g, .3, .36, .3, .52, .34, .36, { abierto: false, giro: .04 }); carton(g, .3, .02, .3, .4, .32, .34, { giro: -.06, c: 0xa87d52 })
  carton(g, .86, .42, .3, .5, .28, .36, { giro: -.05 }); for (const [i, y] of [.02, .25, .48].entries()) carton(g, 1.42, y, .34, .36, .22, .34, { giro: .08 * (i - 1), c: i === 1 ? 0xc59a68 : 0xb98a58 })
  // Lona blanca hecha un bulto bajo la mesa, como en la foto.
  g.globo(.88, .16, .34, .22, 0xe7e6df, .17); g.globo(1.02, .1, .44, .13, 0xd8d8d2, .1)
  // Lado guinda: cartones, java azul en banquito, jugos y palanganas.
  carton(g, -1.02, .7, .12, .5, .2, .36, { giro: .1 }); carton(g, -1, .9, .1, .46, .18, .32, { giro: -.08, abierto: true })
  balde(g, -1.35, .69, .18, .2, .15, 0xdadfe6, { base: .7, dentro: 0x4a5f9a }); balde(g, -.58, .69, .2, .24, .1, 0xb9bcbd, { base: .8, dentro: 0x33506e })
  g.sinSombra(() => { for (let i = 0; i < 6; i++) bolsa(g, -.72 + (i % 3) * .13, .76, .32 - (i > 2 ? .14 : 0), .13, .13, [[0x2f5f9c, 0xc9d8e8], [0x3f8f9a, 0xe6f0ee]][i % 2], { vira: r() - .5 }); for (let i = 0; i < 5; i++) g.globo(-1.42 + (i % 3) * .08, .85, .16 + (i > 2 ? .09 : 0), .055, una(r, [0x4a5fa8, 0xe9e4d6, 0x3a4a80])) })
  banquito(g, -1.1, 0, .62, .42, .3, 0x8b5f3c, .34); java(g, -1.1, .3, .62, .5, .3, .32, 0x2c5da0)
  banquito(g, -.42, 0, .66, .4, .4, 0x2f8f4c, .34)
  for (let i = 0; i < 12; i++) lata(g, -.57 + (i % 4) * .1, .4 + (i > 7 ? .15 : 0), .8 - (Math.floor(i / 4) % 2) * .11, .044, .15, [[0xf0dcc0, 0xe2703a], [0xf0dcc0, 0xc93b3a]][i % 2])
  balde(g, -1.62, .02, .6, .2, .24, 0x1f8f56); balde(g, -1.62, .26, .6, .15, .16, 0xe8e6dc)
  for (let i = 0; i < 4; i++) botella(g, -1.5 + i * .11, .69, -.06, .045, .28, refrescos[(i * 3) % 8])
}

// Desayunos: mesa con hule, ollas y termos bajo la lona celeste.
function desayunoBase(g) {
  const { caja, viga } = g, l = 2.4
  caja(0, .74, 0, l, .04, .8, 0xa67f57); for (const s of lados) for (const d of lados) caja(s * (l / 2 - .06), .37, d * .33, .05, .74, .05, madera)
  for (let i = 0; i < 24; i++) { const a = -l / 2 - .02 + i * (l + .04) / 24, b = a + (l + .04) / 24, e = .012 * sin(i * 1.7), f = .012 * sin(i * 1.7 + 1.7); g.paño([a, .42 + e, .43 + e], [b, .42 + f, .43 + f], [b, .77, .41], [a, .77, .41], i % 2 ? 0x7fa3b4 : 0xc9d8d8); g.paño([a, .765, .41], [b, .765, .41], [b, .765, -.41], [a, .765, -.41], i % 2 ? 0x8bb0bf : 0xd6e2e0) }
  // Paño azul grisáceo que cierra el fondo.
  for (let i = 0; i < 14; i++) { const a = -1.4 + i * .2, e = .02 * sin(i * 2.4), f = .02 * sin(i * 2.4 + 2.4); g.paño([a, .5, -.8 + e], [a + .2, .5, -.8 + f], [a + .2, 1.75, -.82], [a, 1.75, -.82], tinte(0x5f7f8a, .85 + .08 * (i % 3))) }
  const e = [[-1.55, 1.94, .86], [1.6, 1.98, .84], [1.45, 2.26, -.95], [-1.45, 2.24, -.95]]
  lona(g, e, 0x9dbccb, { cae: .17, seed: 9, ruedo: .16 })
  for (const p of e) viga(p, [p[0] * .96, 0, p[2] * .96], .034, 0x8f9496)
  g.paño([-1.2, .4, .62], [1.2, .4, .62], [1.2, .4, .9], [-1.2, .4, .9], 0x3d7f50); caja(0, .37, .76, 2.4, .05, .26, 0x34704a)
  for (const s of [-1.05, 0, 1.05]) for (const d of [.66, .86]) caja(s, .18, d, .03, .35, .03, 0x256b39)
}
function desayunoGenero(g, r) {
  const aluminio = 0xb9bcbd, olla = (s, d, k, h) => { g.tubo(s, .77 + h / 2, d, k, h, aluminio); g.tubo(s, .77 + h + .012, d, k * 1.06, .025, 0xd9dbd8); g.globo(s, .77 + h + .04, d, .025, 0x232323); for (const q of lados) g.caja(s + q * k * 1.1, .77 + h * .7, d, .05, .02, .07, 0x8c9092) }
  olla(-.85, -.12, .19, .28); olla(-.42, -.16, .15, .22); g.tubo(.95, .93, -.14, .085, .32, 0x9c2f33); g.tubo(.95, 1.12, -.14, .06, .07, 0xe4e1d6); g.tubo(1.1, .91, .02, .07, .28, 0x2f5f8c); g.tubo(1.1, 1.07, .02, .05, .06, 0xe4e1d6)
  g.sinSombra(() => {
    // Fuente de pan bajo un paño a cuadros.
    balde(g, .16, .77, -.05, .27, .12, 0xc9a26b, { base: .82, dentro: 0x9a7444 })
    for (let i = 0; i < 9; i++) g.globo(.02 + (i % 3) * .14, .9 + (i % 2) * .025, -.18 + Math.floor(i / 3) * .12, .075, [0xd9a45c, 0xc98d45, 0xe0b271][i % 3], .045)
    g.paño([.12, .97, .16], [.42, .95, .18], [.4, .985, -.2], [.1, .99, -.22], 0xf0eee6); for (const k of [.2, .3]) g.paño([k, .985, .165], [k + .035, .985, .165], [k + .025, 1, -.2], [k - .01, 1, -.2], 0xc9464a)
    for (let i = 0; i < 7; i++) { const s = -1.05 + i * .32, d = .24 + .04 * (i % 2); balde(g, s, .77, d, .045, .085, una(r, [0xf1efe6, 0xe9b7c6, 0x8fc0cf, 0xf1efe6]), { base: .82, dentro: i % 2 ? 0x6b3b2a : 0x7a2a5c }); g.paño([s - .07, .775, d - .07], [s + .07, .775, d - .07], [s + .07, .775, d + .07], [s - .07, .775, d + .07], 0xe4e2d8) }
    for (let i = 0; i < 3; i++) lata(g, .5 + i * .1, .77, .02, .042, .12, golosinas[i * 3])
    for (let i = 0; i < 4; i++) bolsa(g, .52 + i * .12, .77, -.2, .12, .2, panes[i], { cae: .02 })
  })
  // Nudo de la lona recogida sobre el parante derecho.
  g.globo(1.52, 1.86, .84, .085, 0x7fa9bd, .12); g.globo(1.55, 1.7, .86, .05, 0x8fb4c5, .12)
  banquito(g, -1.42, 0, .8, .3, .34, 0x2f6fb0); balde(g, 1.45, .02, .3, .19, .3, 0x3b7fc0, { asa: true })
}

// Quiosco rojo: caseta de plancha a dos aguas, con faldón alero y ventanilla.
function quioscoBase(g) {
  const { caja, viga, paño } = g, c = 0xb8242c, a = .76, b = .6
  for (const s of lados) for (const d of lados) { caja(s * (a - .05), .13, d * (b - .05), .07, .26, .07, 0x7a1d20) }
  plancha(g, [-a, b], [a, b], .22, 1, c, { paso: .19 }); plancha(g, [a, b], [a, -b], .22, 1, c); plancha(g, [-a, -b], [-a, b], .22, 2.1, c); plancha(g, [a, -b], [-a, -b], .22, 2.1, tinte(c, .85))
  for (const [s, d] of [[-a, b], [a, b], [a, -b]]) caja(s, 1.55, d, .07, 1.12, .07, tinte(c, .86))
  // Ventanilla: mostrador, interior oscuro y persiana de vidrios al costado.
  caja(0, 1.02, b + .1, 2 * a + .06, .04, .34, 0xb9b1a4); paño([-a + .02, 1, -b + .03], [a - .02, 1, -b + .03], [a - .02, 2.08, -b + .03], [-a + .02, 2.08, -b + .03], 0x4a2222); paño([-a, 2.1, b], [a, 2.1, b], [a, 2.1, -b], [-a, 2.1, -b], 0x5a2525)
  for (let i = 0; i < 5; i++) paño([a + .02, 1.1 + i * .185, b - .08], [a + .02, 1.1 + i * .185, -b + .08], [a + .065, 1.27 + i * .185, -b + .08], [a + .065, 1.27 + i * .185, b - .08], i % 2 ? 0xb9c1c2 : 0xa9b2b4)
  for (const d of [-.02, .02]) caja(a + .03, 1.55, d * 20, .05, 1, .03, tinte(c, .8))
  // Techo: dos aguas claras, frontón rojo y faldones que vuelan.
  const y = 2.14, t = 2.56, v = .14, claro = 0xcfc4b2
  for (const k of lados) { paño([k * (a + v), y, b + v], [k * (a + v), y, -b - v], [0, t, -b - v], [0, t, b + v], k < 0 ? claro : tinte(claro, .88)); viga([k * (a + v), y, b + v], [0, t, b + v], .05, c); for (let i = 1; i < 6; i++) viga([k * (a + v) * .98, y + .015, -b - v + i * .24], [0, t + .012, -b - v + i * .24], .02, tinte(claro, .8)) }
  for (const d of [b + .1, -b - .1]) paño([-a - .1, y + .02, d], [a + .1, y + .02, d], [0, t - .03, d], [0, t - .03, d], tinte(c, 1.08))
  viga([-.4, y + .02, b + .12], [0, t - .05, b + .12], .03, tinte(c, .7)); viga([.4, y + .02, b + .12], [0, t - .05, b + .12], .03, tinte(c, .7))
  for (let i = 0; i < 12; i++) { const s = -a - v + i * (2 * a + 2 * v) / 12, q = s + (2 * a + 2 * v) / 12; paño([s * 1.06, y - .2, b + .4], [q * 1.06, y - .2, b + .4], [q, y + .02, b + .12], [s, y + .02, b + .12], tinte(c, i % 2 ? 1.12 : 1)) }
  for (let i = 0; i < 8; i++) { const d = -b - v + i * (2 * b + 2 * v) / 8, q = d + (2 * b + 2 * v) / 8; paño([a + .4, y - .2, q], [a + .4, y - .2, d], [a + .12, y + .02, d], [a + .12, y + .02, q], tinte(c, i % 2 ? .96 : .86)) }
}
function quioscoGenero(g, r) {
  for (const y of [1.32, 1.66]) g.caja(0, y, -.4, 1.44, .025, .3, 0x9b7752)
  g.sinSombra(() => {
    filas(g, r, -.68, .68, 1.335, -.28, .15, .2, golosinas, { capas: 1 }); filas(g, r, -.68, .68, 1.675, -.28, .16, .22, [...panes, ...golosinas], { capas: 1 })
    for (let i = 0; i < 6; i++) botella(g, -.6 + i * .12, 1.04, -.3, .042, .24, refrescos[i])
    for (let i = 0; i < 3; i++) estuche(g, .2 + i * .19, 1.045, .56, .17, .2, golosinas[i * 4], 5)
    ristra(g, .6, 2.02, .5, 4, .14, .18, golosinas, r); ristra(g, .44, 2.03, .5, 3, .14, .17, golosinas, r)
    // Papeles sobre el mostrador y revistas prendidas a la izquierda.
    for (const [s, d, w] of [[-.5, .7, .3], [-.42, .66, .26]]) g.paño([s - w / 2, 1.047 + s * -.004, d + .1], [s + w / 2, 1.047 + s * -.004, d + .12], [s + w / 2, 1.05, d - .1], [s - w / 2, 1.05, d - .12], 0xefece2)
    g.paño([-.72, 1.7, .5], [-.4, 1.74, .56], [-.4, 1.98, .52], [-.72, 1.94, .46], 0x5a6468); g.paño([-.7, 1.73, .51], [-.42, 1.765, .565], [-.42, 1.95, .53], [-.7, 1.92, .475], 0xc9cfcd)
  })
  balde(g, -.56, 1.045, .3, .12, .18, 0xcf2b34)
  g.globo(-.86, 1.05, .7, .1, 0xe6e8e4, .2); g.viga([-.8, 1.3, .66], [-.86, 1.18, .7], .015, 0xe6e8e4)
}

// Escritorio de metal color hueso junto al árbol, con diarios y revistas.
function escritorio(g) {
  const c = 0xbdb58c
  g.caja(0, .56, 0, .8, .36, .46, c); g.caja(0, .76, 0, .86, .035, .52, tinte(c, 1.1))
  for (const s of lados) for (const d of lados) g.viga([s * .36, .4, d * .19], [s * .38, 0, d * .22], .03, tinte(c, .75))
  g.caja(0, .5, .234, .7, .012, .006, tinte(c, .6)); g.caja(0, .63, .236, .12, .02, .012, 0x6c6b5a)
}
function diarios(g, r) {
  g.sinSombra(() => {
    for (let i = 0; i < 7; i++) {
      const s = -.32 + (i % 4) * .2, d = i > 3 ? -.12 : .11, w = .085, h = .11, y = .784 + i * .004, a = (r() - .5) * .4, p = (x, z) => [s + x * cos(a) - z * sin(a), y, d + x * sin(a) + z * cos(a)], q = (x, z) => { const t = p(x, z); t[1] += .005; return t }
      g.paño(p(-w, h), p(w, h), p(w, -h), p(-w, -h), i % 3 ? 0xe4e0d2 : 0xd8dcdc); g.paño(q(-w * .85, -h * .5), q(w * .85, -h * .5), q(w * .85, -h * .85), q(-w * .85, -h * .85), [0xb03a30, 0x2b4d80, 0x2a2a2a][i % 3])
      g.paño(q(-w * .85, h * .2), q(0, h * .2), q(0, -h * .4), q(-w * .85, -h * .4), 0x8a8a84); for (let k = 0; k < 4; k++) g.paño(q(w * .1, h * (.75 - k * .28)), q(w * .85, h * (.75 - k * .28)), q(w * .85, h * (.66 - k * .28)), q(w * .1, h * (.66 - k * .28)), 0x9a978c)
    }
  })
  g.caja(.3, .82, .12, .12, .07, .1, 0x9a7a55, .4)
}

// "No tocar bocina": tablero blanco con orla negra y la corneta tachada.
function senalBase(g) {
  g.tubo(0, 1.2, 0, .035, 2.4, 0x6a6d6e); g.caja(0, 2.2, .03, .68, .98, .02, 0x2a2c2d); g.caja(0, 2.2, .036, .62, .92, .022, 0xeceae2)
  const z = .052, n = 0x1d1f20, q = (a, b, c, d) => g.paño([...a, z], [...b, z], [...c, z], [...d, z], n)
  q([-.17, 2.33], [-.07, 2.37], [-.07, 2.43], [-.17, 2.5]); q([-.07, 2.375], [.12, 2.4], [.12, 2.43], [-.07, 2.43]); q([.12, 2.38], [.19, 2.36], [.19, 2.46], [.12, 2.45])
  for (let i = 0; i < 16; i++) { const p = (k, r) => [r * cos(k * Math.PI / 8), 2.42 + r * sin(k * Math.PI / 8), z + .004]; g.paño(p(i, .2), p(i, .222), p(i + 1, .222), p(i + 1, .2), 0xa8402f) }
  g.viga([-.14, 2.56, z], [.14, 2.28, z], .02, 0xa8402f)
}
