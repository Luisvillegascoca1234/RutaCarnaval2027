import { estirado } from './alzadoEstirado'
import { hierro, medido, sombra, tinte } from './piezasAyacuchoMercado'

// Acera sur de Ayacucho entre Presidente Montes y Washington, frente al
// Mercado Fermín López. Abscisas desde la esquina este, la de Montes.
const verdeNov = 0x3d7a5f, granateLaja = 0xa9787a, laton = 0xcfd2cf

// Galería Mil Novedades: esquina de vidrio menta, aletas verdes y un marco
// de arco que sobresale del pretil.
// Se dibujó con la escala del alzado rectificado; medida desde tomas lejanas,
// la losa está a 3,05 m y el pretil a 9. Rige también en Montes.
export const nivelesNovedades = [[0, 0], [3.2, 3.05], [11.4, 9]]
const novedadesAyaM = medido(-8.3, 14.8, (e) => {
  const muro = 0xe8f0eb, menta = 0x4ca896
  // Pretiles escalonados con albardilla verde.
  const pretil = (a, b, ya, yb) => {
    e.cara([[a, 11.3, .02], [b, 11.3, .02], [b, yb, .02], [a, ya, .02]], muro)
    e.cara([[b, 11.3, -.25], [a, 11.3, -.25], [a, ya, -.25], [b, yb, -.25]], tinte(muro, .9))
    e.cara([[a, ya, .1], [b, yb, .1], [b, yb + .14, .1], [a, ya + .14, .1]], verdeNov)
    e.cara([[a, ya + .14, .1], [b, yb + .14, .1], [b, yb + .14, -.3], [a, ya + .14, -.3]], tinte(verdeNov, 1.1))
    e.cara([[b, yb, -.3], [a, ya, -.3], [a, ya + .14, -.3], [b, yb + .14, -.3]], tinte(verdeNov, .85))
  }
  pretil(-8.3, -6.95, 11.4, 11.4); pretil(-6.8, -4.1, 12.5, 12.5); pretil(-3.9, -1.2, 11.9, 11.9); pretil(-1.2, .2, 11.9, 12.5)
  pretil(5.85, 7.8, 12.2, 12.2); pretil(7.8, 9, 12.2, 11.3); pretil(9, 14.8, 11.35, 11.35)
  // Esquina acristalada.
  e.pano(-8.3, -7.05, 3.2, 10.9, menta, .02, 'cristal')
  e.reticula(-8.25, -7.05, 3.2, 10.9, 2, [4.4, 5.6, 6.8, 8, 9.2], 0x2f6d58, .035, .06)
  for (const s of [-7.02, -4.1]) e.caja(s, s + .24, 0, 13.1, 0, .42, verdeNov)
  e.caja(-6.8, -4.1, 3.2, 12.4, 0, .14, muro)
  // Vanos de las dos plantas con antepecho y dintel verdes.
  const vanos = [[-6.7, -4.3, .16, 5], [-3.7, -1.35, .02, 2], [-.8, .15, .02, 1], [.95, 2.95, .02, 2], [3.2, 5.3, .02, 2], [6, 7.95, .02, 2], [8.75, 10.95, .02, 2], [11.3, 12.25, .02, 1], [12.9, 14.7, .02, 2]]
  for (const [y0, y1] of [[4.35, 6.55], [7.85, 9.85]]) vanos.forEach(([a, b, d, n], i) => {
    e.ventana(a, b, y0, y1, 0x5c6b62, { tile: i === 2 || (y0 < 5 && i === 6) ? 'telas' : ['cortina', 'visillo', 'cristal'][(i + (y0 > 7)) % 3], hojas: n, d: d + .02 })
  })
  for (const y of [4.12, 7.6]) { e.caja(-6.8, .2, y - .08, y + .1, 0, .24, verdeNov); e.caja(.75, 14.8, y - .08, y + .1, 0, .14, verdeNov) }
  e.caja(-6.8, 14.8, 2.95, 3.2, 0, .16, verdeNov); e.caja(-6.8, -4.1, 3.2, 3.75, 0, .4, verdeNov)
  // Papeles que tapan parte de las vidrieras.
  e.pano(-3.5, -1.9, 4.7, 6.2, 0xcdb48e, .1); e.pano(6.1, 7.8, 4.5, 6.3, 0xd9c8b0, .1); e.pano(13.1, 14.6, 8.1, 9.5, 0xecece6, .1)
  e.texto('ABOGADO', 3.4, 5.1, 5.85, .3, 0xf4f4ef, .14)
  e.pano(11.3, 12.25, 4.4, 5.05, 0x24262a, .12); e.texto('FUERTES', 11.3, 12.25, 4.72, .16, 0xf0efe9, .135); e.texto('CIMIENTOS', 11.3, 12.25, 4.53, .16, 0xf0efe9, .135); e.pano(11.65, 11.9, 4.82, 5.02, 0xd9542f, .13)
  // Marco de arco exento por encima del pretil.
  const f = .42, a0 = .78, b0 = 5.4, cx = (a0 + b0) / 2, rx = (b0 - a0) / 2, alto = 14.9, p = (i) => { const t = Math.PI * (1 - i / 16); return [cx + Math.cos(t) * rx, 11.1 + Math.sin(t) * 2.3] }
  e.caja(.2, a0, 0, alto, -.3, f, muro); e.caja(b0, 5.85, 0, alto, -.3, f, muro)
  e.caja(a0 - .1, a0 + .02, 0, 11.1, .05, f + .02, verdeNov); e.caja(b0 - .02, b0 + .1, 0, 11.1, .05, f + .02, verdeNov)
  for (let i = 0; i < 16; i++) {
    const [s, y] = p(i), [t, z] = p(i + 1)
    e.cara([[s, y, f], [t, z, f], [t, alto, f], [s, alto, f]], muro)
    e.cara([[t, z, -.3], [s, y, -.3], [s, alto, -.3], [t, alto, -.3]], tinte(muro, .88))
    e.cara([[s, y, -.3], [t, z, -.3], [t, z, f], [s, y, f]], verdeNov)
  }
  e.caja(.2, 5.85, alto, alto + .12, -.34, f + .05, verdeNov)
  // Tiendas y pasaje de la galería.
  e.pano(-8.3, 14.8, 0, 2.95, 0xcfdcd3, .012)
  e.tienda(-8.2, -7.1, 2.7, hierro, 'celulares')
  e.tienda(-6.7, -4.4, 2.8, 0x4c5b54, 'celulares'); e.tienda(-3.7, -1.5, 2.8, 0x4c5b54, 'ropa'); e.persiana(-1.1, .1, 2.8, 0x9aa3a2)
  e.pano(.8, 5.4, 0, 2.9, sombra, .014); e.vano('tienda', 1.4, 4.6, .1, 2.6, hierro, { tile: 'ropa' }); e.tijera(.85, 5.35, 2.65, 0xe8e8e3)
  e.tienda(6, 8, 2.5, 0x6b3f33, 'zapatos'); e.tienda(8.5, 10.8, 2.5, 0x6b3f33, 'abarrotes'); e.tienda(11.2, 12.4, 2.6, 0x4c5b54, 'zapatos'); e.tienda(13, 14.6, 2.6, 0x4c5b54, 'ropa')
  for (const s of [10.9, 12.55, 14.65]) e.caja(s - .12, s + .12, 0, 2.95, 0, .1, verdeNov)
  e.toldo(5.9, 8.4, 3.2, 0xe08a62, 1.35); e.toldo(8.4, 10.9, 3.2, 0xd9784f, 1.35)
  e.medidor(5.62, 1.8, .5)
  e.banderola(1.75, 6.3, 13.4, .62, 1.75, 0xe9dcc0, [['MIL NOVEDADES', .42, 0xb0302b]], { vertical: true, marco: 0x5b4c43, grueso: .3 })
})

// Galería Comercial Hidalgo: muro cortina plegado de veinte metros.
const hidalgoAyaM = medido(14.8, 22.7, (e) => {
  const pliegues = [[14.85, .32], [17.1, 1.15], [19.3, .4], [21.3, 1.1], [22.65, .32]], tonos = [0x8fb3b4, 0x86abaf, 0x9ab9ba, 0x7ea3a9, 0x93b4b8, 0xa4c0c0]
  e.caja(14.8, 22.7, 4.2, 20, 0, .3, 0xb9c9c6); e.caja(14.8, 22.7, 19.8, 20.35, -.4, .5, 0xc9d3d0)
  for (let i = 0; i < 4; i++) {
    const [a, da] = pliegues[i], [b, db] = pliegues[i + 1]
    e.pliegue(a, da, b, db, (m) => {
      const n = 2, filas = 11, alto = (19.8 - 5.3) / filas
      m.pano(a, b, 4.2, 5.3, 0x2c4665, 0)
      for (let j = 0; j < filas; j++) for (let k = 0; k < n; k++) m.pano(a + (b - a) * k / n, a + (b - a) * (k + 1) / n, 5.3 + j * alto, 5.3 + (j + 1) * alto, tinte(tonos[(j * 5 + k * 3 + i * 2) % 6], i % 2 ? .9 : 1), 0)
      m.fino(() => m.reticula(a, b, 5.3, 19.8, n, Array.from({ length: filas - 1 }, (_, j) => 5.3 + (j + 1) * alto), 0x4a7f82, .02, .035))
    })
    e.cara([[a, 4.2, .3], [b, 4.2, .3], [b, 4.2, db], [a, 4.2, da]], 0x6d7472); e.cara([[a, 19.8, da], [b, 19.8, db], [b, 19.8, .3], [a, 19.8, .3]], 0x6d7472)
  }
  // Hojas basculantes abiertas.
  for (const [s, y] of [[20.6, 7.4], [16, 7.6]]) e.pano(s - .5, s + .5, y, y + .7, 0x3b5355, 1.0)
  // Medianera oeste, con las bandas grises que la recorren.
  e.derecha(22.7, 7.4, 0, (m) => {
    m.pano(0, 7.4, 6.4, 20, 0xdcc6c0, .02)
    for (const y of [9.4, 13, 16.6]) { m.pano(1.2, 6.4, y, y + .3, 0xa89c98, .03); m.pano(1.2, 1.5, y - 2, y, 0xa89c98, .03); m.pano(1.5, 2.6, y - 2, y - 1.72, 0xa89c98, .03) }
  })
  e.pano(14.8, 22.7, 0, 4.2, 0x8f8b80, .012)
  for (const [a, b] of [[14.8, 15.4], [17.25, 17.65], [21.8, 22.7]]) { e.caja(a, b, 0, 4.2, 0, .16, 0xb3ab9a); e.trama(a, b, .04, 4.2, 0xc4bba8, 'piedra', 1.8, 1.2, .172) }
  e.caja(15.4, 21.8, 3.35, 3.65, 0, .2, 0x55524c)
  e.vano('tienda', 15.5, 17.15, .1, 3.3, 0xaeb0aa, { tile: 'zapatos' })
  e.pano(17.7, 21.75, .05, 3.35, 0x24211f, .02); e.pano(17.8, 19.5, .2, 3.2, 0xffffff, .03, 'zapatos')
  for (let i = 0; i < 9; i++) e.pano(19.6 + i * .06, 21.6, .1 + i * .24, .3 + i * .24, i % 2 ? 0xc9c1b0 : 0x9f9788, .03 + i * .002)
  e.tubo(19.55, .1, 3.35, laton, .1)
  e.banderola(15.05, 6.6, 12.4, 1.1, 2.15, 0x1f1d1e, [['HIDALGO', .5, 0xe0592a]], { vertical: true, marco: 0x55504a, grueso: .26 })
})

// Marshel: tienda de máquinas de coser con rótulo negro y bandera.
const marshelAyaM = medido(22.7, 30.7, (e) => {
  const blanco = 0xf0f0eb
  e.caja(22.7, 30.7, 6.15, 6.5, -.2, .55, blanco); e.caja(22.7, 30.7, 5.98, 6.15, 0, .3, tinte(blanco, .93))
  for (const s of [22.75, 26.75, 30.3]) e.caja(s, s + .35, 3.6, 6, 0, .1, blanco)
  for (const [a, b] of [[23.7, 26.4], [27.6, 30.15]]) { e.ventana(a, b, 4.35, 5.72, 0x5a5048, { tile: 'cortina', hojas: 3 }); e.caja(a - .12, b + .12, 4.12, 4.26, 0, .24, blanco) }
  e.trama(22.7, 30.7, .04, 2.5, 0xd5d3cb, 'azulejos', 2.6, 1.9)
  for (const s of [23.3, 25.5, 27.5]) e.pano(s - .015, s + .015, 2.6, 4, 0xc5c5be, .016)
  e.pano(23.6, 25.15, .1, 2.45, 0x5b564c, .02); e.fino(() => { for (let i = 0; i <= 12; i++) e.pano(23.65 + i * .12, 23.72 + i * .12, .12, 2.42, 0xe2dcc8, .05); for (const y of [.3, 1.2, 2.3]) e.pano(23.65, 25.15, y, y + .07, 0xe2dcc8, .055) })
  e.tienda(26, 27.6, 2.45, 0xcfd0cb, 'abarrotes'); e.tijera(27.9, 30, 2.45, 0xecece8)
  // Caja negra saliente con el emblema de la máquina de coser.
  e.caja(27.55, 30.2, 2.45, 3.68, 0, .45, 0x202123)
  e.fino(() => {
    const x = e.X(28.87)
    e.g.ring(x, 3.3, .465, .24, .24, .045, 0xe6e6e2, 18)
    e.g.panel(x, 3.18, .466, .28, .05, 0xe6e6e2); e.g.panel(x - .06, 3.38, .466, .24, .06, 0xe6e6e2); e.g.panel(x + .08, 3.28, .466, .06, .18, 0xe6e6e2); e.g.panel(x - .14, 3.31, .466, .035, .12, 0xe6e6e2)
    e.texto('MARSHEL', 27.8, 30, 2.86, .27, 0xdfe0dc, .465); e.texto('SEWING MACHINE STORE', 27.6, 30.15, 2.62, .135, 0xdfe0dc, .465)
    e.g.box(e.X(29.4), 4.2, .55, .04, 1.4, .04, hierro); e.g.flag(e.X(29.4), 4.75, .6, 1.05, .68, [0xc22b32, 0xf2c230, 0x1e7d4b])
  })
})

// Paso con portón azul de Tigo y cubierta de calamina.
const portonAzulAyaM = medido(30.7, 34, (e) => {
  const azul = 0x2a43a4
  e.pano(30.7, 34, 0, 2.9, azul, .012)
  e.vano('tienda', 31, 32.35, .08, 2.35, tinte(azul, .8), { tile: 'zapatos' })
  e.vano('puerta', 32.45, 33.7, .08, 2.4, azul, { hojas: 2 }); e.texto('tigo', 32.6, 33.6, 1.5, .24, 0xeef0f4, .09)
  e.cara([[34, 2.9, .25], [30.7, 2.9, .25], [30.7, 3.7, -3.5], [34, 3.7, -3.5]].reverse(), 0x8a7d6f)
  e.caja(30.7, 34, 2.8, 2.92, 0, .28, 0x6f6458)
})

// Edificio crema de galería alta. Conserva el mural de Pepsi en la medianera.
const cremaPepsiAyaM = medido(34, 43, (e) => {
  const muro = 0xe6dfd0, blanco = 0xf3f2ec, v = .75
  for (const [y0, y1] of [[4, 5.9], [7.5, 9.4]]) for (const [a, b, c] of [[34.2, 36.75, 'cortina'], [38.15, 41, 'visillo']]) {
    e.ventana(a, b, y0, y1, blanco, { tile: y0 > 6 ? 'visillo' : c, hojas: 4 }); e.caja(a - .1, b + .12, y0 - .16, y0 - .03, 0, .18, 0xcfc6b2)
  }
  e.caja(34, 42.8, 10, 13.7, 0, v, muro); e.caja(33.9, 43, 13.62, 13.95, -.3, v + .3, blanco)
  e.pano(34.1, 42.7, 10.7, 13.3, 0xe9f0ee, v + .012, 'visillo'); e.reticula(34.1, 42.7, 10.7, 13.3, 9, [11.25], blanco, v + .03, .08)
  for (const l of ['izquierda', 'derecha']) e[l](l === 'izquierda' ? 34 : 42.8, 0, v, (m) => { m.pano(.05, .7, 10.7, 13.3, 0xd5dedb, .012, 'visillo') })
  e.caja(42.75, 42.95, 0, 13.7, 0, .12, 0xd8d6cf)
  // Medianera este: revoque, ventana roja y el mural vertical.
  e.izquierda(34, 7.2, 0, (m) => {
    m.pano(0, 7.2, 2.9, 13.6, 0xb7aa97, .015)
    m.pano(4.7, 7.1, 3.2, 10.4, 0x2d5f94, .03); m.pano(4.7, 7.1, 9.6, 10.4, 0x3f79b0, .034)
    m.texto('PEPSI', 4.7, 7.1, 6.1, 1.75, 0xf2f3f0, .045, Math.PI / 2)
    m.fino(() => { m.g.ring(m.X(5.9), 9.35, .045, .55, .55, .12, 0xe9ecef, 20) })
    m.ventana(2.2, 3.7, 6.9, 7.9, 0xa8382f, { hojas: 3 })
    m.pano(0, 7.1, 11, 13.1, 0x5e9a80, .02, 'visillo'); m.reticula(0, 7.1, 11, 13.1, 7, [], 0xe9ece6, .035, .07)
  })
  e.trama(34, 43, .04, 3.1, 0xaea99c, 'piedra', 2.3, 1.2)
  e.pano(34, 43, 3.1, 3.4, 0xcfc7b4, .014); e.pano(34.1, 35.4, 3.4, 3.88, 0xd6dfe2, .02); e.texto('entel', 34.25, 35.25, 3.64, .24, 0x8fb0cc)
  e.tienda(34.5, 36, 2.45, hierro, 'abarrotes'); e.vano('tienda', 37, 39, 1.05, 2.35, 0x8e8a7e, { tile: 'gastronomia' })
  e.marquesina(34, 36.1, 2.62, 2.95, .7, 0xe9e8e0, 0xd2d0c6); e.marquesina(36.4, 39.1, 2.62, 2.95, .7, 0xe9e8e0, 0xd2d0c6)
  e.fino(() => { e.texto('ADES', 34.3, 35.8, 2.57, .13, 0x2f6b4b, .72); e.texto('ADES', 36.7, 38.8, 2.57, .13, 0x2f6b4b, .72) })
  e.puerta(40.4, 41.7, 2.6, 0x3a2b27, { marco: 0x2b2220, montante: .35 })
  e.rotulo(33.98, 34.4, 2.45, 2.85, 0x24409a, [['tigo', .14, 0xf4f4f0]], .08)
  // Lona de Entel Público en su mástil, pegada al bordillo de la fachada.
  e.tubo(42.2, 0, 9, 0x8b9092, .5)
  e.banderola(42.2, 4.1, 8.4, .5, 1.95, 0xd0c9ba, [['10', 1.15, 0x7f9fb8, .85], ['entel', .32, 0xc0582c, -.75], ['público', .3, 0x3d5f86, -1.15]], { marco: 0x8b9092, grueso: .06 })
})

// Edificio blanco de ventanas negras, en dos cuerpos de distinta altura.
const blancoNegroAyaM = medido(43, 51.3, (e) => {
  const blanco = 0xf2f2ee, negro = 0x34383a
  e.caja(43, 45.6, 0, 11.4, -6.6, 0, blanco); e.caja(45.6, 51.3, 0, 14.9, -6.6, 0, blanco)
  e.caja(43, 45.6, 11.2, 11.44, -.2, .16, negro); e.caja(45.6, 51.3, 14.7, 14.95, -.2, .2, negro)
  const v = (a, b, y0, y1, n = 3) => { e.ventana(a, b, y0, y1, negro, { tile: 'cortina', hojas: n }); e.caja(a - .12, b + .12, y0 - .2, y0 - .05, 0, .24, negro) }
  v(43.2, 45.3, 4.4, 6.25); v(43.3, 45.4, 7.75, 9.6)
  v(47.1, 50.4, 4.15, 5.95, 4); v(47, 50.5, 7.3, 9.2, 4); v(47.15, 50.6, 10.7, 12.6)
  for (const y of [2.78, 3.12]) e.pano(43, 51.3, y - .1, y + .1, 0xcfcfca, .014)
  for (let i = 1; i < 6; i++) e.pano(43 + i * 1.4, 43.025 + i * 1.4, 0, 3.3, 0xd5d5d0, .016)
  e.persiana(43.1, 44, 2.5, 0xc3c6c3); e.persiana(44.5, 46.05, 2.5, 0xc3c6c3)
  e.puerta(46.7, 47.65, 2.4, 0x3f3836, { marco: 0x2b2625 }); e.tienda(48.25, 50.45, 2.1, 0xb9bbb6, 'libros')
  e.persiana(48.3, 50.4, 2.36, 0xa9adab, 2.1)
  e.pano(44.18, 44.32, 1, 2.3, 0x3c4a62, .02)
})

// Edificio en litigio: vuelo verde agua, galerías rotas y alero vencido.
const litigioAyaM = medido(51.3, 65.3, (e) => {
  const agua = 0xbccdc6, v = 1, oxido = 0x8a7560, pilar = 0x3f9a80
  e.pano(51.3, 65.3, 0, 4.8, 0xdccbc0, .012, 'estuco')
  e.caja(51.3, 65.3, 4.85, 13.3, 0, v, agua)
  e.caja(51.3, 65.3, 4.72, 4.88, 0, v - .05, 0xd9bfb4)
  for (const [y0, y1] of [[6.85, 8.95], [11.2, 12.95]]) {
    e.pano(51.4, 65.2, y0, y1, 0xd5dcd7, v + .012, 'visillo')
    e.reticula(51.4, 65.2, y0, y1, 15, [y1 - .55], 0x8d8577, v + .03, .05)
    e.caja(51.3, 65.3, y0 - .22, y0 - .04, v, v + .2, oxido); e.caja(51.3, 65.3, y1 + .02, y1 + .14, v, v + .14, oxido)
    // Vidrios perdidos y tapados con cartón.
    for (const [i, c] of [[2, 0x4f4a45], [6, 0xc9bda8], [9, 0x4f4a45], [11, 0xb7a994], [13, 0x5b554e]]) e.pano(51.4 + i * .92 + .05, 51.4 + (i + 1) * .92 - .05, y0 + .1, y0 + 1.2, c, v + .022)
  }
  // Pintura desvaída: chorretones que bajan de cada repisa.
  e.fino(() => { for (const [y0, y1] of [[4.95, 6.6], [9.12, 10.95]]) for (let i = 0; i < 34; i++) { const s = 51.4 + e.g.r() * 13.4, h = (y1 - y0) * (.25 + e.g.r() * .7), y = i % 3 ? y1 - h : y0; e.pano(s, Math.min(65.2, s + .08 + e.g.r() * .5), y, y + h, [0xc3d6cc, 0x9fc2b5, 0xcfdad1, 0x93bbad, 0xbccfc0][i % 5], v + .008 + i * .0004) } })
  // Alero de calamina vencido hacia el este.
  for (let i = 0; i < 14; i++) { const a = 51.3 + i, cae = i > 10 ? .5 * (i - 10) : .12 * (i % 3); e.cara([[a, 13.75, .1], [a + 1, 13.75, .1], [a + 1, 13.35 - cae * .55, 1.75], [a, 13.35 - cae * .4, 1.75]], [0x8f7c69, 0xa08c78, 0x7b6a5a][i % 3]) }
  e.caja(51.3, 65.3, 13.3, 13.8, -.2, .12, oxido)
  // Bajos: pilares verdes, toldos de lona y rótulos de línea blanca.
  for (const s of [53.6, 57.3, 59.75, 64.35]) e.caja(s - .18, s + .18, 0, 4.4, 0, .16, pilar)
  e.tienda(51.6, 53.35, 2.4, 0x6b4a40, 'zapatos'); e.tienda(54, 57, 2.5, hierro, 'metal'); e.tienda(57.65, 59.45, 2.4, 0x6b4a40, 'abarrotes')
  e.marquesina(51.35, 53.5, 2.75, 3.1, .95, 0xd9a79a, 0xb98a7e); e.marquesina(53.9, 57.1, 2.5, 2.85, 1.1, 0xcfc4b2, 0xa89c8a)
  e.marquesina(57.4, 59.65, 2.6, 3.05, 1.25, 0xdcb8aa, 0xb58f82); e.marquesina(60, 62.6, 2.75, 3.02, .75, 0xd9a79a, 0xb98a7e)
  e.rotulo(53.85, 55.45, 3.05, 3.95, 0x243a66, [['CONSUL', .34, 0xf3f3ee]], .16)
  e.rotulo(55.55, 57.2, 3.05, 3.95, 0x9aa3aa, [['WHIRLPOOL', .24, 0x23282d]], .16)
  // Lavadoras y cocinas expuestas al pie de la vitrina.
  for (const s of [54.2, 54.95, 56.3]) { e.caja(s, s + .62, .1, 1.05, .05, .5, 0xe9eaea); e.fino(() => { e.g.ring(e.X(s + .31), .62, .51, .17, .17, .035, 0x8c9296, 14); e.pano(s + .06, s + .56, .9, 1, 0x4b5054, .508) }) }
  e.persiana(60.15, 62.4, 2.6, 0xa3a7a6)
  e.vano('porton', 62.75, 64.15, .1, 3.2, 0x5f4a3e, { hojas: 2, mont: .55, cuart: 3 })
  e.fino(() => { e.texto('EDIFICIO', 62.8, 64.1, 2.86, .2, 0xe9e6de, .12); e.texto('EN LITIGIO', 62.8, 64.1, 2.6, .2, 0xe9e6de, .12) })
  e.tubo(64.9, 0, 4.8, 0xa48f7f)
})

// Esquina de Washington: dos niveles de laja y dos plantas voladas de cemento
// con la esquina redondeada.
const lajaPortilloAyaM = medido(65.3, 78, (e) => {
  const laja = 0xd3c8b5, crema = 0xcfc4b0, v = .85, fondo = 8.4, r = 3.2, R = r / e.k, esquina = 78 - R, y2 = 6.45
  const cierre = { reja: 0x6e2f35 }
  // Bajos aplacados en laja, también curvos.
  e.caja(65.3, esquina, 0, y2, -fondo, 0, laja); e.caja(esquina, 78, 0, y2, -fondo, -r, laja)
  e.curva(esquina, -r, r, 0, 90, 8, 0, y2, (i) => i % 2 ? laja : tinte(laja, .95))
  e.laja(65.3, esquina, 1.05, y2, 0xd9cfbd)
  e.zocalo(1.05, 0x9b968b, 'mamposteria', 65.3, esquina); e.curva(esquina, -r, r + .015, 0, 90, 8, 0, 1.08, 0x9b968b)
  // Vuelo de las dos plantas altas.
  e.caja(65.3, esquina, y2, 13.6, -fondo, v, crema); e.caja(esquina, 78 + v / e.k, y2, 13.6, -fondo, -r, crema)
  const rv = r + v
  e.curva(esquina, -r, rv, 0, 90, 10, y2, 13.6, crema); e.tapa(esquina, -r, rv, 0, 90, 10, y2 + .01, tinte(crema, .9)); e.tapa(esquina, -r, rv, 0, 90, 10, 13.6, 0xb5aa98)
  // Vanos de laja con marco de piedra rosada.
  for (const [a, b] of [[66.3, 68.4], [70.1, 72.3]]) {
    for (const s of [a - .38, b + .02]) e.caja(s, s + .36, 1.05, 6.2, 0, .12, granateLaja)
    e.caja(a - .38, b + .38, 6.05, 6.3, 0, .14, granateLaja)
    e.ventana(a, b, 4.3, 6.05, 0x3c3431, { tile: 'cortina', hojas: 4 }); e.caja(a - .1, b + .1, 3.95, 4.2, 0, .3, 0xd9cfbc)
  }
  e.tienda(66.35, 68.35, 2.75, 0x6a4a3c, 'telas'); e.tienda(70.15, 72.25, 2.75, 0x6a4a3c, 'zapatos')
  e.rotulo(65.95, 68.75, 2.95, 3.5, 0xe0a254, [['COMERCIAL WARA', .23, 0xf1ecca, .11], ['VENTA DE MAQUINAS DE COSER', .11, 0x24508c, -.12]], .16)
  e.rotulo(69.8, 72.65, 2.95, 3.5, 0xe0a254, [['COMERCIAL PORTILLO', .23, 0xf1ecca, .11], ['VENTA DE MAQUINAS DE COSER', .11, 0x24508c, -.12]], .16)
  // Balcones hundidos y ventanas de las plantas altas.
  for (const y of [7.1, 10.3]) {
    e.pano(65.55, 68.75, y, y + 2.75, 0xa28f78, v + .012); e.ventana(66.1, 67.9, y + .1, y + 2.3, 0x4a3b34, { tile: 'cortina', hojas: 3, d: v + .02 })
    e.caja(65.5, 68.8, y - .2, y + .02, v, v + .32, crema); e.baranda(65.6, 68.7, y + .02, v + .28, .95, 0x7c3b3c, true)
    e.ventana(70.3, 73, y + .25, y + 2.45, 0x4a3b34, { tile: 'cortina', hojas: 4, d: v + .02 }); e.caja(70.1, 73.2, y - .12, y + .1, v, v + .3, tinte(crema, .92))
    e.curva(esquina, -r, rv + .02, 24, 66, 5, y + .25, y + 2.45, (i) => [0x5f5a54, 0x7b7468, 0x544f4a][i % 3])
    e.nervios(esquina, -r, rv + .03, 24, 66, 3, y + .25, y + 2.45, 0x4a3b34, .06)
    e.derecha(78 + v / e.k, fondo, -r, (m) => { m.ventana(.7, 3.1, y + .25, y + 2.45, 0x4a3b34, { tile: 'cortina', hojas: 3 }) })
  }
  // Portal curvo de la esquina, con el hueco alto y su rótulo.
  e.curva(esquina, -r, r + .02, 30, 62, 4, 4.3, 6.05, 0x4b4541); e.curva(esquina, -r, r + .02, 30, 62, 4, .1, 2.75, 0x8a5a34); e.curva(esquina, -r, r + .06, 26, 66, 5, 2.9, 3.3, 0xb8322f)
  e.nervios(esquina, -r, r + .05, 30, 62, 2, .1, 2.75, 0x5d3a22, .07)
  e.derecha(78, fondo, -r, (m) => { m.laja(0, fondo - r, 1.05, y2, 0xd9cfbd); m.ventana(1, 3, 4.3, 6.05, 0x3c3431, { tile: 'cortina', ...cierre }) })
})

export const fachadasAyacuchoMontes = { novedadesAyaM: estirado(novedadesAyaM, nivelesNovedades), hidalgoAyaM, marshelAyaM, portonAzulAyaM, cremaPepsiAyaM, blancoNegroAyaM, litigioAyaM, lajaPortilloAyaM }
