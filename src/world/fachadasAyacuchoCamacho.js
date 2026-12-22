import { acero, medido, tinte } from './piezasAyacuchoMercado'

// Ayacucho entre Camacho y Washington, las dos aceras. Abscisas desde el
// extremo izquierdo de cada acera: el oeste en la norte, el este en la sur.
const bermellon = 0xd0573b, rojo = 0xd3263c, granate = 0x6b2430, piedra = 0xa39d8f
const varios = (lista, dibuja) => lista.forEach(dibuja)

// ------------------------------- Acera norte -------------------------------
// Esquina de Camacho: tienda de radios, muro partido en franjas y toldo.
const radiosAyaM = medido(-2.3, 8.7, (e) => {
  e.pano(-2.3, 8.7, 0, 1.5, bermellon)
  e.pano(-2.3, 8.7, 1.5, 3.3, 0xeeebe4)
  e.pano(-2.3, 6.1, 3.3, 6, bermellon)
  e.pano(6.1, 8.7, 3.3, 4.6, bermellon)
  e.pano(8.35, 8.7, 4.6, 6, bermellon)
  e.caja(-2.3, 8.7, 7.26, 7.42, -.2, .1, 0xc04a35)
  e.marco(3.9, 5.6, 4.7, 5.8, .16, 0xf2ead2, .05, true)
  e.marco(-2, .2, 4.4, 5.6, .16, 0xf2ead2, .05, true)
  e.ventana(-2, .2, 4.4, 5.6, 0x3a2f2a, { tile: 'cortina', hojas: 4 })
  e.ventana(3.9, 5.6, 4.7, 5.8, 0x3a2f2a, { tile: 'cortina', hojas: 4 })
  e.ventana(6.6, 8, 4.72, 5.85, 0x3a2f2a, { hojas: 3 })
  e.persiana(-1.95, -.2, 2.5, 0xaab0ac, .75)
  e.marquesina(-2.3, .7, 3.12, 3.4, .75, 0xd9743f, 0xb85a30)
  e.marquesina(3.4, 5.9, 3.05, 3.36, .8, 0xd9743f, 0xb85a30)
  e.tienda(3.8, 5.5, 2.45, 0xd7d9d4, 'celulares')
  e.rotulo(2.4, 5.2, 2.66, 3, 0xdfe4e6, [['VENTA DE RADIOS EN GRAL.', .22, 0x2b57a5]], .08)
  e.puerta(7.5, 8.6, 2.8, 0xa5642f, { marco: 0x7a4522, montante: .35 })
  e.medidor(6.75); e.medidor(7.15)
  e.garabato(.4, 2.2, 2, 0x23262c); e.garabato(-.1, 3.4, 1.05, 0x2a2326); e.garabato(5.7, 7.3, 1.15, 0x2d5a94)
})

// Edificio de franjas rojas y dos miradores cilíndricos de vidrio.
const miradoresRojosAyaM = medido(8.7, 21.5, (e) => {
  const crema = 0xe9e9da, d = .4, pisos = [[4.3, 5.35], [6.45, 7.5], [8.55, 9.4], [10.6, 11.4]]
  e.caja(8.7, 21.5, 3.35, 11.9, 0, d, crema)
  e.caja(8.7, 21.5, 11.85, 12.6, -.3, .95, rojo)
  e.caja(8.7, 21.5, 11.5, 11.86, d, .6, crema)
  e.caja(8.7, 21.5, 3.25, 3.4, 0, .5, 0xb02030)
  for (const [y0, y1] of [[3.95, 4.85], [6.15, 7.05], [8.05, 8.95], [10.1, 11.05]]) {
    e.pano(8.7, 21.5, y0, y1, rojo, d + .012)
    for (const y of [y0, y1]) e.caja(8.7, 21.5, y - .04, y + .04, d, d + .05, 0x2b2526)
  }
  for (const [a, b] of [[9.4, 10.8], [18.6, 20.3]]) for (const [y0, y1] of pisos) {
    e.caja(a - .1, b + .1, y0 - .95, y0 - .08, d, d + .14, rojo)
    e.pano(a, b, y0 - .78, y0 - .42, 0x4b3427, d + .15)
    e.ventana(a, b, y0, y1, 0x3b2c26, { tile: 'cortina', hojas: 5, d: d + .03 })
    e.fino(() => {
      const n = 5, paso = (b - a) / n
      for (let i = 0; i < n; i++) {
        const c = a + paso * (i + .5), y = y0 - .6
        for (const [p, q] of [[.1, .1], [.13, 0], [.1, -.1], [0, .13]]) e.linea(c - p / e.k, y - q, c + p / e.k, y + q, .045, i % 2 ? 0xc9a24a : 0x8fa08a, d + .16)
      }
    })
  }
  // Los cilindros alternan vidrio bronce con cortina y vidrio azul.
  const tonos = [0x3d4660, 0x5b5350, 0x7a644e, 0x6d5a49, 0x7d6852, 0x655449, 0x57504f, 0x3d4660]
  for (const c of [12.6, 16.4]) {
    const r = 1.1
    for (let j = 0; j < 13; j++) e.curva(c, d, r, 4, 176, 8, 3.5 + j * .62, 3.5 + (j + 1) * .62, (i) => tinte(tonos[i], .9 + .1 * ((i + j * 2) % 3)), 1.02)
    e.curva(c, d, r + .02, 4, 176, 8, 3.3, 3.5, 0xc7c7ba); e.tapa(c, d, r + .02, 0, 180, 8, 3.34, crema)
    e.fino(() => {
      e.nervios(c, d, r + .01, 4, 176, 8, 3.5, 11.56, 0x2e3440, .05, 1.02)
      for (let j = 0; j <= 13; j++) e.curva(c, d, r + .03, 4, 176, 8, 3.48 + j * .62, 3.53 + j * .62, 0x2e3440, 1.02)
    })
  }
  e.trama(8.7, 21.5, .04, 3.3, 0x7d2028, 'azulejos', 2.4, 1.8)
  for (const [a, b] of [[9.7, 10.8], [18, 19.1], [19.7, 20.8]]) {
    e.persiana(a, b, 2.65, 0xb4bab8, .9)
    e.ventana(a, b, 2.95, 3.2, 0x3b2c26, { tile: 'cristal' })
  }
  for (const [a, b] of [[11.6, 13.4], [15.7, 17.4]]) {
    e.pano(a, b, .5, 2.9, 0x9b2530, .02)
    e.caja(a - .06, b + .06, 2.86, 2.98, 0, .1, 0x5b1a20)
    e.fino(() => {
      const n = 13
      for (let i = 1; i < n; i++) {
        const s = a + (b - a) * i / n, h = .75 + .55 * Math.sin(Math.PI * i / n)
        e.linea(s, .55, s, 2.8 - h, .05, 0x7c1c26, .05); e.linea(s, 2.85 - h, s, 2.78, .06, 0xe3d6b8, .05)
      }
    })
  }
  e.tubo(21.2, 3.4, 11.5, 0xe4e4d8, d + .12)
})

// Casa celeste de un piso: vanos con frontón y alero de teja.
const frontonesAyaM = medido(21.5, 35.7, (e) => {
  const moldura = 0xe8e2d3, muro = 0x7f9ca6
  e.tejado({ tipo: 'teja', sube: 1.75, vuelo: .55, color: 0xbf9f8d, hastial: 0x9c8462 }, 4.8)
  for (const [a, b] of [[21.5, 22.05], [35.2, 35.7]]) e.pano(a, b, 0, 4.75, 0xa18a68, .014, 'estuco')
  for (const s of [22.1, 34.8]) e.caja(s, s + .35, .5, 4.1, 0, .09, moldura)
  e.caja(22.05, 35.2, 4, 4.12, 0, .1, moldura)
  e.caja(22.05, 35.2, 4.5, 4.66, 0, .12, tinte(muro, .92))
  e.zocalo(.62, 0xa19375, 'piedra')
  varios([[24.9, 1], [27.9, 1], [30.5, 0], [33.3, 0]], ([s, ventana]) => {
    const a = s - .5, b = s + .5, y0 = ventana ? .75 : .12
    e.marco(a, b, y0, 2.72, .24, moldura, .09)
    e.caja(a - .24, b + .24, 2.95, 3.05, 0, .13, moldura)
    e.fronton(a - .36, b + .36, 3.12, .46, moldura, tinte(muro, 1.06))
    if (ventana) { e.ventana(a, b, .85, 2.72, 0x9aa0a0, { reja: 0xc9cbc6 }); e.caja(a - .26, b + .26, .7, .84, 0, .2, moldura) }
    else e.vano('puerta', a, b, .12, 2.72, 0x7d8a8d, { hojas: 2, vidrio: .5, cuart: 1, mont: .3 })
  })
  e.numero(30.5, 2.88, '960', .1)
  e.medidor(31.6, 1.6); e.medidor(31.95, 1.6)
  e.garabato(28.7, 29.7, 1.5, 0x4c6f8e); e.garabato(34, 34.7, 1.4, 0x4c6f8e)
})

// Portón de tablas n.º 944 bajo un tejadillo de calamina.
const porton944AyaM = medido(35.7, 38.6, (e) => {
  e.caja(35.7, 38.6, 0, 2.45, -.4, 0, 0xb5a584)
  e.pano(35.7, 38.6, 0, 2.4, 0xb5a584, .012, 'estuco')
  e.vano('tablas', 36.85, 38.5, .1, 2.2, 0x5b3d2c)
  e.marquesina(36.2, 38.6, 2.42, 2.9, .58, 0xb9bcb8, 0x7c7f7c)
  e.cara([[38.6, 2.88, .02], [36.2, 2.88, .02], [36.2, 2.4, -.8], [38.6, 2.4, -.8]], 0xa9aca8)
  e.fino(() => { for (let i = 1; i < 12; i++) { const s = 36.2 + i * .2; e.cara([[s, 2.93, .02], [s + .07, 2.93, .02], [s + .07, 2.45, .59], [s, 2.45, .59]], 0x949894) } })
  // El número va pintado a mano en la hoja.
  e.texto('944', 36.95, 37.65, 1.85, .22, 0xe4e0d4, .09)
})

// Cuatro plantas de revoque con hojas incisas y ventanales corridos.
const revoqueHojasAyaM = medido(38.6, 50.2, (e) => {
  const muro = 0x9c8c74, v = .72, filo = 0xc8b897, tramo = 11.6 / 4
  e.caja(38.6, 50.2, 3.6, 11.5, 0, v, muro)
  for (const [y0, y1] of [[4.7, 6], [6.95, 8.15], [9.15, 10.3]]) {
    e.caja(38.6, 50.2, y0 - .16, y0 - .04, v, v + .14, filo)
    for (let i = 0; i < 4; i++) {
      const a = 38.6 + i * tramo + .16
      e.ventana(a, a + tramo - .3, y0, y1, 0x4a3328, { tile: 'cortina', hojas: 4, d: v + .02 })
      e.base(() => e.pano(a, a + tramo - .3, y0, y1 - .2, 0xc48f8a, v + .034, 'visillo'))
      e.caja(a - .14, a + .05, y1 + .02, y1 + .3, v, v + .16, tinte(muro, .9))
    }
  }
  e.fino(() => {
    // Hojas del revoque: trazos cortos y claros repartidos por los antepechos.
    for (const [y0, y1] of [[3.7, 4.45], [6.25, 6.7], [8.4, 8.9], [10.7, 11.4]]) for (let i = 0; i < 42; i++) {
      const s = 38.8 + e.g.r() * 11.1, y = y0 + e.g.r() * (y1 - y0), t = e.g.r() * 3
      e.linea(s, y, s + .15 * Math.cos(t), y + .13 * Math.sin(t), .045, 0xc4b69c, v + .012)
    }
  })
  e.trama(38.6, 50.2, .04, 3.6, 0xe6e4db, 'azulejos', 2.6, 1.9)
  e.pano(38.8, 50, 3, 3.45, 0x39332f, .02, 'cristal')
  e.fino(() => e.reticula(38.8, 50, 3, 3.45, 26, [], 0x6c5848, .035, .04))
  e.vano('chapa', 39.2, 41.3, .1, 2.65, 0x7c8f86)
  for (const s of [42.6, 44.8, 47.1, 49.3]) e.persiana(s - .66, s + .66, 2.65, acero, .4)
  e.rotulo(41.7, 43.1, 2.88, 3.45, 0x3f6385, [['NEW HOME VIDEO', .13, 0xe8a04a, .17], ['CASPER', .22, 0xe9edf0, -.08]], .1)
  e.marquesina(43.5, 45.4, 2.72, 2.95, .4, 0xd9773f, 0xb85a30)
  e.tubo(41.55, 2.7, 4.6, 0xb4a88f, v + .1)
})

// Casa verde almohadillada con tres portadas de arco y anuncios pintados.
const kevitoAyaM = medido(50.2, 64.4, (e) => {
  const verde = 0x8f9a72, sucio = 0xcdcbb8, turquesa = 0x5fae94, sillar = 0xb9ab8c
  e.tejado({ tipo: 'chapa', sube: 1.7, vuelo: .5, color: 0x9d978c, fascia: [.22, 0x6d4431], hastial: 0xb98a6c }, 5.5)
  e.caja(50.2, 64.4, 4.6, 4.78, 0, .14, verde); e.caja(50.2, 64.4, 4.78, 5.05, 0, .24, tinte(verde, 1.08)); e.caja(50.2, 64.4, 5.05, 5.3, 0, .36, verde)
  e.pano(50.5, 64.4, 1, 3.3, sucio, .014, 'estuco')
  e.zocalo(.85, 0xa99b7e, 'piedra')
  // Juntas del almohadillado.
  e.fino(() => { for (const y of [1.35, 1.72, 2.1, 2.48, 2.86, 3.3, 3.75, 4.2]) for (const [a, b] of [[54.4, 55.8], [58.3, 60], [62.5, 64.4]]) e.pano(a, b, y - .02, y + .02, y > 3.2 ? tinte(verde, .7) : 0xa3a28c, .022) })
  for (const [a, b, c] of [[52.5, 53.9, turquesa], [56.3, 57.8, 0xa8564a], [60.5, 62, turquesa]]) {
    const r = (b - a) * e.k / 2
    e.vano('portal', a, b, .1, 3.05 - r, c, { marco: sillar })
  }
  e.puerta(50.8, 51.7, 2.2, 0x55342a, { marco: 0x3d2620 })
  e.pano(50.25, 50.6, 2.7, 4, 0xe6b431, .02); e.vertical('KOTEX', 50.42, 2.75, 3.95, .2, 0x8a2a4a)
  e.pano(50.25, 50.6, 1.6, 2.6, 0x3c4f94, .02)
  e.pano(50.65, 55.85, 3.32, 4.05, 0xf0ede3, .02)
  e.texto('TIENDA KEVITO', 50.7, 55.8, 3.68, .5, 0xbf2a32)
  e.pano(50.65, 52.2, 2.3, 3.28, 0x4e9a78, .02)
  e.texto('PAÑALES', 50.7, 52.1, 3.12, .15, 0xf1efe6); e.texto('DESECHABLES', 50.7, 52.1, 2.93, .15, 0xf1efe6)
  e.pano(53.95, 55.8, 2.96, 3.28, 0xb3303a, .02); e.texto('DETERGENTES', 53.95, 55.8, 3.12, .2, 0xf2cf4c)
  e.texto('ARIEL', 54.3, 55.2, 2.76, .2, 0xb3303a); e.texto('ABC', 55.1, 55.8, 2.76, .22, 0x2c6da0)
  e.texto('OMO', 54.4, 55, 2.4, .2, 0x2c6da0); e.texto('ACE', 55.1, 55.7, 2.42, .2, 0x2f7f5c)
  e.pano(58.1, 60.3, 3.28, 3.95, 0xa5c0cc, .02); e.texto('FOTOGRAFIA', 58.15, 60.25, 3.62, .34, 0x23313f)
  e.garabato(58.6, 59.9, 1.6, 0x3f6f9c); e.numero(53.2, 3.4, '930', .21); e.numero(61.25, 3.4, '916', .21)
  e.medidor(52, 1.6)
})

// Galería ocre sobre garaje: mirador corrido de carpintería blanca.
const galeriaOcreAyaM = medido(64.4, 72.4, (e) => {
  const ocre = 0xd59c48, v = .6
  e.caja(64.4, 72.4, 2.6, 5.6, 0, v, ocre); e.caja(64.4, 72.4, 5.5, 6.3, -.2, v + .08, 0xe6decb)
  e.caja(64.4, 64.6, 2.6, 5.6, v, v + .06, 0xd9cdb2)
  e.pano(64.7, 72.2, 3.9, 5.42, 0xffffff, v + .012, 'visillo')
  e.pano(66.4, 67.4, 3.9, 5.42, 0x54606c, v + .016); e.pano(69.6, 70.2, 4.4, 5.42, 0x54606c, v + .016)
  e.reticula(64.7, 72.2, 3.9, 5.42, 11, [4.42], 0xeceadf, v + .03, .06)
  e.fino(() => { for (let i = 0; i < 11; i++) e.pano(64.7 + i * 7.5 / 11, 64.7 + (i + 1) * 7.5 / 11, (i % 3 ? 4.98 : 4.78) - .025, (i % 3 ? 4.98 : 4.78) + .025, 0xeceadf, v + .034) })
  e.persiana(65, 67.55, 2.25, 0xa38c74); e.persiana(67.65, 70.2, 2.25, 0xa38c74)
  e.garaje(67.6, 1.35, .07, .55); e.texto('GARAJE NO ESTACIONAR', 65.8, 69.4, .82, .17, 0x2b2524, .07)
  e.zocalo(.85, 0xa59c88, 'mamposteria', 70.25, 71.55)
  e.vano('rombos', 70.6, 71.2, 1, 2.2, 0x4a3328, { reja: 0x3b3230 })
  e.puerta(71.6, 72.3, 2.25, 0x4c3229, { marco: 0x3b2822 })
})

// Esquina de Washington: consultorio veterinario bajo galería acristalada.
const esquinaPookyAyaM = medido(72.4, 82, (e) => {
  const beige = 0xd8c08a, v = .45
  e.caja(72.4, 82, 3.6, 7.6, 0, v, 0xddcba0); e.caja(72.4, 82, 7.55, 7.9, -.2, v + .14, 0x8d3f35)
  e.caja(72.4, 82, 3.38, 3.62, 0, v + .1, 0xe9e4d6)
  e.pano(72.8, 81.7, 5.05, 7.05, 0xdfe8e4, v + .012, 'visillo')
  e.pano(73, 76.8, 5.72, 6.98, 0x61716c, v + .016)
  e.reticula(72.8, 81.7, 5.05, 7.05, 13, [5.7], 0xe6e0cc, v + .03)
  for (const [a, b] of [[73, 74.5], [74.9, 76.4]]) e.ventana(a, b, 1.2, 2.6, 0xd9d6cc, { hojas: 3, reja: 0xeeece4 })
  e.zocalo(.9, 0xb4a686, 'piedra')
  e.rotulo(77.4, 79, 2.7, 3.1, 0xa9342c, [['EUKANUBA', .2, 0xf6f1e4]], .1)
  e.vano('tienda', 77.5, 78.9, .8, 2.55, 0xd8d8d2, { tile: 'afiches' })
  // Columna de marcas junto a la vitrina.
  e.pano(79.02, 79.36, .85, 2.65, 0x2f5f8c, .03); e.vertical('MASCOTAS', 79.19, .9, 2.55, .15, 0xe9c23f, .045)
  e.vano('puerta', 79.5, 80.7, .12, 2.5, 0xd8d8d2, { hojas: 2, vidrio: .6, cuart: 1 })
  e.rotulo(79.2, 81.7, 2.7, 3.32, 0xf0ede2, [['CONSULTORIO', .17, 0x2f6b4b, .2], ['VETERINARIO', .17, 0x2f6b4b, 0], ['PET SHOP', .17, 0xb5352c, -.21]], .08)
  e.banderola(81.5, 4, 5.3, .6, 1.5, 0x3b8a55, [['POOKY', .26, 0xf4f2e6]])
})

// -------------------------------- Acera sur --------------------------------
// Casa San Pedro: un piso, gran cornisa blanca y tijeras rojas. El comercial
// de la ochava y las farmacias pertenecen al frente de Washington.
const sanPedroAyaM = medido(-5.3, 6.2, (e) => {
  const blanco = 0xece8dc, rojoReja = 0xa3282c
  e.tejado({ tipo: 'chapa', sube: 2, vuelo: .6, color: 0x9b9184, agua: 'izq' }, 6)
  e.pano(-5.3, 6.2, 4.4, 4.66, 0xc58f3c)
  e.caja(-5.3, 6.2, 4.66, 5.1, 0, .16, blanco); e.caja(-5.3, 6.2, 5.1, 5.55, 0, .32, tinte(blanco, .96)); e.caja(-5.3, 6.2, 5.55, 5.95, 0, .52, blanco)
  e.zocalo(1.15, 0x8d8b85, 'baldosa')
  for (const [a, b] of [[-5.25, -4.8], [-.75, -.42], [5.1, 5.95]]) {
    e.caja(a, b, 1.2, 4.35, 0, .1, blanco)
    e.fino(() => { for (let i = 1; i < 4; i++) e.pano(a + (b - a) * i / 4 - .02, a + (b - a) * i / 4 + .02, 1.5, 4.1, 0xc3beb0, .105) })
  }
  e.marco(-4.1, -3.3, 1.3, 3.15, .2, 0xf1efe8, .09, true)
  e.ventana(-4.1, -3.3, 1.3, 3.15, rojoReja, { tile: 'cortina', reja: rojoReja })
  e.tijera(-2.6, -1, 2.8, rojoReja); e.tijera(2.1, 3.1, 3, rojoReja)
  e.marco(2.1, 3.1, .1, 3, .2, 0xf1efe8, .09); e.fronton(1.85, 3.35, 3.25, .22, 0xf1efe8, 0xf1efe8, .1)
  e.garabato(-.2, 1.4, 1.75, 0x26282e); e.garabato(3.4, 4.8, 1.75, 0x26282e)
})

// Casona n.º 925: portales de piedra y una cornisa de media caña enorme.
const casona925AyaM = medido(6.2, 20, (e) => {
  const muro = 0xece9e0, gris = 0x9d9b92
  e.tejado({ tipo: 'chapa', sube: 1.7, vuelo: 1.05, color: 0x8d8478, hastial: 0xb79f82 }, 7.75)
  e.caja(6.2, 20, 5.15, 5.35, 0, .16, 0xdcd8cc)
  // La media caña, en cuatro paños que se adelantan hacia el alero.
  varios([[5.35, .12, 5.95, .22], [5.95, .22, 6.55, .44], [6.55, .44, 7.1, .8], [7.1, .8, 7.3, .95]], ([y0, d0, y1, d1], i) =>
    e.cara([[6.2, y0, d0], [20, y0, d0], [20, y1, d1], [6.2, y1, d1]], tinte(0xe2decf, 1 - i * .045)))
  e.caja(6.2, 20, 7.28, 7.72, 0, .97, 0xd8d3c4)
  e.caja(6.2, 6.6, .2, 5.15, 0, .1, 0xf1efe8)
  e.zocalo(1.15, piedra, 'piedra')
  varios([9.7, 13], (s) => {
    e.vano('portal', s - .52, s + .52, .1, 2.85, granate, { marco: gris })
  })
  e.arco(16.35, 17.4, 1.35, 3.45, { rim: .3, marco: gris, reja: 0xe9e7df, abanico: true, tile: 'visillo' })
  e.caja(16.05, 17.7, 1.2, 1.35, 0, .2, gris)
  for (const [a, b] of [[10.75, 11.8], [14.45, 15.3]]) {
    e.ventana(a, b, 4.05, 4.7, 0x6b3a24, { tile: 'cristal', hojas: 3 })
    e.caja(a - .12, b + .12, 3.9, 4.02, 0, .16, 0x7a2a30)
  }
  e.numero(13, 3.95, '925', .06)
  // Cadenas de sillares del extremo oeste.
  e.fino(() => { for (let i = 0; i < 9; i++) e.pano(i % 2 ? 19.45 : 19.2, 19.95, 1.25 + i * .43, 1.62 + i * .43, 0xf6f5f0, .03) })
  e.garabato(10.7, 12, 1.6, 0x8a8c90); e.garabato(14, 14.8, 1.7, 0x50545a)
  e.pano(18.3, 19, 1.75, 2.05, 0xf8f8f4, .02)
})

// Muro de sillares pintados de rosa viejo con juntas blancas.
const sillaresRosaAyaM = medido(20, 30.5, (e) => {
  const crema = 0xe2dbc6
  e.caja(20, 30.5, 3.82, 3.98, 0, .1, crema); e.caja(20, 30.5, 4.78, 5.02, -.25, .12, crema)
  for (let j = 0; j < 5; j++) e.pano(20, 30.5, .98 + j * .56, 1.02 + j * .56, 0xeee9dc, .014)
  e.fino(() => { for (let j = 0; j < 5; j++) for (let s = 20 + (j % 2 ? .55 : .05); s < 30.5; s += 1.02 + .16 * ((j * 7 + Math.floor(s)) % 3)) e.pano(s, s + .05, 1 + j * .56, 1.56 + j * .56, 0xeee9dc, .016) })
  e.zocalo(.92, 0x958f80, 'piedra')
  e.vano('tablas', 22.3, 23.45, .3, 2.62, 0xb39a63); e.vano('porton', 28.9, 30.2, .15, 2.4, 0xb08850, { hojas: 2 })
  e.ventana(25.2, 26.05, 1.3, 2.7, 0x7d7434, { reja: 0x8f8a3c })
  e.garabato(20.6, 22, 1.65, 0x2a2326); e.garabato(23.7, 25, 1.6, 0x35608f)
  e.tubo(26.9, 3.3, 3.45, 0x55534e)
})

// Casa de mirador: tres franjas acristaladas voladas de lado a lado.
const miradorVidrioAyaM = medido(30.5, 37.4, (e) => {
  const v = 1, blanco = 0xe9e8e2, a = 30.65, b = 37.25, filas = [[3.55, 5.05, 0x6d675c], [5.3, 7.55, 0xf4eed8], [7.85, 9.3, 0xebe4cc], [9.45, 12.35, 0xf4eed8]]
  e.caja(a, b, 3.15, 12.7, -.2, v, blanco)
  e.pano(a + .05, b - .05, 3.2, 3.5, 0x9a9b98, v + .012, 'metal')
  for (const [y0, y1, c] of filas) {
    e.pano(a + .08, b - .08, y0, y1, c, v + .012, 'visillo')
    e.reticula(a + .08, b - .08, y0, y1, 6, [], blanco, v + .03, .08)
    for (const lado of ['izquierda', 'derecha']) e[lado](lado === 'izquierda' ? a : b, 0, v, (m) => { m.pano(.1, .9, y0, y1, tinte(c, .9), .012, 'visillo'); m.reticula(.1, .9, y0, y1, 1, [], blanco, .025, .07) })
  }
  e.fino(() => e.reticula(a + .08, b - .08, 5.3, 7.55, 6, [7], blanco, v + .034, .04))
  e.trama(30.5, 37.4, .6, 3.15, 0x2f3b49, 'azulejos', 2.2, 1.7)
  e.zocalo(.6, 0x9c9789, 'mamposteria')
  e.vano('puerta', 31.4, 32.3, .1, 2.8, 0x8c5a30, { mont: .5, cuart: 3, hojas: 1 })
  e.persiana(33.3, 34.65, 2.7, 0xaab0ae, .3)
  e.tubo(36, .3, 3.1, 0xdedcd4)
})

// Casa de adobe descascarada de tres niveles.
const adobeTresAyaM = medido(37.4, 41.2, (e) => {
  const barro = 0x94805f
  e.pano(37.4, 41.2, 9.4, 10.5, barro, .014, 'estuco'); e.pano(37.4, 38.6, 8.6, 9.5, barro, .013, 'estuco'); e.pano(39.6, 41.2, 8.9, 9.5, tinte(barro, 1.1), .013, 'estuco')
  for (const [y0, y1] of [[4.35, 5.1], [6.95, 7.75]]) {
    e.marco(37.8, 39.4, y0, y1, .16, 0xa89d86, .06, true)
    e.ventana(37.8, 39.4, y0, y1, 0x5d3b2a, { tile: 'cristal', hojas: 3 })
  }
  e.caja(37.4, 41.2, 5.35, 5.45, 0, .08, 0xa89d86)
  e.pano(37.45, 40.1, 2.75, 3.3, 0x8d826d, .014); e.tijera(37.6, 40, 2.72, 0xe6e6e1)
  e.fino(() => { for (const s of [38.3, 38.9, 39.5]) e.linea(s, .2, s, 2.6, .035, 0x3f74ad, .13) })
  e.puerta(40.4, 41.1, 2.5, 0x97403d, { marco: 0x5f2a29 })
  e.tubo(40, 3.4, 8, 0xb79b58)
  e.fino(() => { e.linea(39.8, 9.3, 40.4, 8.7, .03, 0x5f5442); e.linea(40.4, 8.7, 40.1, 8.1, .025, 0x5f5442) })
})

// Tapia larga de cemento con portón, puertas y ventana azules.
const tapiaPatioAyaM = medido(41.2, 53.4, (e) => {
  const azul = 0x1f55a8, jamba = 0x9b8f7c
  e.caja(41.2, 53.4, 4.68, 4.86, -.35, .16, 0xa4735a)
  e.fino(() => { for (let s = 41.3; s < 53.3; s += .3) e.caja(s, s + .2, 4.82, 4.93, -.33, .2, [0xb07d63, 0x9c6b54, 0xc09a83][Math.floor(e.g.r() * 3)]) })
  for (const [a, b, y] of [[42.8, 44.9, 2.42], [46.3, 47.2, 2.72], [48, 49.05, 3.02], [51.15, 52.1, 2.62]]) e.pano(a - .14, b + .14, 0, y + .12, jamba, .016)
  e.vano('porton', 42.8, 44.9, .15, 2.35, 0x3d7fae, { hojas: 3 })
  e.vano('tablas', 46.3, 47.2, .12, 2.65, azul)
  e.ventana(48.1, 49, 1.55, 2.95, azul, { tile: 'cortina', cuadros: 3 }); e.caja(47.9, 49.2, 1.32, 1.46, 0, .2, 0xb1a795)
  e.vano('puerta', 51.2, 52.05, .12, 2.55, azul, { hojas: 1, vidrio: .45, cuart: 1, mont: .4 })
  e.fino(() => { e.g.ring(e.X(46.75), 2.98, .03, .11, .11, .03, 0xe6e4dc, 12); e.linea(53, 2.7, 53.1, 3.3, .1, 0x6e4c3c) })
  e.garabato(47.9, 49, 1.05, 0x5b7fa0); e.garabato(52.3, 53.1, 1.4, 0x8d9296)
})

// Casa blanca con remate ondulado turquesa sobre un porche enrejado.
const patioRejaAzulAyaM = medido(53.4, 59, (e) => {
  const turquesa = 0x6f9db0, blanco = 0xf0f0ec, gris = 0x9f9a8f, azul = 0x2f6aa8
  e.caja(54.1, 58.4, 3.1, 7.05, -6, 0, blanco)
  e.caja(53.4, 59, 0, 3.1, -6, -1.6, 0xbdb6a7)
  e.caja(53.4, 59, 2.95, 3.12, -1.6, 0, gris)
  e.caja(53.4, 54.2, 0, 3.4, -1.6, .02, 0x8e877a); e.caja(57.1, 57.5, 0, 2.95, -.4, 0, gris); e.caja(58.6, 59, 0, 3.4, -1.6, 0, gris)
  e.caja(54.2, 56.1, 0, .95, -.25, 0, gris)
  e.caja(54.1, 58.4, 7, 7.06, -6, 0, 0xa8a297)
  // Remate en dos ondas.
  for (let i = 0; i < 20; i++) {
    const a = 54.05 + i * 4.4 / 20, y = 7.05 + .16 + .16 * Math.cos(i / 19 * Math.PI * 4)
    e.caja(a, a + 4.4 / 20, 7, y, -.2, .03, blanco); e.caja(a, a + 4.4 / 20, y, y + .12, -.25, .1, turquesa)
  }
  e.caja(54.1, 58.4, 3.28, 3.42, 0, .1, turquesa)
  for (const s of [54.1, 56.08, 58.2]) e.caja(s, s + .2, 3.4, 7, 0, .07, turquesa)
  for (const [a, b] of [[54.7, 55.75], [56.65, 57.8]]) for (const [y0, y1, tile] of [[3.7, 4.5, 'cortina'], [5.4, 6.25, 'cortina']]) {
    e.ventana(a, b, y0, y1, 0x7a4630, { tile, hojas: 3 }); e.caja(a - .1, b + .1, y0 - .16, y0 - .05, 0, .16, turquesa)
  }
  e.en(-1.58, (m) => { m.ventana(54.4, 55.7, 1.1, 2.5, 0x5a3a2a, { hojas: 3 }); m.puerta(56.1, 57, 2.4, 0x6b4130); m.puerta(57.8, 58.4, 2.3, 0x6b4130) })
  e.baranda(56.1, 57.1, .15, -.1, 2.2, azul); e.baranda(57.5, 58.6, .15, -.1, 2.2, azul); e.baranda(54.2, 56.1, .95, -.1, 1.4, azul)
})

// Edificio Ayacucho: bajos retranqueados, cuatro plantas voladas y un paño
// curvo de vidrio con aletas verdes junto a Camacho.
const edificioAyacuchoAyaM = medido(59, 75, (e) => {
  const blanco = 0xf0eee6, rosado = 0xd9c9b8, aleta = 0xb9c4a8, laja = 0xc4b08c, fondo = 9.5
  const plantas = [[3.85, 5.4], [6.85, 8.35], [9.9, 11.35], [13, 14.45]], portal = 67.2
  const vidrio = (i) => [0x59625f, 0x6b706a, 0x4d5656, 0x747770][i % 4]
  e.caja(59, 75, 3, 15.96, -fondo, 0, blanco); e.caja(59, 75, 15.9, 16.12, -fondo - .05, .06, 0xa39e92)
  // El paño curvo apenas se adelanta de la línea: la casa vecina de Camacho
  // llega hasta la esquina.
  const c = 72.15, r = 6.6, d0 = .6 - r, A = 66.4, B = 113.6
  for (const [y0, y1] of [[3, 3.85], [5.4, 6.85], [8.35, 9.9], [11.35, 13], [14.45, 15.96]]) e.curva(c, d0, r, A, B, 6, y0, y1, blanco)
  for (const [y0, y1] of plantas) { e.curva(c, d0, r - .06, A, B, 6, y0, y1, vidrio); e.curva(c, d0, r + .08, A, B, 6, y0 - .14, y0, aleta) }
  e.tapa(c, d0, r, A, B, 6, 3.02, 0xcfcabc); e.tapa(c, d0, r, A, B, 6, 15.95, 0xa39e92)
  e.nervios(c, d0, r + .05, A, B, 3, 3, 16.1, aleta, .17)
  e.fino(() => { for (const [y0, y1] of plantas) e.nervios(c, d0, r + .01, A, B, 6, y0, y1, 0x55594f, .05) })
  // Paños estriados y huecos de la fachada recta.
  for (const [a, b] of [[59, 61.3], [63.9, 65.3], [67.75, 69.3]]) {
    e.caja(a, b, 3, 16.1, 0, .16, rosado)
    e.fino(() => { const n = Math.round((b - a) / .32); for (let i = 1; i < n; i++) e.pano(a + (b - a) * i / n - .015, a + (b - a) * i / n + .015, 3.05, 16, 0xa89a8a, .168) })
  }
  for (const [y0, y1] of plantas) for (const [a, b] of [[61.5, 63.75], [65.45, 67.6]]) {
    e.ventana(a, b, y0, y1, 0x5e6360, { tile: y0 > 9 ? 'cortina' : 'visillo', hojas: 3 })
    e.caja(a - .1, b + .1, y0 - .16, y0 - .04, 0, .22, 0xa9a596)
  }
  // Costado de Camacho, por encima de la casa de la esquina.
  e.derecha(75, fondo, 0, (m) => { for (const [y0, y1] of plantas.slice(2)) for (const a of [.5, 3.5, 6.5]) { m.ventana(a, a + 2.4, y0, y1, 0x5e6360, { tile: 'cortina', hojas: 3 }); m.caja(a - .1, a + 2.5, y0 - .16, y0 - .04, 0, .2, 0xa9a596) } })
  e.izquierda(59, fondo, 0, (m) => { m.trama(0, fondo, 5, 15.9, 0xc99f86, 'ladrillo', 2.3, 2.3); for (const s of [.2, 4.6, 9]) m.pano(s, s + .3, 3, 15.9, 0xb2aa9c, .02); for (const y of [6.2, 9.3, 12.4]) m.pano(0, fondo, y, y + .3, 0xb2aa9c, .021) })
  // Planta baja: soportal hondo y, hacia la esquina, el muro de laja con el
  // nombre del edificio en letras sueltas.
  const d = -1.5
  e.caja(59, portal, 0, 3, -fondo, d, 0xd2c8b6); e.caja(portal, 75, 0, 3, -fondo, 0, 0xd2c8b6)
  for (const s of [60.6, 64.3]) e.caja(s, s + .35, 0, 3, -.75, -.4, 0xcfc6b5)
  e.en(d, (m) => {
    m.tijera(61, 62.9, 2.75, 0x2e2c2d); m.garabato(59.3, 60.5, 1.8, 0x24262b)
    m.ventana(63.2, 65, 1.5, 2.7, 0x4f4a46, { reja: 0x3f3d3c, hojas: 3 }); m.garabato(63.5, 64.9, .9, 0x2f6fae)
    m.puerta(65.6, 66.6, 2.6, 0x8a4336)
  })
  e.pano(67.35, 69.1, .1, 2.8, 0x2a2523, .012); e.pano(67.45, 68.2, .2, 2.7, 0xffffff, .02, 'oficina'); e.tijera(68.2, 69.1, 2.75, 0x3a3634)
  e.laja(69.3, 75, .04, 2.95, laja, 0x8f8269)
  e.texto('EDIFICIO', 69.7, 73, 2.25, .3, 0x4a3b29, .06); e.texto('AYACUCHO', 69.7, 73, 1.78, .3, 0x4a3b29, .06)
})

export const fachadasAyacuchoCamacho = {
  radiosAyaM, miradoresRojosAyaM, frontonesAyaM, porton944AyaM, revoqueHojasAyaM, kevitoAyaM, galeriaOcreAyaM, esquinaPookyAyaM,
  sanPedroAyaM, casona925AyaM, sillaresRosaAyaM, miradorVidrioAyaM, adobeTresAyaM, tapiaPatioAyaM, patioRejaAzulAyaM, edificioAyacuchoAyaM,
}
