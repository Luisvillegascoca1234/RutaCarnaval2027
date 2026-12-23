import { tigo } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { cespedVivo } from './jardinFachada'
import { volumen, cuatroAguas, dosAguas, verja, plantas, ventanaReja, cipresViejo, suelo,
  teja, chapa, crema, cal } from './colegiosPiezas'

// Colegio Anglo Americano, manzana este entre Baptista, Bolívar y Sucre.
// Panorámicas de agosto de 2015 e imagen satelital reciente: bloque de tres
// plantas con franjas verde agua, pabellón de vidrio y escudo, ala de
// primaria, aula de una planta hacia Bolívar, frente de Bolívar con techo
// rojo y tapia de Sucre.
const verdeAgua = 0x6fb3a2, nogal = 0x7a3e2c, azulTigo = 0x3e6eac, durazno = 0xe3a98a
const techoRojo = 0xc64d36, blanco = 0xf4f2ea

// Escudo escolar en relieve y rótulo arqueado sobre el acceso de Baptista.
function escudoYRotulo(g, a, y, d) {
  const { ring, panel, box, label } = g
  // Letrero arqueado «ANGLO AMERICAN SCHOOL» siguiendo la curva real de la foto.
  const arco = [
    ['ANGLO', -1.82, 1.08, 1.32, .34, .22],
    ['AMERICAN', 0, 1.42, 1.98, .34, 0],
    ['SCHOOL', 1.85, 1.08, 1.46, .34, -.22],
  ]
  for (const [txt, dx, dy, w, h, roll] of arco) {
    label(txt, a + dx, y + dy, d + .055, w, h, 0x264e44, 0, roll)
  }
  // Escudo circular: aro verde bosque, fondo crema dorado y blasón interior.
  ring(a, y, d + .04, 0, 0, .74, 0x2a5749, 20)
  ring(a, y, d + .05, .54, .54, .1, 0xe9ddb8, 20)
  panel(a, y, d + .055, .64, .72, 0xe8dcb9)
  panel(a, y + .04, d + .065, .44, .52, 0xb8332c)
  box(a, y + .05, d + .07, .44, .09, .02, 0x2a5749)
  box(a, y + .04, d + .07, .09, .5, .02, 0xe9ddb8)
}

// Frente a Baptista. a=0 junto al hueco de la cancha y a=W en la esquina
// de Sucre. La fachada se retira 4,1 m tras la verja blanca de la vereda.
function angloAmericano(g, detalle) {
  const { W, box, panel, plano } = g
  // Bloque de tres plantas de 11 m de fondo (visto desde Sucre); detrás sigue
  // el ala de dos plantas hacia el patio interior.
  const f = -4.1, fondo = -15.1, ala = -22, a0 = .9, a1 = W - 3.5, H = 10.5, H2 = 6.9
  verja(g, detalle, 0, W, -.18, { puerta: 9.1 })
  if (!detalle) {
    suelo(g, 0, W, -.36, f, .05, 0xc8c2b6)
    suelo(g, a1, W, f, ala, .05, 0xc5bfb3)
    volumen(g, a0, a1, f, fondo, 0, H, crema)
    box((a0 + a1) / 2, H + .12, (f + fondo) / 2, a1 - a0 + .4, .24, fondo - f - .4, 0xf4efe2)
    cuatroAguas(g, a0, a1, f, fondo, H + .22, 1.9, techoRojo, .52)
    volumen(g, a0 + .4, a1 - .3, fondo, ala, 0, H2, crema)
    box((a0 + a1) / 2, H2 + .08, (fondo + ala) / 2, a1 - a0 - .4, .18, ala - fondo, 0xf4efe2)
    cuatroAguas(g, a0 + .4, a1 - .3, fondo - .2, ala, H2 + .16, 1.4, techoRojo, .42)
    box((a0 + a1) / 2, .32, f + .03, a1 - a0, .64, .08, 0xd4c9ae)
    // Pabellón de vidrio de dos alturas en la entrada principal.
    volumen(g, 5.6, 12.6, f + 2.7, f, 0, 6.9, 0x7e8f96)
    box(9.1, 7.08, f + 1.32, 7.7, .34, 3.3, cal)
    panel(9.1, 3.45, f + 2.72, 7, 6.9, 0x91acb4, 'espejo')
    box(9.1, 3.45, f + 2.78, .62, 6.9, .14, cal)
    for (const x of [5.75, 12.45]) box(x, 3.45, f + 2.78, .3, 6.9, .14, cal)
    box(9.1, 3.62, f + 2.78, 7, .26, .12, cal)
    // Cipreses reales en las jardineras de las esquinas del frente.
    cipresViejo(g, W - 1.7, -2.1, 9.2, 2.2, .32, 5)
    cipresViejo(g, 1.8, -2.2, 8.2, 1.9, .28, 5)
  } else {
    for (const x of [7.1, 10.9]) box(x, 3.45, f + 2.76, .07, 6.9, .07, 0xdcd9d0)
    for (const y of [2.35, 5.4]) box(9.1, y, f + 2.76, 7, .07, .07, 0xdcd9d0)
    panel(10.9, 1.2, f + 2.8, 2.1, 2.3, 0x1d2326, 'cristal')
    g.railing(10.9, .02, f + 2.88, 2.2, 2.3, 0xf2f0ea)
    escudoYRotulo(g, 15.25, 5.28, f)
    // Cortinas cálidas visibles tras los cristales de las aulas (Street View).
    for (let k = 0; k < 3; k++) {
      const y = .25 + k * 3.3 + 1.7
      for (const x of [19.4, 22.6]) {
        if (x < a1 - 1.2) panel(x, y, f + .035, 2.2, 1.35, 0xa86854, 'cortina')
      }
    }
  }
  plantas(g, detalle, { a0, a1, d: f, pisos: 3, alto: 3.3, base: .25, ancho: 2.45, altoV: 1.5, paso: 3.2, marco: nogal,
    franja: verdeAgua, saltar: (k, i, x) => k < 2 && x > 5.1 && x < 17.9 })
  // Costado hacia Sucre: franjas verde agua envolviendo la esquina y caja de
  // escalera con ventanas angostas al centro y alféizares inclinados.
  const lado = plano(a1, f, a1, fondo)
  plantas(lado, detalle, { a0: .6, a1: 10.4, d: 0, pisos: 3, alto: 3.3, base: .25, ancho: 2.45, altoV: 1.5, paso: 4.1, marco: nogal,
    franja: verdeAgua, saltar: (k, i, x) => Math.abs(x - 5.5) < 1 })
  plantas(lado, detalle, { a0: 4.7, a1: 6.3, d: 0, pisos: 3, alto: 3.3, base: .5, ancho: .9, altoV: 2.1, paso: 3, marco: nogal })
  if (!detalle) {
    for (let k = 0; k < 3; k++) lado.box(5.5, .42 + k * 3.3, .14, 1.15, .22, .28, verdeAgua)
  }
  const trasera = plano(a1 - .3, fondo, a1 - .3, ala)
  plantas(trasera, detalle, { a0: .8, a1: 6.1, d: 0, pisos: 2, alto: 3.3, base: .25, ancho: 2, altoV: 1.4, paso: 2.6, marco: nogal,
    franja: verdeAgua })
}

// Esquina de Sucre: la verja blanca dobla desde Baptista y sigue el muro azul
// con publicidad pintada (agosto de 2015). a=0 en la esquina de Baptista.
function angloSucre(g, detalle) {
  const { W, box, label } = g, h = 2.78, v = 9
  verja(g, detalle, 0, v, -.18, { paso: 2.25 })
  if (!detalle) {
    volumen(g, v, W, 0, -.26, 0, h, azulTigo)
    box((v + W) / 2, h + .05, -.13, W - v, .1, .36, 0xe7e2d6)
    box((v + W) / 2, .18, .012, W - v, .36, .04, 0x6c7c8f)
    cipresViejo(g, 19.6, -2.6, 14.5, 3.2, .52, 6)
    return
  }
  label('No subas mañana,', 12.4, 2.18, .02, 3.4, .25, cal)
  label('lo que puedes subir ¡ya!', 12.8, 1.82, .02, 4.3, .23, cal)
  tigo(g, 17.6, 1.62, .02, .42)
  label('BEN10', 11, 1.12, .02, 1.6, .36, 0xb8d65a)
  garabato(g, 18.6, 22.8, 1.05, 0xe9e5da, .02)
  garabato(g, 9.6, 11.8, .72, 0x2a2a33, .02)
}

// Muro pintado de azul y durazno sobre Sucre, salón a dos aguas con su tanque
// de agua sobre cuatro pilares y cipreses del patio. a=0 al oeste.
function muroTigoAnglo(g, detalle) {
  const { W, box, round, label, quad, panel } = g, h = 2.78
  if (!detalle) {
    volumen(g, 0, 8.6, 0, -.26, 0, h, azulTigo)
    volumen(g, 8.6, 18.8, 0, -.26, 0, h, durazno)
    volumen(g, 18.8, W, 0, -.26, 0, h, azulTigo)
    box(W / 2, h + .05, -.13, W, .1, .36, 0xe7e2d6)
    box(W / 2, .18, .012, W, .36, .04, 0x7d7f86)
    // Salón interior a dos aguas y tanque elevado de hormigón.
    volumen(g, .6, 12.6, -3, -16.5, 0, 4.7, 0xefe6d2)
    dosAguas(g, .6, 12.6, -3, -16.5, 4.7, 2.35, chapa, { paralela: false, vuelo: .4, hastial: 0xefe6d2 })
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(6.6 + x * .75, 7.95, -11 + z * .75, .16, 2.5, .16, 0x9a958c)
    box(6.6, 9.25, -11, 2.1, .14, 2.1, 0xb5aea2)
    round(6.6, 9.3, 10.75, -11, 1.02, 0xdcd8cf, 1.08, 12)
    for (let i = 0; i < 12; i++) {
      const p = (k) => [6.6 + 1.08 * Math.cos(k * Math.PI / 6), 10.75, -11 + 1.08 * Math.sin(k * Math.PI / 6)]
      quad([6.6, 10.95, -11], p(i), p(i + 1), [6.6, 10.95, -11], 0xcfcac0)
    }
    cipresViejo(g, 16.2, -3.5, 15, 3.4, .58, 7)
    cipresViejo(g, 27.2, -3.8, 13, 2.8, .48, 6)
    return
  }
  panel(10.2, 1.62, .02, 2.1, 1.5, 0xf3f0e9)
  label('You', 10.2, 1.95, .03, 1.2, .36, 0x2a2a2a)
  panel(10.2, 1.36, .03, 1.3, .5, 0xc8282b)
  label('Tube', 10.2, 1.36, .04, 1.05, .3, cal)
  tigo(g, 6.2, 1.7, .02, .4)
  label('Internet Móvil Tigo', 4.3, 2.45, .02, 3.6, .2, cal)
  tigo(g, 21.8, 1.48, .02, .38)
  label('¿Qué estás haciendo?', 14.6, 2.3, .02, 3.6, .2, 0x3a4f8c)
  label('Con velocidad', 24.6, .7, .02, 2.4, .2, cal)
  for (const [a, b, y, c] of [[1, 5, .9, 0xe8e3d8], [12, 17.6, .8, 0x2d3a6b], [19.6, 25, 1.2, 0x2b2b30], [25.6, 30, .86, 0xf0ede6]])
    garabato(g, a, b, y, c, .022)
}

// Ala de una planta sobre Baptista junto a la esquina de Bolívar (reemplaza el
// adobe genérico previo): pequeña puerta blanca remetida y salón con cuatro
// ventanas altas enrejadas de blanco (Street View de Baptista). a=0 en Bolívar.
function angloBolivarBap(g, detalle) {
  const { W, box, panel } = g, H = 4.95, corte = 2.9
  if (!detalle) {
    // Arranque bajo que enlaza con el chaflán y puerta de servicio remetida.
    volumen(g, 0, corte, -.28, -8.2, 0, 4.55, 0xf1eee4)
    box(corte / 2, 2.8, .05, 1.6, .14, .7, 0xe7e3d8)
    // Salón principal de una planta con cornisa corrida y cubierta a cuatro aguas.
    volumen(g, corte, W, 0, -9.2, 0, H, 0xede3cb)
    box((corte + W) / 2, H - .14, .06, W - corte + .1, .28, .22, 0xf3ecd8)
    box((corte + W) / 2, .38, .025, W - corte, .76, .06, 0xd4c8ae)
    cuatroAguas(g, corte, W, 0, -9.2, H, 1.35, techoRojo, .48)
    // Puerta blanca remetida del costado norte (Street View).
    box(1.6, 1.32, -.24, 1.12, 2.44, .06, blanco)
  } else {
    box(1.6, 1.32, -.19, .04, 2.38, .04, 0xcac6bc)
    for (const y of [.8, 1.7]) box(1.6, y, -.195, .92, .62, .03, 0xe7e4da)
  }
  const n = 4, paso = (W - corte - 1.6) / n
  for (let i = 0; i < n; i++) {
    const wx = corte + .8 + (i + .5) * paso
    ventanaReja(g, detalle, wx, 2.48, 1.24, 2.15, blanco, 0xf6f5f0, .03, 2)
  }
}

// Primaria sobre Baptista hacia el hueco de la cancha: dos plantas con faja
// horizontal, ventanas de reja blanca, puerta doble blanca con vidrios altos y
// tercera planta retirada sobre el extremo sur (techo rosado/terracota).
function angloPrimaria(g, detalle) {
  const { W, box, panel } = g, H = 7.35, alto = W - 11.8
  if (!detalle) {
    volumen(g, 0, W, 0, -9.5, 0, H, 0xeee2c4)
    // Faja horizontal de forjado entre primera y segunda planta (Street View).
    box(W / 2, 3.55, .05, W + .08, .2, .16, 0xf4eee0)
    box(W / 2, H + .06, -.08, W + .14, .18, .52, 0xf4eee0)
    cuatroAguas(g, 0, alto, 0, -9.5, H + .14, 1.25, chapa, .5)
    volumen(g, alto, W, -1.1, -9.5, H, H + 3.1, 0xeee2c4)
    cuatroAguas(g, alto, W, -1.1, -9.5, H + 3.1, 1.15, 0xc97b72, .5)
    box(W / 2, .36, .025, W, .72, .06, 0xd4c7ab)
    // Puerta doble blanca con recerco y vidrios superiores (Street View).
    const px = W - 5.4
    box(px, 1.48, .01, 2.04, 2.75, .06, 0xe6e2d8)
    box(px, 1.44, .045, 1.76, 2.6, .04, blanco)
  } else {
    const px = W - 5.4
    box(px, 1.44, .072, .05, 2.55, .035, 0xc2beb4)
    for (const s of [-1, 1]) {
      panel(px + s * .42, 2.24, .072, .58, .58, 0x242a30, 'cristal')
      box(px + s * .42, 1.12, .072, .56, .88, .03, 0xe4e0d5)
    }
  }
  const px = W - 5.4
  plantas(g, detalle, { a0: .6, a1: W - .6, d: 0, pisos: 1, base: 0, ancho: 2.15, altoV: 1.42, paso: 4.1, marco: blanco,
    reja: 0xf6f5f0, alfeizar: 1.02, saltar: (k, i, x) => Math.abs(x - px) < 1.8 })
  plantas(g, detalle, { a0: .6, a1: W - .6, d: 0, pisos: 1, base: 3.65, ancho: 1.55, altoV: 1.65, paso: 4.1, marco: blanco,
    reja: 0xf6f5f0, alfeizar: .72, hojas: 3 })
  plantas(g, detalle, { a0: alto + .4, a1: W - .6, d: -1.1, pisos: 1, base: H, ancho: 2.1, altoV: 1.25, paso: 4.1, marco: blanco, alfeizar: .82 })
}

// Ala de una planta sobre Bolívar con ventanas altas enrejadas de blanco,
// entrada blanca con montante y techo rojo (satélite). a=0 hacia Linares,
// a=W en la esquina de Baptista.
function angloBolivar(g, detalle) {
  const { W, box, panel } = g, H = 4.72
  if (!detalle) {
    volumen(g, 0, W, 0, -8.2, 0, H, 0xf3f0e6)
    box(W / 2, H - .1, .06, W + .1, .22, .22, blanco)
    cuatroAguas(g, 0, W, 0, -8.2, H, 1.4, techoRojo, .55)
    box(W / 2, .42, .025, W, .84, .06, 0xd4cfc2)
    // Entrada por Bolívar: puerta blanca de madera con montante acristalado.
    const px = 4.2
    box(px, 1.52, .01, 1.58, 2.86, .06, 0xe6e2d8)
    box(px, 1.28, .045, 1.26, 2.26, .04, blanco)
    panel(px, 2.66, .055, 1.26, .42, 0x242a30, 'cristal')
  } else {
    const px = 4.2
    box(px, 1.28, .072, .045, 2.22, .035, 0xc2beb4)
    for (let i = 1; i < 5; i++) box(px - .63 + 1.26 * i / 5, 2.66, .072, .035, .42, .035, blanco)
  }
  for (const c of [8.6, 15.2, 21.8]) for (const k of [-1, 0, 1])
    ventanaReja(g, detalle, c + k * 1.86, 2.34, 1.16, 1.98, 0xf0eee6, 0xf6f5f0, .03, 2)
  ventanaReja(g, detalle, W - 1.5, 2.34, 1.16, 1.98, 0xf0eee6, 0xf6f5f0, .03, 2)
}

// Chaflán de Baptista y Bolívar: misma ala baja y encalada, ventana enrejada y
// faldón rojo inclinado doblando la esquina.
function angloEsquina(g, detalle) {
  const { W, box, quad } = g, H = 4.72
  if (!detalle) {
    volumen(g, 0, W, 0, -.9, 0, H, 0xf3f0e6)
    box(W / 2, H - .08, .06, W + .22, .2, .2, blanco)
    quad([-.25, H, .42], [W + .25, H, .42], [W - .15, H + .85, -1.2], [.15, H + .85, -1.2], techoRojo)
    box(W / 2, .42, .025, W, .84, .06, 0xd4cfc2)
  }
  ventanaReja(g, detalle, W / 2, 2.34, 1.16, 1.98, 0xf0eee6, 0xf6f5f0, .03, 2)
}

// Casa de líneas aerodinámicas tras un jardín. a=0 al este: el ala de
// dos plantas remata en una esquina redonda, la torre cilíndrica se
// adelanta junto al cuerpo principal y el adobe desconchado del vecino
// cierra el lote al oeste.
function torreDecoBolivar(g, detalle) {
  const { W, box, round, quad, panel } = g
  const cx = 8.2, cd = -3.55, r = 2.25, R = 1.6, ruina = 12.5
  const tapa = (x, y, d, rad, c, n) => {
    for (let i = 0; i < n; i++) {
      const p = (k) => [x + rad * Math.cos(k * 2 * Math.PI / n), y, d + rad * Math.sin(k * 2 * Math.PI / n)]
      quad([x, y, d], p(i), p(i + 1), [x, y, d], c)
    }
  }
  const reja = { murete: .95, alto: 1.02, barra: 0x6b6d6a, muro: 0xe9e6de, pilar: 0xe9e6de, paso: 2.5 }
  verja(g, detalle, 0, 3.1, -.15, reja)
  verja(g, detalle, 5.6, ruina, -.15, reja)
  if (!detalle) {
    volumen(g, 3.1, 5.6, -.02, -.3, 0, 2.42, 0xeeebe3)
    box(4.35, 2.47, -.16, 2.6, .1, .4, 0xdcd8ce)
    suelo(g, .2, ruina - .2, -.3, -3.2, .045, 0x7d8f5c); cespedVivo(g, .2, ruina - .2, -.32, -3.1, .045, 0x7d8a5c)
    volumen(g, .3 + R, 6, -3, -11, 0, 6.62, 0xf2efe6)
    volumen(g, .3, .3 + R, -3 - R, -11, 0, 6.62, 0xf2efe6)
    round(.3 + R, 0, 6.62, -3 - R, R, 0xf2efe6, R, 14)
    tapa(.3 + R, 6.62, -3 - R, R, 0xe6e2d8, 14)
    box(3.15, 6.62, -7, 5.7, .02, 8, 0xe6e2d8)
    for (const y of [3.12, 6.5]) box(3.95, y, -2.93, 4.1, .16, .14, 0xe7e2d7)
    for (const y of [3.04, 6.42]) round(.3 + R, y, y + .16, -3 - R, R + .07, 0xe7e2d7, R + .07, 14)
    round(2.6, 6.62, 8.1, -8.6, .72, 0x9b3b2e, .72, 10)
    tapa(2.6, 8.1, -8.6, .72, 0x8a3328, 10)
    volumen(g, 6, 11, -4.4, -12.5, 0, 7.42, 0xf2efe6)
    box(8.5, 7.5, -8.45, 5.2, .16, 8.3, 0xe4e0d6)
    round(cx, 0, 10.5, cd, r, 0xf3f0e8, r, 18)
    tapa(cx, 10.5, cd, r, 0xe6e2d8, 18)
    for (const y of [3.25, 6.9, 10.42]) round(cx, y, y + .16, cd, r + .1, 0xe7e2d7, r + .1, 18)
    box(6.05, 2.85, -2.55, 1.5, .12, 1.1, 0xe9e6de)
    volumen(g, ruina, W, 0, -6.5, 0, 5.2, 0xa88b6c)
    g.mosaico((ruina + W) / 2, 2.6, .01, W - ruina, 5.2, 0xb09272, 'estuco', 2.2, 1.4)
  }
  for (const da of [-1.35, 0, 1.35]) {
    const dd = cd + Math.sqrt(r * r - da * da)
    ventana(g, detalle, cx + da, 5.15, .86, 1.1, 0x7a3b2c, 'cristal', dd + .03, 2)
    ventanaReja(g, detalle, cx + da, 1.75, .92, 1.3, 0xf2efe6, 0xf4f3ee, dd + .03, 2)
  }
  for (const x of [2.6, 4.3]) {
    ventana(g, detalle, x, 4.9, 1.15, 1.05, 0x6d6f6c, 'cristal', -2.97, 2)
    ventanaReja(g, detalle, x, 1.7, 1.2, 1.25, 0xf2efe6, 0xf4f3ee, -2.97, 2)
  }
  vano(g, detalle, 4.35, 1.02, 2.2, 0x8d2f2a, 'madera', 0x8d2f2a, .01)
  if (detalle) {
    panel(6.05, 1.3, -4.38, 1.05, 2.3, 0x5f3427, 'madera')
    garabato(g, 13, 16.2, 1.5, 0x34302e, .02)
    garabato(g, 3.3, 5.4, 1.6, 0x2a2a33, .02)
  }
}

export const colegioAnglo = { angloAmericano, angloSucre, muroTigoAnglo, angloBolivarBap, angloPrimaria, angloBolivar, angloEsquina, torreDecoBolivar }
