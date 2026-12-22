import { cal, desconchado, doble, granate, hierro, medido, miel, ovalo, pintadas, tinte } from './piezasPlataMercado'

// Las casas de esquina de La Plata vistas desde las transversales: el Palacio
// de Justicia y la casa terracota por Ayacucho, la farmacia y la galería por
// Cochabamba, el bazar por Junín y los miradores por Caro. Repiten las cotas y
// los colores de las caras de La Plata; s=0 es la izquierda mirando el muro.

// Palacio de Justicia: cuerpo blanco, muro cortina entre pilastras y el gran
// volumen ciego que vuela sobre la esquina, cortada en chaflán.
const justiciaAyacuchoPlaM = medido(0, 13.5, (e) => {
  const blanco = 0xeceae5, gris = 0x96948f, vidrio = 0x9fb0b6, marcoV = 0xb9b7b0, sombraB = 0x8c8a86, fondo = 8.5, va = -.35, vuela = .7, L = 13.5
  // Cuerpo de despachos: medianera ciega con la escalera enrejada y dos
  // ventanas por planta en el paño adelantado.
  e.caja(0, 6.8, 0, 14.2, -fondo, -.9, blanco); e.caja(2.1, 6.4, 3.05, 9.5, -.95, -.05, blanco); e.caja(2, 6.8, 9.5, 14.2, -.95, .2, blanco); e.caja(1.9, 6.8, 14.2, 14.4, -fondo, .3, 0xf4f3ef); doble(e, [2, 9.49, -.9], [6.8, 9.49, -.9], [6.8, 9.49, .2], [2, 9.49, .2], sombraB); doble(e, [2.1, 3.04, -.9], [6.4, 3.04, -.9], [6.4, 3.04, -.05], [2.1, 3.04, -.05], sombraB)
  e.en(-.9, (m) => {
    m.pano(0, 6.8, .05, 1.95, gris, .014, 'cemento'); m.pano(2.1, 6.4, 1.95, 3, 0x3a3d3e, .016, 'cristal'); m.reticula(2.1, 6.4, 1.98, 2.98, 4, [], marcoV, .03, .07)
    m.pano(.35, 1.55, .1, 3.3, 0x2b2b2a, .02); m.fino(() => { for (let i = 0; i <= 9; i++) m.caja(.35 + i * .133, .375 + i * .133, .1, 3.3, .04, .07, 0x2a2c30); for (const y of [.75, 1.7, 2.5]) m.caja(.35, 1.55, y, y + .04, .04, .08, 0x2a2c30); for (let j = 0; j < 5; j++) m.pano(.4, 1.5, .25 + j * .26, .42 + j * .26, 0xa9a59b, .024) })
  })
  e.en(-.05, (m) => { for (const [y0, y1] of [[4.35, 5.6], [6.95, 8.1]]) for (const [a, b] of [[2.75, 4.05], [4.45, 5.75]]) { m.pano(a - .08, b + .08, y0 - .08, y1 + .08, 0xb5b2ab, .012); m.ventana(a, b, y0, y1, 0x4a4c4c, { tile: 'cortina', hojas: 1 }) } })
  e.en(.2, (m) => { m.pano(2.6, 6.4, 10.2, 11.2, 0x4a4c4c, .012, 'cristal'); for (let i = 0; i <= 4; i++) m.caja(2.55 + i * .95, 2.65 + i * .95, 10.15, 11.25, 0, .16, blanco) })
  // Torre acristalada.
  e.caja(6.8, L + va, 0, 8.8, -fondo, va, 0xd9d7d0)
  e.en(va, (m) => {
    for (const [a, b] of [[7.2, 9.95], [10.55, 12.85]]) {
      m.pano(a, b, .55, 8.7, vidrio, .012, 'cristal'); m.reticula(a, b, .55, 7.5, 2, [1.7, 2.9, 3.35, 5.4], marcoV, .03, .09); m.caja(a, b, 7.5, 7.75, 0, .3, 0xd9d7d0); m.reticula(a, b, 7.75, 8.7, 4, [], 0x4a4c4c, .03, .06)
      m.pano(a + .1, (a + b) / 2 - .06, 1.78, 2.82, 0xcfae78, .02); m.pano((a + b) / 2 + .06, b - .1, 1.78, 2.82, 0xc9a670, .02)
    }
    m.pano(6.8, L, .02, .55, 0x9a9890, .014, 'cemento')
  })
  for (const [a, b] of [[6.8, 7.2], [9.95, 10.55], [12.85, 13.55]]) { e.caja(a, b, 0, 8.75, va, .06, 0xe3e1da); e.fino(() => e.pano((a + b) / 2 - .02, (a + b) / 2 + .02, .2, 8.7, 0xb0aea7, .07)) }
  // Volumen ciego y su chaflán de esquina.
  const vuelo = (y0, y1, v, c) => { e.caja(6.8, L, y0, y1, -fondo, v, c); doble(e, [L, y0, v], [L + v, y0, 0], [L + v, y1, 0], [L, y1, v], tinte(c, .97)); for (const y of [y0 - .004, y1 + .004]) doble(e, [L, y, v], [L + v, y, 0], [L, y, 0], [L, y, 0], y < y1 ? sombraB : c) }
  vuelo(8.75, 15.6, vuela, blanco); vuelo(15.6, 16.2, .2, blanco); vuelo(16.2, 16.4, .32, 0xf4f3ef); e.caja(6.8, L, 14.1, 14.3, vuela - .2, vuela + .1, tinte(blanco, .95))
  doble(e, [6.8, 8.74, va], [L, 8.74, va], [L, 8.74, vuela], [6.8, 8.74, vuela], sombraB)
  e.izquierda(6.8, 0, vuela, (m) => m.pano(0, vuela, 8.75, 15.6, tinte(blanco, .94), .004))
  // Verja baja delante del vidrio.
  e.caja(6.9, 12.7, 0, .28, .02, .2, 0xa9a69c); e.caja(6.9, 12.7, 1.18, 1.22, .08, .13, 0x2a2c30); e.fino(() => { for (let i = 0; i <= 36; i++) e.caja(6.92 + i * .16, 6.945 + i * .16, .28, 1.3, .09, .12, 0x2a2c30) })
  // Quiosco rojo de golosinas apoyado en el cuerpo de despachos.
  e.caja(3.6, 5.3, .1, 2.15, -.88, -.1, 0xa8322e); e.caja(3.5, 5.4, 2.15, 2.27, -.9, .25, 0x8f2a28); e.en(-.1, (m) => { m.pano(3.75, 5.15, .95, 1.95, 0xffffff, .012, 'abarrotes'); m.caja(3.7, 5.2, .86, .95, 0, .22, 0xc9c2b2) })
  pintadas(e, [[11.6, 12.6, .3, 0x5a5a5c]])
})

// Casa terracota de balcones blancos, por Ayacucho.
const terracotaAyacuchoPlaM = medido(0, 13.6, (e) => {
  const terra = 0xc0603f, blanco = 0xf0ebe2, pardo = 0x5a3a32, H = 7.65, L = 13.6
  e.trama(0, L, .04, 7, terra, 'estuco', 1.6, 1.6, .008); e.pano(0, L, .04, .72, 0x9c9a94, .02, 'cemento')
  e.caja(-.1, L, 3.42, 3.56, 0, .1, blanco); e.caja(-.15, L, 6.85, 7, 0, .16, blanco); e.pano(0, L, 7, 7.2, tinte(terra, .92), .014); e.caja(-.3, L, 7.2, 7.42, 0, .32, blanco); e.caja(-.45, L, 7.42, H, -.2, .46, tinte(blanco, .97))
  e.fino(() => { for (let s = .5; s < L; s += 1.15) e.caja(s - .07, s + .07, 6.98, 7.22, .02, .28, blanco) })
  e.caja(.6, L, H, 8.35, -6, -.55, 0x5f5a55); e.fino(() => { for (let s = .7; s < L; s += .8) e.caja(s, s + .1, H, 8.35, -.55, -.42, 0x7d4a3c) })
  e.cara([[-.4, 8.42, .42], [L, 8.42, .42], [L, 8.95, -3.4], [3.4, 8.95, -3.4]], 0x7f8a8c); e.cara([[L, 8.42, -7], [3.4, 8.42, -7], [3.4, 8.95, -3.4], [L, 8.95, -3.4]], 0x76807f); e.caja(-.4, L, 8.3, 8.42, .3, .42, 0x8a4a3a)
  e.derecha(L, 7, .42, (m) => m.cara([[0, 8.38, 0], [7.4, 8.38, 0], [3.82, 8.95, 0], [3.82, 8.95, 0]], 0x9a8f86))
  for (const s of [.25, 4.2, 8.3, 12.6]) { e.caja(s - .16, s + .16, H, H + .22, -.1, .22, blanco); e.g.round(e.X(s), H + .22, H + .5, .06, .08, blanco, .2, 8); e.g.round(e.X(s), H + .5, H + .66, .06, .2, blanco, .06, 8) }
  for (const c of [3.2, 7.6, 11.6]) {
    e.pano(c - .72, c + .72, 3.62, 5.75, blanco, .012); e.arco(c - .5, c + .5, 3.72, 5.55, { arranque: 5.32, rim: .16, marco: blanco, reja: null, tile: 'cristal' })
    e.fino(() => { for (const y of [4.35, 5.28]) e.pano(c - .5, c + .5, y - .03, y + .03, pardo, .1); for (const s of [c - .47, c, c + .47]) e.pano(s - .035, s + .035, 3.75, 5.45, pardo, .1); e.g.panel(e.X(c), 4.8, .1, .95, .03, pardo) })
    e.caja(c - .85, c + .85, 3.42, 3.62, 0, .6, blanco); e.baranda(c - .8, c + .8, 3.62, .54, .82, 0xf3efe8, true); e.fino(() => { for (const s of [c - .8, c + .8]) for (const y of [3.7, 4.04, 4.4]) e.caja(s - .02, s + .02, y, y + .04, 0, .54, 0xf3efe8); for (let k = 0; k < 5; k++) e.g.ring(e.X(c - .62 + k * .31), 4, .57, .13, .2, .025, 0xf3efe8, 10) })
    e.base(() => e.caja(c - .8, c + .8, 3.62, 4.44, .52, .56, 0xd9d3c8))
  }
  // Fotocopias y puerta de dos hojas, ambas con montante de arco.
  e.pano(7.55, 9.2, .06, 2.78, 0xe3ddd2, .014); e.arco(7.72, 9.02, .12, 2.75, { arranque: 2.42, rim: .12, marco: 0xe3ddd2, reja: null, tile: 'oficina' }); e.pano(7.78, 8.96, .12, 2.4, 0x3d3a2c, .06); e.pano(7.82, 8.9, .12, .55, 0x6d4a34, .064); e.caja(7.7, 9.05, 2.36, 2.44, .02, .12, 0x4a211e)
  e.caja(7.62, 7.9, .3, 1.75, .06, .12, 0xb02c50); e.vertical('FOTOCOPIAS', 7.76, .34, 1.72, .12, cal, .126)
  e.pano(11.62, 13.3, .06, 2.78, 0xe3ddd2, .014); e.arco(11.78, 13.12, .12, 2.75, { arranque: 2.42, rim: .12, marco: 0xe3ddd2, reja: null, tile: 'cristal' }); e.vano('porton', 11.78, 13.12, .12, 2.38, 0x5f2b27, { hojas: 2 })
  e.tubo(5.95, .7, 7, 0xa04a34, .16); e.tubo(.32, .7, 7, 0xa04a34, .16); e.fino(() => { e.linea(0, 3.2, 6, 3.02, .05, 0x3a2f2a, .05); e.linea(6, 3.02, L, 3.24, .05, 0x3a2f2a, .05); e.linea(3.4, 6.7, L, 6.4, .03, 0x3a2f2a, .3) })
  pintadas(e, [[.7, 2.2, 1.25, 0x4a3b34], [2.6, 4.2, 1.1, 0x4a3b34], [9.7, 11.1, 1.35, 0x4a3b34]])
})

// Casa roja de la farmacia, de un piso, por Cochabamba.
const farmaciaClaraPlaM = medido(0, 21.7, (e) => {
  const rojo = 0xb5574c, crema = 0xd9cfb4, piedra = 0xb9b2a0, H = 4.75, L = 21.7
  e.trama(0, L, .04, H, rojo, 'estuco', 1.8, 1.8, .008); e.caja(-.1, L, 4.02, 4.18, 0, .12, crema); e.caja(-.1, L, H, H + .14, -.2, .1, crema); e.zocalo(.85, piedra, 'sillar')
  // Farmacia junto a la esquina.
  e.pano(1.1, 3.25, .06, 2.62, tinte(rojo, .8), .012); e.pano(1.25, 3.1, .12, 2.5, 0x2f2a28, .018); e.pano(1.55, 2.95, .35, 2.2, 0xffffff, .024, 'abarrotes'); e.tijera(1.25, 1.65, 2.48, 0x6b3a33); e.tijera(2.75, 3.1, 2.48, 0x6b3a33); e.caja(1.1, 3.25, 0, .2, 0, .25, 0xa39b8c)
  e.rotulo(.95, 3.85, 3.02, 3.9, 0x2f7a4a, [['FARMACIA', .3, 0xc44a3a, .18], ['SANTA CLARA', .24, 0xc44a3a, -.18]], .1); e.pano(1.75, 2.6, 2.66, 2.95, 0xc9c4b8, .03)
  e.rotulo(4.35, 5, 2.1, 2.45, 0x3a7fb0, [['COCHABAMBA', .08, cal]], .03)
  // Persiana, tienda larga y reja.
  e.pano(8.75, 11, .06, 2.72, crema, .014); e.persiana(9.35, 10.85, 2.55, 0x8f8f8a); e.pano(11.35, 11.75, .3, .95, 0x4a4f48, .03)
  e.pano(12.75, 14.45, .06, 2.75, crema, .014); e.pano(12.9, 14.3, .12, 2.6, 0x2a2622, .02); e.pano(13.1, 14, .4, 2.3, 0xffffff, .026, 'abarrotes'); e.tijera(12.9, 13.2, 2.58, 0x5e332c); e.tijera(13.85, 14.3, 2.58, 0x5e332c); e.caja(13.0, 13.55, .1, .75, .05, .4, 0xb08a5c)
  e.pano(15.55, 17.2, .06, 2.72, tinte(rojo, .8), .012); e.pano(15.65, 17.1, .12, 2.6, 0x2a2622, .02); e.pano(15.85, 16.9, .4, 2.3, 0xffffff, .026, 'ropa'); e.tijera(15.65, 17.1, 2.58, 0x5e332c); e.puerta(19.1, 20.1, 2.35, 0x5c2a28, { marco: 0x4a211e })
  e.banderola(11.9, 3.05, 4.3, .15, 1.15, 0x5a4038, []); e.banderola(7.8, 2.6, 5, .1, .46, 0xc9cbc9, [['FARMACIA', .24, 0xc4302f]], { vertical: true })
  e.tubo(18, .1, 4.6, 0x6b3a33, .12); e.fino(() => { e.linea(.2, 3.98, 9, 3.86, .04, 0x3a2624, .06); e.linea(9, 3.86, L, 3.98, .04, 0x3a2624, .06); desconchado(e, 6.2, 8.4, .9, 2, [0x8c5a4c, 0xa8685a], 8) })
  pintadas(e, [[3.5, 3.95, 1.2, 0x4a8a7a], [5.4, 7.6, 1.55, 0x5a2f2c], [11.3, 12.5, 1.3, 0xd9b0a8], [14.6, 15.4, 1.35, 0xd9b0a8]])
})

// Casa blanca y verde agua de galería volada, por Cochabamba.
const galeriaCochabambaPlaM = medido(0, 14, (e) => {
  const blanco = 0xe6eee8, verde = 0x4a9a8c, vuelo = .7, H = 6.05, L = 14, q = 9.3
  e.pano(0, L, 2.4, H, 0xdfe9d6, .01); e.caja(0, L + .12, H, H + .12, -.2, .14, 0xd6ddd4); e.caja(0, L + .16, 5.2, 5.38, 0, .16, verde)
  // Pretil más alto y baranda de tubo sobre la esquina.
  e.caja(q, L, H, 6.95, -5, .02, blanco); e.caja(q - .05, L + .1, 6.95, 7.06, -5, .1, 0xd6ddd4); e.pano(q, q + .28, H, 6.95, verde, .03); e.pano(L - .3, L, H, 6.95, verde, .03); e.caja(q, L, 6.5, 6.6, 0, .06, verde)
  e.fino(() => { for (const y of [7.45, 7.85]) e.caja(q + 1, L - .2, y, y + .04, -.35, -.31, 0xdfe3e0); for (let s = q + 1; s < L; s += .95) e.caja(s - .02, s + .02, 7.06, 7.87, -.35, -.31, 0xdfe3e0) })
  // Galería corrida hasta la esquina, con la vuelta de La Plata.
  e.caja(0, L + vuelo, 2.55, 3.42, 0, vuelo, blanco); e.caja(0, L + vuelo + .04, 2.98, 3.08, 0, vuelo + .03, verde); e.caja(0, L + vuelo, 4.95, 5.18, 0, vuelo + .08, blanco); e.caja(0, L + vuelo, 5.18, 5.3, 0, vuelo + .16, verde); e.caja(.05, L + vuelo - .05, 3.42, 4.95, 0, vuelo - .06, 0xc9d6d3)
  e.en(vuelo - .05, (m) => { m.pano(.1, L + .6, 3.44, 4.95, 0xffffff, .004, 'visillo'); m.reticula(.1, L + .6, 3.44, 4.92, 23, [4.55], miel, .012, .1) }); for (const s of [.1, 3.1, 6.2, q, L + .5]) e.caja(s - .07, s + .07, 2.55, 5.2, vuelo - .05, vuelo + .06, s === q || s > L ? verde : blanco)
  e.izquierda(.05, 0, vuelo, (m) => m.pano(0, vuelo, 3.44, 4.95, 0xd9c49a, .012, 'visillo'))
  // Bajos de azulejo blanco: electrodomésticos, fotocopias y la reja.
  e.pano(0, L, .04, 2.5, 0xdfe3e1, .012, 'cemento'); e.zocalo(.55, 0xa9a89e, 'mamposteria', q, L)
  e.pano(.6, 1.75, .1, 2.35, 0xc08a48, .02); e.puerta(.7, 1.65, 2.25, 0xc08a48, { marco: 0x8d6433, paneles: 0xa87539 })
  e.pano(2.3, 7.6, .1, 2.4, 0x2f2c2a, .018); for (const [a, b, t] of [[2.4, 4, 'celulares'], [4.15, 5.7, 'oficina'], [5.85, 7.5, 'abarrotes']]) e.pano(a, b, .25, 2.2, 0xffffff, .026, t); for (const [s, y] of [[2.7, 1.45], [3.45, 1.1], [6.9, .85]]) e.caja(s, s + .55, .1, y, .05, .5, 0xe3e6e6)
  e.pano(8.1, 9, .1, 2.3, 0x2c2a28, .02); e.pano(8.2, 8.9, .3, 2.1, 0xffffff, .026, 'abarrotes'); e.ventana(9.8, 11.2, 1.05, 2.2, 0x35393a, { tile: 'cristal', reja: 0x2f3334 })
  e.pano(11.7, 13.3, .1, 2.35, 0x2c2a28, .02); e.pano(11.85, 13.15, .3, 2.15, 0xffffff, .026, 'celulares'); e.tijera(11.7, 12.1, 2.33, 0x4a4a48); e.caja(13.35, 13.65, .1, 1.7, .05, .3, 0xe9ecec)
  e.banderola(3.2, 3.5, 5.6, .75, 2.3, 0x6f9a6c, [['LAPTOPS', .36, 0x2f6a45, .55], ['CHARLIE', .34, 0x2f6a45, -.45], ['DELL ACER VAIO', .14, 0xd9e6d0, -.8]])
  desconchado(e, .1, .6, .6, 2.4, [0xa98c72, 0xbba48a], 8)
})

// Un arco de la casa ocre contigua: dovelas de piedra, jambas blancas y muro
// con juntas a listones.
const arcoOcrePlaM = medido(0, 5, (e) => {
  const ocre = 0xd8bd80, piedra = 0x8f8a7e, H = 5.55
  e.trama(0, 5, .04, H, ocre, 'estuco', 1.8, 1.8, .008); e.fino(() => { for (let j = 0; j < 9; j++) e.pano(0, 5, 2.05 + j * .4, 2.075 + j * .4, 0xa88f58, .013) })
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .5, color: 0x8a3a34, fascia: [.22, granate], fondo: 7 }, H)
  e.pano(0, 5, 1.05, 1.85, 0xdcd8cc, .014); desconchado(e, .1, 4.9, 1, 2.2, [0xcfc3a0, 0xe6e0cc, 0xb8a272], 12, .016); e.zocalo(1.05, piedra, 'mamposteria')
  e.pano(1.55, 3.45, .06, 2.62, 0xe6e4da, .02); e.arco(1.85, 3.15, .12, 3.4, { arranque: 2.68, rim: .34, marco: piedra, reja: hierro, tile: 'cristal' }); e.vano('porton', 1.85, 3.15, .12, 2.62, 0x6b2f2c, { hojas: 2 }); e.caja(1.7, 3.3, 0, .18, 0, .28, 0xa39c90)
  e.vertical('REVLON', 3.32, 1.35, 2.5, .13, 0xb5454a, .03); e.pano(4.3, 4.6, 3.3, 4.1, 0x4a4a46, .04); pintadas(e, [[.3, 1.3, 1.3, 0x7a9aa8], [3.7, 4.8, 1.3, 0x5a4a44]])
})

// Bazar de puertas azules y casa crema de cornisa de ladrillo, por Junín.
const entelJuninPlaM = medido(0, 14.2, (e) => {
  const crema = 0xd6c9ab, azul = 0x2a4fa0, ladrillo = 0xa87a5c, pardo = 0x4f2a22, H = 5.45, L = 14.2
  e.trama(0, L, .04, 4.5, crema, 'estuco', 2, 2, .008); e.trama(0, L, .04, .85, 0xaaa293, 'cemento', 1.1, .85, .016); e.pano(0, 3.9, .04, .8, azul, .02)
  e.caja(-.15, L, 4.42, 4.56, 0, .18, 0xc9a890); e.trama(0, L, 4.56, 4.95, ladrillo, 'cemento', 2, 1, .014); e.caja(-.28, L, 4.95, 5.08, 0, .3, 0xb58a70); e.trama(0, L, 5.08, H, ladrillo, 'cemento', 2, 1, .014); e.caja(-.1, L, H - .02, H + .1, -.2, .12, 0x9a7058)
  e.fino(() => { for (const s of [.6, 3.4, 7.2, 9.8, 12.6]) for (const [y, w] of [[5.1, .3], [5.2, .16], [5.32, .3]]) e.caja(s - w / 2, s + w / 2, y, y + .09, .01, .07, 0xc4ab8c) })
  // Tienda de la esquina: persiana azul de anuncios bajo doble rótulo.
  e.pano(.25, 3.75, .1, 4.25, 0xe9e6dc, .02); e.pano(.3, .75, .85, 2.75, 0xd9b03a, .026); e.pano(3.5, 3.75, .1, 4, 0xd9b03a, .026); e.pano(.8, 3.5, .15, 2.75, 0x2a3f9a, .026); e.fino(() => { for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) e.pano(.85 + i * .67, 1.46 + i * .67, .2 + j * .42, .56 + j * .42, (i + j) % 2 ? 0x24357f : 0x34509f, .03) }); e.pano(.95, 1.5, 1.35, 2.5, 0xe6d9d4, .034)
  const bazar = (a, b, y0, y1) => { const r = (y1 - y0) * .42, m = (y0 + y1) / 2; e.rotulo(a, b, y0, y1, 0x5ab0cf, [['BAZAR NIVEA', (y1 - y0) * .42, 0xc4302f, .06]], .09); for (const s of [a + r * 1.15, b - r * 1.15]) { ovalo(e, s, m, r, r, 0x22357f, .15, 20); e.texto('NIVEA', s - r * .8, s + r * .8, m, r * .5, cal, .157) } }
  bazar(.35, 3.7, 3.35, 4.2); bazar(.75, 3.7, 2.72, 3.25)
  // Segunda tienda, con las hojas azules abiertas.
  e.pano(4.5, 7.6, .85, 3.35, 0xe3dcc8, .02); e.pano(5.25, 6.95, .1, 2.9, 0x2b2624, .026); e.pano(5.85, 6.9, .3, 2.7, 0xffffff, .032, 'abarrotes'); e.pano(5.3, 5.8, .15, 2.8, 0x2f4f8a, .04); e.fino(() => { for (const y of [.3, 1.1, 1.9]) e.pano(5.36, 5.74, y, y + .62, 0x27406f, .044); for (const [s, y, c] of [[6.75, 2.2, 0x2a4aa0], [6.7, 1.85, 0x3a5ab0], [6.78, 1.5, 0x2a4aa0]]) ovalo(e, s, y, .15, .15, c, .06, 12); for (const [s, y] of [[4.7, 2.4], [4.72, 1.7], [7.05, 2.45], [7.1, 1.75]]) e.pano(s, s + .42, y, y + .5, [0x2f5f9a, 0x7aa8b8][y > 2 ? 0 : 1], .03) })
  e.caja(5.15, 7.05, 0, .22, 0, .3, 0x8f887c); bazar(4.9, 7.2, 2.95, 3.65); e.base(() => ovalo(e, 4.2, 3.6, .5, .36, 0x22406f, .03, 18)); e.fino(() => { ovalo(e, 4.2, 3.6, .5, .36, 0x22406f, .03, 18); e.pano(3.95, 4.45, 2.6, 2.95, 0x3a6f9a, .03) })
  // Zaguán de cuarterones y ventana de cuadros con antepecho de balaustres.
  e.puerta(8.4, 9.5, 2.62, pardo, { marco: 0x3a1f1a, hojas: 2, paneles: 0x5f362b }); e.caja(8.35, 9.55, 0, .2, 0, .3, 0x8f887c)
  e.pano(10.7, 12.3, .75, 2.72, 0xc4b594, .012); e.ventana(10.85, 11.95, 1.55, 2.62, pardo, { tile: 'visillo', hojas: 2, cuadros: 3 }); e.pano(10.85, 11.95, .82, 1.5, 0x3a1f1a, .03); e.fino(() => { for (let i = 0; i < 9; i++) e.caja(10.9 + i * .12, 10.95 + i * .12, .84, 1.48, .04, .09, 0x5f362b) })
  desconchado(e, 7.7, 14, .9, 4, [0xc4b594, 0xe0d6bc, 0xb09a78], 26, .012); e.fino(() => { e.linea(0, 4.3, L, 4.22, .05, 0x2f2c2a, .06); e.pano(13, 13.25, 3.7, 4.2, 0x4a4640, .05); e.linea(13.1, 3.7, 13.05, 3, .03, 0x3a3632, .04) })
  pintadas(e, [[4.55, 5.1, 1.1, 0x7a7468], [7.6, 8.3, 1.45, 0x5a4038], [9.6, 10.5, 1.35, 0x6a665c], [12.3, 13.9, 1.5, 0x4a4640]])
})

// Vuelta de la casa de miradores hacia Caro: una ventana enrejada por planta
// sobre un bajo de bloque con juntas blancas. El volumen lo levanta la cara de
// La Plata.
const miradoresCaroPlaM = medido(0, 3.25, (e) => {
  const blanco = 0xe3ebe6, bloque = 0x7d766b, junta = 0xe9e6dc, reborde = 0xd2d0c2, H = 9.35
  e.caja(0, 3.25, 0, H, -.6, 0, blanco); e.pano(0, 3.25, 2.86, H, blanco, .024); e.en(.012, (m) => m.zocalo(2.85, bloque, 'baldosa', 0, 3.25, junta)); e.caja(-.4, 3.35, 2.86, 3.12, 0, .45, reborde); e.caja(-.4, 3.3, 7.95, 8.95, 0, .42, blanco); e.caja(-.45, 3.35, 8.95, H + .12, -.2, .5, 0xcfc4ae)
  e.cara([[-.5, H + .12, .62], [3.35, H + .12, .62], [3.35, H + .5, .05], [0, H + .5, .05]], 0xb5684a); desconchado(e, .2, 3.2, 7.2, 8.9, [0xb89a80, 0xcfc3ae], 10, .43)
  for (const y of [3.95, 6.55]) { e.ventana(.85, 2.6, y, y + 1.15, 0x9aa39c, { tile: 'cristal', hojas: 3, reja: 0xe9ebe6 }); e.caja(.72, 2.72, y - .12, y, 0, .16, reborde) }
  e.pano(.95, 2.3, 1.1, 2.42, 0x2f2c28, .05); e.vano('tijera', .95, 2.3, 1.1, 2.42, 0xc9a83a); e.caja(.85, 2.4, 1, 1.1, 0, .12, 0x9a948a)
  e.banderola(.12, 4.1, 5.6, .3, 1.4, 0x3f5a5c, [['Mappin', .4, 0xd8453a, .42], ['Sport', .28, 0xd8453a, .08], ['BORDADOS', .15, 0xf1ede0, -.24], ['COMPUTARIZADOS', .12, 0xf1ede0, -.42]])
})

export const fachadasPlataEsquinas = {
  justiciaAyacuchoPlaM, terracotaAyacuchoPlaM, farmaciaClaraPlaM, galeriaCochabambaPlaM, arcoOcrePlaM, entelJuninPlaM, miradoresCaroPlaM,
}
