import { medido, tinte } from './piezasAyacuchoMercado'
import { aleroRayado, bloques, caido, cartela, tigo } from './piezasCocW'
import { ocreCochabamba, ocreCurva } from './esquinasCocW'

// Cochabamba, acera sur: s son metros desde Camacho, mirando desde la calle.
// Alzado rectificado de julio de 2015.
const ocreMarcosCocW = medido(3.2, 8.3, ocreCochabamba)
const ocreOchavaCocW = medido(0, 4.5, ocreCurva)
const granate = 0x6a342c, carmin = 0x8a2c43

// Edificio turquesa de tres cuerpos con la Farmacia José Pablo en el bajo.
const farmaciaTurquesaCocW = medido(8.3, 17.3, (e) => {
  const muro = 0x8ec5ba, cuerpos = [[8.3, 11.3, .55, 9.35], [11.3, 15.3, .9, 9.75], [15.3, 17.3, .55, 9.35]]
  for (const [a, b, d, h] of cuerpos) { e.caja(a, b, 3.1, h, 0, d, tinte(muro, d > .8 ? 1.05 : 1)); e.caja(a - .05, b + .05, h - .05, h + .2, -.2, d + .12, 0x7a3236); e.caja(a, b, 3.02, 3.14, 0, d + .03, 0xd9e2dc) }
  for (const [a, b, d, n] of [[9.15, 10.9, .55, 3], [12.2, 14.1, .9, 3], [15.55, 17, .55, 2]]) e.en(d, (m) => { for (const y of [4.2, 6.5]) { m.ventana(a, b, y, y + 1.05, 0xe9ebe6, { hojas: n, tile: 'cortina' }); m.marco(a, b, y, y + 1.05, .09, 0x6faea2, .05, true); cartela(m, a, b, y - .75, y - .2, 0xe3e8e2, .03) } m.pano(a - .3, b + .3, 5.6, 5.68, 0x79b5aa, .014) })
  e.trama(8.3, 17.3, .05, 3.02, 0x4a8273, 'azulejos', 1.6, 1.6, .012); e.pano(8.3, 17.3, 2.55, 3.02, 0x24332e, .018, 'cristal'); e.fino(() => { for (let s = 8.4; s < 17.3; s += .74) e.pano(s, s + .05, 2.55, 3.02, 0xc9cdc6, .03); e.pano(8.3, 17.3, 2.5, 2.57, 0xc9cdc6, .03) })
  e.ventana(8.85, 9.7, 1.1, 2.4, 0x4a2a26, { hojas: 2, reja: 0xd9ddd6 }); for (const [a, b] of [[10.2, 11.2], [12.8, 13.8]]) e.puerta(a, b, 2.45, granate, { hojas: 1 }); e.ventana(11.5, 12.3, 1.1, 2.4, 0x4a2a26, { hojas: 2, reja: 0xd9ddd6 }); e.puerta(14.2, 16.4, 2.45, granate, { hojas: 4 })
  e.banderola(14.75, 3.05, 4.85, .95, 1.55, 0xf1f1ec, [['FARMACIA', .2, 0x2b7a4b]], { vertical: true })
  // Disco luminoso perpendicular al muro, con canto metálico.
  const disco = (m, s) => { m.base(() => m.g.ring(m.X(s), 7.05, .1, 0, 0, .8, 0xf4f4f0, 26)); m.fino(() => { m.g.ring(m.X(s), 7.05, .104, .74, .74, .06, 0x9aa29e, 26); for (const [t, y, h, c] of [['FARMACIA', 7.3, .28, 0x2b7a4b], ['JOSE PABLO', 6.98, .25, 0xc0302e], ['TURNO', 6.62, .2, 0x2b4f9a]]) m.texto(t, s - .68, s + .68, y, h, c, .112) }) }
  e.derecha(14.9, 0, 2.7, (m) => disco(m, .95)); e.izquierda(14.9, 0, 2.7, (m) => disco(m, 1.75))
  for (let k = 0; k < 20; k++) { const [p, q] = [k, k + 1].map((i) => [7.05 + Math.sin(i * Math.PI / 10) * .8, 1.75 + Math.cos(i * Math.PI / 10) * .8]); e.cara([[14.8, ...p], [15, ...p], [15, ...q], [14.8, ...q]], 0xaab0ac) }
  e.caja(14.86, 14.94, 7, 7.08, .5, 1.1, 0x8d9090); e.medidor(13.98, 1.7)
})

// Casona de revoque almohadillado con tres arcos.
const arcosAlmohadilladosCocW = medido(17.3, 31.1, (e) => {
  const muro = 0xaa9b85, junta = 0x75654f, clara = 0xc9c3b4, fajas = [1.3, 1.9, 2.5, 3.1, 3.7]
  e.tejado({ tipo: 'teja', sube: 1.7, vuelo: .5, color: 0xa8866c, hastial: 0xa58c70 }, 4.42); e.caja(17.3, 31.1, 4.08, 4.36, 0, .24, tinte(muro, 1.12)); e.caja(17.3, 31.1, 3.95, 4.08, 0, .14, tinte(muro, 1.02)); e.trama(17.3, 31.1, .05, 1.2, 0x857868, 'piedra', 2.1, 1.2, .02)
  // Hiladas desiguales: enlucido pardo arriba y sillares rosados al aire.
  e.fino(() => { const r = e.g.r, rosas = [0xb79c8b, 0xc0a192, 0xa89a82, 0xb3a48f, 0xa39479]; for (const y of fajas.slice(0, 4)) for (let s = 17.3; s < 31; ) { const w = Math.min(31.1 - s, .5 + r() * .9); e.pano(s + .01, s + w - .01, y + .06, y + .6, rosas[Math.floor(r() * 5)], .0145); s += w } })
  for (const y of fajas) e.pano(17.3, 31.1, y, y + .065, junta, .019)
  for (const [a, b, y] of [[20.55, 21.75, .8], [26.95, 28.15, .8]]) { e.arco(a, b, y, 3.3, { rim: .2, marco: clara, reja: 0x3d2a24 }); e.fino(() => { for (const f of [y + .02, 2.68]) e.pano(a, b, f, f + .08, 0x5a3428, .085); e.pano((a + b) / 2 - .04, (a + b) / 2 + .04, y, 2.7, 0x5a3428, .085) }); e.caja(a - .25, b + .25, y - .2, y - .08, 0, .18, clara) }
  e.arco(23.75, 25.05, .1, 3.35, { rim: .22, marco: clara, reja: null }); e.puerta(23.8, 25, 2.6, 0x6a3a2a, { hojas: 2 }); for (const s of [17.3, 30.5]) e.caja(s, s + .6, 1.2, 3.95, 0, .1, tinte(muro, 1.1))
  for (const [s, y, a, b, c] of [[19, 2.2, .7, .6, 0xb48a78], [22.7, 1.7, .4, .35, 0xae8674], [29.4, 2.7, .6, .5, 0xb48a78], [25.9, 2.1, .35, .5, 0x9c846a], [18.2, 3.3, .5, .3, 0xc4ae93]]) caido(e, s, y, a, b, c, .019); e.garabato(18, 19.6, 1.55, 0x3a3634); e.garabato(29, 30.2, 1.5, 0x4a5360); e.medidor(22.4, 1.75); e.numero(25.65, 2.95, '1051')
})

// Casa blanca de tejas, n.º 1057.
const blanca1057CocW = medido(31.1, 39.4, (e) => {
  const muro = 0xe6e2d8
  e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .5, color: 0xae917a, hastial: 0xc9c0ae }, 3.42); e.caja(31.1, 39.4, 3.16, 3.36, 0, .18, 0xd3ccbd); e.trama(31.1, 39.4, .05, .4, 0x9d9484, 'piedra', 2, .5, .02)
  e.marco(33.6, 34.7, .1, 2.35, .3, 0xf4f2ec, .1); e.puerta(33.6, 34.7, 2.35, granate, { hojas: 2 }); e.marco(37.5, 38.4, .1, 2.15, .13, 0xd6cfc0, .06); e.puerta(37.5, 38.4, 2.15, granate, { hojas: 1 }); e.numero(37.95, 2.5, '1057')
  caido(e, 32.2, .95, .55, .35, 0xc4b69e); caido(e, 36, 2.6, .6, .25, 0xd2c8b6); e.garabato(35.3, 36.8, 1.45, 0x9fb0ba); e.medidor(38.85, 1.7)
})

// Casa blanca de dos plantas con cortinas floreadas.
const blancaFloreadaCocW = medido(39.4, 45.5, (e) => {
  const muro = 0xe2dfd6, V = .5
  e.caja(39.4, 45.5, 2.75, 5.8, 0, V, muro); e.caja(39.35, 45.55, 5.75, 5.96, -.3, V + .14, 0xbdb7aa); e.caja(39.4, 45.5, 2.68, 2.82, 0, V + .03, 0xc4beb1)
  e.en(V, (m) => { for (const [a, b] of [[40.7, 42.3], [43.2, 44.85]]) { m.ventana(a, b, 4, 5.1, 0x6b4a38, { hojas: 3, tile: 'cortina' }); m.fino(() => { for (let i = 0; i < 9; i++) m.g.ring(m.X(a + .15 + (i % 5) * .32), 4.25 + (i > 4 ? .5 : 0) + (i % 2) * .16, .1, .02, .02, .05, i % 3 ? 0xb8566a : 0x5f8a5a, 6) }); m.caja(a - .1, b + .1, 3.87, 3.98, 0, .13, 0xcfcabd) } })
  e.pano(39.4, 45.5, .05, .5, 0xa8a398, .016); e.marco(41, 42.1, .1, 2.35, .08, 0xc4c0b5, .05); e.persiana(41, 42.1, 2.35, 0x9a9d9b); e.ventana(42.55, 43.65, 1.3, 2.4, 0x5a4a3c, { hojas: 2, reja: 0xe6e4dc }); e.puerta(44.2, 45, 2.35, 0xb9a88a, { hojas: 1, marco: 0x8a7a60 }); e.medidor(40.4, 1.75)
})

// Casa de bloque labrado con dos bandas lisas y albardilla de ladrillo.
const bloqueLabradoCocW = medido(45.5, 57.7, (e) => {
  const muro = 0xb5afa1, marco = 0xe9e8e2
  bloques(e, 45.5, 57.7, .05, 6.5, muro, 0x8f8671, .3, .52); for (const y of [2.6, 4.92]) e.caja(45.5, 57.7, y, y + .26, 0, .05, tinte(muro, 1.04)); e.caja(45.45, 57.75, 6.48, 6.74, -.25, .13, 0x9a6550)
  for (const [a, b, n] of [[46.4, 48, 3], [50.7, 51.5, 2], [52.5, 54, 3], [54.8, 56.5, 3]]) { e.ventana(a, b, 3.55, 4.7, n === 2 ? 0x4a4340 : marco, { hojas: n, tile: n === 2 ? 'cristal' : 'cortina' }); e.caja(a - .1, b + .1, 3.42, 3.53, 0, .13, 0xd3cdbf) }
  e.puerta(45.9, 48.2, 2.5, 0xe6e5e0, { hojas: 4, marco: 0xa9a598, montante: .4 }); e.puerta(50, 51, 2.35, 0xe3e2dc, { hojas: 1, marco: 0xa9a598 }); e.ventana(52.3, 53.8, 1.1, 2.45, marco, { hojas: 3, reja: 0xdedcd4 }); e.puerta(54.7, 56.3, 2.4, 0xe3e2dc, { hojas: 2, marco: 0xa9a598 }); e.medidor(49.2, 1.75); e.medidor(49.6, 1.75); e.garaje(47, 1.6); e.tubo(57.45, .1, 6.4, 0x7d7a72, .1)
})

// Edificio i-Max: garaje de madera, miradores y aletas verticales salmón.
const imaxCocW = medido(57.7, 63.3, (e) => {
  const muro = 0xe3ded6, salmon = 0xcb9684, V = .9
  e.caja(57.7, 63.3, 3.15, 11.3, 0, V - .25, muro); e.caja(57.7, 61, 3.15, 11.3, 0, V, muro); e.caja(57.6, 63.4, 11.25, 11.45, -.3, V + .2, salmon); e.fino(() => { for (let s = 57.75; s < 63.3; s += .42) e.caja(s, s + .1, 11.45, 12, V - .3, V + .16, salmon) }); e.caja(57.7, 63.3, 11.9, 12.03, V - .3, V + .16, tinte(salmon, .9))
  e.en(V, (m) => { for (const y of [5.75, 8.55]) { m.caja(58.15, 60.35, y - .3, y - .06, 0, .42, salmon); m.caja(58.2, 60.3, y - .06, y + 1.6, 0, .36, 0x6b5a50); m.en(.36, (v) => { v.pano(58.25, 60.25, y, y + 1.55, 0x5a7078, .01, 'cristal'); v.fino(() => v.reticula(58.25, 60.25, y, y + 1.55, 4, [y + .5], 0xe6e3dc, .03, .06)) }); m.caja(58.15, 60.35, y + 1.6, y + 1.75, 0, .42, salmon) } })
  for (const s of [61.2, 61.78, 62.36]) e.caja(s - .1, s + .1, 3.15, 12, 0, V + .22, salmon); e.en(V - .25, (m) => { for (const y of [4.2, 6.6, 9.3]) m.pano(62.65, 63.1, y, y + .7, 0x5b6468, .02, 'metal') })
  e.trama(57.7, 63.3, .05, 3.15, 0x2b2a2c, 'azulejos', 1.4, 1.4, .012); e.puerta(57.95, 61.2, 2.5, 0xb07d42, { hojas: 5, montante: .4, marco: 0x6b4626 }); e.garaje(59.6, 1.6); e.pano(62, 62.85, .1, 2.5, 0x151416, .024); e.cara([[61.7, 2.95, .05], [63.1, 2.95, .05], [63.1, 2.6, 1.05], [61.7, 2.6, 1.05]], salmon)
  e.rotulo(57.95, 60.4, 3.75, 5.1, 0xe9edf0, [], V + .1); e.fino(() => { const d = V + .12; e.texto('i-MAX', 58.1, 59.6, 4.78, .42, 0x2a5a9c, d); e.texto('Imágen Máxima', 58.1, 60.1, 4.46, .15, 0x4a4f58, d); e.texto('Radiografía Odontológica Digital HD', 58.02, 60.32, 4.22, .13, 0x2a5a9c, d); e.pano(57.98, 60.37, 3.78, 4.08, 0x2a5a9c, d); e.texto('TOMOGRAFÍA EN 3D', 58.1, 60.25, 3.93, .2, 0xf2f4f6, d + .006) })
  e.rotulo(61.9, 63.2, 3.3, 4.05, 0x2f3f5c, [], V + .24); e.fino(() => { for (let k = 0; k < 4; k++) e.pano(62.05, 62.9 + (k % 2) * .15, 3.42 + k * .15, 3.47 + k * .15, 0xe6eaee, V + .26) })
})

// Edificio blanco de pilastras salmón con terraza cubierta.
const terrazaSalmonCocW = medido(63.3, 68.7, (e) => {
  const muro = 0xdfe5e3, salmon = 0xcf9f89, V = .5
  e.caja(63.3, 68.7, 3, 7.75, 0, V, muro); for (const s of [63.3, 65.85, 68.35]) e.caja(s, s + .35, 3, 8, V, V + .14, salmon); e.caja(63.25, 68.75, 7.7, 7.95, -.2, V + .2, salmon); e.caja(63.3, 68.7, 2.95, 3.12, 0, V + .06, salmon); e.caja(63.65, 68.35, 5.35, 5.5, V, V + .08, tinte(salmon, 1.08))
  e.en(V, (m) => { for (const [y, h] of [[3.7, 1.1], [6.1, 1.15]]) for (const [a, b] of [[63.95, 65.7], [66.4, 68.2]]) { m.ventana(a, b, y, y + h, carmin, { hojas: 3, tile: 'cortina' }); m.caja(a - .08, b + .08, y - .12, y - .02, 0, .12, 0xd6cec4) } })
  e.trama(63.3, 68.7, .05, 2.95, 0x6b4334, 'azulejos', 1.5, 1.5, .012); e.puerta(63.6, 64.6, 2.45, carmin, { hojas: 1, montante: .4 }); e.ventana(65.4, 67.5, 1.1, 2.4, carmin, { hojas: 4 }); e.fino(() => { for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) e.g.ring(e.X(65.55 + i * .3), 1.27 + j * .32, .15, .1, .1, .025, 0x6d2a2e, 8) })
  e.baranda(63.5, 68.5, 7.95, V - .05, .85, carmin); for (const s of [63.6, 66, 68.4]) e.caja(s - .05, s + .05, 7.9, 10.2, V - .1, V, 0xb9b4aa); e.cara([[63.3, 10.15, V + .15], [68.7, 10.15, V + .15], [68.7, 10.4, -4], [63.3, 10.4, -4]], 0xa9b7b9); e.caja(63.3, 68.7, 10.05, 10.17, V + .1, V + .18, salmon); e.caja(63.3, 68.7, 7.8, 10.35, -4.2, -4, 0xd3c8bb); e.pano(64.8, 65.2, 1.4, 1.9, 0xd6d3cb, .06)
})

// Pared larga azul de telefonía con la tienda de refrescos.
// Azul comido por el sol, bastante más claro que el de la acera de enfrente.
const azul = 0x7390bf, desvaido = { muro: azul }
const tigoEsquinaCocW = medido(68.7, 89.4, (e) => {
  e.pano(68.7, 84.7, .05, 4.8, azul); e.pano(68.7, 71.6, 4.7, 5.05, azul); e.caja(68.65, 71.65, 5, 5.16, -.3, .12, 0x9a9488); e.caja(71.65, 89.4, 4.76, 4.92, -.3, .14, 0x9a9488); e.pano(84.7, 89.4, .05, 4.8, 0xdfdcd4); e.zocalo(.25, 0x8d93a0, 'cemento', 68.7, 84.7)
  e.fino(() => e.texto('tigo', 70.6, 73.4, 3.35, 1.25, 0xf4f5f8)); e.puerta(70.1, 71.3, 2.25, 0x3b5f9e, { hojas: 2, marco: 0x4b6590 }); e.puerta(74.25, 75.15, 2.25, 0x26232c, { hojas: 1, marco: 0x4b6590 })
  tigo(e, 75.6, 3.25, .84, { globos: 1, ...desvaido }); e.ventana(76.2, 77.4, 1.4, 2.45, 0x6a4c38, { hojas: 2, reja: 0x25262e }); e.marco(79.3, 80.5, .1, 2.35, .12, 0xc58a6c, .05); e.persiana(79.3, 80.5, 2.35, 0xa5a59d); tigo(e, 81.45, 2.95, .92, desvaido); e.persiana(82.45, 84.55, 2.45, 0x4d6ea6); e.pano(68.7, 84.7, .72, .78, 0xa9bad6, .016); e.garabato(72.2, 73.7, 1.4, 0xc4cfe2)
  // Tienda blanca y roja con toldo de refrescos.
  e.pano(84.7, 89.4, .05, 1.15, 0xc22b2d, .016); for (const y of [1.35, 1.6]) e.pano(84.7, 89.4, y, y + .12, 0xc22b2d, .016)
  e.tienda(86.2, 87.95, 2.4, 0x53332a, 'abarrotes'); e.cara([[85.1, 3.15, .03], [88.5, 3.15, .03], [88.5, 2.72, .85], [85.1, 2.72, .85]], 0xcf2a30); e.cara([[85.1, 2.72, .85], [88.5, 2.72, .85], [88.5, 2.42, .87], [85.1, 2.42, .87]], 0xcf2a30); e.fino(() => { for (let k = 0; k < 3; k++) e.texto('Coca-Cola', 85.2 + k * 1.1, 86.2 + k * 1.1, 2.57, .24, 0xf6f3ee, .885) })
  for (const [s, y] of [[69.4, 1], [78.2, .6], [83.4, 3.6]]) caido(e, s, y, .5, .14, 0x93a6c8)
})
const tigoPetotCocW = medido(89.4, 92.5, (e) => {
  e.pano(89.4, 92.5, .05, 5.15, azul); e.caja(89.35, 92.55, 5.1, 5.26, -.3, .14, 0xcfc5ae); tigo(e, 90.85, 2.9, .92, { globos: -1, ...desvaido }); e.caja(91.65, 92.35, .95, 2.1, 0, .12, 0x9aa0a6); e.fino(() => { e.pano(91.72, 92.28, 1.05, 2.02, 0xffffff, .126, 'afiches') }); e.zocalo(.25, 0x8d93a0, 'cemento', 89.4, 92.5)
})
const esquinaToldosCocW = medido(0, 3.1, (e) => {
  e.pano(0, 3.1, .05, 5, azul); e.caja(-.05, 3.15, 4.92, 5.26, -.3, .16, 0xdccfae); e.fino(() => { for (let s = .05; s < 3.1; s += .3) e.pano(s, s + .15, 4.96, 5.06, 0xb9a886, .165) })
  e.marco(.4, 2.65, .1, 2.45, .08, 0x4b6590, .05); e.persiana(.4, 2.65, 2.45, 0x55697e); e.rotulo(.15, 2.95, 2.95, 3.85, 0x8b8a4c, [], .1); e.fino(() => { e.pano(.2, 2.9, 3, 3.25, 0xa79a4a, .108); e.pano(.3, 1.2, 3.4, 3.7, 0x9c9d5c, .108) })
  aleroRayado(e, .1, 3, 2.5, 2.9, .75, 0xd9762c, 0xe3b93a, .36)
})

export const fachadasCochabambaSurCocW = {
  ocreMarcosCocW, ocreOchavaCocW, farmaciaTurquesaCocW, arcosAlmohadilladosCocW, blanca1057CocW, blancaFloreadaCocW, bloqueLabradoCocW, imaxCocW, terrazaSalmonCocW, tigoEsquinaCocW, tigoPetotCocW, esquinaToldosCocW,
}
