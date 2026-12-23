import { bandera, cal, desconchado, doble, hierro, losa, marino, medido, ovalo, pintadas, pretil, tinte } from './piezasPlataMercado'
import { pegada } from './cercosCalle'
import { CARTEL } from './materia'
import { random } from './path'

// La Plata entre Ayacucho y Junín. La acera oeste se mide desde Junín y la
// este desde Ayacucho.

// ------------------------------- Acera oeste -------------------------------
// Vuelta de la casona de Junín: sillares crema, franjas naranjas, balcones
// blancos y el gran alero. Comparte cotas con su frente de Junín.
const vueltaPilPlaM = medido(0, 11, (e) => {
  const naranja = 0xe07f22, crema = 0xcfc3b5, blanco = 0xefece4, H = 7
  e.tejado({ tipo: 'chapa', sube: 1.1, vuelo: .9, color: 0xa8a39a, agua: 'izq', fondo: 7 }, H + .08)
  e.caja(0, 11, H - .04, H + .1, 0, .96, 0xe9e1cf); e.caja(0, 11, H + .02, H + .16, .92, 1.02, 0xd9d3c6); e.caja(0, 11, H - .4, H, 0, .3, 0xe4dccd); e.caja(0, 11, H - .62, H - .48, 0, .16, 0xe4dccd)
  e.fino(() => { for (let y = 3.75, k = 0; y < H - .7; y += .47, k++) { e.pano(0, 11, y - .011, y + .011, 0x9d9184); for (let s = .35 + (k % 2) * .5; s < 11; s += 1.02) e.pano(s - .011, s + .011, y, y + .47, 0x9d9184) } })
  e.pano(0, 11, .05, 1.03, naranja, .014); for (const [y, h] of [[1.95, .25], [2.9, .21]]) e.pano(0, 11, y - h, y + h, naranja, .014); for (const y of [1.06, 1.68, 2.22, 2.68, 3.13]) e.pano(0, 11, y - .022, y + .022, 0x4a4038, .018); e.caja(0, 11, 3.24, 3.4, 0, .14, 0xe4dccd)
  for (const c of [1.95, 5.45, 8.4]) {
    e.marco(c - .5, c + .5, 3.75, 6, .3, blanco, .1); e.puerta(c - .5, c + .5, 5.95, 0xf1efe8, { y0: 3.76, tile: 'cristal', marco: 0xf1efe8, hojas: 2 }); e.fino(() => { for (let j = 1; j < 4; j++) e.pano(c - .5, c + .5, 4.4 + j * .38, 4.43 + j * .38, 0xf1efe8, .06) }); e.pano(c - .48, c + .48, 3.78, 4.35, 0xe3e0d6, .05)
    e.caja(c - .95, c + .95, 6.3, 6.42, 0, .22, blanco); e.caja(c - 1.02, c + 1.02, 6.42, 6.5, 0, .3, blanco)
    e.caja(c - 1.25, c + 1.25, 3.54, 3.7, 0, .84, 0xefe9dc); e.caja(c - 1.15, c + 1.15, 3.37, 3.54, 0, .66, 0xe4dccd); e.caja(c - 1, c + 1, 3.25, 3.37, 0, .46, 0xe4dccd)
    e.baranda(c - 1.22, c + 1.22, 3.7, .78, .95, 0xf1f0ea, true); e.fino(() => { for (const s of [c - 1.22, c + 1.22]) for (const y of [3.78, 4.2, 4.62]) e.caja(s - .02, s + .02, y, y + .04, 0, .78, 0xf1f0ea) })
  }
  // Panel de la agencia Pil, portoncito blanco y ventana apaisada.
  e.marco(.72, 2.75, .62, 2.9, .28, blanco, .1); e.pano(.72, 2.75, .62, 2.9, 0xe6e8ea, .06); e.fino(() => { for (let k = 1; k < 7; k++) e.pano(.72 + k * .29 - .006, .72 + k * .29 + .006, .62, 2.9, 0xc9ccd0, .064); ovalo(e, 1.73, 1.68, .95, .66, 0xc4303a, .068, 26); ovalo(e, 1.73, 1.68, .9, .61, 0xf1efe8, .07, 26); ovalo(e, 1.73, 1.68, .85, .56, 0x23418c, .072, 26) })
  e.texto('Agencia Autorizada', .75, 2.72, 2.62, .24, 0x23418c, .08); e.texto('Pil', 1.18, 2.28, 1.68, .74, cal, .085); e.texto('Tu alimento para toda la vida', .78, 2.7, .88, .14, 0x23418c, .08)
  e.marco(4.95, 5.95, .1, 2.9, .22, blanco, .09); e.vano('porton', 4.95, 5.95, .1, 2.85, 0xe6e4dc, { hojas: 2 }); e.caja(4.6, 6.3, 3.02, 3.16, 0, .22, blanco)
  e.marco(7.55, 9.35, 1.5, 2.5, .24, blanco, .1, true); e.pano(7.55, 9.35, 1.5, 2.5, 0x6d675e, .02); e.ventana(8.1, 9.25, 1.65, 2.4, 0xf1efe8, { hojas: 4, cuadros: 2, d: .05 })
  e.tubo(9.9, 3.4, 6.9, 0xd9d6cd, .3)
  e.derecha(11, 7.4, 0, (m) => { m.trama(0, 7.4, .04, H, crema, 'estuco', 2.2, 2.2); m.pano(.4, 7.2, .5, 2.6, 0xf1efe8, .02) })
})

// Edificio blanco de antepechos de balaustres, retirado sobre una placita.
const balaustresBlancosPlaM = medido(11, 25.4, (e) => {
  const blanco = 0xeae5de, sombraB = 0xc6c0b6, r = 1.05, rp = 3.3, fondo = 13, piso = 2.85, y1 = 3.45, top = 14.1
  losa(e, 11, 25.4, rp + .1, 0xb0a99c); e.caja(11, 25.4, 0, y1, -fondo, -rp, 0xe6e3da); e.caja(11, 25.4, y1 - .15, 12.6, -fondo, -r - .02, blanco)
  // Bajos de azulejo blanco con locales y cortinas metálicas.
  e.en(-rp, (m) => {
    m.trama(11, 25.4, .1, 3.3, 0xe9e8e2, 'azulejos', 2, 2)
    for (const [a, b] of [[11.6, 13.1], [13.5, 14.5], [14.8, 15.8], [16.3, 17.8]]) m.persiana(a, b, 2.9, 0x8d8a80, a > 13.2 && a < 16 ? .12 : .9)
    m.pano(18, 21, .1, 3, 0x3a3430, .014); m.tienda(18.1, 20.9, 2.75, 0x8f8a80, 'oficina'); m.rotulo(18, 20.9, 2.78, 3.12, 0xd8a03a, [['ABOGADOS', .2, 0xb5302c]], .1); m.pano(17.8, 18.1, .95, 2.6, CARTEL | 0xe9e6dc, .06); m.vertical('FOTOCOPIAS', 17.95, 1, 2.55, .13, 0xc2302b, .07)
    m.ventana(21.6, 23.8, 1.05, 2.85, 0xc9ccca, { tile: 'cristal', hojas: 3 }); m.puerta(24.2, 24.95, 2.7, 0xa86e36, { montante: .5 })
    for (const s of [11.3, 13.3, 14.65, 16.05, 21.3, 24]) m.caja(s - .12, s + .12, .1, 3.3, 0, .14, 0xd9d6cd)
  })
  // Tres cuerpos: los laterales y el central, un poco más saliente.
  const antepecho = (m, a, b, y, h = .72) => { m.caja(a, b, y, y + h, -.1, .04, tinte(blanco, .97)); m.caja(a, b, y - .08, y + .04, 0, .12, blanco); m.caja(a, b, y + h - .04, y + h + .06, 0, .12, blanco); m.fino(() => { const n = Math.round((b - a) * m.k / .29); for (let i = 0; i < n; i++) { const s = a + (i + .5) * (b - a) / n; m.pano(s - .035, s + .035, y + .1, y + h - .1, 0x9d978d, .05) } }) }
  for (const [a, b, sale] of [[11, 14, 0], [14, 21.2, .42], [21.2, 25.4, 0]]) {
    e.caja(a, b, y1 - .02, 12.6, -r - .3, -r + sale, blanco)
    e.en(-r + sale, (m) => {
      const p = .3
      for (let j = 0; j < 3; j++) {
        const y = y1 + .3 + j * piso
        antepecho(m, a + p, b - p, y)
        if (sale) { m.pano(a + .25, b - .25, y + .8, y + 2.35, 0x3a4452, .014, 'espejo'); m.reticula(a + .25, b - .25, y + .8, y + 2.35, 7, [], 0x23272e, .024, .05) }
        else m.ventana(a + .5, b - .55, y + .82, y + 2.3, 0xd9d6cf, { tile: 'cortina', hojas: 4 })
      }
      for (const s of [a + .12, b - .12]) m.caja(s - .12, s + .12, y1, 12.6, 0, .1, blanco)
      if (!sale) antepecho(m, a + p, b - p, 12.75, .95)
    })
    if (sale) e.cara([[a, y1, -r + sale], [a, y1, -r], [b, y1, -r], [b, y1, -r + sale]], sombraB)
  }
  // Pretil central abombado y ménsulas festoneadas bajo el vuelo.
  const arco = (s) => 13.6 + .55 * Math.sin(Math.PI * (s - 14) / 7.2)
  for (let i = 0; i < 12; i++) { const a = 14 + i * .6, b = a + .6; e.cara([[a, 12.6, -r + .42], [b, 12.6, -r + .42], [b, arco(b), -r + .42], [a, arco(a), -r + .42]], blanco); e.cara([[a, arco(a), -r + .42], [b, arco(b), -r + .42], [b, arco(b), -r + .2], [a, arco(a), -r + .2]], blanco); e.fino(() => { for (const s of [a + .15, a + .45]) e.pano(s - .04, s + .04, 12.85, arco(s) - .2, 0x9d978d, -r + .432) }) }
  for (const [a, b] of [[11, 14], [21.2, 25.4]]) { e.caja(a, b, 12.6, top - .3, -r - .2, -r, blanco); e.caja(a, b, top - .3, top - .15, -r - .3, -r + .16, blanco) }
  for (let i = 0; i < 9; i++) { const s = 14.25 + i * .84; e.caja(s - .07, s + .07, y1 - .42, y1, -r - .9, -r + .34, blanco); e.fino(() => e.g.arch(e.X(s + .42), y1 - .42, -r + .34, .3, .3, .14, blanco, null, 8, .5)) }
  for (const c of [12.5, 23.3]) e.cara([[c - 1.3, y1 - .02, -r + .01], [c + 1.3, y1 - .02, -r + .01], [c, y1 - .3, -r + .01], [c, y1 - .3, -r + .01]], tinte(blanco, .92))
  pretil(e, 11, 25.4, 12.6, .6, fondo - r - .3, blanco, -r - .3); e.caja(15, 20.6, 12.6, 15.6, -9, -3.4, 0xe3ddd2); e.caja(14.7, 20.9, 15.6, 15.75, -9.3, -3, 0x9a8a7a); e.en(-3.39, (m) => m.ventana(16, 19.6, 13.6, 15.1, 0x8a5a3a, { hojas: 5, tile: 'cristal' }))
  e.tubo(11.15, 3, 13, 0xe3ddd2, -r + .16); e.tubo(25.25, 3, 13, 0xe3ddd2, -r + .16)
  // Quiosco rojo de Pil contra la medianera.
  e.caja(11.15, 12.35, 0, 1.75, -1.5, -.3, 0xc9262c); e.caja(11.05, 12.5, 1.78, 1.9, -1.6, -.1, 0xd9d6d0); e.en(-.29, (m) => { m.pano(11.3, 12.2, .95, 1.6, 0xffffff, .01, 'abarrotes') }); e.fino(() => { e.g.ring(e.X(12.55), 1.1, -.5, .26, .34, .34, 0xe9d23a, 14) })
  for (const [lado, s] of [['izquierda', 11], ['derecha', 25.4]]) e[lado](s, fondo, -r, (m) => m.trama(0, fondo - r, y1, 12.6, 0xb48a76, 'cemento', 2.4, 2.4))
})

// Casona topo de ventanas altas y derrames encalados, con un mural pintado en
// el portal del extremo.
const casonaTopoPlaM = medido(25.4, 41.4, (e) => {
  const topo = 0xa18d77, claro = 0xcfc6b8, H = 9.45
  e.trama(25.4, 41.4, .04, 8.4, topo, 'estuco', 2.6, 2.6, .008); desconchado(e, 25.6, 41.2, 3.8, 9, [0x8f7c68, 0xb39f88, 0x968470], 40)
  e.caja(25.4, 41.4, 8.4, 8.52, 0, .14, tinte(topo, .9)); e.caja(25.4, 41.4, 8.52, 8.78, 0, .34, topo); e.caja(25.4, 41.4, 8.78, 8.9, 0, .44, tinte(topo, 1.08)); e.caja(25.4, 41.4, 8.9, H, -.2, .12, tinte(topo, 1.02)); for (const [a, b] of [[25.4, 26.6], [30.2, 31.6], [36, 37.1], [40.4, 41.4]]) e.caja(a, b, H, H + .18, -.24, .2, tinte(topo, 1.05))
  for (const [a, b, bajo] of [[27.05, 27.85, 0], [29.35, 30.2, 1], [32.1, 32.95, 0], [34.6, 35.45, 1], [37.5, 38.3, 0]]) {
    const y0 = bajo ? 4.45 : 5.3
    e.marco(a - .22, b + .08, y0, 7.2, .07, 0xe3dccd, .05, !bajo); e.pano(a - .22, b + .08, y0, 7.2, tinte(topo, .82), .014); e.pano(a, b, 6.35, 6.85, 0x6b3a2e, .02); e.ventana(a, b, 6.4, 6.82, 0x6b3a2e, { tile: 'cristal' }); e.ventana(a, b, bajo ? 5.25 : y0 + .02, 6.35, a > 31 && a < 33 ? 0xd9cdb4 : 0x74402f, { tile: 'cristal', cuadros: 3 })
    if (bajo) { e.pano(a, b, 4.48, 5.25, 0x74402f, .03); e.baranda(a - .1, b + .1, 4.48, .16, .8, 0x4a3a34) } else e.caja(a - .3, b + .16, 5.12, 5.24, 0, .16, claro)
  }
  e.rotulo(34.45, 35.65, 4.95, 5.55, 0xeef0ee, [['ABOGADO', .17, 0x33548a, -.12]], .3)
  // Bajos encalados con zócalo oscuro y portones de tablas.
  e.pano(25.4, 38.15, .8, 3.65, claro, .012, 'estuco'); e.zocalo(.85, 0x77695c, 'mamposteria', 25.4, 38.15); e.caja(25.4, 41.4, 3.62, 3.72, 0, .06, tinte(topo, .9)); desconchado(e, 25.5, 38, .9, 3.5, [0xb5a996, 0xa89a86, 0xdfd8cb], 26, .016)
  const tablas = (a, b, y0, y1, c) => { e.pano(a - .16, b + .16, y0, y1 + .12, 0x5a4a3e, .02); e.pano(a, b, y0, y1, c, .03); e.fino(() => { const n = Math.round((b - a) / .17); for (let i = 1; i < n; i++) e.pano(a + (b - a) * i / n - .008, a + (b - a) * i / n + .008, y0, y1, tinte(c, .72), .036) }) }
  tablas(26.5, 27.9, .95, 3.2, 0x6e4c3c); tablas(29.5, 31, .15, 3.15, 0x5c4a3e); tablas(31.95, 33.4, .9, 3.2, 0x74493a)
  for (const [a, b] of [[34.35, 35.8], [36.95, 37.95]]) { e.pano(a - .12, b + .12, .06, 3.2, 0x54403a, .02); e.vano('porton', a, b, .12, a > 36 ? 2.5 : 3.1, 0x733f38, { hojas: 2 }); if (a > 36) e.pano(a, b, 2.5, 3.1, 0x4a3630, .03) }
  e.pano(38.15, 41.4, .05, 3.55, 0x9dbf9a, .014); e.fino(() => { const x = e.X(39.1); for (const [r, c] of [[1.25, 0xe9ece6], [.95, 0x3f5f86]]) e.g.ring(x, 1.75, .02 + r * .002, r * .7, r, .3, c, 20) }); e.pano(38.15, 38.7, .05, 1.2, 0x3f5f86, .022); e.pano(39.5, 40, .9, 1.9, 0xb0a595, .03)
  e.vano('puerta', 39.95, 40.75, .12, 2.6, 0x54483c, { hojas: 1 }); e.pano(40.95, 41.35, 1.5, 2.6, 0x2f5a96, .05); e.fino(() => { for (let j = 0; j < 8; j++) e.pano(41, 41.3, 1.6 + j * .12, 1.64 + j * .12, 0xe0d23a, .056) })
  e.rotulo(40.1, 41.3, 2.8, 3.35, 0xe3e8ea, [['ESTUDIO FORENSE', .12, 0x3a5f8a, .16], ['ABOGADOS', .13, 0x3a5f8a, -.12]], .1)
  e.banderola(30.6, 3.15, 3.7, .1, .95, 0xe3e6ec, [['ABOGADO', .17, 0xb5363a]]); e.banderola(39.6, 2.95, 3.5, .1, 1, 0xb5302c, [['ABOGADO', .18, 0xf1e6c8]]); e.rotulo(34.85, 35.35, 2.75, 2.95, 0xd9c04a, [], .06); e.medidor(33.85, 1.85); pintadas(e, [[31.1, 31.7, 1.4, 0x5f564c], [29.6, 30.6, 1.5, 0xb9b3a6]])
  e.izquierda(25.4, 7, 0, (m) => { m.trama(0, 7, .04, H, 0xa4937f, 'estuco', 2.6, 2.6); m.fino(() => { for (const [r, c] of [[.42, 0x23252a], [.34, 0x34373c]]) m.g.ring(5.6, 4.3, .06, r, r, .05, c, 20) }); m.pano(5.4, 6.1, 2, 2.6, 0x5a86b0, .02); m.pano(6.2, 6.7, 1.9, 2.3, 0xe0b23a, .02) })
  e.derecha(41.4, 7, 0, (m) => m.trama(0, 7, 8.9, H, 0xa4937f, 'estuco', 2.6, 2.6))
})

// Casa art déco de paños acanalados entre pilastras ocres con listones.
const canaladaDecoPlaM = medido(41.4, 51, (e) => {
  const ocre = 0xc4a27c, crema = 0xdccaa2, liston = 0x7a4636, H = 9.4
  const paños = [[41.75, 43.3], [44.95, 47.25], [48.75, 50.9]]
  e.caja(41.4, 43.4, 3.15, H - .45, 0, .06, ocre)
  for (const [i, [a, b]] of paños.entries()) {
    for (const [y0, y1] of [[3.35, 5.15], [6.3, i ? H - .1 : H - .5]]) { e.pano(a, b, y0, y1, crema, .02); e.base(() => { const n = Math.round((y1 - y0) / .3); for (let j = 0; j < n; j++) { const y = y0 + j * (y1 - y0) / n; e.cara([[a, y, .2], [b, y, .2], [b, y + (y1 - y0) / n, .05], [a, y + (y1 - y0) / n, .05]], j % 2 ? crema : tinte(crema, .95)); e.cara([[a, y, .02], [b, y, .02], [b, y, .2], [a, y, .2]], tinte(crema, .7)) } }) }
    e.pano(a, b, 5.15, 6.3, tinte(ocre, .8), .014); e.ventana(a + .12, b - .12, 5.22, 6.18, 0x74442f, { tile: i ? 'cristal' : 'visillo', hojas: i ? 4 : 3 }); e.caja(a, b, 5.08, 5.18, 0, .24, 0x8a5a44)
  }
  // Pilastras con listones en relieve.
  for (const [a, b] of [[43.4, 44.9], [47.3, 48.7]]) { e.caja(a, b, 0, H + .1, 0, .16, ocre); for (const s of [a + .06, b - .06]) e.caja(s - .05, s + .05, 3.2, H, .1, .24, liston); for (const [y0, y1] of [[3.35, 4.7], [5, 6.2], [6.7, 8.9]]) e.caja((a + b) / 2 - .04, (a + b) / 2 + .04, y0, y1, .1, .2, liston) }
  e.caja(41.4, 43.4, H - .5, H - .36, -.2, .14, liston); e.caja(43.3, 51, H, H + .16, -.2, .22, liston); e.caja(50.9, 51, 0, H, 0, .1, ocre)
  e.pano(41.4, 51, .04, 1.12, 0x8f8b85, .165); e.caja(41.4, 51, 3.05, 3.35, 0, .1, ocre); e.pano(41.4, 51, 1.12, 3.05, 0xcdb08a, .012)
  // Portal de reja dorada, cortinas crema y placas.
  e.pano(42.2, 43.35, .1, 2.8, 0x2a2622, .17); e.fino(() => { for (const [a, b] of [[42.25, 42.95], [43.05, 43.32]]) { e.marco(a, b, .15, 2.65, .05, 0xc9a94a, .22, true); for (let k = 1; k < 5; k++) e.pano(a + (b - a) * k / 5 - .01, a + (b - a) * k / 5 + .01, .7, 2.3, 0xd9bd62, .22); if (b - a > .5) e.g.ring(e.X(42.6), 1.5, .225, .18, .24, .04, 0xd9bd62, 14) } }); e.pano(42.25, 42.95, .15, .65, 0xc9a94a, .2); e.caja(41.7, 43.5, 2.95, 3.08, 0, .55, 0x9c8f7a)
  for (const [a, b] of [[45.15, 46.5], [48.85, 49.95]]) { e.pano(a - .08, b + .08, .1, 2.85, 0x6b5a48, .17); e.g.panel(e.X((a + b) / 2), 1.42, .18, e.X(b) - e.X(a), 2.6, 0xe3d3a8, 'cortinaMetal') } e.pano(45.1, 46.55, 2.55, 2.82, 0x2a2724, .186)
  for (const [a, b, y0, y1, c] of [[43.45, 43.75, 2.6, 3.05, 0xeef0ee], [43.45, 43.75, 2.2, 2.55, 0xeef0ee], [46.75, 47.15, 2.45, 2.75, 0x4c7f8f], [50.35, 50.7, 1.8, 2.5, 0xeef0ee]]) e.rotulo(a, b, y0, y1, c, [[y0 === 2.6 ? 'NOTARÍA' : 'ABOGADO', .07, c === 0x4c7f8f ? cal : marino]], .19)
  e.banderola(44.2, 3.1, 3.7, .2, .6, 0x3f4a44, [['ABOGADA', .1, cal]]); e.caja(41.35, 41.6, 3.3, H - .4, 0, .24, 0xe9e7e0); pintadas(e, [[45.4, 46.3, 1.3, 0xc4503c], [47.4, 48.2, 1.4, 0x9ab0b5]])
  e.derecha(51, 7, 0, (m) => { m.trama(0, 7, .04, 7.6, 0xcfc9bd, 'estuco', 2.2, 2.2); m.trama(0, 7, 7.6, H, 0xa5583f, 'cemento', 2, 2) })
})

// Edificio de bandas de vidrio azul sobre una verja negra con marquesina.
const bandasAzulesPlaM = medido(51, 59.2, (e) => {
  const crema = 0xd9c7a8, r = .55, piso = 2.75, y0 = 3.4, n = 7, H = y0 + n * piso, fondo = 13
  e.caja(51, 59.2, y0, H, -fondo, -r, crema); e.caja(51, 59.2, 0, y0, -fondo, -2.4, 0x57504a); losa(e, 51, 59.2, 2.5, 0xa9a297)
  e.en(-r, (m) => { for (let j = 0; j < n; j++) { const y = y0 + j * piso; m.pano(51.35, 59.1, y + 1.1, y + 2.45, j ? 0x35486a : 0x5c6b7a, .012, 'espejo'); m.reticula(51.35, 59.1, y + 1.1, y + 2.45, 5, [], 0x2a3242, .02, .05); m.caja(51.2, 59.15, y + .96, y + 1.08, 0, .1, tinte(crema, 1.05)); for (const s of [53.6, 56.4]) m.caja(s - .1, s + .1, y + 2.4, y + 2.62, 0, .1, crema) } })
  // Remate naranja y caja de escalera.
  pretil(e, 51, 59.2, H, 1.3, fondo - r, 0xe0912f, -r); e.caja(53, 57, H, H + 2.8, -9, -5, 0xe3ddd0)
  e.cara([[50.9, 3.3, .1], [59.3, 3.3, .1], [59.3, 3.62, -2.4], [50.9, 3.62, -2.4]], 0xa9adab); e.caja(50.9, 59.3, 3.14, 3.3, -.04, .14, 0xd9d9d3)
  e.en(-2.39, (m) => { m.pano(53.2, 55.4, .9, 2.6, 0x8a7a5c, .01, 'oficina'); m.pano(56.4, 57.9, .1, 2.8, 0xd9d3c4, .01, 'cristal'); m.puerta(51.4, 52.6, 2.6, 0x3a3632) })
  const negro = 0x2c2d2f
  for (const s of [51.1, 52.3, 53.5, 55.8, 56.55, 58, 59.1]) e.caja(s - .06, s + .06, 0, 3.14, -.2, -.06, negro)
  for (const [a, b] of [[51.1, 52.3], [52.3, 53.5], [53.5, 55.8], [58, 59.1]]) { e.caja(a, b, .12, .28, -.16, -.1, negro); e.caja(a, b, 2.8, 2.92, -.16, -.1, negro); e.fino(() => { const k = Math.round((b - a) / .14); for (let i = 1; i < k; i++) { const s = a + (b - a) * i / k; e.caja(s - .011, s + .011, .2, 2.85, -.14, -.12, negro) } }) }
  e.pano(58.5, 59.1, 1.35, 2, 0x1f2023, 0); e.caja(59.12, 59.2, 2.85, 2.95, 0, .3, 0x8a8f92); for (const lado of ['izquierda', 'derecha']) e[lado](59.16 + (lado === 'derecha' ? .04 : -.04), 0, .8, (m) => { m.base(() => ovalo(m, lado === 'derecha' ? .34 : .46, 2.9, .4, .4, 0xc4222b, .01, 20)); m.fino(() => m.g.label('Coca-Cola', lado === 'derecha' ? .34 : .46, 2.9, .02, .6, .16, cal)) })
  e.izquierda(51, fondo, -r, (m) => { m.pano(0, fondo - r, y0, H, 0xd3c4a8, .012); for (let j = 0; j < n; j++) { const y = y0 + j * piso; m.pano(9.2, fondo - r - .2, y + 1.1, y + 2.45, 0x35486a, .02, 'espejo') } })
})

// Edificio municipal: cuerpo rosa de losas corridas y bandas de cemento, con
// el vallado de calamina empapelado delante.
const municipalRosaPlaM = medido(59.2, 87.7, (e) => {
  const rosa = 0xd9a3ae, cemento = 0x8f897b, H = 16.9, q = .1, fin = 83.2
  // Los últimos metros hasta Ayacucho los levanta parqueoAyaM, el mismo
  // edificio visto desde la otra calle; el lienzo rosa va delante.
  e.caja(59.2, fin, 0, H - .02, -12, q, rosa); e.caja(59.2, fin, H, H + .3, -.3, q + .1, 0xe3b9c0)
  const lienzo = (l, r) => (m) => {
    const pano = (a, b, ...o) => { a = Math.max(a, l); b = Math.min(b, r); if (b - a > .25) m.pano(a, b, ...o) }
    const caja = (a, b, ...o) => { a = Math.max(a, l); b = Math.min(b, r); if (b - a > .02) m.caja(a, b, ...o) }
    const dentro = ([a, b]) => a >= l - .1 && b <= r + .1
    pano(l, r, 0, H, rosa, 0); caja(l, r, H, H + .3, -.05, .1, 0xe3b9c0)
    pano(59.2, fin, .05, 2.5, cemento, .008, 'cemento'); pano(59.2, fin, 4.7, 7.45, cemento, .008, 'cemento'); pano(59.2, fin, 13.95, 14.7, cemento, .008, 'cemento'); pano(81.9, fin, .05, 7.45, cemento, .01, 'cemento')
    // Bajos: vidrio de espejo y rejas amarillas.
    for (const [a, b] of [[61.7, 65.1], [65.8, 69], [72.7, 76], [79, 82.1]].filter(dentro)) { m.pano(a, b, 2.65, 3.85, 0x6d6a68, .014, 'espejo'); m.caja(a - .1, b + .1, 2.45, 2.6, 0, .2, 0xc48f98) }
    for (const [a, b] of [[69.45, 72.2], [76.35, 78.7]].filter(dentro)) { m.pano(a, b, 2.3, 3.9, 0x5a4a34, .012); m.fino(() => { for (let k = 0; k < 9; k++) m.pano(a, b, 2.36 + k * .17, 2.42 + k * .17, 0xc9a43a, .02); for (const s of [a, (a + b) / 2, b]) m.caja(s - .05, s + .05, 2.3, 3.9, 0, .08, 0xc9a43a) }) }
    for (const [a, b] of [[61.7, 65.1], [65.8, 69], [69.6, 72.2], [72.7, 76], [76.1, 78.4], [79, 82.1]].filter(dentro)) { m.pano(a, b, 5.3, 6.55, 0x7d8794, .014, 'espejo'); m.reticula(a, b, 5.3, 6.55, 3, [], 0x4a4c50, .02, .045); m.caja(a - .1, b + .1, 5.08, 5.24, 0, .18, tinte(cemento, 1.12)) }
    // Plantas de estacionamiento a la vista.
    const crujias = [[59.4, 61.25], [61.85, 65.2], [65.8, 69.05], [69.65, 72.15], [72.75, 78.15], [78.75, 82.2]].filter(dentro)
    for (const [y0, y1] of [[8.25, 9.65], [11.85, 13.15]]) {
      for (const [a, b] of crujias) { m.pano(a, b, y0, y1, 0x3a342e, .012); m.pano(a, b, y1 - .4, y1, 0x5c5348, .016); m.caja(a, b, y0, y0 + .05, .012, .05, 0x7a7064); m.fino(() => { m.cara([[a + .4, y0, .02], [a + 1.1, y0, .02], [Math.min(b, a + 1.9), y1 - .4, .02], [Math.min(b, a + 1.3), y1 - .4, .02]], 0x6b6052) }) }
      caja(59.2, fin, y0 - .24, y0 - .04, 0, .26, 0xc98f9a); caja(59.2, fin, y0 - 1.05, y0 - .98, 0, .08, 0xc48f98)
    }
    for (const [a, b] of crujias) { m.pano(a, b, 14.85, 15.95, 0x4a433c, .012); m.caja(a - .05, b + .05, 14.65, 14.82, 0, .22, 0xc98f9a) }
    m.fino(() => { for (const y of [4.35, 7.9, 10.6, 13.6, 16.4]) m.pano(l, r, y - .012, y + .012, 0xb67d88, .012) })
  }
  e.en(q, lienzo(59.2, fin))
  // Esquina crema ya dibujada desde Ayacucho: aquí sólo su zócalo y juntas.
  e.en(.03, (m) => { m.pano(fin, 87.7, .04, .92, 0x8b8a88, .02); m.fino(() => { for (const y of [3.55, 4.15, 6.9, 7.35]) m.pano(fin, 87.7, y - .012, y + .012, 0xb9aa7a, .014) }) })
  // Calaminas del vallado, empapeladas.
  const tonos = [0xb9bcb8, 0xa9aca6, 0xc3c3bc, 0xb0a99c, 0xbdbfbb]
  e.en(q + .12, (m) => {
    for (let i = 0; i < 25; i++) {
      const a = 61.5 + i * .82, b = a + .83, d = (i % 3) * .02
      m.caja(a, b, 0, 2.4 + ((i * 5) % 4) * .05, d - .05, d, tonos[i % 5])
      m.fino(() => { for (let k = 0; k < 6; k++) m.pano(a + k * .14, a + .05 + k * .14, .03, 2.38, tinte(tonos[i % 5], .8), d + .004); })
    }
    // Años de afiches arrancados: quedan tiras que siguen la onda y, abajo, los
    // últimos que se pegaron.
    m.fino(() => {
      const tintas = [0x5d5590, 0x4a7296, 0x8d4a6c, 0x6f93ad, 0x54406a, 0xa9784e]
      // En cada valle de la onda, tiras largas de punta irregular: tupidas donde
      // se pegó una tanda sobre otra y ralas donde la chapa quedó a la vista.
      const r = random(61), papel = [0xd9d8d1, 0xc9c8c6, 0xe2dfd6]
      for (let k = 0; k < 145; k++) {
        const s = 61.57 + k * .14, tupido = .55 + .45 * Math.sin(k * .31 + 1.3 * Math.sin(k * .11)), d = .046 + (Math.floor((s - 61.5) / .82) % 3) * .02 - .04
        for (let y = .12 + .3 * r(); y < 2.2;) {
          const h = .06 + .3 * r() ** 1.7, b = .022 + .045 * r()
          if (r() < .5 + .45 * tupido) {
            const c = CARTEL | (r() < .42 ? papel[k % 3] : tintas[Math.floor(r() * tintas.length)]), x = s + (r() - .5) * .05, j = () => (r() - .5) * .03, z = d + .012
            const p = (u, v) => [m.X(x + u), v, z]
            m.g.quad(p(-b / 2 + j() * .4, y + .05 * r()), p(b / 2 + j() * .4, y), p(b / 2 + j(), y + h - .06 * r()), p(-b / 2 + j(), y + h), tinte(c, .8 + .25 * r()))
          }
          y += h + .01 + .08 * r()
        }
      }
      pegada(m.g, m.X(68.6), m.X(71), .5, 1, .056, [[0x3f6aa3, 0xf0eee6, 0xc9a58b], [0xd9d3c4, 0x4d5a66]], { semilla: 71, b: .48, h: .62, falta: .1, mezcla: true })
      pegada(m.g, m.X(75.4), m.X(77.2), .6, 1, .056, [[0xb7503f, 0xf0e6c8, 0xc9a58b]], { semilla: 73, b: .48, h: .62, falta: .2 })
    })
  })
  e.caja(59.4, 60.05, 0, 2.95, .05, .4, 0x8a7d70)
})

// -------------------------------- Acera este -------------------------------
// Palacio de Justicia: torre volada sobre el atrio acristalado de la esquina y
// un cuerpo blanco de proas y lamas retirado de la acera.
const justiciaPlaM = medido(0, 32.6, (e) => {
  const blanco = 0xeceae5, gris = 0x96948f, vidrio = 0x9fb0b6, marcoV = 0xb9b7b0, r = 4.8, fondo = 15
  const sombraB = 0x8c8a86
  losa(e, 8.6, 32.6, r + .1, 0x9f998d)
  // Cuerpo principal.
  e.caja(8.6, 32.4, 0, 9.5, -fondo, -r, blanco); e.caja(8.6, 32.4, 9.5, 14.2, -fondo, -r - .7, blanco); e.caja(8.6, 29.7, 14.2, 15.2, -fondo, -r - .7, blanco); e.caja(8.6, 32.4, 14.2, 14.3, -fondo, -r - .6, 0xd9d6cf)
  e.en(-r, (m) => {
    m.pano(8.6, 32.4, .1, 1.92, gris, .014, 'cemento'); m.caja(8.6, 32.4, 1.9, 2.06, 0, .16, tinte(gris, 1.15)); m.pano(8.6, 32.4, 2.06, 3, tinte(gris, .9), .012); m.caja(8.6, 32.4, 3, 3.14, 0, .2, blanco)
    for (let i = 0; i < 9; i++) { const a = 8.9 + i * 2.62; m.ventana(a, a + 2.25, 2.1, 2.98, 0x3f4244, { tile: 'cristal', hojas: 3 }) }
    for (const a of [19.8, 23.2, 26.4, 29.5]) m.pano(a, a + 1.5, .2, .5, 0x4a4a48, .02)
    // Pasquines y pintadas del zócalo.
    m.fino(() => { for (let i = 0; i < 34; i++) { const s = 12.5 + m.g.r() * 19, y = 1.1 + m.g.r() * .6; m.pano(s, s + .22, y, y + .26, [0xe9e7e0, 0xd9d6cf, 0xe3e6e8, 0xe0c48a][i % 4], .02 + i * .0003) } }); m.garabato(13, 14.6, .9, 0x4a4a4c); m.garabato(16.5, 19, .85, 0x55555a); m.garabato(24.2, 26, .9, 0x4a4a4c)
    for (const [a, b] of [[15.75, 18.2], [22.75, 25], [29.75, 32.15]]) for (const [y0, y1] of [[4.35, 5.6], [6.95, 8.1]]) { m.pano(a - .1, b + .1, y0 - .1, y1 + .12, 0xb5b2ab, .012); m.ventana(a, b, y0, y1, 0x3f4244, { tile: 'visillo', hojas: 4 }); m.caja(a - .15, b + .15, y0 - .22, y0 - .1, 0, .22, blanco) }
    m.ventana(10.9, 12, 9.5, 10.7, 0x3f4244, { tile: 'cristal', d: -.6 })
  })
  // Proas con dos ventanas por planta.
  for (const [a, b, sale, top, ventanas] of [[12.3, 15.6, 1.5, 9.6, [[12.95, 13.7], [14.1, 14.95]]], [20.3, 22.6, 1.1, 9.1, [[21, 21.95]]], [25.8, 29.5, 1.5, 9.35, [[26.65, 27.55], [27.85, 28.8]]]]) {
    const p = a + .5, q = b - .5, d = -r + sale
    e.caja(p, q, 3.05, top, -r - .1, d, blanco); for (const [s0, d0, s1, d1] of [[a, -r, p, d], [q, d, b, -r]]) e.pliegue(s0, d0, s1, d1, (m) => m.pano(s0, s1, 3.05, top, tinte(blanco, .96), 0)); doble(e, [a, 3.05, -r], [b, 3.05, -r], [q, 3.05, d], [p, 3.05, d], sombraB); e.caja(a, b, top, top + .22, -r - .1, d + .12, blanco)
    e.en(d, (m) => { for (const [s, t] of ventanas) for (const [y0, y1] of [[4.5, 5.85], [7.3, 8.6]]) { m.pano(s - .06, t + .06, y0 - .06, y1 + .06, 0xb5b2ab, .012); m.ventana(s, t, y0, y1, 0x4a4c4c, { tile: 'cortina', hojas: 1 }) } })
  }
  // Lamas horizontales entre las dos alturas.
  e.en(-r - .7, (m) => { m.pano(15.6, 32.4, 9.75, 11.6, 0x4a4c4c, .012); for (let i = 0; i < 9; i++) m.caja(15.7 + i * 2.05, 15.85 + i * 2.05, 9.75, 11.6, 0, .2, blanco) }); for (const y of [9.75, 10.4, 11.05]) { e.caja(15.6, 32.4, y, y + .24, -r - .7, -r + .2, blanco); doble(e, [15.6, y - .006, -r - .7], [32.4, y - .006, -r - .7], [32.4, y - .006, -r + .2], [15.6, y - .006, -r + .2], sombraB) }
  // Cajas voladas de la última planta.
  e.caja(9.4, 15.6, 11.45, 16.3, -fondo, -r + 1.7, blanco); e.caja(9.3, 15.7, 16.3, 16.5, -fondo, -r + 1.8, 0xf4f3ef); e.pano(12.8, 15.5, 9.95, 11.3, 0x34363a, -r - .69); e.fino(() => { for (let i = 0; i < 6; i++) e.pano(12.95 + i * .45, 13.05 + i * .45, 9.95, 11.3, 0x8a5a3a, -r - .67) })
  doble(e, [9.4, 11.44, -r - .7], [15.6, 11.44, -r - .7], [15.6, 11.44, -r + 1.7], [9.4, 11.44, -r + 1.7], sombraB); doble(e, [29.7, 11.59, -r - .7], [32.4, 11.59, -r - .7], [32.4, 11.59, -r + .5], [29.7, 11.59, -r + .5], sombraB)
  e.caja(18.6, 29.7, 12.1, 15.9, -fondo, -r + 1.4, blanco); e.caja(18.5, 29.8, 15.9, 16.1, -fondo, -r + 1.55, 0xf4f3ef); doble(e, [18.6, 12.09, -r - .7], [29.7, 12.09, -r - .7], [29.7, 12.09, -r + 1.4], [18.6, 12.09, -r + 1.4], sombraB)
  e.en(-r + 1.4, (m) => { for (const [a, b] of [[18.95, 20.3], [20.65, 22], [22.35, 23.7], [24.05, 25.4], [25.9, 27.4], [27.75, 29.3]]) { m.ventana(a, b, 13.05, 14.8, 0x4a4c4c, { tile: 'visillo' }); m.baranda(a, b, 13.05, .1, .35, 0x3a3c3c) } m.caja(18.6, 29.7, 12.75, 12.95, 0, .2, blanco) })
  e.caja(29.7, 32.4, 11.6, 14, -fondo, -r + .5, blanco); e.en(-r + .5, (m) => { for (const [a, b] of [[29.95, 30.9], [31.15, 32.15]]) m.ventana(a, b, 12, 13.5, 0x4a4c4c, { tile: 'cristal' }) })
  // Torre de la esquina: el gran volumen ciego vuela sobre el vidrio.
  const va = -.35, vuela = .7
  e.caja(-va, 8.6, 0, 8.8, -8, va, 0xd9d7d0); e.caja(0, 8.75, 8.75, 15.6, -9, vuela, blanco); e.caja(-.05, 8.8, 14.1, 14.3, vuela - .2, vuela + .1, tinte(blanco, .95)); e.caja(0, 8.75, 15.6, 16.2, -9, vuela - .5, blanco); e.caja(-.05, 8.8, 16.2, 16.4, -9, vuela - .4, 0xf4f3ef); doble(e, [0, 8.74, va], [8.75, 8.74, va], [8.75, 8.74, vuela], [0, 8.74, vuela], sombraB)
  // Machón blanco de la esquina; la otra cara es justiciaAyacuchoPlaM.
  e.caja(0, .95, 0, 8.75, va, .02, 0xe3e1da)
  e.en(va, (m) => {
    m.pano(.95, 8.35, .55, 8.7, vidrio, .012, 'cristal'); m.reticula(.95, 8.35, .55, 7.5, 5, [2.9, 3.35, 5.4], marcoV, .03, .09); m.caja(.95, 8.35, 7.5, 7.75, 0, .3, 0xd9d7d0); m.reticula(.95, 8.35, 7.75, 8.7, 8, [], 0x4a4c4c, .03, .06); m.caja(.95, 8.35, 2.9, 3.05, 0, .16, 0x5a5c5c)
    m.pano(3.4, 5.9, .55, 2.88, 0x23262a, .02); m.fino(() => { for (let i = 0; i <= 12; i++) m.caja(3.4 + i * .208, 3.43 + i * .208, .6, 2.8, .04, .07, 0x2a2c30) })
  })
  for (const [a, b] of [[.15, .85], [4.4, 4.75], [8.05, 8.6]]) { e.caja(a, b, 0, 8.75, va, .06, 0xe3e1da); e.fino(() => { for (const s of [a + (b - a) * .33, a + (b - a) * .66]) e.pano(s - .02, s + .02, .2, 8.7, 0xb0aea7, .07) }) }
  for (let i = 0; i < 3; i++) e.caja(.95, 8.5, 0, .17 * (i + 1), va - .1, .5 - i * .27, tinte(0xb9b4aa, 1 - i * .03))
  // Mástiles: roja, tricolor y wiphala.
  for (const [s, i] of [[2.1, 0], [3.15, 1], [6.6, 2]]) {
    e.caja(s - .035, s + .035, 0, 6.7, .1, .17, 0xc9ccca)
    e.fino(() => {
      const caida = (u, v) => [s + .06 + u * .62, 6.5 - v * 2.3 - u * .55, .14 + .1 * Math.sin(u * 5 + v * 3)]
      if (i === 2) { const w = [0xc4262c, 0xe08a2c, 0xf2d23a, 0xf4f1e8, 0x2f8a4a, 0x2f5aa0, 0x6a3a8c]; for (let a = 0; a < 7; a++) for (let b = 0; b < 7; b++) e.cara([caida(a / 7, (b + 1) / 7), caida((a + 1) / 7, (b + 1) / 7), caida((a + 1) / 7, b / 7), caida(a / 7, b / 7)], w[(b - a + 9) % 7]) }
      else for (let a = 0; a < 6; a++) e.cara([caida(a / 6, 1), caida((a + 1) / 6, 1), caida((a + 1) / 6, 0), caida(a / 6, 0)], i ? [0xc22b32, 0xf2c230, 0x1e7d4b][a >> 1] : tinte(0xa81f2c, a % 2 ? 1 : .88))
    })
  }
  // Costado de la torre hacia el retiro.
  e.derecha(8.6, 8, va, (m) => { m.pano(.7, 3.7, .3, 8.6, vidrio, .012, 'cristal'); m.reticula(.7, 3.7, .3, 8.6, 3, [2.9, 5.4, 7.6], marcoV, .02, .08) })
  e.derecha(32.4, fondo, -r, (m) => { m.pano(0, fondo - r, 3, 9.4, 0xd9d6cf, .012); for (const y of [4.4, 7]) for (const a of [1.5, 5, 8]) m.ventana(a, a + 1.4, y, y + 1.2, 0x4a4c4c, { tile: 'cristal' }) })
})

// Pasaje del costado del palacio, con el puesto rojo apoyado en el adobe.
const pasajePuestoPlaM = medido(32.6, 38.1, (e) => {
  losa(e, 32.6, 38.1, 9, 0x99938a)
  e.caja(32.6, 38.1, 0, 2.7, -9, -8.8, 0x8f8a80); e.en(-8.78, (m) => { m.pano(33, 34.6, .15, 2.4, 0x2f3134, .012); m.fino(() => { for (let i = 0; i < 9; i++) m.caja(33.05 + i * .19, 33.08 + i * .19, .15, 2.4, .02, .05, 0x55585c) }) })
  // Puesto metálico rojo con la mercadería colgada y su toldo.
  const rojo = 0xb5282a
  e.caja(35, 37.6, .1, .95, -4.6, -3, rojo); e.caja(35, 37.6, .95, 2.35, -4.6, -4.4, tinte(rojo, .8)); for (const s of [35.05, 37.5]) e.caja(s, s + .08, .95, 2.4, -3.1, -3, rojo)
  e.cara([[34.8, 2.35, -2.2], [37.8, 2.35, -2.2], [37.8, 2.6, -4.7], [34.8, 2.6, -4.7]], 0x9d2326); e.cara([[37.8, 2.34, -2.2], [34.8, 2.34, -2.2], [34.8, 2.59, -4.7], [37.8, 2.59, -4.7]], 0x7d1c1f)
  e.en(-4.38, (m) => m.pano(35.05, 37.5, 1, 2.3, 0xffffff, .01, 'abarrotes')); e.en(-2.98, (m) => { m.pano(35.05, 37.5, .3, .9, 0xd9d2c4, .01); })
  e.fino(() => { for (let i = 0; i < 9; i++) e.caja(35.1 + i * .28, 35.28 + i * .28, 1.75 + (i % 2) * .1, 2.25, -3.05, -2.95, [0xf2c230, 0x3a7fae, 0xe9e6de, 0xd8503c, 0x4a9a5c][i % 5]) })
  e.pano(33.1, 34, .2, 2.1, 0x2a2c30, -7.2)
})

// Casa ocre de dos plantas con balcón curvo de lamas y bajantes granates.
const ocreBalconCurvoPlaM = medido(38.1, 60.4, (e) => {
  const ocre = 0xddb25c, blanco = 0xefeae0, teja = 0x8a3f34, H = 7.7
  e.tejado({ tipo: 'teja', sube: 1.3, vuelo: .75, color: 0x9a5a48, fascia: [.2, teja], fondo: 8, hastial: 0xb59a7c }, H)
  e.trama(38.1, 60.4, .04, H - .5, ocre, 'estuco', 1.6, 1.6, .008); e.cara([[38.1, H - .55, .02], [60.4, H - .55, .02], [60.4, H - .06, .7], [38.1, H - .06, .7]], blanco); e.pano(38.1, 60.4, .04, .68, 0xa09d95, .02, 'cemento')
  const hueco = (a, b, y0, y1, n, t) => { e.marco(a, b, y0, y1, .14, blanco, .08, true); e.ventana(a, b, y0, y1, 0x3f3c3a, { tile: t, hojas: n, cuadros: 2 }) }
  for (const [a, b, n, t] of [[40.25, 41.75, 3, 'visillo'], [43.15, 44.25, 3, 'visillo'], [45.55, 46.65, 2, 'cristal'], [51.95, 53, 2, 'cristal'], [55.25, 56.3, 2, 'cristal'], [57.6, 59.3, 4, 'cristal']]) hueco(a, b, 5.12, 6.25, n, t)
  // Balcón curvo de lamas y su terna de huecos.
  for (const [a, b] of [[48.35, 48.75], [50.75, 51.15]]) hueco(a, b, 5.05, 6.4, 1, 'cristal'); e.marco(49.2, 50.35, 4.6, 6.4, .12, blanco, .08); e.puerta(49.2, 50.35, 6.35, 0x4a3a34, { y0: 4.6, tile: 'cristal', hojas: 2 })
  const planta = [[47.85, 0], [48.05, .42], [48.6, .72], [49.75, .82], [50.9, .72], [51.45, .42], [51.65, 0]]
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const [a, d] = planta[i], [b, f] = planta[i + 1], y = 4.35 + j * .175; e.cara([[a, y, d + .05], [b, y, f + .05], [b, y + .15, f], [a, y + .15, d]], j % 2 ? 0xe9d5a4 : 0xdfc994) }
  e.cara([[47.85, 4.35, 0], [48.6, 4.35, .72], [50.9, 4.35, .72], [51.65, 4.35, 0]], 0xb59c68); e.cara([[47.85, 5.38, 0], [51.65, 5.38, 0], [50.9, 5.38, .76], [48.6, 5.38, .76]], blanco)
  // Portones de tablas con recerco blanco.
  for (const [a, b, y, ancho] of [[40.3, 41.85, 3.1, 1], [43.2, 44.25, 3.1, 0], [45.55, 46.75, 3.05, 0], [48.9, 50.65, 3.15, 1], [51.7, 52.95, 3.1, 1], [55.25, 56.45, 3.1, 1], [57.85, 59.35, 3.15, 1]]) {
    e.marco(a, b, .1, y, .14, a > 43 && a < 47 ? tinte(ocre, .9) : blanco, .07); e.ventana(a, b, y - .5, y, 0x4a3a36, { tile: 'cristal', hojas: 3 }); e.vano(ancho ? 'porton' : 'puerta', a, b, .12, y - .52, 0x574241, { hojas: 2 })
  }
  e.pano(46.2, 46.72, .12, 2.5, 0x201c1a, .06); e.caja(48.7, 50.85, 3.35, 3.5, 0, .1, tinte(ocre, .85))
  for (const s of [38.55, 45, 53.5, 60.15]) e.tubo(s, .5, H - .2, teja, .16)
  e.rotulo(47, 47.95, 2.75, 3.05, 0xd9a79a, [['ABOGADO', .15, 0x8a3040]], .06); for (const s of [47.1, 47.45, 47.8]) e.medidor(s, 1.8); e.pano(47.2, 47.65, 2.42, 2.55, 0x8a7a5a, .03); e.pano(39, 39.4, 1.05, 1.5, 0xc9b98a, .03)
  e.banderola(50.95, 3.4, 4.45, .15, 1.05, 0xe6d9d0, [['ABOGADO', .22, 0x9a3040, .1]], { marco: 0x8a5a50 }); e.banderola(45.35, 2.9, 3.6, .08, .4, 0xdfe6ea, [['ABOGADO', .1, marino]]); e.rotulo(57.55, 58.15, 2.65, 3.05, 0x2f4f8a, [['ABOGADO', .12, cal]], .1); e.rotulo(57.6, 58.1, 2.25, 2.58, 0x8f8a74, [['ABOGADO', .1, cal]], .1)
  e.caja(54.35, 54.7, 1.15, 1.65, 0, .16, 0xb9c3cc); e.rotulo(59.55, 60.05, 2, 3.3, 0xe9ebe9, [['E', .34, 0x23252a, .25], ['NO', .09, 0x3a3c40, -.16], ['ESTACIONAR', .08, 0x3a3c40, -.3]], .1); e.fino(() => { e.g.ring(e.X(59.8), 2.9, .12, .22, .22, .05, 0xc4262c, 18); e.linea(59.66, 2.76, 59.94, 3.04, .05, 0xc4262c, .125) })
  pintadas(e, [[46.9, 47.5, 1.35, 0x26282c], [47.3, 48.1, 1, 0x26282c], [54.2, 56.8, .45, 0xc9c5ba]])
  // Medianera de adobe sobre el pasaje.
  e.izquierda(38.1, 8, 0, (m) => { m.trama(0, 8, .04, H, 0xc2a688, 'estuco', 2, 2, .012); desconchado(m, .1, 7.9, .3, 7.4, [0xa88a6c, 0xb5987a, 0xd3bda2, 0x9a7d60], 46, .016); m.pano(.2, 3.4, .2, 3, 0xd9d3c8, .015) })
})

// Instituto Superior de Música, antiguo Banco Agrícola: sillería gris, planta
// roja y un gran cuerpo volado añadido encima.
const institutoMusicaPlaM = medido(60.4, 70.9, (e) => {
  const piedra = 0xc6c7c0, rojo = 0xad4f4a, blanco = 0xeae5dd, fondo = 13, base = 8, H = 11.35, vuelo = 1.3
  e.caja(60.4, 70.9, 0, base, -fondo, 0, rojo); e.trama(60.4, 70.9, .04, 4.05, piedra, 'piedra', 2.4, 1.2, .012)
  e.fino(() => { for (let j = 0; j < 9; j++) { e.pano(60.4, 70.9, .5 + j * .42, .515 + j * .42, 0x94968f, .018); for (let s = 60.6 + (j % 2) * .4; s < 70.8; s += .8) e.pano(s, s + .015, .5 + j * .42, .92 + j * .42, 0x94968f, .018) } })
  e.caja(60.4, 70.9, 4.02, 4.2, 0, .3, 0xa5a69f); e.zocalo(.5, 0xb3b4ac, 'mamposteria')
  for (const [a, b] of [[61.25, 62.45], [63.45, 64.95], [65.85, 67.45]]) { e.arco(a, b, .72, 3.2, { arranque: 2.98, rim: .16, marco: tinte(piedra, 1.05), reja: 0xeae8e0, tile: 'visillo' }); e.caja(a - .2, b + .2, .58, .72, 0, .2, 0xb0b1ac); e.fino(() => { for (let k = 0; k < 5; k++) e.g.ring((e.X(a) + e.X(b)) / 2 + (k - 2) * (e.X(b) - e.X(a)) / 5.4, 2.72, .09, .08, .1, .02, 0xeae8e0, 10) }) }
  e.arco(68.6, 70, .12, 3.2, { arranque: 2.95, rim: .16, marco: tinte(piedra, 1.05), reja: null, tile: 'cristal' }); e.pano(68.6, 70, .12, 2.95, 0x3a302a, .034); e.pano(69.15, 69.9, .15, 2.1, 0xb5583a, .04); e.pano(69.3, 69.75, 1.2, 1.9, 0xe9e7e0, .046); e.fino(() => { for (let k = 0; k < 5; k++) e.caja(68.62 + k * .09, 68.67 + k * .09, .15, 2.95, .04, .1, 0x8a7a3c) })
  // Planta roja con ventanas claras y guardas blancas.
  for (const [a, b] of [[61.4, 62.4], [63.5, 64.75], [65.8, 67.05], [68.2, 69.4]]) { e.marco(a, b, 4.95, 6.75, .1, 0xd9d2c0, .07); e.pano(a, b, 4.95, 6.75, 0xb9c4ba, .02); e.ventana(a + .06, b - .06, 5, 6.35, 0xd3d8cf, { tile: 'visillo', hojas: 1 }) }
  for (const [a, b] of [[60.6, 61.3], [62.5, 63.4], [64.85, 65.7], [67.15, 68.1]]) for (const y of [5.85, 6.62]) e.pano(a, b, y, y + .09, blanco, .02)
  // Letras corpóreas sobre el antepecho.
  e.caja(62.4, 69.4, 4.2, 4.98, .1, .22, 0xc9c5bc); e.texto('INSTITUTO SUPERIOR DE', 63.4, 68.4, 4.8, .27, 0x9a9894, .235); e.texto('INSTITUTO SUPERIOR DE', 63.36, 68.36, 4.82, .27, cal, .25); e.texto('MÚSICA MARÍA LUISA LUZIO', 62.75, 69.05, 4.44, .27, 0x9a9894, .235); e.texto('MÚSICA MARÍA LUISA LUZIO', 62.71, 69.01, 4.46, .27, cal, .25)
  // Cuerpo volado con vigas a la vista.
  e.caja(60.7, 70.9, base - .05, H, -fondo, vuelo, rojo); e.cara([[60.7, base - .06, 0], [70.9, base - .06, 0], [70.9, base - .06, vuelo], [60.7, base - .06, vuelo]], blanco); for (const s of [60.85, 65.8, 70.7]) e.caja(s - .12, s + .12, base - .3, base - .05, 0, vuelo, blanco); e.caja(60.7, 70.9, H, H + .12, -fondo, vuelo + .1, 0x9a948c)
  e.en(vuelo, (m) => { for (const [a, b] of [[61.3, 62.65], [63.85, 65.25], [66.35, 67.75], [68.85, 70.25]]) { m.ventana(a, b, 9.05, 10.45, 0xf1f0ea, { tile: 'cristal', hojas: 2 }); m.caja(a - .1, b + .1, 8.9, 9.03, 0, .18, blanco) } })
  e.caja(60.42, 60.6, .3, 8, 0, .22, 0x9aa3a5)
  for (const [lado, s] of [['izquierda', 60.4], ['derecha', 70.9]]) e[lado](s, fondo, 0, (m) => { m.trama(0, fondo, 5.5, H, 0xc9a08c, 'ladrillo', 2.2, 2.2, .02); m.pano(0, fondo, base - .3, base, 0xa9a59c, .03); for (const t of [0, 4.3, 8.6, 12.7]) m.pano(t, t + .3, 5.5, H, 0xa9a59c, .028) })
})

// Casa oliva de ventanas corridas y tres locales de tablero granate.
const olivaComercioPlaM = medido(70.9, 80.3, (e) => {
  const oliva = 0xa9925f, vino = 0x5e3334, H = 5.9
  e.trama(70.9, 80.3, .04, H - .15, oliva, 'estuco', 1.4, 1.4, .008); e.caja(70.9, 80.3, H - .16, H + .06, -.2, .24, tinte(oliva, .9)); e.caja(73.9, 80.3, H + .06, H + .2, -.2, .16, tinte(oliva, 1.05)); e.caja(70.9, 80.3, 3.68, 3.82, 0, .14, 0xc4b184)
  for (const [a, b] of [[71.15, 73.45], [74.45, 76.85], [77.65, 79.95]]) { e.pano(a - .1, b + .1, 3.82, 4.95, tinte(oliva, .8), .014); e.ventana(a, b, 3.92, 4.85, 0x74403c, { tile: 'visillo', hojas: 5, cuadros: 2 }) }
  for (const s of [73.95, 77.25]) e.caja(s - .22, s + .22, .05, 5.7, 0, .07, tinte(oliva, 1.04))
  for (const [a, b] of [[71.25, 73.3], [77.75, 79.9]]) { e.pano(a - .08, b + .08, .1, 2.65, 0x3a2524, .014); for (let k = 0; k < 4; k++) e.puerta(a + k * (b - a) / 4 + .02, a + (k + 1) * (b - a) / 4 - .02, 2.55, vino, { marco: 0x452526 }) } e.pano(78.85, 79.35, .12, 2.5, 0x1f1b1a, .06)
  e.pano(74.4, 76.9, .1, 2.5, 0x26211f, .014); e.pano(74.95, 76.4, .15, 2.4, 0xffffff, .02, 'oficina'); for (const [a, b] of [[74.4, 74.9], [76.45, 76.9]]) e.puerta(a, b, 2.45, vino, { marco: 0x452526 })
  e.rotulo(74.35, 76.95, 2.62, 3.6, 0x86b06a, [], .12); e.fino(() => { e.g.ring(e.X(75), 3.15, .125, .24, .24, .07, cal, 16); e.pano(75.4, 76.6, 3.1, 3.3, cal, .125); e.pano(75.6, 76.5, 2.85, 2.95, cal, .125) }); e.fino(() => { for (let k = 0; k < 9; k++) e.caja(77 + (k % 2) * .08, 77.12 + (k % 2) * .08, 1.2 + k * .15, 1.32 + k * .15, .05, .14, [0xd8506a, 0xf2c230, 0x4a9a5c][k % 3]) })
  e.caja(70.9, 71.1, .1, 5.7, 0, .16, 0x9c9a90); e.tubo(71.1, 1, 5, 0xd9dcd9, .16); e.tubo(80.1, 1, 5, 0xd9dcd9, .16); e.medidor(79.98 + .1, 1.7); e.rotulo(71.3, 71.6, 2, 2.2, 0xe9e7e0, [], .06)
})

// Esquina de Junín, tienda de Entel de cornisa de ladrillo.
const esquinaEntelPlaM = medido(80.3, 89.5, (e) => {
  const blanco = 0xe9e8e4, azul = 0x2a4fa0, celeste = 0x5a9ac9, ladrillo = 0xa87a5c, H = 5.45
  e.trama(80.3, 89.5, .04, 4.5, blanco, 'estuco', 2, 2, .008); e.pano(80.3, 89.5, .05, .75, azul, .014); e.pano(80.3, 81.5, .75, 1.55, celeste, .013); e.pano(83.9, 85.6, .75, 1.75, celeste, .013); e.pano(83.9, 85.7, 1.6, 1.95, azul, .015); e.pano(88, 89.5, .75, 1.5, celeste, .013)
  desconchado(e, 80.4, 81.5, .2, 4.3, [0xb58a70, 0x9d8a7a, 0xd3cfc6], 22, .018); desconchado(e, 84, 89.4, .3, 3.2, [0xc9c5bc, 0x8a7a6e, 0xd9d6cf], 22, .018)
  e.caja(80.3, 89.5, 4.42, 4.56, 0, .18, 0xc9a890); e.trama(80.3, 89.5, 4.56, 4.95, ladrillo, 'cemento', 2, 1, .014); e.caja(80.3, 89.5, 4.95, 5.08, 0, .3, 0xb58a70); e.trama(80.3, 89.5, 5.08, H, ladrillo, 'cemento', 2, 1, .014); e.caja(80.3, 89.5, H - .02, H + .1, -.2, .12, 0x9a7058); for (const s of [84.4, 88.6]) e.caja(s, s + .7, H + .1, H + .28, -.2, .1, ladrillo)
  // Portón de tablas azules, escaparate y banderola.
  e.pano(81.6, 83.8, .1, 3.05, 0xd3d3cf, .016); e.pano(81.8, 83.65, .3, 2.95, 0x274a96, .026); e.fino(() => { for (let i = 0; i < 10; i++) e.pano(81.8 + i * .185, 81.815 + i * .185, .3, 2.95, 0x1b346c, .032); for (const y of [.9, 2.3]) e.pano(81.8, 83.65, y - .05, y + .05, 0x2f57ab, .034) }); e.caja(81.7, 83.75, 0, .28, 0, .28, 0x9a968c)
  e.pano(85.9, 87.85, .75, 2.95, 0x2a3f86, .016); e.ventana(86.5, 87.2, .85, 2.8, 0x2f4a96, { tile: 'cristal', cuadros: 4 }); for (const [a, b] of [[85.95, 86.45], [87.25, 87.8]]) e.pano(a, b, .8, 2.9, 0x2f3f90, .03)
  e.texto('aquí', 82, 83.4, 3.55, .55, 0x2f7fb8, .03); for (const [s, y] of [[80.95, 2.65], [84.35 + .4, 2.35]]) if (s < 82) { e.base(() => { ovalo(e, s, y, .56, .44, cal, .03, 20); ovalo(e, s, y, .52, .4, 0x1f6fb0, .034, 20) }); e.texto('entel', s - .36, s + .36, y, .24, cal, .045) }
  e.banderola(84.45, 3.2, 4.5, .2, 1.45, 0x2a3450, [['aquí entel', .28, cal, .4], ['Llamadas', .13, 0xe0902f, .08], ['Internacional', .11, cal, -.1], ['Nacional', .11, cal, -.24], ['Local', .11, cal, -.38]], { marco: 0x8a8f92 })
  e.rotulo(88.3, 88.95, 3.25, 3.5, 0x23262c, [['BCP', .13, 0xe8a33a]], .05); e.garabato(86.1, 87.7, 1.6, 0x9aa9d0, .05)
})

export const fachadasPlataAyacucho = {
  vueltaPilPlaM, balaustresBlancosPlaM, casonaTopoPlaM, canaladaDecoPlaM, bandasAzulesPlaM, municipalRosaPlaM,
  justiciaPlaM, pasajePuestoPlaM, ocreBalconCurvoPlaM, institutoMusicaPlaM, olivaComercioPlaM, esquinaEntelPlaM,
}
