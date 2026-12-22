import { estirado } from './alzadoEstirado'
import { nivelesCasonaMontes } from './fachadasCochabambaMercado'
import { hierro, medido, sombra, tinte } from './piezasAyacuchoMercado'
import { balcon, calvas, casonaOcre, chapas, cornisa, denticulos, mensula, recercado, sillares, tono } from './piezasMontesMercado'

// Cochabamba entre Presidente Montes y La Plata. En la acera norte s=0 es la
// esquina de Montes y en la sur la de La Plata (alzados de agosto de 2015).
const blanco = 0xf1f0ea

// ------------------------------------------------------------- acera norte
// Casona de arcos de la esquina: continúa la de Montes con su misma cota.
const biomaticaMonM = medido(0, 8.3, (e) => {
  const molde = 0xeee8d6, banda = 0xd8c38a, pardo = 0x4b2e25, H = 8.5
  e.caja(0, 8.3, 0, 1, 0, .1, 0xb5a88c); e.caja(0, 8.3, 4.12, 4.38, 0, .32, banda); e.caja(0, 8.3, 3.95, 4.09, 0, .18, molde); e.caja(0, 8.3, H - .34, H - .02, 0, .38, banda); e.caja(0, 8.3, H - .55, H - .37, 0, .2, molde)
  for (const s of [.35, 4.25, 7.95]) { e.caja(s - .42, s + .42, 1, 4, 0, .14, molde); e.caja(s - .5, s + .5, .2, 1.3, 0, .2, 0xc9bda2); e.caja(s - .5, s + .5, 3.79, 4.01, 0, .22, molde); e.caja(s - .36, s + .36, 4.4, 8, 0, .1, molde); e.fino(() => { for (const k of [-.2, 0, .2]) e.pano(s + k - .02, s + k + .02, 1.4, 3.7, 0xcfc4a6, .146) }) }
  for (const [s, saliente] of [[2.3, 1], [6.1, 0]]) {
    e.arco(s - .65, s + .65, 4.55, 7.35, { arranque: 6.75, rim: .16, marco: molde, tile: 'visillo', reja: null, fondo: 0x3a3f42, d: .1 }); mensula(e, s, 7.82, .32, .24, .26, molde)
    e.fino(() => { e.pano(s - .03, s + .03, 4.55, 7.25, pardo, .05); for (const y of [5.5, 6.75]) e.pano(s - .65, s + .65, y - .035, y + .035, pardo, .05); for (const k of [-1, 1]) e.pano(s + k * .62 - .04, s + k * .62 + .04, 4.55, 6.8, pardo, .05) })
    if (saliente) { balcon(e, s - 1.1, s + 1.1, 4.45, .72, { losa: molde, baranda: 0x2b2624, alto: .9 }); for (const k of [-.75, .75]) mensula(e, s + k, 4.37, .8, .5, .26, 0xf4f1e6) } else e.baranda(s - .65, s + .65, 4.5, .16, .85, 0x2b2624, true)
  }
  // Tienda de la ochava y ventana de rejería curva, bajo el rótulo reciente.
  e.pano(1.25, 3.35, .1, 2.95, sombra, .015); e.tienda(1.35, 3.25, 2.75, pardo, 'celulares'); e.persiana(1.3, 3.3, 3.05, 0x9aa09c, 2.75)
  recercado(e, 5.15, 7.05, 1.15, 3.55, 0x6a4a34, molde, { t: .1, d: .1, hojas: 3, tile: 'cristal' })
  e.fino(() => { const c = 0x8a7038; for (let i = 0; i <= 6; i++) e.linea(6.1 + (i - 3) * .3, 1.2, 6.1 + (i - 3) * .12, 2.35, .025, c, .17); for (const [y, r] of [[2.4, .42], [2.9, .28], [1.75, .3]]) for (const k of [-1, 0, 1]) e.g.ring(e.X(6.1 + k * .6), y, .172, r * .6, r * .6, .028, c, 12); for (const y of [1.2, 3.5]) e.pano(5.15, 7.05, y - .02, y + .02, c, .17) })
  e.rotulo(.95, 3.65, 3.12, 3.78, 0x2f343a, [['BIOMATICA', .36, 0xdcdcdc]], .26); e.medidor(4.25, 1.75)
})
// Casa blanca de carpintería roja: capiteles denticulados entre los vanos y
// las pilastras pintadas con marcas de computación.
const rojosMonM = medido(8.3, 24.3, (e) => {
  const rojo = 0x8f3a30, cal = 0xe6dfd2, H = 8.6
  e.tejado({ tipo: 'chapa', sube: 1.3, vuelo: .55, color: 0x8a5a4a, fascia: [.14, rojo] }, H)
  e.caja(8.3, 24.3, 8.25, 8.56, 0, .42, rojo); calvas(e, 8.5, 24.1, 1, 5.2, 26, 0xc6b9a6); calvas(e, 8.4, 12.8, .5, 2, 9, 0x9b9184, .02); e.pano(8.3, 24.3, .04, .75, 0xa39a8c)
  const eje = [9.6, 13.35, 16.7, 19.8, 22.6]
  for (const s of [8.35, 11.45, 15.05, 18.3, 21.25, 24.2]) { const a = Math.max(8.3, s - .78), b = Math.min(24.3, s + .78); e.caja(a, b, 7.6, 7.83, 0, .2, rojo); e.caja(a, b, 7.83, 8.05, 0, .32, tinte(rojo, .9)); e.caja(a, b, 8.05, 8.26, 0, .44, rojo); denticulos(e, a, b, 7.68, .12, .26, tinte(rojo, 1.2), .2) }
  for (const s of eje) { const bajo = s === 13.35 || s === 19.8; e.pano(s - .72, s + .72, bajo ? 5.3 : 5.95, 8.1, 0xcfc6b6, .012); e.ventana(s - .6, s + .6, bajo ? 5.3 : 5.95, 8, rojo, { cuadros: bajo ? 5 : 4, tile: 'visillo' }); if (bajo) e.pano(s - .6, s + .6, 5.3, 5.85, rojo, .13) }
  for (const [a, b] of [[11.1, 14.7], [18.5, 21.1]]) {
    balcon(e, a, b, 5.22, .85, { losa: tinte(rojo, .92), baranda: rojo, alto: .98 }); e.fino(() => { for (let s = a + .4; s < b - .3; s += .42) e.g.ring(e.X(s), 5.8, .81, .13, .13, .024, rojo, 9) })
    for (const s of [a + .55, b - .55]) { mensula(e, s, 5.14, .5, .75, .42, rojo); e.caja(s - .14, s + .14, 4.45, 4.65, 0, .24, rojo) } e.caja(a + .55, b - .55, 4.85, 5, 0, .3, rojo)
  }
  const puertas = [[10.05, 11.4, .9], [13.45, 14.85, .8], [16.55, 18, .8], [19.2, 20.95, .85], [22, 23.3, 0]]
  for (const [a, b, m] of puertas) m ? e.puerta(a, b, 4.35, rojo, { montante: m }) : e.puerta(a, b, 3.35, rojo)
  recercado(e, 22, 23.35, 3.7, 4.35, rojo, 0xc9bfae, { t: .04, d: .03, tile: 'cristal' }); e.numero(22.1, 3.2, '796', .1)
  for (const [a, b] of [[14.15, 14.85], [16.95, 17.6]]) e.pano(a, b, .15, 3.1, 0x2a211e, .07, 'celulares'); e.vano('tijera', 16.55, 16.95, .1, 2.4, hierro); e.vano('tijera', 17.62, 18, .1, 2.4, hierro)
  // Pilastra de marcas, rótulo de ATC, letras verticales y dentista.
  e.pano(15, 16.4, .8, 4.05, 0xe9e8e2, .02)
  for (const [t, y, h, c] of [['AMD', 3.8, .22, 0x2f5f4a], ['ATHLON', 3.55, .18, 0x3a3e42], ['GENIUS', 3.05, .28, 0x2c2e34], ['INTEL', 2.5, .28, 0x2a6cae], ['CANON', 1.98, .26, 0xc0353c], ['SAMSUNG', 1.55, .16, blanco], ['HP', 1.08, .3, blanco]]) { if (t === 'SAMSUNG') e.fino(() => e.g.ring(e.X(15.7), 1.55, .026, .001, .001, .001, 0x2a5fa8, 6)); e.texto(t, 15.1, 16.3, y, h, t === 'SAMSUNG' ? 0x2a5fa8 : t === 'HP' ? 0x2c2e34 : c, .032) }
  e.rotulo(16.6, 18.05, 2.62, 3.05, 0xeceee9, [['ATC', .26, 0x2f3a40, .02, -.25]], .12); e.fino(() => { for (const k of [0, .12, .24]) e.linea(16.72 + k, 2.74, 16.84 + k, 2.94, .05, 0x2f8a5a, .134) })
  e.pano(18.15, 19, .95, 4.05, 0xe4e6e4, .02); e.vertical('COMPUTADORAS', 18.58, 1, 3.6, .2, 0x2f6fa4, .032); e.fino(() => e.g.ring(e.X(18.62), 3.85, .034, 0, 0, .2, 0x2f6fa4, 12))
  e.banderola(23.85, 2.6, 3.8, .15, .85, 0x3f93b4, [['DENTAL', .16, 0x20405a, .2], ['CONSULTORIO', .1, blanco, -.2]], { marco: 0xb9c4c8 })
  e.tubo(24.15, 1.8, 8.3, rojo); e.tubo(21.65, 2, 6.4, 0x9a9488, .05); for (const y of [1.45, 1.85]) e.medidor(21.6, y); for (const s of [12.3, 12.6]) e.medidor(s, 1.35)
})
// Sastrería Diseños El Faro y Calzados Estrella: dos casas naranjas de teja
// y calamina con carpintería granate.
const elFaroMonM = medido(24.3, 40.6, (e) => {
  const gran = 0x6b3f3c, naranja = 0xc88a48
  e.tejado({ tipo: 'chapa', sube: 1.5, vuelo: .55, color: 0x7d6a5e, fascia: [.18, 0x7a3a32] }, 4.95, 24.3, 34); e.tejado({ tipo: 'teja', sube: 1.3, vuelo: .5, color: 0xa9705a, fascia: [.16, 0x7a3f36] }, 4.85, 34, 40.6)
  e.caja(24.3, 34, 4.58, 4.91, 0, .3, 0x7a3a32); e.caja(34, 40.6, 4.52, 4.8, 0, .28, 0x7a3f36); e.pano(34, 40.6, .04, 4.52, 0xc07f5a, .01); e.zocalo(.9, 0x8a625c, 'liso'); calvas(e, 24.5, 40.4, 1, 4.4, 18, tinte(naranja, 1.08))
  for (const [a, b, y1] of [[25.1, 26.3, 3.5], [28.95, 31.75, 3.85], [37.75, 40.45, 4.05]]) { e.caja(a - .32, a, 0, y1, 0, .07, gran); e.caja(b, b + .32 > 40.6 ? 40.6 : b + .32, 0, y1, 0, .07, gran); e.caja(a - .42, Math.min(40.6, b + .42), y1, y1 + .3, 0, .16, gran) }
  e.pano(25.1, 26.3, .1, 3.5, 0x2c2523, .014); e.tijera(25.1, 26.3, 2.85, 0x3f3331); e.pano(25.2, 26.2, 2.88, 3.42, 0x5f7f86, .03, 'afiches')
  e.pano(28.95, 31.75, .1, 3.85, 0x2a2220, .014); e.vano('tablas', 28.95, 30.4, .3, 3.5, 0x4a2f30); e.vano('tablas', 31, 31.75, .3, 3.5, 0x4a2f30, { hojas: 1 }); e.pano(30.42, 30.98, .3, 3.5, 0x1f1a19, .03)
  for (const s of [28.62, 32]) { e.pano(s - .17, s + .17, .95, 3.75, 0xe9e6e0, .08); e.vertical('SASTRERÍA', s, 1.4, 3.7, .2, 0xc43a34, .09) } e.pano(29, 29.3, 1.3, 3.6, 0xc6cfd6, .06); e.vertical('DISEÑOS', 29.14, 1.75, 3.55, .18, 0xb5503f, .07); e.pano(28.5, 29.2, .95, 1.4, 0x3f7f9a, .1); e.texto('EL FARO', 28.52, 29.18, 1.18, .15, blanco, .11)
  e.garabato(26.8, 28, 1.3, 0x7d8a72); e.garabato(32.2, 33.6, 1.5, 0xb59a7a)
  e.pano(34.4, 37, .4, 2.85, 0x2b2321, .014); e.pano(34.5, 35.5, .5, 2.75, 0xffffff, .02, 'zapatos'); e.vano('tablas', 35.6, 36.95, .4, 2.85, 0x4a2c2a)
  e.rotulo(34.3, 37.15, 2.95, 3.95, 0xa8403a, [['CALZADOS', .28, 0xf0e2c0, .2, .2], ['Estrella', .34, 0xf0e2c0, -.18, .1]], .1); e.fino(() => { for (const s of [34.55, 36.95]) e.pano(s - .17, s + .17, 3.1, 3.7, 0xe3ddd0, .11, 'zapatos') })
  e.pano(37.2, 37.55, .6, 2.6, 0xb9a89c, .02); e.vertical('CALZADOS', 37.38, .7, 2.55, .16, 0x5f3a3a, .03); e.vano('tablas', 37.75, 40.45, .1, 3.75, 0x43302f); e.garabato(40.25, 40.55, 1.2, 0xb5403a)
})
// Casona 740: mampostería a la vista, dos balcones rojos y cornisa labrada.
const piedra740MonM = medido(40.6, 47.6, (e) => {
  const pie = 0xb3a283, claro = 0xc9b997, rojo = 0x8a3a32
  e.laja(40.6, 47.6, 4.1, 8.1, pie, 0x8b7d64); sillares(e, 40.6, 47.6, 1, 4, 0x8f8268, { h: .42, l: .8, t: .026 }); calvas(e, 40.8, 47.4, 1.2, 4, 14, 0xbfae8c); e.zocalo(1, 0x9b9384, 'liso')
  cornisa(e, 40.6, 47.6, 8.45, 9.3, .75, claro, 4); denticulos(e, 40.6, 47.6, 8.15, .16, .22, claro, .22); e.caja(40.6, 47.6, 8.3, 8.45, 0, .3, claro)
  for (const s of [40.95, 43.75, 47.2]) { const a = Math.max(40.6, s - .55), b = Math.min(47.6, s + .55); e.caja(a, b, 7.75, 8.3, 0, .16, claro); mensula(e, Math.min(47.35, Math.max(40.85, s)), 9.05, .75, .7, .28, claro) }
  for (const [s, d] of [[42.2, 0], [45.6, .1]]) {
    e.pano(s - .68, s + .68, 5.25, 7.75, 0xa08d6c, .012); e.ventana(s - .55, s + .55, 5.25, 7.5, rojo, { cuadros: 5, tile: 'visillo' }); e.pano(s - .55, s + .55, 5.25, 5.75, rojo, .13)
    balcon(e, s - 1, s + 1 + d, 5.1, .7, { losa: claro, baranda: 0xa0503f, alto: .95 }); for (const k of [-.72, .72]) mensula(e, s + k, 5.02, .72, .52, .24, claro)
  }
  e.caja(40.6, 47.6, 3.95, 4.1, 0, .14, claro)
  e.puerta(41.5, 42.7, 3.35, 0x5f3a30, { montante: .5, y0: .12 }); e.fino(() => { for (const s of [41.7, 41.88, 42.06]) for (const y of [3, 3.16]) e.pano(s - .06, s + .06, y - .06, y + .06, 0x1f1c1a, .08) }); e.texto('740', 41.75, 42.3, 2.35, .16, 0xd9cfbd, .08)
  e.pano(44.7, 46.4, .1, 3.45, 0x3a2622, .014); e.vano('tablas', 44.75, 46.35, .1, 2.35, 0x6a2f2a); e.tijera(44.7, 46.4, 2.4, 0x7a3a34); e.pano(44.55, 46.35, 2.45, 3.4, 0x1f2224, .06); e.fino(() => { e.pano(44.65, 45.3, 2.8, 3.25, 0x3f7a4a, .07); e.g.ring(e.X(46), 2.95, .07, 0, 0, .26, 0x9a8f88, 12) })
  // Rótulo ovalado de GeneSys.
  e.base(() => { const x = e.X(47.25); e.g.box(x, 4.35, .55, .05, .05, 1.1, hierro) })
  e.fino(() => { for (const k of [-1, 1]) { const x = e.X(47.25) + k * .05, p = (i, r) => [x, 3.75 + Math.sin(Math.PI * i / 9) * .5 * r, .95 + Math.cos(Math.PI * i / 9) * .82 * r]; for (let i = 0; i < 18; i++) { e.g.quad([x, 3.75, .95], p(i, 1), p(i + 1, 1), [x, 3.75, .95], 0x22272a); e.g.quad([x, 3.75, .95], p(i + 1, 1), p(i, 1), [x, 3.75, .95], 0x22272a) } e.g.label('GENESYS', x + k * .012, 3.85, .95, 1.35, .3, 0xd9dcda, k * Math.PI / 2); e.g.label('TODO EN COMPUTADORAS', x + k * .012, 3.52, .95, 1.1, .11, 0xc9c03a, k * Math.PI / 2) } })
  e.garabato(42.9, 43.9, .8, 0x8fa6b0); e.garabato(46.7, 47.3, .85, 0x4a5a78); e.medidor(43.6, .5)
})
// Casa crema baja: bufetes, el retrato mural de Melgarejo y los juegos.
const melgarejoMonM = medido(47.6, 60.3, (e) => {
  const crema = 0xd9cdb5
  e.tejado({ tipo: 'chapa', sube: 1.5, vuelo: .6, color: 0x7f6457, fascia: [.16, 0x6a4034] }, 5.3); e.caja(47.6, 60.3, 4.75, 5.22, 0, .34, 0x744a3c)
  calvas(e, 47.8, 60, 1, 4.6, 26, 0xc4b69c); e.zocalo(.8, 0xaaa08e, 'liso'); e.pano(52.3, 54.05, .8, 3.6, 0xe9e8e2, .014); calvas(e, 52.4, 53.9, .8, 1.6, 7, 0xb9b2a4, .02)
  e.pano(49.55, 52.3, .04, 3.6, 0xc9bda4, .012); e.vano('chapa', 49.8, 52.3, .12, 3.4, 0x8a3a38, { hojas: 2 }); e.fino(() => { const r = e.g.r; for (let i = 0; i < 14; i++) e.pano(49.9 + i * .16, 49.98 + i * .16, .9, 1.2 + .4 * r(), 0xd9cfc6, .06) })
  e.puerta(54.2, 55.6, 3.75, 0x4a3530, { hojas: 1 }); e.pano(54.3, 55.5, .2, 3.6, 0x2a2422, .07); e.pano(54.9, 55.5, .4, 2.8, 0xffffff, .075, 'abarrotes')
  for (const [s, a, b] of [[55.78, 2, 3.8], [56.05, 1.8, 3.75]]) e.vertical('ABOGADOS', s, a, b, .17, 0x3a3f46, .03)
  // Retrato pintado: óvalo de barba cerrada, casaca y leyenda.
  e.pano(56.25, 57.45, .85, 3.95, 0xdcd6c6, .016); e.texto('PDTE. MARIANO MELGAREJO V.', 56.27, 57.43, 3.85, .1, 0x3a3f46, .028); e.texto('1864-1871', 56.5, 57.2, 3.7, .09, 0x3a3f46, .028)
  e.fino(() => { const x = e.X(56.83), g = 0x6f6a62; e.g.ring(x, 3.18, .024, 0, 0, .27, 0xc9c0ae, 16); e.g.ring(x, 3.38, .026, .04, .02, .2, g, 14); e.cara([[56.58, 3.12, .03], [57.08, 3.12, .03], [56.95, 2.62, .03], [56.7, 2.62, .03]], 0x4a4742); e.pano(56.72, 56.94, 3.0, 3.06, 0x4a4742, .032); for (const k of [-.1, .1]) e.pano(56.83 + k - .04, 56.83 + k + .04, 3.22, 3.26, 0x3a3733, .032); e.cara([[56.35, 2.45, .024], [57.32, 2.45, .024], [57.05, 2.72, .024], [56.6, 2.72, .024]], g) })
  e.texto('CONFIANZA', 56.32, 57.35, 2.28, .16, 0x2f343a, .028); e.texto('CAMISAS', 56.4, 57.1, 2.06, .12, 0x6a6f74, .028); e.vertical('COMPUTADORAS', 57.62, 1.4, 3.8, .16, 0xd98a2f, .03); e.garabato(56.4, 57.6, 1.6, 0x4f8fa0)
  e.rotulo(57.8, 59.7, 3.95, 4.6, 0xe3dcc6, [['JUEGOS', .34, 0xc8762f, .1], ['PC - PLAY STATION', .12, 0x3a3f46, -.2]], .05); e.puerta(57.95, 58.95, 3.6, 0x4a2f2c, { hojas: 1 }); e.pano(58.95, 59.5, .2, 3.4, 0x2a2523, .02); e.pano(58.85, 59.85, .05, 2.7, 0xe3e6e6, .3, 'celulares'); e.caja(58.85, 59.85, .05, 2.7, 0, .29, 0xc9ccc9); e.vertical('PLAY STATION', 59.95, .9, 3.8, .16, 0xc8a02f, .03)
  e.tubo(48.2, 1.6, 4.6, 0xb9ae98, .06); for (const s of [48.55, 48.85]) e.medidor(s, 1.4)
})
// Redextel: el frente rojo de Lenovo y la librería de postigos blancos.
const lenovoMonM = medido(60.3, 71.2, (e) => {
  const rojo = 0xc4252d
  e.tejado({ tipo: 'chapa', sube: 1.5, vuelo: .65, color: 0x86695a, fascia: [.16, 0x6a4034] }, 5.55); e.caja(60.3, 71.2, 4.95, 5.45, 0, .36, 0x744a3c); calvas(e, 66.6, 71, 1, 4.8, 18, 0xc6b79a); e.zocalo(.95, 0xa89a84, 'piedra')
  e.pano(60.75, 66.3, 1, 4.95, rojo, .012); e.pano(60.75, 62.3, .04, 4.95, rojo, .013); e.texto('lenovo', 61.35, 62.15, 2.8, .3, blanco, .03)
  e.vano('tablas', 61.3, 62.2, .1, 2.45, 0xe9e6de); e.fino(() => { e.g.ring(e.X(62.75), 1.32, .03, 0, 0, .42, 0x2a6cae, 18) }); e.texto('hp', 62.5, 63, 1.32, .42, blanco, .04)
  e.pano(63.35, 64.75, .1, 2.6, 0x3f5a48, .02); e.pano(63.4, 64.3, .15, 1.9, 0xffffff, .03, 'celulares'); e.caja(63.3, 64, .02, 1.85, 0, .3, 0x4f93c4); e.fino(() => { e.pano(63.32, 63.98, 1.62, 1.82, 0x23406a, .31); e.texto('SAMSUNG', 63.36, 63.94, 1.72, .12, blanco, .32) }); e.pano(64.45, 64.78, .1, 2.5, 0xc9d3da, .3)
  e.rotulo(62, 65.85, 2.82, 4.35, 0xc02a34, [['lenovo', .66, 0xe3d8d6, .26], ['REDEXTEL INGENIERÍA', .14, blanco, -.38], ['DISTRIBUIDOR AUTORIZADO', .12, blanco, -.6]], .16)
  e.pano(65.95, 67.65, .1, 3.75, 0xe9e8e2, .014); e.pano(66.1, 66.85, .15, 3.05, 0xffffff, .024, 'libros'); e.pano(67, 67.5, .15, 3.05, 0xffffff, .024, 'afiches'); e.reticula(66, 67.6, 3.15, 3.7, 5, [], 0xe9e8e2, .05, .06); e.pano(66, 67.6, 3.15, 3.7, 0x57646a, .03, 'cristal'); e.caja(66.86, 66.98, .1, 3.15, 0, .08, blanco)
  e.pano(68.45, 69.9, 1, 3.3, 0xcdbd9c, .012); e.ventana(68.75, 69.7, 1.1, 3.1, blanco, { tile: 'libros', hojas: 4, cuadros: 5 }); for (const [a, b] of [[68.25, 68.65], [69.8, 70.25]]) e.vano('tablas', a, b, 1, 3.2, 0xe6e6e2, { hojas: 1 }); e.pano(69.85, 70.35, 1.05, 2.3, 0xf0f1f0, .09); e.fino(() => { for (let i = 0; i < 6; i++) e.pano(69.93, 70.27, 1.2 + i * .18, 1.27 + i * .18, 0x3f5fa8, .1) })
  e.tubo(71, .9, 5, 0x8a5f50); e.garabato(67.8, 68.4, 1.4, 0xb9ab94)
})
// Casa ocre angosta, con un balcón y la puerta de tablas grises.
const angostaMonM = medido(71.2, 76.2, (e) => {
  const ocre = 0xc9a55e
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .35, color: 0x8a7566 }, 9); e.caja(71.2, 76.2, 8.6, 8.95, 0, .22, tinte(ocre, 1.08)); calvas(e, 71.4, 76, .3, 8.5, 60, 0xb08a4a); calvas(e, 74.8, 76.1, 1.5, 8, 24, 0xb5735a, .02); calvas(e, 71.3, 73.5, .2, 4, 12, 0x9a8f7e, .02)
  e.pano(72.1, 73.25, 5.3, 8, 0xb5893f, .012); e.ventana(72.25, 73.1, 5.3, 7.7, 0x8f9a94, { cuadros: 5, tile: 'cristal' }); balcon(e, 71.95, 73.6, 5.15, .55, { losa: 0xc6b48c, baranda: 0x2b2a2a, alto: .95 })
  e.pano(73.8, 75.35, 6.05, 8, 0xb5893f, .012); e.ventana(74, 75.2, 6.2, 7.8, 0x9aa39c, { cuadros: 4, tile: 'visillo' }); e.caja(73.75, 75.45, 5.95, 6.1, 0, .18, 0xc6b48c)
  e.pano(74.4, 75.75, .04, 4.1, 0xb89a58, .02); e.puerta(74.5, 75.6, 3.95, 0x8f9688, { montante: .8, y0: .15 }); e.pano(72.45, 73.6, .1, 3.7, 0x3a3f36, .014); e.pano(72.5, 73.4, .1, 2.5, 0xffffff, .03, 'celulares'); e.pano(72.4, 73.45, 2.55, 3.7, 0xe3e3de, .05, 'afiches')
  e.tubo(71.4, .5, 8.5, 0xc3c6c2); e.tubo(76, .8, 8.4, 0x8f9a96); e.medidor(73.95, 1.35); e.garabato(71.7, 72.1, 1.4, 0x3a3a3a)
})
// Obra de ladrillo de balcones escalonados y, al pie, el resto de adobe con
// la puerta del baño público.
const obraCochaMonM = medido(76.2, 85, (e) => {
  const horm = 0xb0a99c, lad = 0xb96a4c, H = 18.2, fondo = 9, b1 = 83.6
  e.caja(76.3, b1, -.4, H - .5, -fondo, -1.6, 0xa86a52); e.izquierda(76.3, fondo, -.5, (m) => { m.trama(0, 8.5, 8.4, H - .4, tono(0xcf8468, 'ladrillo'), 'ladrillo', 2.1, 2.1); for (const y of [9.6, 12.5, 15.4]) m.pano(0, 8.5, y, y + .28, horm, .02) }); e.derecha(b1, fondo, -.3, (m) => { m.trama(.3, 9, 3.4, H - .4, tono(0xcf8468, 'ladrillo'), 'ladrillo', 2.1, 2.1) })
  const cuerpos = [[76.25, 78.6, .55], [78.6, 80.9, .95], [80.9, b1, .6]]
  for (let j = 0; j < 6; j++) {
    const y = 3.6 + j * 2.75
    e.pano(76.3, b1, y - 2.5, y, j ? 0x4a4038 : 0x2e2926, -1.5)
    cuerpos.forEach(([a, b, d], i) => { const v = d - (j > 4 ? .45 : 0); e.caja(a, b, y, y + .3, -1.6, v, tinte(horm, .95 + .04 * ((i + j) % 3))); if (j < 5) { const h = i === 1 ? .5 : 1.05; e.caja(a + .05, b - .05, y + .3, y + .3 + h, v - .16, v - .02, i === 1 ? horm : lad); if (i !== 1) e.trama(a + .05, b - .05, y + .3, y + .3 + h, tono(0xcf7f62, 'ladrillo'), 'ladrillo', 1.7, 1.1, v - .012) } })
    if (j < 5) for (const s of [76.5, 79, 81, b1 - .2]) e.caja(s - .12, s + .12, y + .3, y + 2.75, -.5, -.24, horm)
    if (j && j < 5) e.caja(80.85, 80.97, y + .3, y + 2.75, -1.5, .4, lad)
  }
  for (const s of [76.5, 79, 81, b1 - .2]) e.caja(s - .14, s + .14, 0, 3.6, -.5, -.22, horm); e.caja(80, b1, H - .5, H + .4, -.4, .1, lad); e.caja(76.3, b1, H - .52, H - .42, -fondo, .1, horm)
  chapas(e, 76.4, 83.3, 3.05, 0x9aa3a4, .1); e.fino(() => { const r = e.g.r; for (let i = 0; i < 40; i++) { const s = 76.7 + i * .16; e.pano(s, s + .07, .7 + .2 * r(), 1.2 + .7 * r(), [0xd9d6cf, 0xc9c2b8, 0x8aa0b5][i % 3], .13) } e.pano(79.6, 80.35, 1, 1.55, 0x5f4f8f, .14, 'afiches') })
  // Adobe de la casa anterior.
  e.caja(83.6, 85, -.3, 3.9, -4, 0, 0xc6b08a); e.cara([[83.6, 3.9, .02], [85, 3.9, .02], [84.9, 4.5, .02], [84.1, 4.75, .02]], 0xa88f6a); calvas(e, 83.6, 85, 2.7, 3.9, 9, 0xa0876a, .03); e.puerta(83.95, 84.75, 2.75, 0x7a4a34, { hojas: 1 }); e.pano(84.78, 84.98, .5, 2.6, 0xc4453c, .03); e.vertical('BAÑO', 84.88, .8, 2.4, .2, blanco, .04)
  e.rotulo(83.75, 84.98, 2.95, 3.35, 0xdfe2e0, [['BAÑO', .16, 0x2f5f9c, .07], ['PÚBLICO', .13, 0x2f5f9c, -.1]], .1)
})
// Edificio de la esquina de La Plata: cinco pisos grises sobre los locales.
const secretMonM = medido(85, 93.3, (e) => {
  const gris = 0xa89c88, claro = 0xbdb4a4, H = 18.2, marco = 0x4f4438
  for (let j = 0; j < 5; j++) {
    const y = 4 + j * 2.88
    for (const [a, b, n] of [[86.1, 87.25, 2], [88.2, 90.6, 3], [91.35, 93, 3]]) { e.ventana(a, b, y, y + 1.32, marco, { tile: j % 2 ? 'cortina' : 'espejo', hojas: n }); e.caja(a - .1, b + .1, y - .14, y - .02, 0, .14, 0xc9c2b4) }
    e.caja(85, 93.3, y + 1.78, y + 2.12, 0, .07, claro); e.fino(() => { for (const [a, b] of [[85, 86], [87.35, 88.1], [90.7, 91.25]]) for (const q of [.3, 1]) e.pano(a, b, y + q - .012, y + q + .012, 0x857a68, .013) })
  }
  e.caja(85, 93.3, H - .02, H + .5, -.3, .1, claro); e.caja(88, 90.8, H + .4, H + .85, -.3, .08, gris); e.pano(85, 93.3, 2.45, 3.86, tinte(gris, .97), .01); e.caja(85, 93.3, 2.4, 2.62, 0, .34, claro)
  e.pano(85, 93.3, .04, 2.4, 0x9a8f7c, .01); e.pano(85.05, 87.05, .04, 2.35, 0xe3c43a, .02); e.cara([[85.05, .04, .026], [87.05, .04, .026], [87.05, 1.4, .026], [85.05, 1.1, .026]], 0x24509c)
  e.fino(() => { e.g.ring(e.X(85.75), 1.85, .034, 0, 0, .34, 0x24509c, 16); e.g.ring(e.X(86.45), 1.78, .036, 0, 0, .26, blanco, 14); for (const [s, y, r, c] of [[85.5, 1.05, .16, 0x8fc04a], [85.9, 1.2, .13, 0xd9773a], [86.3, 1, .18, 0x5fa3cf]]) e.g.ring(e.X(s), y, .034, 0, 0, r, c, 12) }); e.texto('tigo', 85.5, 86, 1.86, .24, blanco, .042); e.texto('money', 86.24, 86.66, 1.78, .12, 0x24509c, .044)
  e.tienda(87.3, 88.1, 2.25, hierro, 'celulares'); e.pano(88.2, 89, .1, 2.2, 0x2a2523, .02); e.pano(89.1, 90, .1, 2.2, 0x4a5a40, .02); e.pano(89.2, 89.9, .1, 2.1, 0xb9b49c, .024, 'oficina'); e.tienda(90.2, 91.7, 2.25, hierro, 'celulares'); e.ventana(92, 93, .8, 2.2, 0x6a6258, { tile: 'celulares', reja: hierro })
  // Los dos locales del recorrido reciente.
  e.rotulo(90.1, 93.1, 2.42, 3.06, 0xeceff1, [['ENTEL', .42, 0x0b73c4]], .4); e.rotulo(87.2, 89.9, 2.42, 3.02, 0x26303c, [['SECRET.COM', .34, 0xf2d144]], .4)
  e.tubo(85.1, 0, 5.4, 0xb9b3a4, .14)
})

// --------------------------------------------------------------- acera sur
// Casona rosa de la esquina de La Plata, con acroteras y arcos de piedra.
const arcosRosaMonM = medido(0, 17.2, (e) => {
  const rosa = 0xd0ae9c, claro = 0xe0d3c0, piedra = 0x9f9886, H = 8.9
  e.caja(0, 17.2, H - .02, H + .1, -.4, .1, 0x9a5f50); e.caja(0, 17.2, 7.8, 8.02, 0, .55, claro); e.caja(0, 17.2, 7.6, 7.8, 0, .32, tinte(claro, .95)); denticulos(e, 0, 17.2, 7.42, .18, .3, claro, .36); e.caja(0, 17.2, 7.3, 7.42, 0, .12, claro)
  for (const s of [.55, 16.6]) { e.caja(s - .5, s + .5, 8, 9.1, -.3, .12, claro); e.base(() => { e.g.arch(e.X(s), 9.05, .1, .34, .42, .12, claro, tinte(claro, .8), 12, .08); e.g.ring(e.X(s), 9.1, .13, .1, .1, .06, tinte(claro, .75), 12) }) }
  calvas(e, .2, 17, .9, 7.2, 60, 0xbf9c88); calvas(e, 8, 17, .9, 7.2, 40, 0xc4b199); calvas(e, 11.4, 13, .9, 3, 12, 0xdedfe2, .02); e.fino(() => { for (let y = 1.3; y < 7; y += .46) e.pano(8, 17.2, y - .008, y + .008, 0xb09a84, .014) })
  e.caja(0, 17.2, 4.02, 4.16, 0, .14, claro); e.caja(0, 17.2, 5.9, 6.05, 0, .1, claro); e.zocalo(.85, piedra, 'mamposteria')
  for (const s of [1.55, 5.55, 9.95, 14.1]) {
    e.arco(s - .55, s + .55, 4.3, 6.65, { arranque: 6.12, rim: .18, marco: claro, reja: null, tile: 'cristal', fondo: 0x4a4a46, d: .12 }); e.fino(() => { const x = e.X(s); for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.g.line(x, 6.12, x + Math.cos(t) * .52, 6.12 + Math.sin(t) * .5, .1, .025, 0xb9ad94) } e.pano(s - .55, s + .55, 4.3, 4.95, 0xb9ad94, .05); for (const k of [-.27, 0, .27]) e.pano(s + k - .02, s + k + .02, 4.3, 6.1, 0xb9ad94, .055); for (const y of [5.3, 5.7]) e.pano(s - .55, s + .55, y - .015, y + .015, 0xb9ad94, .055) })
    e.caja(s - 1.1, s + 1.1, 4.1, 4.24, 0, .72, claro); for (const k of [-.75, .75]) mensula(e, s + k, 4.08, .6, .48, .24, claro); e.pano(s - .6, s + .6, 3.45, 4, 0xa5733f, .015)
    // Barandas panzudas de hierro.
    e.fino(() => { const c = s > 8 ? 0x8a4a40 : 0xd9d3c4; for (let k = 0; k <= 12; k++) { const x = s - 1.02 + k * .17, q = [[4.28, .66], [4.5, .82], [4.72, .8], [5.05, .68]]; for (let i = 0; i < 3; i++) e.cara([[x - .013, q[i][0], q[i][1]], [x + .013, q[i][0], q[i][1]], [x + .013, q[i + 1][0], q[i + 1][1]], [x - .013, q[i + 1][0], q[i + 1][1]]], c) } e.caja(s - 1.06, s + 1.06, 5.03, 5.08, .64, .7, c); for (const k of [-1.05, 1.05]) e.caja(s + k - .02, s + k + .02, 5.03, 5.08, 0, .68, c) })
  }
  // Puertas de arco rebajado con dovelas de piedra.
  for (const [a, b, t, c] of [[.25, 2.05, 'tablas', 0xb5b6b0], [9.05, 10.75, 0], [13.25, 14.95, 'tablas', 0x6a2c2c]]) { e.arco(a, b, .1, 3, { arranque: 2.45, rim: .26, marco: piedra, reja: null, fondo: 0x3a3532, d: .1 }); t ? e.vano(t, a, b, .1, 2.45, c, { hojas: 3 }) : e.pano(a, b, .1, 2.6, 0xffffff, .034, 'celulares'); e.fino(() => { const m = (a + b) / 2, r = (b - a) / 2; for (let k = 1; k < 8; k++) { const q = Math.PI * k / 8; e.linea(m + Math.cos(q) * r, 2.45 + Math.sin(q) * .55, m + Math.cos(q) * (r + .26), 2.45 + Math.sin(q) * .81, .025, 0x6f695c, .106); e.linea(m, 2.48, m + Math.cos(q) * r * .95, 2.48 + Math.sin(q) * .5, .025, 0x2f2a28, .05) } }) }
  e.pano(4.4, 6.85, .1, 2.3, 0xc9c2b8, .012); e.pano(4.6, 6.5, .1, 2.25, 0x2a2422, .016); e.pano(4.65, 6.45, .2, 2.2, 0xffffff, .022, 'celulares'); e.pano(5.6, 6.45, .4, 1.8, 0xb5353c, .05, 'afiches')
  e.rotulo(4.3, 6.85, 2.3, 3.2, 0xc6d6de, [['MACRO COMP', .3, 0xb53a3f, .27], ['TOSHIBA', .12, 0xb53a3f, -.18, .7], ['COMPUTADORAS', .11, 0x3a4a5a, -.34]], .12); e.texto('PROVEEDORA', 7.05, 8.7, 3.25, .26, 0x4a4540, .03); e.texto('MI AMIGA', 11.4, 12.8, 3.15, .24, 0x4a4540, .03)
  e.fino(() => { for (let i = 0; i < 9; i++) e.pano(7.1, 7.9 + .1 * (i % 3), 2.7 - i * .17, 2.78 - i * .17, 0x9a8f86, .024) })
  e.banderola(11, 4.35, 6.9, .8, 1.75, 0xc62a30, [['Coca-Cola', .5, blanco]], { marco: 0x6a5a50 }); e.garabato(.1, .9, 1.3, 0x5a5560)
  // Bajante y canto revocado de la esquina, sobre la medianera del ala de La Plata.
  e.caja(-.34, .06, 0, H, -.5, .04, rosa); e.tubo(-.1, .85, 7.4, 0xe3ddd0, .16)
})
// Casa de los damascos: petos de damero pardo y puertas de tableros.
const dameroMonM = medido(41.3, 50.4, (e) => {
  const cal = 0xdcd9d2, pardo = 0x6a5448, gran = 0x7a4038
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .5, color: 0x5f4d42 }, 4.95); e.caja(41.3, 50.4, 4.6, 4.88, 0, .3, 0x4f4038); e.pano(41.3, 50.4, .04, .85, 0x8a6248, .012); e.fino(() => { for (let s = 41.6; s < 50.4; s += .33) e.pano(s - .01, s + .01, .04, .85, 0x5f4030, .018); for (const y of [.3, .57]) e.pano(41.3, 50.4, y - .01, y + .01, 0x5f4030, .018) })
  for (const [a, b] of [[41.4, 43.9], [44.75, 46.35], [47.3, 50.1]]) {
    e.ventana(a + .1, b - .1, 3.4, 4.5, 0xe3e2dc, { tile: 'cristal', hojas: Math.round((b - a) / .6) }); e.fino(() => { const g = 0x8f9290; for (let s = a + .1; s < b - .5; s += .34) { e.linea(s, 3.42, s + .5, 4.48, .016, g, .2); e.linea(s + .5, 3.42, s, 4.48, .016, g, .2) } })
    e.pano(a, b, 2.12, 3.28, cal, .016); e.fino(() => { const n = Math.round((b - a) / .24), w = (b - a) / n; for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) e.pano(a + i * w + .015, a + (i + 1) * w - .015, 2.16 + j * .14, 2.27 + j * .14, pardo, .022) })
    if (!e.detalle) e.pano(a, b, 2.4, 3, tinte(cal, .84), .018)
  }
  for (const [a, b, abierta] of [[41.7, 42.3], [43, 43.8], [44.75, 45.6], [46.1, 46.35], [47, 47.8], [48.45, 49.75], [47.85, 48.35, 1]]) { if (abierta) { e.pano(a, b, .1, 2.05, 0x1f1b1a, .02); continue } e.vano('puerta', a, b, .1, 2.05, 0xdedbd2, { hojas: b - a > 1 ? 2 : 1 }); e.fino(() => { const n = b - a > 1 ? 2 : 1, w = (b - a) / n; for (let i = 0; i < n; i++) for (const [y0, y1] of [[.3, .62], [.8, 1.12], [1.32, 1.7]]) e.pano(a + i * w + w * .22, a + (i + 1) * w - w * .22, y0, y1, gran, .11) }) }
  calvas(e, 41.4, 50.2, .9, 4.5, 20, 0xc3bfb6); e.rotulo(43, 44.6, 2.75, 3.25, 0xe9eaea, [], .12); e.banderola(42.2, 3.7, 4.2, .15, 1, 0x8fb4c4, [], { marco: 0xb9bdbb }); for (const s of [44.35, 46.65]) e.medidor(s, 1.4)
})
// Edificio de vidrio azul: columna de relieves, pilastras crema y el paño
// coral con muro cortina.
const torreVidrioMonM = medido(50.4, 61, (e) => {
  const crema = 0xe3c08c, coral = 0xd98a74, azul = 0x5a86b0, claro = 0xf0eee8, H = 19.8, y0 = 3.95, piso = 3.02, fondo = 9
  e.caja(50.45, 60.95, -.4, H, -fondo, -.45, 0xb9795f); e.izquierda(50.45, fondo, -.1, (m) => { m.trama(0, 8.8, 4.6, H, tono(0xc9745a, 'ladrillo'), 'ladrillo', 2.1, 2.1); for (let j = 0; j < 6; j++) m.pano(0, 8.8, 6.4 + j * 2.6, 6.66 + j * 2.6, 0xa89a88, .02); for (const a of [2, 5.4, 8.5]) m.pano(a, a + .28, 4.6, H, 0xa89a88, .022) }); e.derecha(60.95, fondo, -.1, (m) => { m.trama(0, 8.8, 3.2, H, tono(0xc9745a, 'ladrillo'), 'ladrillo', 2.1, 2.1); for (let j = 0; j < 6; j++) m.pano(0, 8.8, 5.4 + j * 2.7, 5.66 + j * 2.7, 0xa89a88, .02) })
  e.pano(50.4, 61, .04, 3.4, 0xe6e1d6, 0); e.caja(50.4, 61, 0, 3.4, -.46, -.02, 0xe6e1d6)
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    // Columna de vidrio con antepechos labrados y balcones hundidos.
    e.caja(50.4, 53.9, y + 2.72, y + 3.02, -.45, .12, claro); e.caja(50.4, 52.65, y, y + .98, -.45, .02, crema); e.caja(50.4, 52.7, y + .92, y + 1.04, -.4, .1, tinte(crema, .92)); e.caja(50.4, 52.7, y + .08, y + .2, -.4, .08, tinte(crema, .92)); e.fino(() => { for (let s = 50.62; s < 52.6; s += .3) { e.g.ring(e.X(s), y + .55, .03, .07, .1, .04, 0xb58f5e, 8); e.linea(s + .1, y + .36, s + .22, y + .74, .035, 0xb58f5e, .03) } })
    e.pano(50.4, 52.65, y + 1.02, y + 2.72, azul, 0, 'espejo'); e.reticula(50.4, 52.65, y + 1.02, y + 2.72, 3, [], 0x2f4458, .012, .05); e.pano(52.65, 53.9, y, y + 2.72, 0xb98f5f, -.44); e.pano(52.85, 53.4, y + .1, y + 2.2, 0x3a4a58, -.42, 'cristal'); e.baranda(52.7, 53.85, y, -.1, .95, 0x6a6a66)
  }
  // Pilastras con cintas verticales de vidrio.
  for (const [a, b, d] of [[53.9, 54.3, .3], [55.15, 55.6, .3], [56.05, 56.6, .42], [57.35, 57.75, .3]]) e.caja(a, b, 3.5, H + .5, -.45, d, crema); e.caja(57.75, 58.05, 3.5, H + .5, -.45, .34, claro); e.caja(58.05, 58.75, 3.5, H, -.45, .1, coral)
  for (const [a, b] of [[54.3, 55.15], [55.6, 56.05], [56.6, 57.35], [58.75, 60.95]]) { e.pano(a, b, y0, H - .5, azul, 0, 'espejo'); e.reticula(a, b, y0, H - .5, a > 58 ? 5 : 1, a > 58 ? Array.from({ length: 12 }, (_, i) => y0 + 1.25 * (i + 1)) : Array.from({ length: 7 }, (_, i) => y0 + 2 * (i + 1)), 0x33506a, .012, .05) }
  e.caja(58.05, 61, 15.6, 16.15, -.4, .06, coral); e.caja(58.05, 61, H - .55, H - .1, -.4, .12, coral); e.caja(60.85, 61, 3.5, H, -.45, .06, coral)
  e.caja(50.4, 61, H - .02, H + .16, -.6, .3, crema); e.caja(50.4, 53.9, H + .16, H + .62, -.4, .2, claro); e.caja(53.7, 57.95, H + .3, H + .62, -.45, .5, crema); e.fronton(58.1, 61, H + .3, .55, crema, claro, .2)
  // Marquesina blanca y locales.
  e.caja(50.4, 61, 3.3, 3.85, 0, .55, claro); e.caja(50.4, 61, 3.22, 3.32, 0, .4, 0xd9b48a); e.zocalo(.35, 0xb9b2a4, 'liso'); for (const y of [1.25, 2.1]) e.pano(50.4, 61, y, y + .05, 0xb5655a, .014)
  for (const [a, b, t] of [[50.95, 52.75, 'celulares'], [53.65, 55.7, 'celulares'], [55.95, 57.4, 'abarrotes']]) { e.pano(a, b, .3, 3, sombra, .018); e.pano(a + .1, b - .1, .35, 2.4, 0xffffff, .024, t) } for (const [a, b] of [[50.95, 51.25], [52.45, 52.75]]) e.tijera(a, b, 2.6, 0x3a3836); e.pano(51.1, 52.7, 2.25, 2.68, 0x2f4f78, .1, 'afiches'); e.pano(53, 53.5, 1.2, 2.05, 0xd98a34, .03, 'afiches'); e.caja(53.65, 54.05, .3, 2.3, 0, .28, 0xdfe6e8); e.caja(55.3, 55.7, .3, 2.2, 0, .28, 0x9fc4d6)
  e.pano(58.35, 60.3, .5, 2.6, 0x3a332f, .018); e.tijera(58.35, 60.3, 2.55, 0x3a3836); e.rotulo(56, 58.1, 2.58, 3.1, 0x22405f, [['TECNOLOGÍA', .28, blanco]], .2)
  e.caja(50.5, 52.9, .02, .28, 0, .3, 0xd6d3ca)
})
// La casona ocre por Cochabamba: enlucido áspero y pilastras blancas.
// Cuatro ejes y el que sigue al chaflán de Montes.
const casonaOcreCochaMonM = medido(70.9, 88.6, (e) => {
  casonaOcre(e, { a: 70.9, b: 88.6, cara: 'derecha', liso: [70.9, 88.6], ejes: [[72, .95, 1], [75.55, 1, 1], [79.25, 1.05, 1], [82.6, .95, 1], [86.1, 1.1, 1]], mensulas: [], pilastras: [73.7, 77.4, 81, 84.4], labrado: false })
  e.pano(71.3, 88.2, 4.42, 7.62, 0xc6b98f, .013); calvas(e, 71.2, 88.3, 4.5, 7.5, 30, 0xb8a97c, .017)
  for (const s of [73.7, 77.4, 81, 84.4]) e.caja(s - .3, s + .3, 7.65, 8.05, 0, .32, 0xe9e0cb)
  for (const [a, b, t] of [[71.3, 72.65, 1], [74.7, 75.95, 1], [78.7, 79.75, 0], [82, 83.2, 0], [85.3, 86.8, 0]]) { e.caja(a - .24, b + .24, 0, 2.95, 0, .13, 0xc6ab72); if (t) { e.vano('tablas', a, b, .1, 2.6, 0x8a5a34, { d: .13 }); e.pano(a, b, .1, 2.62, 0x3f2f26, .134); e.fino(() => { for (let s = a; s < b + .01; s += .12) e.pano(s - .015, s + .015, .1, 2.6, 0xb08a4e, .16); for (let y = .2; y < 2.3; y += .52) for (let s = a; s < b - .1; s += .12) { e.linea(s, y, s + .12, y + .4, .014, 0xb08a4e, .164); e.linea(s + .12, y, s, y + .4, .014, 0xb08a4e, .164) } }) } else { e.pano(a, b, .1, 2.62, 0x9a6a3c, .134); e.fino(() => { const n = b - a > 1.2 ? 4 : 2, w = (b - a) / n; for (let i = 0; i < n; i++) for (const [p, q] of [[.25, .95], [1.1, 1.75], [1.9, 2.45]]) e.pano(a + i * w + .07, a + (i + 1) * w - .07, p, q, 0x84562c, .142) }) } }
  e.rotulo(71.15, 76.35, 2.68, 3.55, 0x24282b, [['LITTOCOMP II', .36, 0xe3ddc9, .2, .4], ['INFORMÁTICA PROFESIONAL', .13, 0x9fc4c6, -.08, .4], ['COMPUTADORAS', .11, 0xd98a4a, -.3, 1]], .18); e.fino(() => { e.g.ring(e.X(71.55), 3.12, .195, .12, .12, .05, 0xc9ccca, 12); for (const [k, c] of [0x3f8f9a, 0x2f5f8a, 0x7ab0c0, 0xb9c4c8].entries()) e.pano(72.5 + k * .55, 72.9 + k * .55, 2.74, 2.96, c, .195) })
  e.garabato(76.8, 78.2, .75, 0x5a6470); e.tubo(77.1, 1, 4, 0x6a5a48, .16)
})

export const fachadasMontesCochaEste = { biomaticaMonM: estirado(biomaticaMonM, nivelesCasonaMontes), rojosMonM: estirado(rojosMonM, [[0, 0], [4.4, 4.6], [8.6, 9.5]]), elFaroMonM, piedra740MonM, melgarejoMonM, lenovoMonM, angostaMonM, obraCochaMonM, secretMonM, arcosRosaMonM, dameroMonM, torreVidrioMonM, casonaOcreCochaMonM }
