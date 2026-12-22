import { cal, colgada, desconchado, doble, losa, medido, ovalo, pintadas, tinte } from './piezasPlataMercado'

// La Plata entre Junín y Adolfo Mier, acera este, medida desde Junín.

// Esquina blanca de Junín, de revoque cansado sobre zócalo de piedra.
const esquinaPersianasPlaM = medido(0, 10.6, (e) => {
  const muro = 0xdcdad2, gris = 0xa9adad, piedra = 0xa39b8a, H = 8.1
  e.trama(0, 10.6, .04, H - .1, muro, 'estuco', 2.2, 2.2, .008); e.zocalo(.5, piedra, 'mamposteria'); e.caja(0, 10.6, H - .14, H + .06, -.2, .16, 0xb8ab92); e.fino(() => { for (let k = 0; k < 14; k++) { const s = e.g.r() * 10.2; e.caja(s, s + .3 + e.g.r() * .4, H + .06, H + .1 + e.g.r() * .08, -.15, .12, 0xa89a80) } })
  e.pano(.68, 2.42, .5, 3.1, 0x4c4a45, .012); e.persiana(.8, 2.3, 2.75, gris, .5); e.pano(.8, 2.3, 2.75, 3.02, 0x2f4a3c, .05); e.caja(.6, 2.5, 3.1, 3.2, 0, .1, 0xc9c4b8)
  e.pano(3.5, 4.7, .3, 2.1, 0x3f3b36, .012); e.tienda(3.6, 4.6, 2.05, 0x5a5650, 'oficina', .4); e.pano(3.75, 4.15, 1.1, 1.75, 0xe3dfd2, .06); e.pano(4.2, 4.5, .5, 1.3, 0xc9ab5c, .06)
  e.pano(5.75, 7.05, .5, 2.6, 0x5a574f, .012); e.persiana(5.9, 6.9, 2.5, gris, .55); e.pano(7.6, 9.75, .1, 3.45, 0xb0aba0, .012); e.persiana(7.9, 9.6, 3.2, gris)
  for (const [a, b, y0, y1, n] of [[.9, 2.2, 4.75, 6.05, 3], [3.6, 4.65, 5.45, 6.5, 2], [8, 9.65, 5.5, 6.55, 4]]) { e.pano(a - .22, b + .22, y0 - .1, y1 + .25, 0x9b978c, .012); e.ventana(a, b, y0, y1, 0xc3c5be, { tile: 'visillo', hojas: n, cuadros: 2 }); e.caja(a - .28, b + .28, y0 - .24, y0 - .1, 0, .24, 0xc0b8a4) }
  e.tubo(5.2, 2.9, 7.4, 0xd9dbd8, .2); e.tubo(10.45, 3.2, 6.7, 0xd9dbd8, .18); e.medidor(9.95, 1.8)
  desconchado(e, .2, 10.4, 3.2, 4.2, [0xb5a68c, 0xc2b8a4, 0xa89878], 16); desconchado(e, 7.6, 10.3, 3.5, 4.1, [0x9c8b6e, 0xb09f82], 8); desconchado(e, .2, 10.3, .5, 1.6, [0xb9b3a4, 0xc6bfae], 14); pintadas(e, [[2.6, 3.3, 1.9, 0x3a3f45]])
  e.fino(() => { e.pano(7.15, 7.5, 1.95, 2.1, 0x4a5560, .03); e.linea(3.1, 2.4, 3.2, 7.9, .03, 0x3a3532); e.linea(.4, 6.8, 10.5, 7.7, .025, 0x2c2a28, .1) })
})

// Casa blanca de arcos con abanico, balcones curvos y gran alero.
const arcosAbanicoPlaM = medido(10.6, 21.3, (e) => {
  const muro = 0xeeebe3, pardo = 0x5f302a, sombraB = 0xcfcbc1, turquesa = 0x8fa9a6, H = 8.9
  e.tejado({ tipo: 'chapa', sube: 1.5, vuelo: 1.35, color: 0x8d7468, fascia: [.3, 0x5a3a32], fondo: 7, hastial: 0xc9bca4 }, H + .42)
  doble(e, [10.6, H, 0], [21.3, H, 0], [21.3, H + .1, 1.3], [10.6, H + .1, 1.3], muro); e.caja(10.6, 21.3, H - .3, H, 0, .1, muro)
  // Pilastras de sillar con pie turquesa en talud.
  for (const [a, b] of [[10.6, 11.05], [12.3, 12.75], [14.85, 15.85], [17.95, 19.2], [20.45, 21.3]]) {
    e.caja(a, b, 0, 5, 0, .07, muro); e.caja(a - .05, b + .05, 3.72, 3.9, 0, .13, muro); e.caja(a - .03, b + .03, 0, 1.15, 0, .16, turquesa); e.caja(a - .06, b + .06, 1.15, 1.42, 0, .2, tinte(turquesa, 1.08))
    e.fino(() => { for (const y of [1.95, 2.5, 3.1, 4.4]) e.pano(a, b, y - .01, y + .01, 0xb7b2a5, .078) })
  }
  const abanico = (a, b, y0, y1) => {
    e.arco(a, b, y0, y1, { rim: .1, marco: muro, reja: 0x3f2b26, abanico: true, fondo: 0x3a2f2b, tile: 'cristal', arranque: y0 + .06, d: .1 })
    e.fino(() => { const m = (a + b) / 2, r = (b - a) / 2 * e.k, h = y1 - y0 - .06; for (const f of [.62, .82]) e.g.ring(e.X(m), y0 + .06, .055, r * f, h * f, .025, 0x3f2b26, 18); for (let k = 0; k < 9; k++) { const t = Math.PI * (k + .5) / 9; e.g.ring(e.X(m) + Math.cos(t) * r * .72, y0 + .06 + Math.sin(t) * h * .72, .056, .05, .05, .02, 0x3f2b26, 8) } })
  }
  // Puerta de cuarterones, persiana, portón de tablero y persiana estrecha.
  abanico(11.1, 12.25, 3.5, 4.85); e.caja(11.1, 12.25, 3.28, 3.5, 0, .07, 0x4f2c26); e.persiana(11.1, 12.25, 3.28, 0xb39a90, 2.55); e.puerta(11.15, 12.2, 2.52, 0x5c2620, { marco: 0x43201b, hojas: 2 })
  abanico(12.8, 14.8, 3.6, 4.85); e.caja(12.8, 14.8, 3.32, 3.6, 0, .08, 0x5a2a24); e.persiana(12.8, 14.8, 3.32, 0xb08a80)
  abanico(15.9, 17.9, 3.6, 4.85); e.caja(15.9, 17.9, 3.32, 3.6, 0, .08, 0x5a2a24); e.persiana(15.9, 17.9, 3.32, 0xb08a80, 2.55); e.puerta(15.95, 17.85, 2.52, 0x6b2c22, { marco: 0x43201b, hojas: 3 })
  abanico(19.25, 20.4, 3.5, 4.85); e.caja(19.25, 20.4, 3.3, 3.5, 0, .07, 0x4f2c26); e.persiana(19.25, 20.4, 3.3, 0xb08a80)
  e.caja(10.6, 21.3, 4.98, 5.12, 0, .16, muro); e.fino(() => { e.pano(12.45, 12.62, 2.2, 2.32, 0x3a5a4a, .09); e.pano(18.4, 18.58, 2.3, 2.42, 0x3a5a4a, .09) })
  // Planta alta: ventanas pardas de cuadros entre pilastras.
  for (const [a, b, y0] of [[11.2, 12.25, 6.1], [12.8, 14.85, 6.35], [15.85, 17.85, 6.35], [18.1, 18.95, 6.35], [19.55, 20.65, 6.1]]) { e.pano(a - .1, b + .1, y0 - .06, 8.4, sombraB, .012); e.ventana(a, b, y0, 8.3, pardo, { tile: 'visillo', hojas: b - a > 1.5 ? 4 : 2, cuadros: 4, d: .03 }) }
  for (const [a, b] of [[10.6, 11.05], [12.35, 12.7], [15, 15.75], [17.95, 18.05], [19.05, 19.45], [20.75, 21.3]]) e.caja(a, b, 5.6, 8.65, 0, .1, muro)
  e.caja(12.7, 19.05, 6.2, 6.33, 0, .18, muro)
  // Balcones semicirculares de forja.
  for (const c of [11.8, 19.75]) {
    const r = 1.12, k = 1 / e.k
    for (const [y0, y1, q] of [[5.92, 6.08, 1], [5.66, 5.92, .93], [5.42, 5.66, .74], [5.24, 5.42, .48]]) { e.curva(c, 0, r * q, 0, 180, 10, y0, y1, muro, k); e.tapa(c, 0, r * q, 0, 180, 10, y0 + .001, tinte(muro, .82), k) }
    e.tapa(c, 0, r, 0, 180, 10, 6.08, 0xc9c4b8, k)
    e.base(() => { e.curva(c, 0, r - .04, 0, 180, 10, 7.06, 7.13, 0x5b3a34, k); e.curva(c, 0, r - .05, 180, 0, 10, 7.06, 7.13, 0x5b3a34, k) })
    e.fino(() => { e.nervios(c, 0, r - .05, 0, 180, 26, 6.08, 7.08, 0x5b3a34, .016, k); for (const [y0, y1] of [[6.8, 6.83], [6.2, 6.23]]) { e.curva(c, 0, r - .04, 0, 180, 10, y0, y1, 0x5b3a34, k); e.curva(c, 0, r - .05, 180, 0, 10, y0, y1, 0x5b3a34, k) } })
  }
  e.banderola(16.95, 4.35, 5.6, .2, 2.15, 0x6fa3b8, [['FARMACIA', .42, cal, .12]]); colgada(e, 17.3, 8.4)
  e.caja(20.95, 21.08, .3, 8.7, .1, .2, 0x4a2c28); e.fino(() => { e.linea(10.7, 5.2, 21.2, 5.35, .04, 0x2c2a28, .2); e.linea(10.7, 8.75, 21.2, 8.6, .03, 0x2c2a28, .16) })
  desconchado(e, 14.9, 15.8, 1.6, 3.4, [0xd6d1c4, 0xc9c3b4], 6, .08); e.pano(15.2, 15.5, 1.9, 2.25, 0xb9c0c4, .09)
  // Testero hacia el retiro de la Casa Social.
  e.derecha(21.3, 6.5, 0, (m) => { m.trama(0, 6.5, .04, H, 0xcbbd9f, 'estuco', 2.4, 2.4); m.pano(0, 3, .04, 3.4, 0xa89c86, .02); m.fino(() => { for (const y of [2.9, 5.2, 7]) m.linea(.1, y, 3, y + .3, .03, 0x2c2a28) }) })
})

// Casa Social del Magisterio: vidrieras plegadas en diente de sierra que se
// hunden hacia un paño blanco central, sobre marquesina y atrio de gradas.
const magisterioPlaM = medido(21.3, 39.4, (e) => {
  const crema = 0xe6d6a8, blanco = 0xefece4, alu = 0xe3e6e6, teja = 0x9db4c2, negra = 0x1d2430, F = -2.95, fondo = 13, H = 12.55, top = 13.55, nucleo = F - 2.45
  losa(e, 21.3, 39.4, -nucleo + .1, 0x9f998d)
  e.caja(21.3, 39.4, 0, H, -fondo, nucleo, crema); e.caja(21.3, 39.4, H, H + .12, -fondo, F - .1, 0x9a958b)
  for (const [a, b] of [[21.3, 21.42], [39.28, 39.4]]) e.caja(a, b, 0, H, nucleo, F, crema)
  // Planta de la fachada: [s, retranqueo, clase del paño que llega hasta aquí].
  const P = [[21.3, 0], [21.5, 0, 'muro'], [23.7, 0, 'liso'], [24.6, .9, 'umbra'], [25, .9, 'muro'], [25.85, .05, 'sol'], [26.5, .9, 'umbra'], [26.8, .9, 'muro'], [27.6, .05, 'sol'], [29.35, 2, 'gran'], [31.25, 2, 'paño'], [33, .05, 'gran'], [33.8, .9, 'umbra'], [34.1, .9, 'muro'], [34.75, .05, 'sol'], [35.6, .9, 'umbra'], [36, .9, 'muro'], [36.9, 0, 'sol'], [39.1, 0, 'liso'], [39.4, 0, 'muro']]
  const pisos = [[3.92, 6.52], [6.92, 9.62], [9.92, 12.5]]
  for (let i = 1; i < P.length; i++) {
    const [a, da] = P[i - 1], [b, db, clase] = P[i]
    e.pliegue(a, F - da, b, F - db, (m) => {
      if (clase === 'muro' || clase === 'paño') { m.pano(a, b, 3.8, H, clase === 'muro' ? crema : blanco, 0); return }
      m.pano(a, b, 3.8, H, crema, 0)
      const n = clase === 'liso' ? 3 : clase === 'gran' ? 2 : 1, tono = clase === 'umbra' ? 0xc3ccd2 : 0xffffff
      pisos.forEach(([y0, y1], j) => {
        m.pano(a + .02, b - .02, y0, y1, tono, .01, clase === 'umbra' ? 'cristal' : 'visillo')
        if (clase === 'liso') m.pano(a + (b - a) * (j === 0 ? 0 : .34), a + (b - a) * (j === 0 ? .3 : 1), y0 + .75, y1, j === 0 ? 0x2b57a0 : 0xd5dde6, .016, j ? 'espejo' : undefined)
        m.fino(() => m.reticula(a + .03, b - .03, y0 + .03, y1 - .03, n, [y0 + .78], alu, .03, .06))
      })
    })
  }
  // Sofito plegado y pretil de azulejo celeste con la hendidura central.
  const borde = [[21.3, .1], [28.3, .1], [29.3, -1.35], [31.3, -1.35], [32.3, .1], [39.4, .1]]
  for (let i = 1; i < borde.length; i++) {
    const [a, da] = borde[i - 1], [b, db] = borde[i]
    doble(e, [a, H, F + da], [b, H, F + db], [b, H, nucleo], [a, H, nucleo], 0xd9d2c0); doble(e, [a, top, F + da], [b, top, F + db], [b, top, F + db - .3], [a, top, F + da - .3], teja)
    e.pliegue(a, F + da, b, F + db, (m) => { const y1 = i === 3 ? top - .35 : top; m.pano(a, b, H, y1, teja, 0); m.pano(a, b, H, H + .1, 0xe9e2cf, .01); m.fino(() => { const n = Math.round((b - a) / .32); for (let k = 1; k < n; k++) m.pano(a + (b - a) * k / n - .008, a + (b - a) * k / n + .008, H + .1, y1, 0xc9d6dc, .008); for (let y = H + .33; y < y1; y += .24) m.pano(a, b, y - .008, y + .008, 0xc9d6dc, .008) }) })
    e.pliegue(b, F + db - .3, a, F + da - .3, (m) => m.pano(b, a, H, top, 0xb9b2a4, 0))
  }
  // Marquesina y rótulo.
  const vuelo = F + .85
  e.caja(21.35, 39.35, 3.5, 3.82, nucleo, vuelo, 0xe3d6b4); e.caja(21.35, 39.35, 3.76, 3.9, vuelo - .04, vuelo + .06, 0xd2c39c); doble(e, [21.35, 3.49, nucleo], [39.35, 3.49, nucleo], [39.35, 3.49, vuelo], [21.35, 3.49, vuelo], 0xc6c2b6)
  e.en(vuelo - .04, (m) => { m.rotulo(27.7, 32.6, 3.95, 4.7, blanco, [['CASA SOCIAL DEL MAGISTERIO', .32, 0x9c2338, .13], ['"ORURO"', .2, 0x9c2338, -.23]], .05); m.marco(27.7, 32.6, 3.95, 4.7, .035, 0x9c2338, .06, true) })
  e.pliegue(32.6, vuelo - .05, 27.7, vuelo - .05, (m) => m.pano(32.6, 27.7, 3.95, 4.7, 0xd6d2c6, 0))
  // Bajos: local de azulejo negro, vidriera oblicua, reja al fondo del atrio y
  // vidrieras con cortinas grises.
  e.caja(21.4, 24.95, 0, 3.5, nucleo, F - .35, 0x6a4a3c)
  e.en(F, (m) => {
    m.caja(21.4, 24.95, 0, .85, -.3, 0, negra); m.caja(21.4, 24.95, 3.12, 3.5, -.3, 0, negra); for (const [a, b] of [[21.4, 21.62], [24.55, 24.95]]) m.caja(a, b, .85, 3.12, -.3, 0, negra)
    m.pano(21.62, 24.55, .85, 3.12, 0x7a5548, -.12, 'oficina'); m.pano(21.65, 22.7, 1, 3.1, 0x9cc6d0, -.1); m.pano(22.75, 24.4, 2.65, 3.1, 0xc9cbb8, -.09); m.reticula(21.62, 24.55, .85, 3.12, 2, [], 0x3a3f42, -.05, .05)
    m.fino(() => { for (let y = .17; y < .85; y += .17) m.pano(21.4, 24.95, y - .006, y + .006, 0x7a808c, .006); for (let s = 21.6; s < 24.9; s += .2) { m.pano(s - .006, s + .006, 0, .85, 0x7a808c, .006); m.pano(s - .006, s + .006, 3.12, 3.5, 0x7a808c, .006) } })
  })
  const vidriera = (a, da, b, db, c, tile, o = {}) => e.pliegue(a, F - da, b, F - db, (m) => { m.pano(a, b, 0, .85, o.base ?? negra, 0); m.pano(a, b, .85, 3.5, c, 0, tile); if (o.cabeza) m.pano(a, b, 2.95, 3.35, 0xe6e2cf, .02); m.fino(() => { m.reticula(a + .03, b - .03, .88, 3.46, o.n ?? 2, [], 0x9aa3a4, .02, .05); for (let y = .17; y < .85; y += .17) m.pano(a, b, y - .006, y + .006, 0x7a808c, .008); if (o.pliegues) for (let k = 1; k < 26; k++) m.pano(a + (b - a) * k / 26 - .012, a + (b - a) * k / 26 + .012, .92, 3.42, k % 3 ? 0x7d8684 : 0xd3d8d4, .012) }) })
  vidriera(24.95, 0, 26.1, 1.9, 0x3f6a58, 'cristal', { cabeza: true, n: 1 }); vidriera(28.9, 2, 31.3, .35, 0x9aa5a2, undefined, { pliegues: true, base: 0x2f3a78 }); vidriera(31.3, .35, 33.5, .02, 0xb3bbb6, undefined, { pliegues: true, base: 0x2f3a78 })
  e.en(nucleo, (m) => { m.pano(26.1, 28.9, .8, 3.5, 0x23262a, .02); m.pano(26.3, 27, .85, 2.3, 0x2f6a4a, .03); m.fino(() => { for (let k = 0; k <= 16; k++) m.caja(26.12 + k * .17, 26.15 + k * .17, .8, 3.45, .1, .13, 0x16181a); for (const y of [1.6, 2.6]) m.caja(26.1, 28.9, y, y + .05, .1, .14, 0x16181a) }) })
  for (let i = 0; i < 5; i++) e.caja(24.98, 31.3 - i * .45, 0, .16 * (i + 1), nucleo, F + .42 - i * .34, tinte(0xb8aa98, 1 - (i % 2) * .05))
  e.pliegue(31.32, F + .1, 31.9, F + .02, (m) => m.pano(31.32, 31.9, .1, .5, 0xd6d2c6, 0)); e.pano(31.9, 32.15, 1.7, 2.3, 0xd98a9c, F + .03)
  e.caja(33.5, 39.35, 0, 3.5, nucleo, F, negra)
  e.en(F, (m) => {
    m.fino(() => { for (let y = .2; y < 3.5; y += .2) for (const [a, b] of [[33.5, 33.9], [35.3, 35.6], [38.6, 39.35]]) m.pano(a, b, y - .006, y + .006, 0x7a808c, .006); m.pano(33.55, 33.82, 1.9, 2.45, 0xe6e4dc, .02); m.pano(38.7, 38.9, 1.5, 1.95, 0xe6e4dc, .02) })
    for (const [a, b] of [[33.9, 35.3], [35.6, 38.6]]) m.persiana(a, b, 3.12, 0x9a9e9f)
    ovalo(m, 37.1, 1.85, .33, .33, 0xc22a30, .13, 22); ovalo(m, 37.1, 1.85, .26, .26, cal, .134, 22); m.fino(() => { m.texto('E', 36.95, 37.25, 1.85, .34, 0x24262a, .14); m.linea(36.92, 2.04, 37.28, 1.66, .05, 0xc22a30, .145) }); m.texto('NO ESTACIONAR', 36.3, 37.9, 2.45, .14, 0x4a4e52, .13)
  })
  // Quiosco verde con toldo turquesa junto a la casa de arcos.
  e.caja(21.5, 22.75, 0, 1.95, F + .1, F + 1.25, 0x24483c); e.caja(21.45, 22.9, 1.95, 2.02, F, F + 1.55, 0x2f5a4c); doble(e, [21.5, 1.95, F + 1.55], [22.85, 1.95, F + 1.55], [22.85, 1.5, F + 1.95], [21.5, 1.5, F + 1.95], 0x2fa3a8); e.pano(21.65, 22.65, .95, 1.75, 0xffffff, F + 1.26, 'abarrotes'); e.caja(21.6, 22.7, .7, .82, F + 1.2, F + 1.6, 0x8a5a3a)
  e.fino(() => { for (let k = 0; k < 12; k++) e.caja(21.62 + (k % 6) * .18, 21.76 + (k % 6) * .18, .82, .94, F + 1.24 + (k > 5 ? .18 : 0), F + 1.38 + (k > 5 ? .18 : 0), [0xe08a2c, 0xd8503c, 0xe6c83a, 0x6aa04a][k % 4]) })
  e.fino(() => { for (const [y, z] of [[5.1, 5.4], [5.4, 5.1], [6.9, 6.2], [6.2, 6.6]]) e.linea(21.4, y, 39.3, z, .025, 0x2c2a28, -.6) })
  // Costado sur, visible sobre la casita de ladrillo.
  e.derecha(39.4, fondo, F, (m) => { const L = fondo + F; m.pano(0, L, 0, H, 0xd9bf9c, .012); m.pano(0, 1.6, 3.8, H, blanco, .016) }); e.izquierda(21.3, fondo, F, (m) => m.pano(0, fondo + F, 0, H, 0xd9c79c, .012))
})

// Casita de ladrillo encajada entre los dos edificios.
const casitaCuarteronesPlaM = medido(39.4, 42.4, (e) => {
  const ladrillo = 0xa8705c, F = -2.95, H = 6
  losa(e, 39.4, 42.4, 3.4, 0x9f998d)
  e.caja(39.4, 42.4, 0, H, -12, F - .3, 0xc9b6a2); e.caja(39.4, 42.4, 2.95, H, F - .4, F, tinte(ladrillo, .96)); e.caja(39.4, 42.4, H, H + .06, -12, F + .05, 0x9a8f84)
  e.en(F, (m) => { m.trama(39.4, 42.4, 3, H, 0xe6bba6, 'ladrillo', 1.1, 1.1, .01); m.ventana(40.75, 42.05, 3.95, 4.95, 0xe3e6e6, { tile: 'cristal', hojas: 4, cuadros: 2 }); m.caja(40.65, 42.15, 3.82, 3.95, 0, .1, 0xb9a595); m.pano(39.4, 40.5, 3, 3.75, 0xc58d78, .016) })
  e.en(F - .3, (m) => {
    m.trama(39.4, 42.4, .04, 2.95, 0xdcd4c6, 'estuco', 1.6, 1.6, .01); m.pano(41, 42.3, .1, 2.3, 0xf0eee6, .02)
    m.puerta(41.05, 42.25, 2.2, 0xf0eee6, { marco: 0xe3e0d6, tile: 'cristal', hojas: 2 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) m.pano(41.12 + i * .285, 41.32 + i * .285, .4 + j * .44, .72 + j * .44, 0xd9602c, .08)
    m.pano(41.35, 41.95, 2.45, 2.62, 0x2a2624, .03); m.pano(39.75, 40.15, .5, 1.1, 0x9a9184, .02)
  }); desconchado({ ...e, pano: (a, b, y0, y1, c, d) => e.pano(a, b, y0, y1, c, F - .3 + d) }, 39.5, 41, .3, 2.7, [0xc9bba6, 0xb9a994], 7, .02)
})

// Bloque de viviendas: bajos y entresuelo retirados, cuatro plantas voladas y
// balcones gemelos en el eje.
const viviendasPlataPlaM = medido(42.4, 59.3, (e) => {
  const crema = 0xe6dcc6, sucio = 0xc6bba4, sombraC = 0x9a907e, azul = 0x2f62a8, F = -2.95, V = -2.05, fondo = 14, base = 5.45, H = 16.2, piso = 2.58
  losa(e, 42.4, 59.3, 3.05, 0x9f998d)
  e.caja(42.4, 59.3, 0, base, -fondo, F, sucio); e.caja(42.4, 59.3, base, H, -fondo, V - 1.35, tinte(crema, .9)); for (const [a, b] of [[42.4, 49.3], [52.4, 59.3]]) e.caja(a, b, base, H, V - 1.4, V, crema); e.caja(49.3, 52.4, H - .5, H, V - 1.4, V, crema)
  doble(e, [42.4, base - .01, F], [59.3, base - .01, F], [59.3, base - .01, V], [42.4, base - .01, V], sombraC); e.caja(42.3, 59.4, H, H + .16, -fondo, V + .4, 0xd3c8b0); e.caja(42.4, 59.3, H + .16, H + .5, V - .1, V + .1, tinte(crema, .95))
  // Escuadras que sostienen el vuelo.
  for (const s of [42.5, 45.7, 48.9, 52.7, 56.2, 59.1]) e.cara([[s - .1, base - .02, V - .02], [s + .1, base - .02, V - .02], [s + .1, base - .75, F + .01], [s - .1, base - .75, F + .01]], tinte(crema, .92))
  e.en(V, (m) => {
    m.caja(42.4, 59.3, base, base + .16, 0, .1, crema)
    for (let j = 0; j < 4; j++) {
      const y = base + .15 + j * piso
      for (const [a, b] of [[42.8, 45.5], [46, 48.7], [53, 55.7], [56.2, 58.9]]) { m.pano(a, b, y + 1.05, y + 2.42, 0xffffff, .012, j === 1 && a > 50 ? 'espejo' : 'visillo'); m.caja(a - .12, b + .12, y + .9, y + 1.05, 0, .14, crema); m.caja(a - .12, b + .12, y + 2.42, y + 2.55, 0, .14, crema); m.fino(() => { m.reticula(a, b, y + 1.05, y + 2.42, 5, [y + 2.02], 0x4c5052, .03, .045) }) }
      m.caja(45.62, 45.86, y + .9, y + 2.55, 0, .14, crema); m.caja(55.84, 56.08, y + .9, y + 2.55, 0, .14, crema)
      // Balcones gemelos remetidos, con su tabique.
      m.caja(49.3, 52.4, y - .15, y + .18, -1.4, .04, crema); m.caja(50.76, 50.94, y + .18, y + piso - .15, -1.35, .02, tinte(crema, .96))
      m.en(-1.33, (q) => { for (const [a, b] of [[49.45, 50.2], [51.5, 52.25]]) q.puerta(a, b, y + 2.15, 0x5a5a58, { y0: y + .2, tile: 'cristal', marco: 0xe3ddcd, hojas: 1 }); for (const [a, b] of [[50.3, 50.7], [51, 51.4]]) q.pano(a, b, y + 1.1, y + 2.1, 0x4c5458, .012, 'cristal') })
      m.base(() => { for (const [a, b] of [[49.32, 50.76], [50.94, 52.38]]) m.caja(a, b, y + 1.02, y + 1.07, -.05, 0, 0x4a4743) }); m.fino(() => { for (let k = 0; k <= 20; k++) m.caja(49.34 + k * .15, 49.365 + k * .15, y + .18, y + 1.02, -.04, -.015, 0x4a4743) })
    }
    // Ropa, leña y trastos en los balcones.
    m.fino(() => { m.pano(51.1, 51.9, base + 2.75 + .35, base + 2.75 + .95, 0xe9e6dc, .02); m.pano(49.5, 50.3, base + 2.75 + .3, base + 2.75 + 1.1, 0xd9dbdc, .02); for (let k = 0; k < 9; k++) m.linea(51.05 + k * .13, base + .35 + (k % 3) * .1, 51.3 + k * .12, base + 1.15 - (k % 4) * .1, .05, [0x8a5a3a, 0xa8763e, 0x6b4630][k % 3], -.3) })
  })
  e.en(F, (m) => {
    // Entresuelo de rejas.
    m.pano(42.4, 59.3, 3.35, base, sucio, .006, 'estuco'); m.caja(42.4, 59.3, 3.3, 3.42, 0, .12, 0xb0a690)
    for (const [a, b, c] of [[43, 45.5, 0x3a3430], [46.1, 48.6, 0x3a3430], [50.2, 51.9, 0x2f2d2c], [53.6, 56.1, 0x34302e], [56.6, 59, 0x34302e]]) { m.pano(a, b, 3.62, 4.88, c, .012, 'cristal'); m.pano(a, b, 3.62, 4.88, c, .009); m.caja(a - .06, b + .06, 3.5, 3.62, 0, .16, 0xa89e88); m.fino(() => { const n = Math.round((b - a) / .13); for (let k = 0; k <= n; k++) { const s = a + (b - a) * k / n; m.caja(s - .01, s + .01, 3.62, 4.88, .1, .125, 0x1f1e1e) } for (const y of [3.95, 4.55]) m.caja(a, b, y, y + .03, .1, .13, 0x1f1e1e) }) }
    // Bajos comerciales.
    m.pano(42.4, 59.3, .04, 3.3, 0xc9c1b0, .006, 'estuco')
    m.pano(42.45, 42.95, .1, 3, azul, .02); m.vertical('FOTOCOPIAS', 42.7, .2, 2.95, .24, cal, .03); m.pano(43, 45.5, 2.4, 3, 0xe9ebe9, .02); m.texto('copicenter', 43.05, 44.6, 2.7, .28, 0x5f9ac0, .03); m.texto('Xerox', 44.7, 45.4, 2.7, .2, 0x3a78b0, .03); m.persiana(43, 45.5, 2.38, 0xd3d6d6); m.texto('XEROX', 43.15, 44.2, 1.85, .3, 0x3a6a9c, .13); m.texto('copias & copias', 43.9, 45.4, 1.15, .24, 0x3a78b0, .13)
    m.pano(45.5, 46, .1, 3, azul, .02); m.vertical('COPIAS', 45.75, 1.75, 2.95, .24, cal, .03); m.pano(45.53, 45.99, 1.55, 2, 0xe9ebe9, .036)
    m.marco(46.4, 48.6, .1, 2.5, .22, azul, .05); m.marco(46.15, 48.85, .1, 2.72, .25, 0xdc9448, .04); m.persiana(46.4, 48.6, 2.5, 0xcfd1cf); m.fino(() => m.garabato(46.9, 48.2, 1.5, 0xb56a5a, .13))
    m.pano(49.7, 52, .1, 2.6, 0x2a2624, .014); m.tijera(49.7, 52, 2.55, 0xe0cfb4); m.pano(49.6, 52.1, 2.65, 3.05, 0xddd6c6, .02); m.texto('EDIFICIO LITORAL', 49.75, 51.95, 2.84, .17, 0x8a8274, .03); m.pano(52.2, 52.9, .1, 2.2, 0x2b2826, .02)
    m.tienda(53.3, 56, 2.35, 0xe6e6e2, 'ropa'); m.fino(() => { for (let k = 0; k < 10; k++) m.pano(53.4 + k * .26, 53.6 + k * .26, 1.3, 1.95, [0xb04a5a, 0x3a5a8a, 0xe3c34a, 0x6a4a8a, 0xe9e6de][k % 5], .16) }); m.persiana(53.3, 56, 2.75, 0xb9b6ab, 2.38)
    m.pano(56.5, 59.1, .1, 2.4, 0x3a3532, .014); m.tijera(56.5, 59.1, 2.35, 0xeceae4); m.pano(56.4, 59.2, 2.45, 3.2, 0xefece4, .03); m.texto('CONSULTORIO DENTAL', 57.6, 59.1, 3.02, .14, 0xb0303a, .04); m.texto('MADRE TERESA', 56.9, 59.1, 2.76, .25, 0x9c2f3f, .04); ovalo(m, 56.68, 2.78, .13, .13, 0x7aa35a, .04, 12)
    m.pano(56.05, 56.3, 1.4, 1.75, 0xe9e6de, .03)
  })
  e.banderola(46.2, 2.72, 3.55, F, F + 1.25, 0xe9ecec, [['copicenter', .2, 0x5f9ac0, .2], ['Xerox', .24, 0x2f62a8, -.15]]); e.banderola(52.15, 2.5, 3.5, F, F + 1.15, 0xefeee8, [['NOTARÍA DE', .15, 0x4a3a4c, .33], ['FE PÚBLICA', .15, 0x4a3a4c, .12], ['N.º 5', .22, 0x9c2f3f, -.18]])
  e.fino(() => { for (const [y, z] of [[5.9, 6.4], [3.2, 3.6], [6.6, 6]]) e.linea(42.5, y, 59.2, z, .025, 0x2c2a28, V + .25) })
  // Testeros: ocre sucio sobre la casita y blanco hacia la casa de ladrillo.
  e.izquierda(42.4, fondo, V, (m) => m.trama(0, fondo + V, base, H, 0xc9a888, 'estuco', 2.6, 2.6)); e.derecha(59.3, fondo, V, (m) => m.trama(0, fondo + V, base, H, 0xcfc6b4, 'estuco', 2.6, 2.6)); e.derecha(59.3, fondo, F, (m) => m.pano(0, fondo + F, 0, base, sucio, .01))
})

// Tienda de ladrillo con el cuarto acristalado rojo sobre la azotea.
const ladrilloMiradorRojoPlaM = medido(59.3, 63.6, (e) => {
  const ladrillo = 0xb87660, rojo = 0xa8463c, H = 5.2
  e.trama(59.3, 63.6, .04, H, 0xe8b7a0, 'ladrillo', 1.1, 1.1, .008); e.caja(59.3, 63.6, H - .06, H + .06, -.24, .06, tinte(ladrillo, .82)); e.pano(59.3, 63.6, .04, .92, 0x2a3136, .014); e.fino(() => { for (const y of [.33, .62, .92]) e.pano(59.3, 63.6, y - .008, y + .008, 0x5a6468, .018); for (let s = 59.6; s < 63.5; s += .3) e.pano(s - .008, s + .008, .04, .92, 0x5a6468, .018) })
  e.pano(60.3, 63.3, 3.02, 3.58, 0xd9d6cc, .014); e.ventana(60.4, 63.2, 3.1, 3.5, 0xcfd2ce, { tile: 'cristal', hojas: 6 })
  e.caja(60.4, 63.3, 1.95, 2.72, 0, .2, 0x7d878a); e.pano(60.45, 63.25, .1, 1.95, 0x24262a, .016, 'abarrotes'); e.tijera(60.45, 63.25, 1.93, 0x26282b); e.caja(60.36, 60.45, .1, 1.95, 0, .1, 0x5a5f62); e.pano(59.7, 59.95, 2.62, 2.78, 0x2f7a4a, .03)
  e.tubo(59.95, .1, 4.8, 0x8f9496, .12); e.fino(() => { e.linea(60, 4.75, 63.5, 4.95, .05, 0x2c2a28, .12); e.linea(59.4, 4.4, 63.5, 4.1, .03, 0x2c2a28, .1) })
  // Cuarto de la azotea: pared roja, vidriera de cuadros y cubierta amarilla.
  e.caja(59.35, 62.1, H, 8.2, -5, -1.6, rojo); e.en(-1.6, (m) => { m.pano(59.6, 62.05, 6.45, 7.7, 0xaebcb6, .012, 'cristal'); m.fino(() => m.reticula(59.6, 62.05, 6.45, 7.7, 5, [7.08], 0xd9ddd6, .03, .05)) }); doble(e, [59.35, 6.4, -1.58], [62.1, 6.4, -1.58], [62.3, 5.75, -.35], [59.3, 5.75, -.35], 0xb9b4a6)
  doble(e, [59.2, 8.75, -1.1], [62.5, 8.15, -1.1], [62.5, 8.05, -5.2], [59.2, 8.65, -5.2], 0xc99a4a); e.caja(59.3, 62.4, 8.12, 8.2, -1.75, -1.6, 0x8a3a30); e.linea(62.3, 7.6, 63.5, 9, .06, 0xb0342c, -1.6); e.cara([[59.35, 8.2, -1.59], [62.1, 8.2, -1.59], [62.1, 8.2, -1.59], [59.35, 8.72, -1.59]], rojo)
})

// Banco Fortaleza. Detrás está el volumen de la manzana de la Catedral, que
// se abre un metro sobre la línea de La Plata: el frente lo sigue unos
// centímetros por delante y se prolonga hasta su esquina con el jardín.
const fortalezaPlaM = medido(63.6, 72.63, (e) => {
  const blanco = 0xf1efe9, derrame = 0x3f5f86, rotulo = 0x263f7c, naranja = 0xe8603a, gris = 0xb9b6ac, da = .12, db = .12, H = 8.4
  e.caja(63.6, 63.7, 0, H, -.1, da - .02, blanco); e.caja(73.7, 73.8, 0, H, -.12, db - .02, blanco); doble(e, [63.6, 7.8, da], [73.8, 7.8, db], [73.8, 7.8, db - .3], [63.6, 7.8, da - .3], 0xdedbd2)
  e.pliegue(63.6, da, 73.8, db, (m) => {
    m.pano(63.6, 73.8, 0, 7.8, blanco, 0); m.trama(63.6, 73.8, 4.3, 7, blanco, 'estuco', 2.4, 2.4, .004)
    // Pretil almenado y moldura con filete azul.
    for (const [a, b, y] of [[63.6, 64.3, 8.45], [66.6, 67, 8.1], [69.4, 69.8, 8.1], [73, 73.8, 8.4]]) m.caja(a, b, 7.8, y, -.26, 0, blanco); for (const [a, b] of [[64.3, 66.6], [67, 69.4], [69.8, 73]]) m.caja(a, b, 7.8, 7.92, -.26, -.05, 0xdedbd2)
    m.caja(63.6, 73.8, 7.1, 7.38, 0, .16, blanco); m.caja(63.6, 73.8, 7.04, 7.12, 0, .1, 0x33508a); m.caja(63.6, 73.8, 5, 5.1, 0, .06, 0xdedbd2)
    // Ventanas altas con el derrame derecho pintado de azul.
    for (const [a, b] of [[64.3, 65.95], [67, 68.6], [69.55, 71.25], [72, 73.3]]) {
      m.pano(a - .05, b + .3, 5.12, 6.45, 0x9aa3a8, .008); m.pano(b, b + .28, 5.14, 6.42, derrame, .014); m.pano(a, b, 6.3, 6.45, 0x4c6890, .014)
      m.ventana(a + .02, b, 5.14, 6.3, 0xefeee8, { tile: 'cristal', hojas: 3, cuadros: 2, d: .03 }); m.caja(a - .1, b + .34, 5, 5.12, 0, .12, blanco)
    }
    // Rótulo corrido con el elefante.
    m.caja(64.35, 73.75, 2.82, 4.12, 0, .34, rotulo); m.caja(64.35, 73.75, 4.08, 4.16, 0, .38, 0x9fb0c4)
    m.en(.35, (q) => {
      const g = q.g, x = q.X(67.25)
      q.base(() => { for (const [a, y, b, h] of [[0, 3.42, .5, .36], [-.18, 3.18, .13, .3], [.17, 3.18, .13, .3], [-.36, 3.52, .3, .32], [-.52, 3.72, .1, .26], [-.42, 3.86, .16, .1]]) g.panel(x + a, y, .006, b, h, cal) })
      q.fino(() => { g.panel(x - .3, 3.5, .009, .12, .2, 0xb9c3d3); g.panel(x + .32, 3.4, .009, .05, .28, naranja) }); q.texto('Banco Fortaleza', 67.75, 71.3, 3.44, .52, naranja, .012)
    })
    // Bajos: cartel, puerta de cortina azul, rotulito y escaparates.
    m.pano(63.6, 73.8, 0, .32, gris, .01, 'cemento'); m.caja(63.6, 73.8, .28, .34, 0, .05, 0xcfccc2)
    m.pano(64.45, 66.15, .4, 2.8, 0x33538c, .012); m.pano(64.5, 65.75, .5, 2.72, naranja, .02); m.fino(() => { m.pano(65.05, 65.5, 1.75, 2.15, 0xe9edf0, .026); m.pano(64.9, 65.35, 1.3, 1.65, 0x7ab0d6, .028); ovalo(m, 64.95, 1.05, .3, .3, 0xe9e4d6, .03, 18); ovalo(m, 64.95, 1.05, .22, .22, 0xd9b89a, .032, 18); m.pano(64.5, 65.75, .5, .85, 0x33538c, .034); m.texto('Banco Fortaleza', 64.6, 65.6, .67, .13, cal, .04) })
    m.pano(67.1, 69.1, .05, 2.8, 0x2f4d86, .012); m.persiana(67.15, 68.5, 2.78, 0x33538c, 2.05); m.pano(67.2, 68.4, .1, 2.02, 0x1f2630, .02, 'cristal'); m.pano(67.3, 67.95, .3, 1.35, 0x2b4a86, .024); m.caja(68.5, 68.62, .05, 2.8, 0, .08, blanco)
    m.caja(68.9, 70.15, 1.75, 2.72, .05, .16, rotulo); m.fino(() => { m.texto('Banco Fortaleza', 69, 70.05, 2.52, .13, naranja, .17); for (const y of [2.3, 2.14, 1.98]) m.pano(69.05, 69.05 + .7 + (y * 7 % .3), y - .035, y + .035, 0xdfe6ee, .166); m.pano(68.95, 70.1, 1.77, 1.86, cal, .166) })
    for (const [a, b] of [[70.3, 71.55], [72.15, 73.3]]) { m.pano(a, b + .2, .4, 2.8, 0x33538c, .012); m.pano(a, b, .45, 2.72, 0xc6ccd0, .02, 'espejo'); m.fino(() => { m.pano(a + .1, b - .1, .55, 1, 0x33538c, .026); for (let k = 0; k < 5; k++) m.pano(a + .2 + k * .14, a + .32 + k * .14, 1.5, 2.1 - (k % 2) * .2, 0xe9edf0, .026) }) }
    m.fino(() => { m.pano(66.55, 66.72, 2.15, 2.27, 0x3a4a60, .02); m.pano(63.75, 64.2, 1.45, 1.75, 0xcfd2ce, .1); for (const [y, z] of [[4.75, 4.9], [4.55, 4.8], [7.6, 6.9]]) m.linea(63.7, y, 73.7, z, .03, 0x2c2a28, .2) })
  })
  e.pano(63.6, 72.63, 0, .02, gris, 0)
})

export const fachadasPlataMier = {
  esquinaPersianasPlaM, arcosAbanicoPlaM, magisterioPlaM, casitaCuarteronesPlaM, viviendasPlataPlaM, ladrilloMiradorRojoPlaM, fortalezaPlaM,
}
