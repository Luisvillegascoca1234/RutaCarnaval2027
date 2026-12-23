import { desconches } from './desconche'
import { CHAPA, MOLDURA, VIDRIO } from './materia'
import { hierro, medido, tinte } from './piezasAyacuchoMercado'

// Ayacucho entre Presidente Montes y La Plata, las dos aceras. Abscisas desde
// Montes en la norte y desde La Plata en la sur.
const verdeBajante = 0x24604c

// ------------------------------- Acera norte -------------------------------
// Edificio naranja de la esquina de Montes: bajos de azulejo y cinco plantas
// de ladrillo con celosías y una proa de vidrio oscuro.
const condorAyaM = medido(3, 13.9, (e) => {
  const naranja = 0xe0662a, ladrillo = 0xb5403a, filete = 0xe8772f, crema = 0xe9e2c6, v = .5, piso = 3.02, y0 = 4.35, fondo = 9
  const alto = 19.6
  // El cuerpo bajo se retira de Montes, donde ya hay otra fachada.
  e.caja(3.4, 13.9, 0, 8.4, -fondo, -.02, 0xa8675a); e.caja(3, 13.9, 8.4, alto, -fondo, 0, 0xa8675a); e.caja(3, 13.9, 0, 8.4, -.12, 0, ladrillo)
  e.caja(3, 13.9, y0, alto, 0, v, ladrillo); e.trama(3, 13.9, y0, alto, 0xc9564a, 'ladrillo', 1.9, 1.9, v + .008)
  e.caja(3, 13.9, alto, alto + .22, -.2, v + .1, filete); e.caja(3, 13.9, alto - .02, alto + .06, -fondo, -.2, 0x9c978d)
  for (const [a, b, p, q] of [[3, 3.25, -fondo, -.2], [13.65, 13.9, -fondo, -.2], [3, 13.9, -fondo, -fondo + .2]]) e.caja(a, b, alto, alto + .7, p, q, tinte(ladrillo, 1.05))
  // Azulejo naranja con listeles granate y la moldura crema del vuelo.
  e.trama(3, 13.9, .04, 3.75, naranja, 'azulejos', 2.2, 1.7)
  e.pano(3, 13.9, 2.78, 2.92, 0x5a2a1e, .02); e.pano(3, 13.9, 2.95, 3.2, 0xa3262c, .02)
  e.caja(3, 13.9, 3.72, 4.36, 0, v + .03, crema); e.caja(3, 13.9, 3.98, 4.08, 0, v + .06, 0xe8b437); e.caja(3, 13.9, 4.26, 4.36, 0, v + .06, filete)
  // Proa acristalada.
  const proa = [[4.2, v], [5.6, 1.45], [7.7, v]]
  for (let i = 0; i < 2; i++) {
    const [a, da] = proa[i], [b, db] = proa[i + 1]
    e.pliegue(a, da, b, db, (m) => {
      m.pano(a, b, y0, alto, filete, 0)
      for (let j = 0; j < 5; j++) { m.pano(a, b, y0 + .75 + j * piso, y0 + (j + 1) * piso, 0x57647a, .012, 'espejo'); m.reticula(a, b, y0 + .75 + j * piso, y0 + (j + 1) * piso - .1, 2, [y0 + 2.2 + j * piso], 0x1f242c, .02, .06) }
    })
    e.cara([[a, y0, v], [b, y0, v], [b, y0, db], [a, y0, da]], crema); e.cara([[a, alto, da], [b, alto, db], [b, alto, v], [a, alto, v]], filete)
  }
  // Machones y paños de celosía bajo cada hueco.
  for (const [a, b] of [[8.3, 9.1], [9.4, 9.9], [12.95, 13.8]]) e.caja(a, b, y0, alto + .3, v, v + .28, tinte(ladrillo, .92))
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    e.caja(3, 13.9, y + 2.88, y + 3.02, v, v + .16, filete)
    e.celosia(10, 12.9, y + .1, y + 1, v + .03)
    if (j === 1) { e.pano(10, 12.9, y + 1.05, y + 2.85, 0xcfc6a8, v + .02); e.pano(10.1, 12.8, y + 1.1, y + 2.2, 0x6d6558, v + .024); e.caja(10, 12.9, y + 1, y + 1.12, v, v + .12, filete) }
    else { e.ventana(10.05, 12.85, y + 1.1, y + 2.75, 0xc9d2cf, { tile: j ? 'cristal' : 'telas', hojas: 4, d: v + .02 }) }
  }
  e.rotulo(10.2, 11.6, 6.05, 6.75, 0xf1efe6, [['TELA', .24, 0xc22f2a, .16], ['DEPORTIVA', .24, 0xc22f2a, -.15]], v + .13)
  // Costado de Montes por encima de la casa vecina.
  e.izquierda(3, fondo, 0, (m) => {
    m.trama(0, fondo, 8.45, alto, 0xc9564a, 'ladrillo', 1.9, 1.9)
    for (let j = 0; j < 4; j++) { const y = 8.5 + j * 2.75; for (const a of [.4, 3.3, 6.2]) { m.ventana(a, a + 2.3, y + 1, y + 2.4, 0x2c3034, { tile: 'cristal', hojas: 3 }); m.celosia(a, a + 2.3, y + .05, y + .85, .03) } m.caja(0, fondo, y - .1, y + .02, 0, .16, filete) }
    for (const a of [.02, 2.8, 5.7, 8.6]) m.caja(a, a + .4, 8.45, alto, 0, .22, tinte(ladrillo, .92))
  })
  e.derecha(13.9, fondo, 0, (m) => { m.trama(0, fondo, 8, alto, 0xe0cdbf, 'ladrillo', 2.2, 2.2); for (const y of [10.2, 13.2, 16.2]) m.pano(0, fondo, y, y + .28, 0xbdb3a6, .02) })
  // Tiendas.
  e.persiana(3.4, 5, 2.6, 0xa9adab); e.tienda(6, 7.9, 2.65, hierro, 'celulares')
  e.vano('tienda', 11.75, 13.3, .55, 2.4, 0xc3c8c6, { tile: 'ropa' }); e.persiana(11.75, 13.3, 2.72, 0x99a6a6, 2.35); e.ventana(11.75, 13.3, 3.22, 3.6, 0x59615c, { tile: 'verde' })
  e.caja(11.4, 13.5, .02, .28, 0, .3, 0xa85a35)
  e.fino(() => { const x = e.X(8), paños = [0xc22b32, 0xf2c230, 0x1e7d4b]; paños.forEach((c, i) => { for (let k = 0; k < 8; k++) { const h = (t) => 4.35 - .28 * i - .32 * Math.sin(Math.PI * t / 8) + .06 * t; e.g.quad([x - 3 + k * .6, h(k) - .28, 1.5 - .1 * Math.abs(k - 2)], [x - 3 + (k + 1) * .6, h(k + 1) - .28, 1.5 - .1 * Math.abs(k - 1)], [x - 3 + (k + 1) * .6, h(k + 1), 1.5 - .1 * Math.abs(k - 1)], [x - 3 + k * .6, h(k), 1.5 - .1 * Math.abs(k - 2)], c) } }) })
})

// Casona de alero de calamina, con cada tienda de los bajos pintada a su aire.
const casonaTigoAyaM = medido(13.9, 36, (e) => {
  const beige = 0xcdbd9c, moldura = 0xb5a582, tigo = 0x2a3f9c, claro = 0xf3f3ee
  e.tejado({ tipo: 'chapa', sube: 2.1, vuelo: 1.15, color: 0x857a70, fascia: [.2, 0x5f4d42], hastial: 0xa8917a }, 9.45)
  e.caja(13.9, 36, 8.55, 8.8, 0, .2, moldura); e.caja(13.9, 36, 8.8, 9.05, 0, .36, tinte(moldura, 1.08)); e.caja(13.9, 36, 9.05, 9.26, 0, .55, moldura)
  e.caja(13.9, 36, 5.2, 5.42, 0, .18, moldura); e.caja(13.9, 36, 5.42, 5.5, 0, .26, tinte(moldura, 1.08))
  for (const s of [15.3, 20.1, 25.3, 29.5, 35.4]) {
    e.caja(s, s + .5, 5.5, 8.55, 0, .12, tinte(moldura, 1.04)); e.caja(s - .06, s + .56, 8.3, 8.55, 0, .18, moldura)
    e.fino(() => { for (let i = 1; i < 5; i++) e.pano(s + i * .1 - .012, s + i * .1 + .012, 5.6, 8.25, 0x93845f, .125) })
  }
  for (const s of [17.8, 23.3, 27.8, 33.3]) {
    e.marco(s - .58, s + .58, 6.35, 7.72, .24, moldura, .12, true); e.arco(s - .58, s + .58, 7.7, 8, { rim: .24, marco: moldura, ciego: true, arranque: 7.72, d: .12 })
    e.ventana(s - .55, s + .55, 6.4, 7.75, 0x5a3b2c, { tile: 'cristal', cuadros: 3 }); e.caja(s - .8, s + .8, 6.02, 6.18, 0, .24, moldura)
  }
  // Paño blanco de zócalo celeste: portal de reja, puertita y bisutería.
  e.pano(13.9, 25.3, .04, 5.2, 0xe3e5e2); e.pano(13.9, 25.3, .04, 1.25, 0x2f7fb8, .016)
  e.arco(17, 18.8, .15, 3.6, { arranque: 3.18, rim: .14, marco: 0xe3e5e2, reja: 0xc06a2e, abanico: true, fondo: 0x2b2826 })
  e.fino(() => e.g.grille((e.X(17) + e.X(18.8)) / 2, 1.45, .09, 1.7, 2.5, .3, 0xc06a2e))
  e.puerta(19.5, 20.15, 2.55, 0x5f3a30, { marco: 0x3e2822 }); e.medidor(21.05, .75)
  e.arco(22.4, 24.1, 2.7, 3.72, { arranque: 3.36, rim: .12, marco: 0xe3e5e2, reja: 0x4e453e, tile: 'cristal' })
  e.tienda(22.4, 24.1, 2.35, 0x55423a, 'afiches')
  e.rotulo(21.65, 24.5, 2.36, 2.76, 0x57a3c6, [['BISUTERÍA M & E', .24, claro]], .5); e.marquesina(21.2, 24.7, 2.78, 3.02, .72, 0xd9682f, 0xb95626)
  // Puerta estrecha de arco y local de Tigo.
  e.pano(25.3, 26.4, .04, 5.2, 0xb9a585)
  e.arco(25.55, 26.25, .15, 3.75, { arranque: 3.5, rim: .1, marco: 0xa39071, reja: null, tile: 'cristal' }); e.vano('puerta', 25.55, 26.25, .12, 3.1, 0x5b3a30, { hojas: 1 })
  e.pano(26.4, 29.7, .04, 5.05, tigo, .02)
  e.arco(26.9, 28.75, 2.9, 3.8, { arranque: 3.35, rim: .1, marco: tigo, reja: 0x5c6480, tile: 'cristal' })
  e.pano(26.8, 29, .1, 2.65, 0x31406f, .03); e.tijera(26.8, 29, 2.65, 0xd3d6da); e.texto('tigo', 27.4, 28.6, 1.55, .36, claro, .14)
  e.marquesina(26.5, 29.65, 2.72, 2.9, .5, 0xe2b63c, 0xb98f28); e.texto('tigo', 28.3, 29.3, 4.1, .34, claro)
  e.fino(() => { for (const [s, y] of [[24.95, 2.45], [29.35, 2.45], [28.8, 4.1]]) e.g.ring(e.X(s), y, .05, y > 4 ? .42 : .2, y > 4 ? .3 : .2, .025, claro, 18) })
  // Revoque desconchado, con el arco de Winny y Jag Sport.
  e.pano(29.7, 36, .04, 5.2, 0xcbb29c, .012, 'estuco')
  e.fino(() => { for (const [a, b, n, c] of [[29.8, 31.7, 16, 0xa89681], [34.75, 35.8, 40, 0xb5ab9c]]) { desconches(e.g, e.X(a), e.X(b), .3, 1.9, n, c, .017); desconches(e.g, e.X(a), e.X(b), 2.3, 4.2, n / 2, 0xb39d86, .017) } })
  e.arco(31.85, 34.55, 3.6, 4.2, { arranque: 3.72, rim: .16, marco: 0xbba68d, reja: 0x5f574d, tile: 'cristal' })
  e.persiana(31.95, 34.45, 2.5, 0x72807c)
  e.rotulo(31.8, 33.2, 2.52, 3.68, 0xa9cbdc, [['WINNY', .4, 0x1f4f8c, .1], ['Moda y estilo', .14, 0x1f4f8c, -.32]], .14)
  e.rotulo(33.2, 34.6, 2.52, 3.68, 0x23418c, [['JAG', .42, claro, .16], ['SPORT', .24, claro, -.28]], .14)
  e.garabato(32.1, 34.2, 1.6, 0xd9dedb, .07); e.garabato(32.2, 34.1, .8, 0xd9dedb, .07)
  e.tubo(24.9, 0, .2, 0x8a8a84); e.tubo(35.85, 5.4, 9, 0x6c5a4c, .16)
})

// Edificio público de nueve crujías entre pilastras grises.
const publicoAyaM = medido(36, 61.6, (e) => {
  const gris = 0xa19e94, caoba = 0x5a3327, piedra = 0xb7a98f, n = 9, paso = 25.6 / n
  const huecos = ['reja', 'oscura', 'placa', 'reja', 'portada', 'reja', 'reja', 'reja', 'reja']
  e.caja(36, 61.6, 6.95, 7.12, 0, .62, 0xd9d2bd); e.caja(36, 61.6, 7.12, 7.62, -.25, .5, 0xcfc7b0); e.caja(36, 61.6, 6.75, 6.95, 0, .16, gris)
  e.zocalo(.62, 0xa79f8e, 'mamposteria')
  for (let i = 0; i <= n; i++) {
    const s = 36 + i * paso, a = Math.max(36, s - .3), b = Math.min(61.6, s + .3)
    e.caja(a, b, 0, 6.8, 0, .18, gris); e.fino(() => { e.pano(s - .13, s - .1, .1, 6.7, 0x7f7c73, .186); e.pano(s + .1, s + .13, .1, 6.7, 0x7f7c73, .186) })
  }
  huecos.forEach((tipo, i) => {
    const c = 36 + (i + .5) * paso, a = c - .74, b = c + .74
    e.ventana(a, b, 4.5, 6.12, caoba, { tile: i > 5 ? 'cristal' : 'cortina', hojas: 3 }); e.caja(a - .14, b + .14, 4.24, 4.4, 0, .22, 0xc9c1aa)
    if (tipo === 'reja') { e.ventana(a, b, .95, 3.3, 0x4a3029, { tile: 'cristal', hojas: 2, reja: 0x3a3634 }); e.caja(a - .1, b + .1, .74, .88, 0, .3, 0xb0a78f); e.baranda(a, b, .95, .3, 1.05, 0x3a3634) }
    if (tipo === 'oscura') { e.vano('porton', a, b, .1, 3.2, 0x473129, { hojas: 2, mont: .5 }); e.garabato(c - .5, c + .4, 1.9, 0xd9dcd5, .1) }
    if (tipo === 'placa') {
      e.vano('porton', a, b, .1, 3.2, 0x71332c, { hojas: 2, mont: .5 }); e.tijera(a - .12, a + .22, 2.7, 0x9a4a36)
      e.rotulo(c - .45, c + .45, 3.42, 4.05, 0x3f8a48, [], .07); e.fino(() => { e.g.ring(e.X(c), 3.73, .085, .17, .17, .06, 0xd8c14a, 14); for (const y of [3.52, 3.95]) e.pano(c - .3, c + .3, y - .015, y + .015, 0xe6efe0, .085) })
    }
    if (tipo === 'portada') {
      e.pano(c - .68, c + .68, .1, 2.85, 0x231f1d, .02); e.pano(c + .1, c + .62, .1, 2.6, 0x6b665c, .026, 'oficina')
      for (const s of [c - 1.12, c + .7]) { e.caja(s, s + .42, 0, 2.95, 0, .34, piedra); e.caja(s - .06, s + .48, 0, .5, 0, .42, tinte(piedra, .9)); e.caja(s - .06, s + .48, 2.8, 3, 0, .42, tinte(piedra, 1.06)) }
      e.caja(c - 1.2, c + 1.2, 3, 3.3, 0, .4, piedra); e.caja(c - 1.34, c + 1.34, 3.3, 3.44, 0, .56, tinte(piedra, 1.08))
      e.cara([[c - 1.34, 3.44, .5], [c + 1.34, 3.44, .5], [c + .5, 4.12, .3], [c - .5, 4.12, .3]], piedra)
      for (const l of [-1, 1]) e.cara([[c + l * 1.34, 3.44, .5], [c + l * 1.34, 3.44, 0], [c + l * .5, 4.12, 0], [c + l * .5, 4.12, .3]], tinte(piedra, .9))
      e.caja(c - .3, c + .3, 3.95, 4.5, 0, .3, tinte(piedra, 1.06)); e.fino(() => e.g.ring(e.X(c), 4.24, .31, .14, .17, .04, 0x8d816b, 14))
      e.caja(c - 1.1, c + 1.1, 0, .16, 0, .5, 0x9c968a)
    }
  })
  for (const s of [36.42, 36 + 3 * paso + .42, 36 + 6 * paso + .42, 61.2]) { e.tubo(s, .5, 6.85, verdeBajante, .2); e.caja(s - .12, s + .12, 6.6, 6.88, 0, .24, verdeBajante) }
})

// Fachada neoclásica que comparten el Centro Comercial Gonzales y la esquina
// de La Plata: pilastras anchas, friso de recuadros, dentículos y ático.
function neoclasica(e, { muro, pilastra, friso, carpinteria, cornisa, pilastras, vanos, pedestal, hierros = 0x34383a }) {
  const { s0, s1 } = e
  e.pano(s0, s1, 4.35, 4.7, tinte(muro, .95), .02); e.caja(s0, s1, 4.62, 4.74, 0, .14, tinte(muro, .88))
  e.caja(s0, s1, 7.42, 7.62, 0, .24, friso[0]); e.pano(s0, s1, 7.62, 8.45, friso[1], .02)
  e.caja(s0, s1, 8.45, 8.62, 0, .26, cornisa); e.caja(s0, s1, 8.86, 9.12, 0, .62, cornisa); e.caja(s0, s1, 9.12, 9.42, 0, .78, tinte(cornisa, 1.05)); e.caja(s0, s1, 8.62, 8.86, 0, .22, tinte(cornisa, .82))
  e.caja(s0, s1, 9.4, 9.98, -.3, .3, cornisa); e.caja(s0, s1, 9.98, 10.08, -.34, .38, pedestal)
  e.fino(() => {
    const n = Math.round((s1 - s0) * e.k / .36)
    for (let i = 0; i < n; i++) { const s = s0 + (i + .5) * (s1 - s0) / n; e.caja(s - .09, s + .09, 8.6, 8.86, .2, .5, cornisa) }
    const m = Math.round((s1 - s0) / 1.05)
    for (let i = 0; i < m; i++) { const s = s0 + (i + .5) * (s1 - s0) / m; e.caja(s - .4, s + .4, 7.76, 8.3, .02, .06, friso[2]); e.pano(s - .3, s + .3, 7.86, 8.2, friso[1], .066) }
  })
  for (const [a, b] of pilastras) {
    e.caja(a, b, 0, 7.1, 0, .2, pilastra); e.caja(a, b, 0, .85, 0, .28, tinte(pilastra, .8)); e.caja(a - .06, b + .06, 7.02, 7.2, 0, .28, friso[0]); e.caja(a - .12, b + .12, 7.2, 7.45, 0, .36, tinte(friso[0], 1.1))
    const c = (a + b) / 2; e.caja(c - .62, c + .62, 9.95, 10.42, -.36, .4, cornisa); e.caja(c - .7, c + .7, 10.42, 10.54, -.42, .46, pedestal)
  }
  for (const { s: [a, b], doble, balcon } of vanos) {
    const huecos = doble ? [[a, (a + b) / 2 - .14], [(a + b) / 2 + .14, b]] : [[a, b]]
    for (const [p, q] of huecos) {
      e.ventana(p, q, 4.98, 7.1, carpinteria, { tile: 'cristal', hojas: 2, cuadros: 5 })
      e.fino(() => { for (const t of [.25, .75]) e.pano(p + (q - p) * t - .015, p + (q - p) * t + .015, 5, 6.7, carpinteria, .118) })
      if (!balcon) {
        // Antepecho de balaustres enrasado.
        e.caja(p - .06, q + .06, 4.72, 4.86, 0, .32, cornisa); e.caja(p - .06, q + .06, 5.44, 5.58, 0, .32, cornisa)
        e.fino(() => { const n = Math.max(4, Math.round((q - p) / .2)); for (let i = 0; i < n; i++) { const s = p + (i + .5) * (q - p) / n; e.caja(s - .05, s + .05, 4.86, 5.44, .14, .26, cornisa) } })
      }
    }
    if (balcon) { e.caja(a - .2, b + .2, 4.6, 4.78, 0, .55, friso[0]); e.caja(a - .05, b + .05, 4.4, 4.6, 0, .36, tinte(muro, .9)); e.baranda(a - .16, b + .16, 4.78, .5, .82, hierros, true); e.fino(() => { for (const s of [a - .16, b + .16]) for (const y of [4.82, 5.58]) e.caja(s - .02, s + .02, y, y + .04, 0, .5, hierros) }) }
  }
}
const gonzalesAyaM = medido(61.6, 76.4, (e) => {
  const muro = 0xe0c7a6, turquesa = 0x5fa39c, crema = 0xe6d3a8, claro = 0xf3f1ea
  neoclasica(e, {
    muro, pilastra: 0xdfc0a4, friso: [turquesa, 0xd9c49b, 0x5a93b8], carpinteria: 0xefeee8, cornisa: crema, pedestal: turquesa, hierros: 0xe6dcc6,
    pilastras: [[61.6, 63.35], [65.55, 66.65], [68.35, 69], [71.85, 72.6], [74.5, 76.4]],
    vanos: [{ s: [63.75, 65.15], balcon: true }, { s: [66.85, 68.2], balcon: true }, { s: [69.15, 71.7], doble: true }, { s: [72.85, 74.2], balcon: true }],
  })
  for (const [a, b] of [[63.6, 65.3], [66.8, 68.25], [72.8, 74.3]]) { e.pano(a + .2, b - .2, 3.75, 4.25, crema, .03); e.caja(a + .3, b - .3, 3.88, 4.12, 0, .06, turquesa); e.ventana(a, b, 2.85, 3.5, 0xd9d6cc, { tile: 'visillo' }) }
  // Portal izquierdo, cambio de moneda, acceso doble y comida rápida.
  e.puerta(64.5, 65.3, 2.7, 0x3d3a38, { reja: 0x77716a }); e.rotulo(63.4, 64.4, 2.1, 2.75, 0x7d2f45, [['BAÑO', .24, claro, .12], ['PÚBLICO', .15, 0xe08a8f, -.16]], .1); e.pano(63.5, 64.35, .9, 2, 0x3f7fae, .03)
  e.rotulo(66.8, 68.25, 2.05, 2.8, 0x4f8aa3, [['COMPRA Y VENTA', .17, 0xe0503a, .17], ['DE DÓLARES Y EUROS', .13, claro, -.06]], .12); e.tijera(66.8, 68.25, 2, 0xeeeeea)
  for (const [p, q, t] of [[69.15, 70.3, 'SERVICIOS LEGALES'], [70.55, 71.7, 'ABOGADO']]) {
    e.ventana(p, q, 2.8, 3.4, 0xd9d6cc, { tile: 'visillo' }); e.rotulo(p, q, 2.1, 2.72, 0xf0efe9, [[t, .13, 0x3a3f4a, .08]], .08)
    e.fino(() => { for (const y of [2.24, 2.32]) e.pano(p + .2, q - .2, y - .012, y + .012, 0x9aa0a6, .095) })
    e.pano(p, q, .1, 2.05, 0x2a2320, .02); e.pano(p + .3, q - .3, .3, 1.7, 0xc9a56a, .03, 'oficina'); e.tijera(p, p + .24, 2.05, 0xe9e9e4)
  }
  for (const [a, da, b, db] of [[68.8, .3, 70.42, 1.0], [70.42, 1.0, 72.05, .3]]) {
    e.pliegue(a, da, b, db, (m) => {
      m.pano(a, b, 3.55, 4.15, 0xd3aa62, 0); m.cara(a < 70 ? [[a, 4.15, 0], [b, 4.15, 0], [b, 4.6, 0], [b, 4.6, 0]] : [[a, 4.15, 0], [b, 4.15, 0], [a, 4.6, 0], [a, 4.6, 0]], 0xd3aa62)
      const tinta = a < 70 ? 0xf6efdc : 0x33557c
      m.texto('CENTRO COMERCIAL', a, b, 4.1, .2, tinta, .02); m.texto('GONZALES', a, b, 3.78, .27, tinta, .02)
    })
    e.cara([[a, 3.55, .2], [b, 3.55, .2], [b, 3.55, db], [a, 3.55, da]], 0x8c7550)
  }
  e.rotulo(72.7, 74.4, 2.05, 2.82, 0xf0bf35, [['MEGA', .22, 0xc22c2a, .2], ['DELICIA', .27, 0xc22c2a, -.1]], .14); e.tijera(72.85, 74.25, 2, 0xeeeeea)
  e.pano(71.95, 72.5, .9, 2.4, 0x9a2947, .222); e.vertical('LLAMADAS', 72.22, .95, 2.35, .16, claro, .232)
  e.pano(68.4, 68.98, 1, 1.95, 0xd88fb0, .215); e.pano(71.8, 72.72, .85, 2.55, 0xd8c986, .207); e.garabato(71.86, 72.66, .98, 0x3a3f44, .212)
  e.banderola(65.6, 3.55, 4.6, .5, 1.95, 0x49509a, [['BILLAR', .24, 0xd8443c, .34], ['POOL', .24, 0xd8443c, .05], ['GONZALES', .18, 0xd8443c, -.24]], { marco: 0xd9d6cc })
  e.banderola(66.05, 2.7, 3.45, .5, 1.9, 0x6cab9a, [["MAKITO'S", .32, 0xf0d342]], { marco: 0xd9d6cc })
})
const neoclasicaEsquinaAyaM = medido(76.4, 92.7, (e) => {
  const muro = 0xcdb894, pilastra = 0xa9b79d, crema = 0xd3bd92, marron = 0x4b332a, blanco = 0xdedbd0
  neoclasica(e, {
    muro, pilastra, friso: [0xa7a98c, 0xc9ab86, 0xd9c6a2], carpinteria: marron, cornisa: crema, pedestal: 0x9a7a5c,
    pilastras: [[76.4, 77], [78.6, 79.15], [82.05, 82.7], [84.2, 85.75], [87.4, 88.05], [91.1, 92.7]],
    vanos: [{ s: [77.3, 78.4], balcon: true }, { s: [79.4, 81.9], doble: true }, { s: [82.9, 84], balcon: true }, { s: [86, 87.2], balcon: true }, { s: [88.3, 90.9], doble: true }],
  })
  // Los bajos del lado oeste están encalados hasta media crujía.
  e.pano(77, 84.3, .5, 4.3, blanco, .014); for (const [a, b] of [[76.4, 77], [78.6, 79.15], [82.05, 82.7]]) e.pano(a, b, .86, 4.3, blanco, .208)
  e.pano(77, 91.1, .04, .55, 0xa79a86, .02)
  e.ventana(77.2, 78.45, 2.45, 3.7, 0xa3966f, { tile: 'cristal', reja: 0xb7a86c }); e.garabato(77.2, 78.4, 1.5, 0x3a3d42)
  for (const [a, b, c] of [[79.4, 80.5, 0x9a8b7b], [80.8, 81.9, 0x9a8b7b], [86, 87.25, 0xa98c72], [88.3, 89.4, 0xa98c72], [89.8, 90.9, 0xa98c72]]) { e.persiana(a, b, 3.75, c, .85); e.marco(a, b, .8, 3.75, .1, muro, .06) }
  e.vano('tienda', 82.9, 84, .5, 2.05, 0x55423a, { tile: 'oficina' }); e.persiana(82.9, 84, 3.75, 0x9a8b7b, 2)
  e.rotulo(91.35, 92.1, 3.45, 3.68, 0xe8b92f, [['BCP', .15, 0x23262c]], .26)
  e.garabato(85, 85.6, 1.3, 0x7d8288, .215)
})

// -------------------------------- Acera sur --------------------------------
// Edificio municipal de estacionamiento y oficinas: 63 m de bandas corridas,
// crema y blanco al este, un hueco de rampas y el cuerpo rosa al oeste.
const parqueoAyaM = medido(-1.3, 62, (e) => {
  const crema = 0xdfd6b6, blanco = 0xf1efe9, rosa = 0xd4a09b, vino = 0x9c3b3f, ocre = 0xd3b468, fondo = 24, alto = 16.9
  // La Plata no corta a escuadra: el costado entra 31 mm por metro de fondo.
  const dentro = -1.3 + .031 * fondo / e.k
  for (const [y0, y1, c] of [[0, 8, crema], [8, alto, blanco]]) { e.caja(dentro, 40.9, y0, y1, -fondo, 0, c); e.cara([[-1.3, y0, 0], [dentro, y0, 0], [dentro, y1, 0], [-1.3, y1, 0]], c); e.cara([[dentro, y0, -fondo], [-1.3, y0, 0], [-1.3, y1, 0], [dentro, y1, -fondo]], tinte(c, .97)) }
  e.caja(45.9, 62, 0, alto, -fondo, 0, rosa); e.caja(40.9, 45.9, 0, 2.95, -fondo, 0, crema); e.caja(40.9, 45.9, 0, alto, -fondo, -5, 0xcfc49c)
  // Cubierta actual, según la imagen satelital: naves de chapa gris lila y
  // traslúcida, con franjas blancas en la mitad este.
  e.caja(-1.3, 62, alto, alto + .3, -.3, .12, 0xe3dfd4); e.caja(dentro, 62, alto - .02, alto + .05, -fondo, -.3, 0x7f8493); e.cara([[-1.3, alto + .03, 0], [dentro, alto + .03, 0], [dentro, alto + .03, -fondo], [dentro, alto + .03, -fondo]], 0x7f8493)
  const naves = [[dentro + .1, 6.4, 0x6f7a94], [6.4, 13.9, 0x7a849c], [13.9, 21.4, 0x6f7a94], [21.4, 28, 0xa2a6b0], [28, 34.5, 0xc6cbd1], [34.5, 41, 0xa2a6b0], [41, 47.5, 0xcacfd4], [47.5, 54.5, 0x9da2b0], [54.5, 61.8, 0x8d93a5]]
  for (const [a, b, c] of naves) {
    const m = (a + b) / 2, y = alto + .28, z = alto + 1.25
    e.cara([[a, y, -.4], [m, z, -.4], [m, z, -fondo], [a, y, -fondo]], c); e.cara([[m, z, -.4], [b, y, -.4], [b, y, -fondo], [m, z, -fondo]], tinte(c, .93))
    for (const d of [-.4, -fondo]) e.cara([[a, alto, d], [b, alto, d], [m, z, d], [m, z, d]], 0xc9ccd0)
    if (a < 20) for (const d of [-4, -9.5, -15, -20.5]) { e.cara([[a, y + .02, d], [m, z + .02, d], [m, z + .02, d - .9], [a, y + .02, d - .9]], 0xd3d7da); e.cara([[m, z + .02, d], [b, y + .02, d], [b, y + .02, d - .9], [m, z + .02, d - .9]], 0xcdd1d5) }
  }
  e.derecha(62, fondo, 0, (m) => { m.pano(0, fondo, 0, alto, 0xa8443a, .02) })
  // Bandas de ventanas de las plantas tipo.
  const filas = [[8.25, 9.65], [11.85, 13.15], [14.75, 15.95]]
  const banda = (a, b, y0, y1, c, tile, alfeizar, montante, vuelo = .22) => {
    e.pano(a, b, y0, y1, c, .016, tile); e.caja(a - .1, b + .1, y0 - .24, y0 - .02, 0, vuelo, alfeizar); e.pano(a, b, y1 - .1, y1, 0x35332f, .02)
    e.fino(() => { const n = Math.max(2, Math.round((b - a) / .78)); for (let i = 0; i <= n; i++) e.pano(a + (b - a) * i / n - .025, a + (b - a) * i / n + .025, y0, y1, montante, .035) })
  }
  for (const [y0, y1] of filas) {
    for (const [a, b] of [[1.4, 6.75], [7.2, 14.3], [14.75, 22.35], [22.8, 30.1], [30.55, 38]]) banda(a, b, y0, y1, 0xa39a80, 'cristal', y0 < 9 ? ocre : 0xdcd6c6, 0xe5e3da)
    for (const [a, b] of [[46.2, 53.8], [54.3, 61.5]]) banda(a, b, y0, y1, 0x5f8f74, 'cristal', vino, 0x2f7a5f)
    // Aseos: dos ventanucos por planta junto al hueco.
    for (const a of [38.35, 39.7]) { e.pano(a, a + 1.05, y0 + .55, y1, 0x6d6a56, .016); e.caja(a - .05, a + 1.1, y0 + .45, y0 + .55, 0, .08, ocre) }
  }
  // Segunda planta: oficinas, rendijas y lamas de vidrio.
  for (const [a, b] of [[1.7, 6.7], [7.1, 10]]) banda(a, b, 5.2, 6.5, 0x8a93a0, 'espejo', ocre, 0xcfcabb)
  const apaisada = (a, b, y0, y1, alfeizar) => {
    e.pano(a, b, y0, y1, VIDRIO | 0x23262a, .016); e.pano(a, b, y1 - .12, y1, 0x24221d, .021); e.caja(a - .08, b + .08, y0 - .16, y0 - .02, 0, .2, MOLDURA | alfeizar)
    e.fino(() => { e.marco(a, b, y0, y1, .05, CHAPA | 0x8d8a7c, .05); for (const s of [.34, .67]) e.pano(a + (b - a) * s - .02, a + (b - a) * s + .02, y0, y1, CHAPA | 0x8d8a7c, .04) })
  }
  for (const [a, b] of [[10.7, 13.9], [14.4, 17.6]]) { apaisada(a, b, 6.02, 6.42, ocre); apaisada(a, b, 2.62, 3.12, 0xf0e8c8) }
  apaisada(7.1, 10, 2.78, 3.22, 0xf0e8c8)
  banda(1.4, 6.8, 2.02, 3.32, 0x6d6a5c, 'cristal', 0xf0e8c8, 0xb7ae8e)
  // Lamas de vidrio inclinadas sobre el hueco oscuro, que queda abierto abajo.
  const lamas = (a, b, y0, y1, c, sill) => {
    e.pano(a, b, y0, y1, 0x1d2421, .012); e.caja(a - .1, b + .1, y0 - .24, y0 - .02, 0, .22, MOLDURA | sill)
    const n = Math.round((b - a) / 1.22), t = (y1 - y0) * .72 / 6
    for (let i = 0; i < 6; i++) { const y = y1 - .06 - t * (i + 1); e.cara([[a, y, .085], [b, y, .085], [b, y + t * .86, .03], [a, y + t * .86, .03]], CHAPA | tinte(c, 1.05 + .16 * (i % 3))) }
    for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n; e.caja(s - .035, s + .035, y0, y1, .02, .1, CHAPA | tinte(c, .8)) }
  }
  lamas(22.4, 29.8, 4.5, 5.85, 0x7f8c98, ocre); lamas(30.5, 37.5, 4.5, 5.85, 0x7f8c98, ocre)
  lamas(46.2, 53.8, 3.9, 5.2, 0x3f9a78, 0xc98d86); lamas(54.3, 61.5, 3.9, 5.2, 0x3f9a78, 0xc98d86)
  for (const a of [38.35, 39.7]) { e.pano(a, a + 1.05, 5, 5.7, 0x6d6a56, .016); e.ventana(a, a + 1.05, 1.7, 2.3, 0xcfc7ab, { tile: 'cristal', reja: 0xc9c2a8 }) }
  // Puertas de lamas del estacionamiento.
  for (const [a, b, y0, y1] of [[21.2, 22.1, .5, 2.8], [22.5, 25.75, .5, 2.8], [25.95, 29.4, .5, 2.8], [30.5, 31.4, .1, 2.8]]) {
    const ciega = b - a < 1, n = Math.max(1, Math.round((b - a) / 1.1))
    e.pano(a, b, y0, y1, ciega ? CHAPA | 0xa89c78 : 0x14130f, .016); e.marco(a, b, y0, y1, .07, CHAPA | 0xd8cfb4, .075)
    for (let y = y0 + .1; y < y1 - .08; y += .17) e.caja(a, b, y, y + .055, .02, .05, CHAPA | 0xd8cfb4)
    for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; e.caja(s - .035, s + .035, y0, y1, .03, .065, CHAPA | 0xcfc5a8) }
  }
  // Rampas a la vista en el hueco abierto.
  for (const y of [2.9, 6.15, 9.75, 13.3]) { e.caja(40.9, 45.9, y, y + .85, -.35, 0, y > 9 ? blanco : crema); e.caja(40.9, 45.9, y, y + .2, -5, -.35, 0xb5ab88) }
  for (const y of [3.85, 7.1, 10.7]) { e.caja(41, 43.3, y + .7, y + 1.45, -3.2, -2.9, 0xefebdc); e.caja(43.3, 45.8, y + 1, y + 1.75, -3.2, -2.9, 0xefebdc); e.en(-4.98, (m) => m.pano(42.6, 44.2, y + .9, y + 2.3, 0x93b7cd, .01)) }
  for (const s of [40.9, 45.6]) e.caja(s, s + .3, 2.9, alto, -.4, 0, s > 42 ? 0xe6d7b0 : crema)
  // Zócalo gris y juntas horizontales del revoque.
  e.pano(-1.3, 21, .04, .92, 0x8b8a88, .018)
  // Cada junta es una hendidura en sombra con el canto de abajo al sol, y baja a
  // pares por los machones.
  e.fino(() => {
    const junta = (a, b, y, c) => { e.pano(a, b, y, y + .018, tinte(c, .56), .013); e.pano(a, b, y - .016, y, tinte(c, 1.07), .013) }
    for (const y of [3.55, 4.15, 6.9, 7.35, 10.1, 10.95, 13.75, 14.3, 16.2]) { junta(-1.3, 40.9, y, y > 8 ? blanco : crema); junta(45.9, 62, y, rosa) }
    for (const s of [6.98, 14.15, 22.55, 30.3]) for (const d of [-.2, .2]) for (const [y0, y1] of [[4.17, 4.24], [6.55, 6.9], [7.37, 8]]) e.pano(s + d - .009, s + d + .009, y0, y1, tinte(crema, .6), .013)
    for (const s of [54.05]) for (const d of [-.3, .3]) for (const [y0, y1] of [[2.4, 3.62], [5.25, 6.9]]) e.pano(s + d - .009, s + d + .009, y0, y1, tinte(rosa, .6), .013)
  })
  // Costado de La Plata por encima de la línea de casas.
  // Desde los 4,5 m de fondo sigue municipalRosaPlaM.
  medido(0, fondo, (m) => { for (const [y0, y1] of filas.slice(1)) { m.pano(20.1, 23.2, y0, y1, 0xa39a80, .016, 'cristal'); m.caja(20, 23.3, y0 - .24, y0 - .02, 0, .2, 0xdcd6c6) } })(e.g.plano(e.X(dentro), -fondo, e.X(-1.3), 0), e.detalle)
})

// Cerca de calaminas viejas sobre un solar vacío.
const calaminasAyaM = medido(62, 71.7, (e) => {
  const tonos = [0x8fa79a, 0x9aa79d, 0xa3aca4, 0x86a095, 0xb2ab9f, 0xa98f7e, 0x9d6f5c, 0x96a89f, 0xa88273, 0x8f9f96, 0xb4bab2]
  // El óxido baja de los clavos por los canales y sube desde el suelo, primero
  // como un velo sobre la pintura y luego franco. La orilla sigue de canal en canal.
  const { r } = e.g, moho = [0x7d5340, 0x6b4636, 0x8c5f48]
  const vela = (c, m, k) => [16, 8, 0].reduce((q, n) => q | Math.round((c >> n & 255) * (1 - k) + (m >> n & 255) * k) << n, 0)
  const oxida = (a, b, y, sale, c) => {
    const q = (b - a) / 14, alto = .1 + .4 * r() ** 2
    for (const [k, t, d] of [[.4, 1, .007], [.8, .42, .011]]) {
      let u = alto * t * (.6 + r())
      for (let i = 0; i < 14; i++) {
        const s = a + i * q, v = Math.max(.02, alto * t * (.55 + .9 * r()))
        e.cara([[s, .02, sale + d], [s + q, .02, sale + d], [s + q, v, sale + d], [s, u, sale + d]], CHAPA | vela(c, moho[i % 3], k)); u = v
      }
    }
    for (let i = 0; i < 7; i++) {
      if (r() > .55) continue
      const s = a + (2 * i + 1) * q, z = r() < .65 ? y - .16 : y * .53, l = .25 + 1.1 * r() ** 2, w = q * (.3 + .25 * r()), d = sale + .007
      for (const [k, t, n] of [[.32, 1, 0], [.6, .45, .004]]) {
        const p = z - l * t, m = z - l * t * .5
        e.cara([[s - w * .55, p + .05, d + n], [s + w * .5, p, d + n], [s + w * .85, m, d + n], [s - w * .9, m, d + n]], CHAPA | vela(c, moho[i % 3], k * .75))
        e.cara([[s - w * .9, m, d + n], [s + w * .85, m, d + n], [s + w * .8, z, d + n], [s - w * .7, z + .02, d + n]], CHAPA | vela(c, moho[i % 3], k))
      }
    }
  }
  for (let i = 0; i < 11; i++) {
    const a = 62 + i * 9.7 / 11, b = a + 9.7 / 11, y = 2.62 + ((i * 7) % 5) * .1, sale = (i % 3) * .022
    e.caja(a, b + .03, 0, y, -.1 + sale, sale, tonos[i])
    e.fino(() => { for (let k = 0; k < 7; k++) e.pano(a + (k + .5) * (b - a) / 7 - .018, a + (k + .5) * (b - a) / 7 + .018, .02, y, tinte(tonos[i], k % 2 ? .78 : 1.1), sale + .004); oxida(a, b, y, sale, tonos[i]) })
  }
  for (const s of [65.4, 68.2]) e.pano(s, s + .6, 1.5, 1.95, 0xdedbd2, .06)
  for (let i = 0; i < 5; i++) e.caja(62.6 + i * 2.1, 62.72 + i * 2.1, 0, 3, -.24, -.12, 0x7a6550)
})

// Puerta vieja con montante de balaustres y el muro que quedó en pie.
const ruinaAyaM = medido(71.7, 75.9, (e) => {
  const adobe = 0xc2b094, cal = 0xe9e6dc
  e.caja(71.7, 72.3, 0, 2.95, -.35, 0, 0x9fb1a8)
  e.caja(72.2, 73.95, 2.72, 2.84, -.3, .06, 0x6a5648); e.caja(72.2, 73.95, 3.35, 3.48, -.3, .06, 0x8a7360)
  for (let i = 0; i <= 8; i++) e.caja(72.28 + i * .195, 72.36 + i * .195, 2.84, 3.35, -.16, -.06, 0xa99c8b)
  e.caja(72.2, 73.95, 0, 2.74, -.3, -.02, 0x4b3b33); e.vano('porton', 72.32, 73.85, .08, 2.7, 0x5e4a40, { hojas: 2, cuart: 4 })
  // Placa ovalada del número.
  e.fino(() => { const x = e.X(73.72); for (let i = 0; i < 6; i++) { const t = Math.PI * i / 6, c = Math.cos(t) * .2, h = Math.sin(t) * .12, t2 = Math.PI * (i + 1) / 6, c2 = Math.cos(t2) * .2, h2 = Math.sin(t2) * .12; e.g.quad([x + c2, 2.74 - h2, .075], [x + c, 2.74 - h, .075], [x + c, 2.74 + h, .075], [x + c2, 2.74 + h2, .075], 0x2e3a26) } })
  e.texto('785', 73.52, 73.92, 2.74, .13, 0xe6d36a, .085)
  const perfil = [[73.95, 2.55], [74.4, 2.75], [74.8, 3.35], [75.2, 3.6], [75.55, 4.4], [75.9, 4.85]]
  for (let i = 0; i < 5; i++) {
    const [a, y] = perfil[i], [b, z] = perfil[i + 1]
    e.cara([[a, 0, 0], [b, 0, 0], [b, z, 0], [a, y, 0]], cal); e.cara([[b, 0, -.4], [a, 0, -.4], [a, y, -.4], [b, z, -.4]], adobe); e.cara([[a, y, 0], [b, z, 0], [b, z, -.4], [a, y, -.4]], adobe)
    e.cara([[a, y - .4, .01], [b, z - .5, .01], [b, z, .01], [a, y, .01]], adobe)
  }
  e.zocalo(1, 0x8f8878, 'mamposteria', 73.95, 75.9); e.garabato(74.2, 75.5, 1.4, 0x6d6a66)
})

// Casita encalada de persiana marrón.
const persianaMarronAyaM = medido(75.9, 81, (e) => {
  e.caja(75.9, 78.6, 4.9, 5.12, -.3, .22, 0xa58e74); e.caja(78.6, 81, 4.95, 5.2, -.3, .2, 0x8c7059)
  e.pano(78.7, 81, 0, 5, 0xbdb7aa, .012, 'estuco')
  e.pano(75.95, 78.5, 2.72, 3.45, 0x4a3b33, .014); e.fino(() => { for (let i = 0; i < 4; i++) { e.pano(76.05 + i * .61, 76.55 + i * .61, 2.86, 3.32, 0xd3dada, .03, 'cristal'); e.pano(76.28 + i * .61, 76.32 + i * .61, 2.86, 3.32, 0x4a3b33, .036) } })
  e.persiana(76, 78.45, 2.66, 0x8b7466); e.caja(75.95, 78.5, 2.5, 2.7, 0, .1, 0x6d5a50)
  e.zocalo(.4, 0x9c9486, 'mamposteria', 78.6, 81)
  e.fino(() => { e.pano(78.65, 79.1, 1.2, 3.1, 0x8d8272, .02); e.linea(76.8, 4.2, 78.2, 3.6, .03, 0x2f2c2a); e.pano(77.2, 77.5, 4.35, 4.6, 0x6a5a4a, .02) })
  e.garabato(79.4, 80.7, 1.9, 0x8f9296); e.tubo(80.8, .2, 4.9, 0x8d4438)
})

// Esquina gris de Montes, de un piso, con letras en relieve ya ilegibles.
const esquinaGrisAyaM = medido(81, 88.4, (e) => {
  const gris = 0xd8d4ca
  e.caja(81, 88.4, 4.5, 4.78, -.25, .3, 0xb9ad99); e.caja(81, 88.4, 3.78, 3.9, 0, .1, tinte(gris, .92))
  e.zocalo(.7, 0x9e978a, 'mamposteria')
  e.vano('porton', 83.6, 85.1, .1, 3.45, 0x5a3f36, { hojas: 2, mont: .7 }); e.marco(83.6, 85.1, .1, 3.45, .18, 0xc9c4b8, .07)
  // Restos del rótulo en relieve: trazos sueltos, sin lectura posible.
  e.fino(() => { for (let i = 0; i < 9; i++) { const s = 82.4 + i * .48; e.linea(s, 4, s + (i % 2 ? .02 : .2), 4.36, .05, 0x9ea594, .05); if (i % 3) e.linea(s, 4.36, s + .24, 4.34, .05, 0x9ea594, .05); if (i % 2) e.linea(s + .02, 4.18, s + .2, 4.2, .05, 0x9ea594, .05) } })
  e.fino(() => { for (const [s, y, c] of [[83.75, 1.7, 0xe6e4dc], [84.5, 1.5, 0x9ec0d3], [81.6, 1.3, 0xe3e0d6], [82.1, 1.55, 0xd3d8d6]]) e.pano(s, s + .42, y, y + .55, c, .1) })
  e.garabato(81.4, 83.2, 2.2, 0xa8a69e); e.garabato(85.6, 87.6, 1.6, 0x7e858c)
  e.tubo(88.1, .1, 4.5, 0xa5402f, .14)
})

export const fachadasAyacuchoPlata = {
  condorAyaM, casonaTigoAyaM, publicoAyaM, gonzalesAyaM, neoclasicaEsquinaAyaM,
  parqueoAyaM, calaminasAyaM, ruinaAyaM, persianaMarronAyaM, esquinaGrisAyaM,
}
