import { garabato } from './potosiNorteCasas'
import { volumen, cuatroAguas, suelo } from './colegiosPiezas'
import { lados, hierro, tinte, pano, caja, vano, hoja, marquesina } from './piezasBolivarEste'
import { prisma, vidriera, cierro, ventanas } from './fachadasSucreColegios'
import { mata } from './fachadasMurguiaColegios'
import { cespedVivo } from './jardinFachada'

// Linares entre Bolívar y Murguía y las dos esquinas de la calle, según
// las panorámicas de agosto de 2015 (ver fuentes-centro.md). `a` va de
// izquierda a derecha mirando desde la calle y d es positivo hacia ella.
const tejas = 0xb06d55, pino = 0xc08a45, caoba = 0x5a2b28, piedra = 0xa99c8b, ladrillo = 0xa8705a
const teselar = ({ mosaico }, a0, a1, y0, y1, d, c = 0xd3cfc6, t = 'ladrillo') => mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, t, 1.9, .92)
// Alero de teja sobre la vereda, con las bocas de las canales a la vista.
function alero(g, detalle, a0, a1, y0, y1, vuelo, c = tejas) {
  if (!detalle) { marquesina(g, a0, a1, y0, y1, vuelo, c); caja(g, a0, a1, y0 - .12, y0 - .02, 0, vuelo - .08, 0xe5dcc6) } else for (let a = a0 + .1; a < a1; a += .26) {
    g.quad([a, y1 + .03, .02], [a + .11, y1 + .03, .02], [a + .11, y0 + .03, vuelo + .02], [a, y0 + .03, vuelo + .02], tinte(c, .78))
    g.box(a + .18, y0 + .03, vuelo, .15, .09, .06, tinte(c, 1.1))
  }
}

// Esquinas con Sucre y con Bolívar ───────────────────────────────────

// Casa blanca de dos pabellones de teja unidos por un cuerpo bajo.
function pabellonesLin(g, detalle) {
  const { W, panel, box } = g, muro = 0xeeebe3, z = 0xc2b190
  if (!detalle) {
    volumen(g, 0, 4.9, 0, -5.5, 0, 4.5, muro); volumen(g, 4.9, 12.4, -.25, -5.5, 0, 3.45, muro); volumen(g, 12.4, W, 0, -5.5, 0, 4.5, muro)
    pano(g, 0, 4.9, .05, .95, z, .012, 'piedra'); pano(g, 4.9, 12.4, .05, .95, z, -.238, 'piedra'); pano(g, 12.4, W, .05, .95, z, .012, 'piedra')
    cuatroAguas(g, 0, 4.9, 0, -5.5, 4.5, 1.1, 0x9a7a68, .5); cuatroAguas(g, 12.4, W, 0, -5.5, 4.5, 1.1, 0x9a7a68, .5)
    for (const [a0, a1] of [[-.4, 5.3], [12, W + .4]]) caja(g, a0, a1, 4.36, 4.5, 0, .5, 0x4a2f28)
    g.quad([4.9, 3.45, .35], [12.4, 3.45, .35], [12.4, 4.25, -2.9], [4.9, 4.25, -2.9], 0xa28a78); caja(g, 4.9, 12.4, 3.36, 3.48, .2, .4, 0xe6e4dc)
    box(6.9, 1.9, -.16, .1, 3.2, .1, 0x5d5048)
  }
  vano(g, detalle, 1.9, 2.9, 1.15, 2.85, caoba, { tile: 'cortina', reja: hierro })
  vano(g, detalle, W - 2.4, W - 1.35, 1.3, 3.1, caoba, { tile: 'cortina', reja: hierro })
  vano(g, detalle, 9.4, 10.5, 1.1, 2.75, 0x3f2723, { tile: 'cortina', reja: hierro, d: -.2 })
  hoja(g, detalle, 11.4, 12.3, 2.75, 0x4a2a25, { d: -.21 })
  if (detalle) { garabato(g, .4, 1.6, 2, 0x3a3b3d); garabato(g, 3.1, 4.6, 1.9, 0x3a4a5c); garabato(g, 7.4, 9.1, 1.9, 0x3b3b3d, -.22); for (let x = 5; x < 12.4; x += .3) panel(x, 3.42, .41, .06, .1, 0xb7aca0) }
}

// Casa blanca de carpintería negra: galería de tableros y ventanales
// verticales sobre los portones de la planta baja.
function negroLin(g, detalle) {
  const { W, H, panel, box, frame } = g, negro = 0x2a2827, tiza = 0xf2efe8
  if (!detalle) {
    volumen(g, 0, W, -.02, -8, 0, H - .5, tiza); volumen(g, 1.2, W, .75, 0, 2.95, H - .35, tiza)
    volumen(g, .2, W + .15, 1.15, -8.2, H - .35, H - .1, negro); volumen(g, .2, W + .1, 1, -8, H - .1, H, 0x55514d)
    panel((1.35 + W) / 2, 4.9, .765, W - 1.6, 1.65, 0x5a6d78); volumen(g, 3.5, 3.75, .8, .7, 2.95, 6.2, tiza)
    panel((1.35 + W) / 2, 3.45, .765, W - 1.6, .85, tiza)
    for (const y of [3.02, 3.95, 4.05, 5.75]) panel((1.2 + W) / 2, y, .78, W - 1.2, .09, negro)
    box(1.25, 3.4, .5, .16, 6.8, .16, negro); box(W - .1, 4.7, .7, .14, 3.5, .14, negro)
    panel(W / 2, .3, .012, W, .55, 0xc9c5bc)
  } else {
    const n = 6, b = (W - 1.7) / n
    for (let k = 0; k <= n * 2; k++) panel(1.4 + k * b / 2, 4.9, .785, k % 2 ? .12 : .2, 1.65, negro)
    for (let k = 0; k < n; k++) { frame(1.4 + (k + .5) * b, 3.48, .8, .56, .56, negro, .09, .05); panel(1.4 + (k + .5) * b, 3.48, .79, .5, .5, 0x6d6964); panel(1.4 + (k + .5) * b, 3.48, .795, .22, .22, 0x45423f); for (const s of lados) panel(1.4 + (k + .5) * b + s * b * .4, 3.48, .785, .05, .8, negro) }
    garabato(g, 1.6, 3, 1, 0xc05a6a)
  }
  hoja(g, detalle, 3.3, 4.4, 2.65, negro, { marco: 0x171615, paneles: 0x3f3c3a }); hoja(g, detalle, 5.05, W - .45, 2.6, negro, { marco: 0x171615, hojas: 4, paneles: 0x3f3c3a })
  vano(g, detalle, 1.5, 2.85, 1.35, 2.7, negro, { tile: 'cristal', reja: negro })
}

// Portón de chapa parda entre machones de piedra.
function portonLin(g, detalle) {
  const { W, panel } = g, chapa = 0x7d5f5b
  if (!detalle) {
    volumen(g, 0, .45, .1, -.35, 0, 2.55, piedra); pano(g, .02, .43, 0, 2.5, 0xcabfa8, .11, 'piedra')
    volumen(g, .45, W, 0, -.06, .05, 2.35, chapa); suelo(g, 0, W, -.1, -8, .04, 0x9a9184)
    volumen(g, .3, W, -8, -8.3, 0, 3.4, 0xe6e2d8)
  } else for (const x of [.5, 1.35, 2.15, W - .05]) panel(x, 1.2, .012, .05, 2.28, tinte(chapa, .7))
}

// Edificio salmón de la esquina: cuerpo bajo con terraza de baranda
// blanca, torre de tres plantas y machón de laja irregular entre los dos.
function naranjaLin(g, detalle) {
  const { W, H, panel, railing, r } = g, salmon = 0xe3a57f, vivo = 0xd9854f, blanca = 0xf3f1ea, lateral = g.p.lateral
  const torre = lateral ? W : 5.2
  if (!detalle) {
    volumen(g, 0, torre, 0, -9, 0, 3.1, vivo); volumen(g, 0, torre, .55, -9, 3.1, 6.95, salmon); volumen(g, -.02, torre, .8, -9, 6.95, 7.2, 0xefe2cc)
    volumen(g, 0, torre, .6, .5, 6.2, 6.4, vivo); pano(g, 0, torre, .05, .8, 0xa9a08e, .012, 'piedra')
    if (!lateral) {
      volumen(g, 5.2, W, 0, -9, 0, H, salmon); volumen(g, 5.1, W + .1, .22, -9, H, H + .22, blanca)
      volumen(g, 5.2, 6.7, .16, 0, 0, H - .1, 0xc9bda2); panel(6, 5.6, .18, .42, 5.4, 0x9db3b0)
      for (const y of [3.25, 6.3]) pano(g, 6.7, W, y - .1, y + .1, vivo, .02)
      // Pérgola amarilla de la azotea.
      g.quad([2, 8.6, .3], [5.1, 8.6, .3], [5.1, 9.2, -3], [2, 9.2, -3], 0xd9a23a); for (const x of [2.1, 5]) g.box(x, 7.9, .3, .12, 1.5, .12, 0xb8862c)
      panel(3.95, 1.45, .02, 1.7, 2.8, 0x4a2a28)
    }
  } else {
    railing(torre / 2, 7.2, .7, torre - .1, .85, blanca, true)
    if (!lateral) {
      for (let k = 0; k < 70; k++) { const x = 5.25 + (k % 5) * .3, y = .25 + Math.floor(k / 5) * .68; if (Math.abs(x + .15 - 6) < .3 && y > 2.6 && y < 8.4) continue; panel(x + .14, y + .1 * r(), .175, .2 + .08 * r(), .5, [0xb7a98c, 0xd8cdb4, 0xa79a80][k % 3]) }
      for (let k = 0; k < 9; k++) panel(5.65 + (k % 3) * .3, 3.2 + k * .6, .19, .02, .5, 0xe9efec)
      for (let k = 0; k <= 8; k++) panel(3.12 + k * .21, 1.45, .06, .03, 2.8, blanca)
      for (let y = .35; y < 2.8; y += .42) for (let k = 0; k < 4; k++) g.ring(3.33 + k * .42, y, .065, .13, .13, .025, blanca, 8)
      garabato(g, .4, 2.6, .95, 0x2b2b2c); garabato(g, 7.4, 8.6, 1.2, 0x3a3a3c)
    }
    for (const [x, y] of lateral ? [[2, 5.6], [5.8, 4.1]] : [[1.2, 5.4], [.6, 4.2], [7.6, 8.8], [9, 7.4], [8, 4.4]]) for (let k = 0; k < 5; k++) panel(x + .5 * Math.sin(k * 2.1), y + .3 * Math.cos(k * 1.7), lateral || x < 5.2 ? .56 : .012, .5 - .06 * k, .16 + .05 * (k % 3), 0xf0d9c6)
  }
  const o = { tile: 'cortina', hojas: 4 }
  if (lateral) {
    ventanas(g, detalle, [[.5, 3.7, 4.3, 6.1]], blanca, { ...o, d: .58 }); ventanas(g, detalle, [[.6, 2.8, 1.3, 2.7]], blanca, { ...o, reja: blanca })
  } else {
    ventanas(g, detalle, [[.3, 3.1, 4.4, 6.15], [3.35, 5, 4.4, 6.15]], blanca, { ...o, d: .58 }); ventanas(g, detalle, [[1, 2.5, 1.3, 2.75]], blanca, { ...o, reja: blanca })
    ventanas(g, detalle, [[8.4, 11, 7, 8.4], [8.2, 10.8, 3.9, 5.3], [8, 10.6, .8, 2.3, { reja: blanca }]], blanca, o)
  }
}

// Canto achaflanado de la misma casa: planta baja viva y vuelo salmón.
function ochavaNaranjaLin(g, detalle) {
  const { W } = g
  if (!detalle) {
    volumen(g, 0, W, 0, -1.2, 0, 3.1, 0xd9854f); volumen(g, -.45, W + .45, .5, -1.2, 3.1, 6.95, 0xe3a57f); volumen(g, -.6, W + .6, .72, -1.2, 6.95, 7.2, 0xefe2cc); pano(g, 0, W, .05, .8, 0xa9a08e, .012, 'piedra')
  } else g.railing(W / 2, 7.2, .62, W + .9, .85, 0xf3f1ea, true)
}

// Linares, acera oeste, Bolívar–Sucre ─────────────────────────────────

// Casona blanca de alero pintado: friso de estarcidos, canes blancos y
// guardapolvos granates que abrazan la cabeza de cada balcón.
function frisoLin(g, detalle) {
  const { W, H, panel, box } = g, blanco = 0xf0eee8, granate = 0x7a3f38
  if (!detalle) {
    pano(g, 0, W, .05, 1.25, 0xb9ad9d, .012, 'piedra'); caja(g, 0, W, 1.22, 1.34, 0, .1, 0xc9beae)
    pano(g, 0, W, 6.35, 6.95, 0xdfe3dc, .012); caja(g, 0, W, 6.25, 6.35, 0, .12, 0xcfd3ca)
    caja(g, 0, W, 6.95, 7.12, 0, 1, 0xe9e4d6); caja(g, 0, W, 7.12, 7.3, .9, 1.12, 0x8d9290)
    for (let x = .7; x < W; x += 1.9) caja(g, x - .1, x + .1, 6.7, 6.95, 0, .85, blanco)
  } else {
    for (let x = .25; x < W; x += .5) { g.ring(x, 6.65, .03, .1, .13, .03, 0x9aa79c, 8); panel(x + .25, 6.65, .03, .06, .34, 0x9aa79c) }
    garabato(g, 6.2, 9.4, 1.6, 0x3b3c3e); garabato(g, 10, 12.8, .8, 0x3a8aa5); garabato(g, 7.6, 8.6, .75, 0xb8434a)
  }
  for (const x of [1.2, 5, 9.6, 14.4]) {
    if (!detalle) { caja(g, x - 1, x + 1, 4.75, 5.3, 0, .1, granate); for (const s of lados) caja(g, x + s * .82 - .18, x + s * .82 + .18, 3.7, 4.75, 0, .1, granate) }
    vano(g, detalle, x - .58, x + .58, 1.7, 4.7, 0x4a2c28, { tile: 'cortina', hojas: 2 })
    if (detalle) { for (const f of [.42, .62, .82]) panel(x, 1.7 + 3 * f, .12, 1.16, .05, 0x4a2c28); g.railing(x, 1.7, .18, 1.2, .85, 0x3a2a27) }
  }
  if (!detalle) box(W - .12, 3.4, .08, .12, 6.4, .12, 0xb9b8b2)
}

// Cochera de dintel de hormigón y tramos de reja parda sobre laja, con la
// casa crema al fondo del patio.
function patioLin(g, detalle) {
  const { W, panel, r } = g, hormigon = 0xcfc6b4, pardo = 0x4e2b27
  if (!detalle) {
    suelo(g, 0, W, -.2, -8, .04, 0xa79d8c)
    for (const x of [.05, 3.75]) volumen(g, x, x + .45, .12, -.4, 0, 2.65, hormigon)
    volumen(g, 0, 4.25, .18, -.45, 2.65, 3.05, hormigon); volumen(g, -.05, 4.3, .24, -.5, 3.05, 3.13, 0xa5574a)
    volumen(g, 4.2, W, .05, -.25, 0, 1.1, 0xb3a894)
    for (const x of [6.4, W - .4]) volumen(g, x, x + .4, .1, -.3, 0, 2.95, hormigon)
    pano(g, .5, 3.75, .05, 2.2, pardo, -.1); pano(g, .5, 3.75, 2.2, 2.6, 0x8b8f8e, -.1)
    volumen(g, .5, W - .2, -8, -13, 0, 6.2, 0xe5dcbf); volumen(g, 3.4, 7.2, -7.6, -13, 6.2, 8.4, 0xe5dcbf)
  } else {
    for (let k = 0; k < 44; k++) panel(4.35 + (k % 11) * .47 + .1 * r(), .18 + Math.floor(k / 11) * .27, .056, .36, .2, [0xc9bfaa, 0x9d927e, 0xb5aa95][k % 3])
    for (const x of [.5, 1.6, 2.7, 3.75]) panel(x, 1.35, -.08, .07, 2.6, tinte(pardo, .7))
    for (const y of [.75, 1.45]) panel(2.1, y, -.08, 3.2, .05, tinte(pardo, .7))
  }
  if (!detalle) for (const [a0, a1] of [[4.25, 6.4], [6.8, W - .4]]) pano(g, a0, a1, 1.1, 2, pardo, -.06)
  cierro(g, detalle, 4.25, 6.4, 1.1, 2.85, -.02, pardo, { paso: .2 }); cierro(g, detalle, 6.8, W - .4, 1.1, 2.85, -.02, pardo, { paso: .2 })
  for (const [x, y, d] of [[1.8, 3.9, -7.97], [1.8, 1.4, -7.97], [5.2, 6.9, -7.57], [5.2, 4.3, -7.97]]) vano(g, detalle, x - .9, x + .9, y, y + 1.1, 0x54382f, { tile: 'cristal', hojas: 3, d })
}

// Casa salmón moderna de dos plantas con paño corrido de ventanas y el
// acceso retranqueado en su extremo.
function salmonLin(g, detalle) {
  const { W, H, box } = g, salmon = 0xdda27a, claro = 0xecc9ad, marco = 0x5e332c
  if (!detalle) {
    volumen(g, 0, 5.7, 0, -8, 0, H, salmon); volumen(g, 5.7, W, -1.2, -8, 0, H - .9, salmon)
    volumen(g, 0, 5.7, .5, 0, 2.95, H, salmon); pano(g, .9, 5.6, 3.15, 5.6, claro, .51); pano(g, .05, 5.65, .6, 2.9, 0xe6cbb0, .012); pano(g, .05, 5.65, .05, .6, 0xb9957e, .014, 'piedra')
    volumen(g, -.05, 5.8, .56, -8, H, H + .14, 0xc97f52); volumen(g, 5.7, W, -.9, -8, H - .9, H - .7, 0xd99468)
    box(5.45, 1.3, .06, .35, .5, .1, 0xcfcac0)
  }
  vidriera(g, detalle, [[1, .5], [5.7, .5]], 4.1, 5.35, marco, { paso: .66, barras: [.66], tela: 0xcfcbbf })
  vidriera(g, detalle, [[5.75, -1.2], [W - .3, -1.2]], 3.9, 4.9, marco, { paso: .6, tela: null })
  vano(g, detalle, .9, 3.6, 1.35, 2.6, marco, { tile: 'cortina', reja: 0x7a4a40, hojas: 4 })
  hoja(g, detalle, 4.35, 5.6, 2.45, 0x4e2a28, { marco: 0x3a1f1d }); hoja(g, detalle, 6.3, 7.6, 2.45, 0x4e2a28, { marco: 0x3a1f1d, d: -1.17 })
}

// Casa de adobe labrado, retirada: vanos trilobulados entre impostas y
// un antejardín cerrado con estacas entre machones de piedra.
function labradaLin(g, detalle) {
  const { W, panel, box, quad, ring, r } = g, adobe = 0x9f8062, claro = 0xb39273, f = -2.8, n = 5
  if (!detalle) {
    suelo(g, 0, W, -.1, f, .3, 0x7d8052); cespedVivo(g, 0, W, -.2, f, .3, 0x7d8052)
    volumen(g, 0, W, f, -9, 0, 5.1, adobe); caja(g, 0, W, 4.05, 4.25, f, f + .2, claro); caja(g, 0, W, 5, 5.2, f - .3, f + .28, claro)
    volumen(g, 0, 3, -.2, f, 0, 4.6, 0xb79a7a)
    volumen(g, 0, W, .06, -.24, 0, .8, 0xa9927a)
    for (let k = 0; k < n; k++) {
      const x = 4.2 + k * 2.5
      panel(x, 2.35, f + .02, .78, 1.9, 0x5d7680); for (const [dx, dy, q] of [[-.24, 3.35, .2], [.24, 3.35, .2], [0, 3.55, .24]]) ring(x + dx, dy, f + .022, 0, 0, q, 0x4a5d66, 12)
      caja(g, x - .62, x + .62, 1.2, 1.36, f, f + .14, claro); ring(x, 4.62, f + .04, .16, .16, .08, claro, 14); quad([x - .22, 4.32, f + .04], [x + .22, 4.32, f + .04], [x, 4.55, f + .04], [x, 4.55, f + .04], claro)
    }
    for (let k = 0; k <= 4; k++) { const x = .3 + k * (W - .6) / 4; box(x, 1.35, -.09, .5, 2.7, .5, 0xb59a88); quad([x - .27, 2.7, .18], [x + .27, 2.7, .18], [x + .2, 2.95, -.09], [x - .2, 2.95, -.09], 0xc0a696) }
      } else {
    for (let x = .7, k = 0; x < W - .5; x += .24, k++) { if ((x - .3) % ((W - .6) / 4) < .3) continue; const h = 1.75 + .16 * r(); quad([x - .05, .72, 0], [x + .05, .72, 0], [x + .05, h, 0], [x - .05, h, 0], 0xb5aa98); quad([x - .05, h, 0], [x + .05, h, 0], [x, h + .16, 0], [x, h + .16, 0], 0xb5aa98) }
    for (const y of [1, 1.55]) box(W / 2, y, -.03, W - .8, .07, .04, 0x9c9080)
    for (let k = 0; k < n; k++) { const x = 4.2 + k * 2.5; for (const dx of [-.39, 0, .39]) panel(x + dx, 2.35, f + .04, .06, 1.9, 0xc9cdc6); for (const y of [1.9, 2.5, 3.1]) panel(x, y, f + .04, .78, .04, 0xc9cdc6) }
    for (let y = .4; y < 5; y += .34) panel(W / 2, y, f + .008, W, .015, 0x86694d)
  }
  for (const [x, r0, h] of [[1.6, .9, 2.3], [5.6, .7, 1.4], [8.9, .9, 1.9], [12.4, .7, 1.5]]) mata(g, detalle, x, .3, -1.4, r0, h, x < 3 ? 0xa39671 : 0x5f7a45)
}

// Linares, acera este, Sucre–Murguía ──────────────────────────────────

// Fachada de Linares del chalé de ladrillo: portada de la esquina, muro,
// terraza de cantos redondos y el gran hastial crema de carpintería de pino.
function hastialLin(g, detalle) {
  const { W, panel, box, quad, round, line } = g, rojo = 0x9d6354, viga = 0xe9dfc6, madera = 0x9f7038
  const m = 9.7, y0 = 6.05, y1 = 8.7
  if (!detalle) {
    volumen(g, 2.9, W, 0, -.28, 0, 2.6, rojo); teselar(g, 2.9, W, .05, 2.6, .012)
    volumen(g, 0, 2.9, -.5, -.7, 0, 2.6, rojo); volumen(g, 2.7, 9.6, .1, -.36, 2.6, 2.75, viga)
    // Portada de columnas en la esquina.
    for (const x of [1.25, 2.75]) round(x, 0, 3, .02, .2, viga, .2, 12)
    volumen(g, .9, 3.05, .3, -.6, 2.95, 3.22, viga); quad([.7, 3.22, .45], [3.3, 3.22, .45], [3.3, 3.62, -.7], [.7, 3.62, -.7], tejas); panel(2, 1.4, 0, 1.15, 2.75, madera)
    // Terraza y casa.
    volumen(g, 8, W, 0, -.7, 2.75, 4.35, rojo); teselar(g, 8, W, 2.95, 4.3, .012); round(9.8, 2.8, 4.35, -.1, .95, rojo, .95, 16); round(14.9, 2.8, 4.35, -.1, .55, rojo, .55, 14)
    volumen(g, 7.95, W + .05, .12, -.7, 4.35, 4.5, viga); round(9.8, 4.35, 4.5, -.1, 1.08, viga, 1.08, 16); volumen(g, 8.4, W, .14, -.3, 2.62, 2.85, viga)
    for (const x of [9.35, 12.75]) round(x, 0, 2.7, .1, .21, viga, .21, 12)
    volumen(g, 6.2, 13.4, -.75, -9, 4.4, y0, 0xe9d9b0)
    quad([6.2, y0, -.75], [13.4, y0, -.75], [m, y1, -.75], [m, y1, -.75], 0xe9d9b0)
    quad([5.3, y0 - .35, -.3], [m, y1 + .12, -.3], [m, y1 + .12, -9.4], [5.3, y0 - .35, -9.4], tejas); quad([m, y1 + .12, -.3], [14.2, y0 - .25, -.3], [14.2, y0 - .25, -9.4], [m, y1 + .12, -9.4], tejas)
    for (const [a, b] of [[5.3, y0 - .35], [14.2, y0 - .25]]) { line(a, b, m, y1 + .05, -.28, .24, viga); quad([a, b - .02, -.3], [m, y1 + .08, -.3], [m, y1 + .08, -.75], [a, b - .02, -.75], 0xe2d1a4) }
    volumen(g, 1.5, 7, -2.4, -9, 0, 4.5, 0xe2d4b0); cuatroAguas(g, 1.5, 7, -2.4, -9, 4.5, 1, tejas, .6)
    volumen(g, 14.6, 15.1, -.9, -1.4, 4.4, 6.2, rojo); volumen(g, 13.4, W, -2.6, -9, 0, 5.2, 0xe2d4b0)
    for (const x of [8.55, 10.85]) volumen(g, x - .16, x + .16, -.55, -.76, 4.4, 6.6, rojo)
    panel(m, 6.95, -.73, 1.5, .9, 0x4b4a44); panel(14.2, 5, -2.58, 1.4, .8, 0x6d7a80)
  } else {
    for (let x = 1.5; x < 2.6; x += .18) panel(x, 1.4, .012, .025, 2.7, 0x6d4a24)
    for (const [a, y] of [[3.6, 1.6], [5.4, 1.7], [9.9, 1.1], [11.2, 1.5]]) garabato(g, a, a + 1.4, y, 0x2f2f31, .022)
    for (const x of [m - .72, m - .2, m + .2, m + .72]) panel(x, 6.95, -.71, .07, .9, madera)
  }
  vidriera(g, detalle, [[6.7, -.75], [8.4, -.75]], 4.6, 5.95, madera, { paso: .8, barras: [.25, .5, .75], tela: 0xb9b09a })
  vidriera(g, detalle, [[8.75, -.75], [10.65, -.75]], 4.5, 6.2, madera, { paso: .95, tela: 0x6d5f50 })
  vidriera(g, detalle, [[11.05, -.75], [13.1, -.75]], 4.6, 5.95, madera, { paso: 1, barras: [.25, .5, .75], tela: 0xb9b09a })
  if (!detalle) panel(11, 2.3, .02, 2.8, .36, 0x5c4c30)
  hoja(g, detalle, 13.05, 15.3, 2.55, madera, { marco: 0x6d4a24, hojas: 3 })
}

// Casa de piedra laminada con balcón de esquina bajo aleros pardos y la
// larga pestaña de teja que cubre los portones.
function lajaLin(g, detalle) {
  const { W, panel, box, railing } = g, laja = 0xa08c7c, crema = 0xe9dcc2, pardo = 0x5b3a30
  if (!detalle) {
    volumen(g, 0, W, -.15, -9, 0, 3.4, laja); volumen(g, .4, 7.6, -1.6, -9, 3.4, 5.9, crema); volumen(g, 7.6, W, -.3, -9, 3.4, 7.3, crema)
    volumen(g, .3, 7.8, -.1, -1.6, 3.35, 3.95, 0xb9a18e); volumen(g, 6.6, 7.7, -.4, -1.7, 3.9, 5.8, laja)
    teselar(g, .3, 7.8, 3.35, 3.95, -.09, 0xd8c0b2, 'piedra'); teselar(g, 0, W, .05, 2.7, -.14, 0xcdb7a6, 'piedra'); pano(g, 7.8, 9, .1, 2.6, 0xe3d9c2, -.12)
    volumen(g, .1, 8, 0, -9.2, 5.9, 6.1, pardo); cuatroAguas(g, .2, 8, 0, -9.2, 6.1, .9, tejas, .1)
    volumen(g, 7.3, W + .2, .2, -9.2, 7.3, 7.5, pardo); cuatroAguas(g, 7.4, W + .1, .1, -9.2, 7.5, .9, tejas, .1)
    panel(1.6, 1.3, -.12, 2.8, 2.5, 0x4c3a26); box(.5, 4.7, -1.2, .16, 1.9, .16, crema); box(3.6, 4.9, -.4, .16, 2, .16, crema)
  } else {
    railing(4, 3.95, -.15, 7, .6, 0x5a4a42)
    for (const x of [.95, 2.3]) for (let k = 0; k < 9; k++) for (const s of lados) g.line(x, .15 + k * .28, x + s * .62, .45 + k * .28, -.1, .02, 0x2f2215)
    for (const x of [.95, 2.3]) g.ring(x, 1.75, -.09, .16, .18, .06, 0xbfb6a6, 14)
    garabato(g, 7.9, 8.9, 1.6, 0x3a9fae, -.1)
  }
  alero(g, detalle, .1, 9.6, 2.75, 3.4, .75)
  vidriera(g, detalle, [[.7, -1.6], [2.2, -1.6]], 4.1, 5.6, 0xe3dcca, { paso: .7, tela: 0xd6d8d0 }); vidriera(g, detalle, [[3.9, -1.6], [6.3, -1.6]], 3.95, 5.6, 0x3a2c28, { paso: .6, barras: [.3, .7], tela: 0xc9beae })
  vano(g, detalle, 4.6, 6.4, .5, 2.4, 0x3d2c28, { d: -.12, tile: 'cortina', reja: 0x33302e, hojas: 3 }); hoja(g, detalle, 6.75, 7.65, 2.5, 0x2f241f, { d: -.12 })
  vano(g, detalle, 9.4, 11.8, .6, 2.4, 0x3d2c28, { d: -.12, tile: 'cortina', reja: 0x33302e, hojas: 3 }); vano(g, detalle, 8.6, 11.2, 5.8, 6.9, 0x3a2c28, { d: -.27, tile: 'cortina', reja: 0x33302e, hojas: 4 })
}

// Quinta neocolonial: dos portadas blancas de peineta con volutas a los
// lados de un jardín de cerca baja, y la casa de teja y arcos al fondo.
function quintaLin(g, detalle) {
  const { W, panel, box, ring, quad, arch, r } = g, blanco = 0xf1efe8, sangre = 0x6f2c30, f = -3.2
  const portada = (a0, a1) => {
    const m = (a0 + a1) / 2, L = a1 - a0
    if (!detalle) {
      volumen(g, a0, a1, .05, -5, 0, 5.4, blanco)
      for (const [k, h] of [[.42, .28], [.32, .52], [.2, .8]]) volumen(g, m - L * k, m + L * k, .05, -.3, 5.4, 5.4 + h, blanco)
      ring(m, 6.3, .06, 0, 0, .42, blanco, 18); ring(m, 6.3, .08, .24, .24, .07, 0xcfcac0, 16); ring(m, 6.3, .08, .06, .06, .08, 0xcfcac0, 12)
      for (const x of [a0 + .35, a1 - .35]) {
        volumen(g, x - .4, x + .4, .2, -.3, 4.2, 5.85, blanco); volumen(g, x - .5, x + .5, .28, -.4, 5.85, 5.98, 0xe2ded4); volumen(g, x - .26, x + .26, .14, -.26, 5.98, 6.3, blanco)
        quad([x - .26, 4.5, .21], [x + .26, 4.5, .21], [x, 5.3, .21], [x, 5.3, .21], 0xc9c4b8); quad([x - .4, 4.2, .2], [x + .4, 4.2, .2], [x, 3.6, .07], [x, 3.6, .07], 0xddd9ce)
      }
      arch(m, 2.95, .2, L * .4, .55, .13, blanco, null, 18, .1)
      for (const [dx, dy] of [[-.17, 0], [.17, 0], [0, .17], [0, -.17]]) quad([m + dx - .13, 4.25 + dy, .06], [m + dx, 4.12 + dy, .06], [m + dx + .13, 4.25 + dy, .06], [m + dx, 4.38 + dy, .06], 0x23201e)
    }
    return m
  }
  const p = portada(0, 4.1), q = portada(15.4, W)
  if (!detalle) {
    panel(p, 1.05, .07, 2.6, 2.1, sangre); arch(p, 2.1, .1, 1.3, .55, .05, blanco, sangre, 16, .03)
    panel(q, 1.35, .07, 2.3, 1.7, 0xa9a69b); arch(q, 2.2, .1, 1.15, .42, .05, blanco, 0x4a3330, 16, .03)
    volumen(g, 4.1, 15.4, .1, -.25, 0, .55, 0x7d5b55); for (const x of [6.9, 12.7]) { volumen(g, x - .32, x + .32, .15, -.45, 0, 1.75, 0x7d5b55); volumen(g, x - .4, x + .4, .22, -.52, 1.75, 1.92, blanco) }
    suelo(g, 4.1, 15.4, -.2, f, .12, 0x7f8a55); cespedVivo(g, 4.1, 15.4, -.26, f, .12, 0x7f8a55)
    volumen(g, 4.1, 15.4, f, -9, 0, 3.3, blanco); quad([4, 3.25, f + .7], [15.5, 3.25, f + .7], [15.5, 4.6, -6.2], [4, 4.6, -6.2], tejas); quad([15.5, 4.6, -6.2], [4, 4.6, -6.2], [4, 3.25, -9.4], [15.5, 3.25, -9.4], tejas)
    volumen(g, 4.1, 6.8, f + 1.9, f, 2.9, 3.05, 0x54342a); quad([4, 3, f + 2], [7, 3, f + 2], [7, 3.6, f], [4, 3.6, f], tejas)
    volumen(g, 9.6, 10.9, -5.4, -6.6, 4.2, 5.9, blanco); quad([9.4, 5.9, -5.2], [11.1, 5.9, -5.2], [10.25, 6.4, -6], [10.25, 6.4, -6], blanco)
    panel(10.25, 5.2, -5.38, .5, .8, 0x4a4038); volumen(g, 14.2, 14.8, -4.6, -5.2, 3.8, 4.9, 0x9d5a48)
  } else {
    for (let k = -5; k <= 5; k++) panel(p + k * .24, 1.3, .085, .025, 2.5 - .03 * k * k, 0x4c1c20)
    for (let y = .5; y < 2.2; y += .55) for (let k = -5; k < 5; k++) box(p + .12 + k * .24, y, .09, .05, .05, .04, 0x3a1618)
    for (const x of [-1.12, -.38, .38, 1.12]) panel(q + x, 1.35, .09, .09, 1.7, 0x4c2422); for (const y of [.55, 1, 1.45, 1.9, 2.2]) panel(q, y, .09, 2.3, .06, 0x4c2422)
    for (let k = -7; k <= 7; k++) panel(q + k * .18, 1.4, .3, .022, 1.9 + (k % 7 ? 0 : .15), hierro); for (const y of [.5, 1.1, 2.3]) box(q, y, .3, 2.6, .03, .03, hierro); for (const s of lados) for (const [x, y, c] of [[.3, 1.7, .2], [.3, 2.05, .13], [.85, 1.7, .16], [.2, 2.45, .17]]) ring(q + s * x, y, .31, c, c, .025, hierro, 14)
    for (let k = 0; k < 40; k++) { const x = 4.3 + (k % 20) * .56; panel(x + .1 * r(), .14 + Math.floor(k / 20) * .26, .112, .42, .2, [0x8f6b62, 0x6d4e4a, 0xa07d70][k % 3]) }
  }
  for (const [x, r0, h, c] of [[8.4, 1.1, 3.6, 0x5d7340], [10.5, .8, 2.7, 0xb39a78], [13.7, .8, 2.2, 0xa9946f], [12, .7, 1.3, 0x5d7340]]) mata(g, detalle, x, .1, -1.7, r0, h, c)
  if (!detalle) {
    // Porche: pared del arco, contrafuerte y la puerta en sombra.
    volumen(g, 4.1, 4.5, f + 2, f + 1.8, 0, 3, blanco); volumen(g, 6.3, 6.8, f + 2, f + 1.8, 0, 3, blanco); volumen(g, 4.1, 6.8, f + 2, f + 1.8, 2.5, 3, blanco); arch(5.4, 1.75, f + 2.04, .9, .75, .14, 0xe3dfd3, null, 16, .04)
    panel(5.4, 1.2, f + .02, 1, 2.3, 0x33221f); quad([6.8, 0, f + 2], [7.5, 0, f + 2], [6.9, 2.6, f + 2], [6.8, 2.6, f + 2], blanco)
  }
  for (const [a0, a1] of [[4.2, 6.5], [7.25, 12.3], [13.1, 15.3]]) cierro(g, detalle, a0, a1, .55, 1.6, -.05, 0x2f2d2c, { paso: .17 })
  vano(g, detalle, 14.1, 15, 1.2, 2.5, 0x3c2520, { d: f + .03, tile: 'cristal', reja: hierro })
}

// Cochera de pino bajo faldón de teja y tapia de piedra amarilla con
// hastial; detrás asoma la casa anaranjada.
function cocheraLin(g, detalle) {
  const { W, quad } = g, arenisca = 0xc9ad82
  if (!detalle) {
    volumen(g, 0, W, 0, -.3, 0, 2.6, arenisca); teselar(g, 0, W, .05, 2.6, .012, 0xe6cfa6, 'piedra'); volumen(g, 0, 4.6, .03, 0, 2.35, 2.7, 0xe9e2cf)
    quad([4.9, 2.6, 0], [W, 2.6, 0], [W - .9, 3.5, 0], [4.9, 2.95, 0], arenisca); quad([W, 2.6, 0], [W, 2.6, -4], [W - .9, 3.5, -4], [W - .9, 3.5, 0], tejas)
    volumen(g, 0, W - .5, -3, -9.5, 0, 4.4, 0xe0a86a); quad([-.2, 4.35, -2.5], [W, 5.5, -2.5], [W, 5.5, -9.8], [-.2, 4.35, -9.8], tejas); quad([-.2, 4.35, -2.52], [W, 4.35, -2.52], [W, 5.45, -2.52], [W, 5.45, -2.52], 0xe9b77c)
    volumen(g, 6.3, 6.9, .04, 0, 1.5, 1.85, 0x55595a)
  } else garabato(g, 5.3, 6.9, 1.1, 0x4a4a4a, .03)
  alero(g, detalle, -.05, 5.4, 2.85, 3.65, .8, 0xc07a60)
  hoja(g, detalle, .4, 3.4, 2.3, pino, { marco: 0x8a5f2c, hojas: 4, d: .035 }); hoja(g, detalle, 4.35, 5.05, 2.3, pino, { marco: 0x8a5f2c, d: .035 })
}

// Pareja de casas iguales, granate y amarilla: plantas altas voladas de
// ventanas corridas sobre cocheras en sombra, y antejardín de pilares.
function parejaLin(g, detalle) {
  const { W, panel, box } = g, f = -1.5, marco = 0x3d2b29
  const casas = [[0, 7.9, 0xe9dcc2, 0xbb6664, 0], [7.9, W, 0xe3b877, 0xdba864, 1]]
  for (const [a0, a1, muro, vivo, espejo] of casas) {
    const L = a1 - a0, X = (s) => espejo ? a1 - s : a0 + s, rango = (s0, s1) => espejo ? [X(s1), X(s0)] : [X(s0), X(s1)]
    const [c0, c1] = rango(0, 3.2), [d0, d1] = rango(3.2, L)
    if (!detalle) {
      volumen(g, c0, c1, f, -9, 0, 5.4, muro); volumen(g, d0, d1, f - .6, -9, 0, 6.1, muro); volumen(g, d0, d1, f + .9, f - .6, 2.65, 6.1, muro)
      volumen(g, c0, c1, f + .5, f, 2.65, 5.4, muro); volumen(g, c0 - .05, c1 + .05, f + .7, -9, 4.95, 5.5, vivo); volumen(g, d0 - .05, d1 + .05, f + 1.05, -9, 5.5, 6.2, vivo)
      for (const x of [d0 + .1, d1 - .1]) volumen(g, x - .1, x + .1, f + 1, f + .8, 2.6, 6.1, vivo)
      volumen(g, d0, d1, f + .95, f + .85, 2.6, 2.75, vivo)
      panel((d0 + d1) / 2, 1.3, f - .58, L - 3.6, 2.4, 0x3a2f2c)
      const pil = [...[.15, 1.7].map(X), X(3.35), X(L - .1)]
      for (const [i, x] of pil.entries()) volumen(g, x - (i < 2 ? .5 : .16), x + (i < 2 ? .5 : .16), .1, -.2, 0, 1.75, 0xeee3cf)
      const [m0, m1] = rango(.15, 2.2); volumen(g, m0, m1, 0, -.14, 0, .7, 0xeee3cf); 
    }
    mata(g, detalle, X(.95), .5, -.35, .42, 1.2, 0x4c6a34)
    vidriera(g, detalle, [[d0 + .35, f + .9], [d1 - .35, f + .9]], 3.65, 5.15, marco, { paso: .6, tela: 0xd5cdbb }); vidriera(g, detalle, [[c0 + .4, f + .5], [c1 - .6, f + .5]], 3.5, 4.7, marco, { paso: .6, tela: 0xd5cdbb })
    const [r0, r1] = rango(2.25, L - .25); cierro(g, detalle, r0, r1, .08, 1.7, -.05, 0x4a3532, { paso: .15 })
    vano(g, detalle, c0 + .7, c1 - .9, .9, 2.1, marco, { d: f + .03, tile: 'cortina', reja: 0x4a3532 })
  }
}

// Linares, acera oeste, Sucre–Murguía ─────────────────────────────────

// Pabellones de la escuela: ventanales de hojas rojizas partidos por
// machones de ladrillo pintado; el bajo dobla en curva hacia el pasaje.
function machonesEsc(g, detalle, grupos, y0, y1, c, bajo) {
  for (const [a0, a1, cortes] of grupos) {
    const x = [a0, ...cortes, a1]
    if (!detalle) { for (const t of x) caja(g, t - .14, t + .14, y0 - (bajo ? .5 : .06), y1 + .1, 0, .16, c); if (!bajo) caja(g, a0 - .2, a1 + .2, y0 - .16, y0 - .04, 0, .18, 0xa9b0a8) }
    for (let i = 1; i < x.length; i++) vano(g, detalle, x[i - 1] + .14, x[i] - .14, y0, y1, 0x6d302b, { tile: 'cristal', hojas: Math.max(1, Math.round((x[i] - x[i - 1]) / .75)) })
    if (detalle) for (const f of [.3, .55, .8]) g.panel((a0 + a1) / 2, y0 + (y1 - y0) * f, .1, a1 - a0 - .2, .045, 0x6d302b)
  }
}

function escuelaLin(g, detalle) {
  const { W, H, panel } = g, ocre = 0xc97b4c
  if (!detalle) { volumen(g, 0, W, 0, -9, 0, H, 0xeae4d2); caja(g, 0, W, H - .12, H + .05, 0, .12, 0x9ba09a); pano(g, 0, W, .05, .35, 0xb9b0a0, .012); panel(.55, 1.45, .02, .38, .5, 0xe2e0d8) }
  else { garabato(g, 4.8, 6.9, .75, 0x3a7a58); garabato(g, 9.8, 11.8, .7, 0x8a7a5c); panel(.55, 1.45, .03, .22, .3, 0x3a3b3e) }
  machonesEsc(g, detalle, [[1.6, 3.4, [2.5]], [5, 8.5, [5.9, 7.6]], [8.9, 12.4, [9.9, 11.5]]], 4.7, 6.15, ocre)
  machonesEsc(g, detalle, [[1.6, 3.4, [2.5]], [4.8, 7.9, [5.7, 7]], [8.4, 12.4, [9.3, 11.2]]], 1.25, 2.8, ocre)
}

function curvaEscuelaLin(g, detalle) {
  const { W, H, round } = g, salmon = 0xe3b98c, rojo = 0x9a4a44, R = 1.6
  if (!detalle) {
    volumen(g, 0, W - R, 0, -8, 0, H, salmon); volumen(g, W - R, W, -R, -8, 0, H, salmon); round(W - R, 0, H, -R, R, salmon, R, 18)
    for (const [y, h, v] of [[3.05, .16, .14], [3.9, .12, .1], [H - .08, .14, .12]]) { volumen(g, 0, W - R, v, 0, y, y + h, rojo); round(W - R, y, y + h, -R, R + v, rojo, R + v, 18) }
    pano(g, 0, W - R, 3.2, H - .1, 0xeadac0, .01); pano(g, 0, W - R, .05, .45, 0xa98f7c, .012, 'piedra'); caja(g, W - 3.2, W - R, H, H + .35, -R * 1.6, .02, salmon); caja(g, W - 3.2, W - R, H + .35, H + .48, -R * 1.6, .08, rojo)
  } else { garabato(g, 2.7, 4.3, .65, 0x4a4240); garabato(g, 7.3, 8.7, .7, 0x6a7a52) }
  machonesEsc(g, detalle, [[1, 2.4, []], [3.9, 6.6, [5.25]], [9.2, 12.2, [10.2, 11.2]]], 1, 2.7, rojo, true)
}

// Escuela de pabellones: pasaje cerrado con la reja azul de barras
// inclinadas y rombos.
function rejaAzulLin(g, detalle) {
  const { W, H, quad, line, box, panel } = g, azul = 0x2c62a8
  if (!detalle) {
    suelo(g, 0, W, -.1, -22, .05, 0xa79f92)
    volumen(g, 0, W, -22, -22.4, 0, 3, 0xd8cdb8)
    volumen(g, -.02, .3, -1, -20, 0, 4.2, 0xe0b98f); volumen(g, .3, .36, -1, -20, 2.9, 3.1, 0x9a4a44); volumen(g, .3, .34, -1.5, -19, .9, 2.5, 0x7a2f2c)
    for (const x of [.1, W * .36, W * .72, W - .1]) box(x, H / 2, 0, .12, H, .12, azul)
    return
  }
  const L = W / 3
  for (let i = 0; i < 3; i++) {
    for (let k = -8; k < 10; k++) { const s = i % 2 ? -1 : 1, x = i * L + k * .2, a = Math.max(i * L, x), b = Math.min((i + 1) * L, x + H); if (b > a) s > 0 ? line(a, .1 + a - x, b, .1 + b - x - .1, .02, .05, azul) : line(2 * i * L + L - a, .1 + a - x, 2 * i * L + L - b, .1 + b - x - .1, .02, .05, azul) }
    const m = (i + .5) * L, y = 1.25
    quad([m - .38, y, .04], [m, y - .42, .04], [m + .38, y, .04], [m, y + .42, .04], tinte(azul, .85)); quad([m - .16, y, .05], [m, y - .18, .05], [m + .16, y, .05], [m, y + .18, .05], 0x2a3a4c)
  }
  for (const y of [.12, H - .08]) box(W / 2, y, .02, W, .07, .05, azul)
  panel(W - .3, 1.6, .05, .01, .01, azul)
}

// Bloque de ladrillo y cemento con dos plantas de ventanal corrido sobre
// una veterinaria de persiana pintada y portones de pino.
function veterinariaLin(g, detalle) {
  const { W, H, panel, label, ring } = g, cemento = 0x9d958b, marco = 0x3f2f2c
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, cemento); pano(g, 0, W, .05, 3, 0xaaa196, .01)
    for (const [a0, a1, y0, y1, d] of [[.1, 4.9, 3.2, 4.45, .55], [5.1, W, 3.2, 4.45, .05], [.1, W, 6.1, 7.5, .55], [.1, W, 9.1, 10.3, .55]]) { volumen(g, a0, a1, d, 0, y0, y1, ladrillo); teselar(g, a0, a1, y0 + .1, y1, d + .012) }
    volumen(g, .1, 4.9, .6, 0, 3.05, 3.2, 0xb3aba0); volumen(g, .1, W, .6, 0, 5.85, 6.1, 0xb3aba0); volumen(g, .1, W, .6, 0, 8.85, 9.1, 0xb3aba0); volumen(g, 0, W, .6, -9, H - .2, H, 0xb3aba0)
    panel(1.95, 1.55, .02, 2.1, 2.3, 0xdfe2e2, 'cortinaMetal')
  } else {
    ring(1.95, 1.75, .04, .62, .42, .05, 0xc23a3a, 22); ring(1.95, 1.72, .036, 0, 0, .27, 0xc58a45, 16); for (const s of lados) { ring(1.95 + s * .24, 1.86, .038, 0, 0, .1, 0x8a5a2c, 10); ring(1.95 + s * .09, 1.77, .044, 0, 0, .035, 0x26211e, 8) }
    panel(1.95, 1.62, .044, .16, .05, 0x26211e)
    label('VETERINARIA', 1.95, 2.38, .045, 1.6, .2, 0x29508a); label('SAN SILVESTRE', 1.95, 1.2, .045, 1.7, .19, 0x29508a); label('PROTEGE LA SALUD DE SU MASCOTA', 1.95, .88, .045, 1.8, .08, 0x3a3a3c)
  }
  vidriera(g, detalle, [[.15, .5], [4.85, .5]], 4.5, 5.8, marco, { paso: .5, tela: null }); vidriera(g, detalle, [[5.6, .02], [7.8, .02]], 4.6, 5.75, marco, { paso: .55, tela: null })
  for (const [a0, a1] of [[.15, 4], [5.1, W - .15]]) for (const y of [7.55, 10.35]) vidriera(g, detalle, [[a0, .5], [a1, .5]], y, y + 1.3, marco, { paso: .5, tela: 0xcfc8ba })
  hoja(g, detalle, 3.7, 4.5, 2.6, pino, { marco: 0x7a5226, montante: .4 }); hoja(g, detalle, 4.85, 7.95, 2.6, pino, { marco: 0x7a5226, hojas: 6 })
}

// Casa de cemento con vanos de arco rebajado y carpintería roja, zócalo de
// lajas de colores y la escalera que asoma entre dos cuerpos.
function arcosLin(g, detalle) {
  const { W, H, panel, mosaico } = g, cemento = 0x9c948a, rojo = 0x8a3a34, vidrio2 = 0x4c4b4e
  const vanoArco = (x, y, b, h, d) => {
    if (!detalle) { panel(x, y + h / 2, d, b, h, vidrio2); g.arch(x, y + h, d + .01, b / 2, b * .22, .07, rojo, vidrio2, 14, .006); for (const s of lados) panel(x + s * b * .22, y + h * .48, d + .008, b * .34, h * .86, 0xa7a49c); return }
    g.frame(x, y + h / 2, d + .06, b, h, rojo, .06, .06); for (let k = 1; k < Math.round(b / .5); k++) panel(x - b / 2 + k * b / Math.round(b / .5), y + h / 2 + .06, d + .04, .055, h + .12, rojo); for (const f of [.4, .8]) panel(x, y + h * f, d + .042, b, .05, rojo)
  }
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, cemento); volumen(g, 0, 4.1, .6, 0, 3.1, H, 0xa39b90); volumen(g, 6.3, W, .4, 0, 3.1, H, 0xa39b90)
    mosaico(2.1, .65, .012, 4.1, 1.2, 0xd6a994, 'piedra', 1.6, .9); for (const y of [4.05, 6.95]) mosaico(2.05, y, .612, 4.1, .4, 0xd6a994, 'piedra', 1.6, .9)
    // Hastiales de madera de la azotea.
    for (const [m, L, y] of [[1.2, 1.3, H], [5.4, 1.2, H - .6]]) { g.quad([m - L, y, .9], [m, y + .9, .9], [m, y + .9, -2], [m - L, y, -2], tejas); g.quad([m, y + .9, .9], [m + L, y, .9], [m + L, y, -2], [m, y + .9, -2], tejas); g.quad([m - L * .85, y, .7], [m + L * .85, y, .7], [m, y + .75, .7], [m, y + .75, .7], 0xb5813f) }
    for (const x of [.05, W - .08]) g.box(x, H / 2, .68, .1, H, .1, 0x9fb0ba)
  }
  for (const y of [4.5, 7.4, 10]) { vanoArco(1.05, y, 1.2, 1.35, .62); vanoArco(3.2, y, 1.6, 1.35, .62); vanoArco(5.3, y - .5, 1.4, 1.2, .02) }
  vanoArco(1.9, 1.35, 2.6, 1.2, .02)
  hoja(g, detalle, 4.45, 6.5, 2.35, 0x8f2f3a, { marco: 0x5a2222, hojas: 2, montante: .3 })
}

// Edificio blanco de filetes pardos con miradores quebrados de carpintería
// de pino; planta baja de piedra sin revocar.
function filetesLin(g, detalle) {
  const { W, H, panel, quad } = g, blanco = 0xf0ede6, filete = 0x4e3a33
  const P = [[0, .55], [3.6, .55], [4.25, .2], [4.75, .2], [5.3, .75], [6.1, .75], [6.65, .2], [6.9, .3], [7.2, .55], [W, .55]]
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, blanco); teselar(g, 0, W, .05, 3.15, .012, 0xc9baa6, 'piedra'); prisma(g, P, 3.35, H, blanco)
    for (const k of [0, 1, 2]) for (const y of [3.65, 3.95, 4.3]) for (let i = 1; i < P.length; i++) quad([P[i - 1][0], y + k * 2.75, P[i - 1][1] + .015], [P[i][0], y + k * 2.75, P[i][1] + .015], [P[i][0], y + .15 + k * 2.75, P[i][1] + .015], [P[i - 1][0], y + .15 + k * 2.75, P[i - 1][1] + .015], filete)
    prisma(g, P.map(([a, d]) => [a, d + .15]), H - .2, H, 0xa8694c)
    for (const x of [.08, W - .08]) g.box(x, H / 2, .62, .1, H, .1, 0xe4e6e6)
    panel(1.9, 2.95, .1, 2.6, .28, 0x5c5148)
  }
  for (const k of [0, 1, 2]) for (const Q of [[[1, .55], [3.6, .55], [4.15, .25]], [[5.05, .5], [5.3, .75], [6.1, .75], [6.4, .45]], [[7.2, .55], [W - .35, .55]]]) vidriera(g, detalle, Q, 4.5 + k * 2.75, 6.2 + k * 2.75, 0xa9783a, { paso: .5, barras: [.3, .75], tela: 0xb9a9b4, vidrio: 0x5a5660 })
  hoja(g, detalle, .7, 2.1, 2.7, pino, { marco: 0x7a5226, montante: .4 }); hoja(g, detalle, 7.1, W - .4, 2.85, pino, { marco: 0x7a5226, hojas: 4, montante: .45 })
  vano(g, detalle, 3.5, 4.5, 1.2, 2.75, 0xa9783a, { tile: 'cortina', reja: 0x3a3533 }); vano(g, detalle, 5.1, 6.5, 1.6, 3, 0xa9783a, { tile: 'cortina', reja: 0x3a3533, hojas: 3 })
}

// Casa crema de la esquina de Murguía: torre de tres plantas a dos aguas,
// tejadillo rojo, ventanas con frontón y mirador de vidrio azul.
function miradorAzulLin(g, detalle) {
  const { W, quad, panel, line } = g, crema = 0xe9dfc4, rojo = 0x9c3f38, azul = 0x2f69b8
  if (!detalle) {
    volumen(g, 0, W, 0, -8, 0, 5.1, crema); volumen(g, 0, 3.7, .02, -7, 2.9, 7.5, crema)
    quad([-.2, 7.4, .3], [1.85, 8.3, .3], [1.85, 8.3, -7.2], [-.2, 7.4, -7.2], 0xd9d0bc); quad([1.85, 8.3, .3], [3.9, 7.4, .3], [3.9, 7.4, -7.2], [1.85, 8.3, -7.2], 0xd9d0bc)
    for (const d of [.03, -7]) quad([0, 7.5, d], [3.7, 7.5, d], [1.85, 8.25, d], [1.85, 8.25, d], crema)
    volumen(g, 3.7, W + .02, .18, -8, 5.05, 5.25, 0xaeb0ac); pano(g, 4.6, W, .05, 1.15, 0xb3a07a, .012, 'cemento')
    prisma(g, [[3.75, -1.6], [4.4, -.5], [8.6, -.3], [9.4, -1.6]], 5.2, 6.9, azul, 0xcfd6d8)
    quad([9.4, 5.25, -1.6], [11.6, 5.25, -1.6], [9.4, 6.8, -1.6], [9.4, 6.8, -1.6], 0xf0eee8)
  } else {
    for (const [p, q] of [[[4.4, -.5], [8.6, -.3]]]) for (let k = 0; k <= 7; k++) { const t = k / 7; g.box(p[0] + (q[0] - p[0]) * t, 6.05, p[1] + (q[1] - p[1]) * t + .03, .05, 1.7, .05, 0x24508f) }
    panel(6.5, 6.05, -.36, 4.2, .05, 0x24508f)
    for (const x of [3.5, 3.72, 3.94, 4.16]) panel(x - .4, 1.35, .06, .035, 2.4, 0xf0eee8); for (const y of [.4, 1.1, 1.8, 2.4]) panel(3.43, y, .062, .75, .035, 0xf0eee8)
  }
  alero(g, detalle, -.1, 5.2, 2.75, 3.3, .7, rojo)
  hoja(g, detalle, .5, 2.75, 2.4, pino, { marco: 0x8a5f2c, hojas: 4 }); if (!detalle) panel(3.43, 1.35, .02, .7, 2.4, 0x4a4540)
  ventanas(g, detalle, [[.7, 1.5, 3.9, 4.6], [2.1, 3.1, 4.05, 5], [.7, 1.5, 5.8, 6.45], [2.1, 3.1, 5.8, 6.75]], 0x6b4030, { tile: 'cristal', d: .05 })
  for (const [m, b, y0, y1] of [[6.8, 1.75, 1.4, 2.6], [9.7, .95, .3, 2.5], [11.9, 1.8, 1.5, 2.7]]) {
    if (!detalle) { for (const s of lados) line(m + s * (b / 2 + .3), y1 + .28, m, y1 + .72, .12, .1, 0xf0ece0); quad([m - b / 2 - .3, y1 + .22, .02], [m + b / 2 + .3, y1 + .22, .02], [m, y1 + .68, .02], [m, y1 + .68, .02], 0xe2d6b8); if (b > 1) caja(g, m - b / 2 - .12, m + b / 2 + .12, y0 - .2, y0 - .06, 0, .16, rojo) }
    vano(g, detalle, m - b / 2, m + b / 2, y0, y1, b > 1 ? 0x4d3a33 : 0xe9e6dc, { tile: 'cortina' })
    if (detalle) { if (b > 1) for (const t of [-.45, 0, .45]) for (const s of lados) { line(m + t - .22, (y0 + y1) / 2 + s * .5, m + t, (y0 + y1) / 2, .15, .03, 0x3a302c); line(m + t + .22, (y0 + y1) / 2 + s * .5, m + t, (y0 + y1) / 2, .15, .03, 0x3a302c) } else for (let k = 0; k < 6; k++) panel(m - .4 + k * .16, (y0 + y1) / 2, .15, .03, y1 - y0, 0xf0eee8) }
  }
}

export const fachadasLinaresColegios = {
  pabellonesLin, negroLin, portonLin, naranjaLin, frisoLin, patioLin, salmonLin, labradaLin, hastialLin, lajaLin, quintaLin, cocheraLin,
  parejaLin, ochavaNaranjaLin, escuelaLin, curvaEscuelaLin, rejaAzulLin, veterinariaLin, arcosLin, filetesLin, miradorAzulLin,
}
