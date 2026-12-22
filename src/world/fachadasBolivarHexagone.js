import { blanco, caja, canales, faldon, hierro, hoja, lados, letrero, marquesina, nogal, pano, recuadro, vano, zocalo } from './piezasBolivarEste'

// Bolívar entre Camacho y Washington, acera sur: a=0 al este (Washington).
// Medidas sobre los alzados rectificados de agosto de 2015.

const tejaV = [0xb98265, 0xa56d52, 0xc29277, 0x9a624a]

// Casona de la esquina de Washington (16,5 m): alero corrido de calamina y
// teja, revoque ocre, blanco y granulado en franjas, portada de piedra de
// medio punto con capilla de teja y buhardilla sobre el tejado.
function casonaArcoBolE(g, detalle) {
  const { W, H, box, panel, arch, quad, round } = g
  const piedra = 0x9a958c, gris = 0x7c8280, pardo = 0x6b5349
  const px = 9.65, rx = 1.5
  if (!detalle) {
    pano(g, 0, W, 0.03, 1.68, 0xd9ceb4, 0.012, 'estuco')
    pano(g, 0, W, 1.68, 2.72, 0xf0ead9, 0.01)
    pano(g, 0, W, 2.72, H, 0xe4c68a, 0.01)
    for (const [a0, a1] of [[0.3, 1.55], [3.55, 4.7], [13.0, 14.35]]) pano(g, a0, a1, 2.72, H - 0.05, pardo, 0.02)
    // Faldones: calamina clara oxidada, teja junto al arco y calamina roja.
    faldon(g, 0, 8.1, H, 1.15, 3.5, 0xc4c2ba, { vuelo: 0.5, canto: 0xa9a7a0, limatesa: 'inicio' })
    faldon(g, 8.1, 11.6, H, 1.25, 3.4, 0xa77055, { vuelo: 0.42 })
    faldon(g, 11.6, W, H, 1.15, 3.4, 0xa9625a, { vuelo: 0.5, canto: 0x8b5148 })
    // Buhardilla ocre con ventana corrida.
    caja(g, 2.4, 6.4, H + 0.35, H + 1.35, -3.6, -0.9, 0xd8c08c)
    caja(g, 2.2, 6.6, H + 1.35, H + 1.47, -3.9, -0.55, 0x7d6353)
    pano(g, 3.7, 6.1, H + 0.55, H + 1.25, 0x3a4044, -0.88, 'visillo')
    // Portada: jambas y rosca de piedra, tímpano ciego y capilla de teja.
    for (const s of lados) {
      caja(g, px + s * 1.12 - 0.2, px + s * 1.12 + 0.2, 0.03, 2.35, 0, 0.24, piedra)
      caja(g, px + s * 1.12 - 0.26, px + s * 1.12 + 0.26, 2.2, 2.4, 0, 0.3, 0x86827a)
    }
    arch(px, 2.36, 0.24, 0.92, 0.6, 0.3, piedra, 0x8e8a80, 16, 0.18)
    panel(px, 3.2, 0.02, 2.7, 1.7, 0xa8a398)
    const n = 14, y = 3.3, p = (k, r, z) => [px + Math.cos((Math.PI * k) / n) * (rx + r), y + Math.sin((Math.PI * k) / n) * (1.12 + r * 0.8), z]
    for (let k = 0; k < n; k++) quad(p(k, 0.12, 0.55), p(k + 1, 0.12, 0.55), p(k + 1, 0.12, -1.6), p(k, 0.12, -1.6), k % 2 ? 0xa86d52 : 0xb98265)
    arch(px, y, 0.3, rx - 0.2, 0.92, 0.3, 0xc9c3b5, 0xa9a498, n, 0.16)
    for (const s of lados) box(px + s * (rx - 0.05), y - 0.05, 0.2, 0.45, 0.16, 0.5, 0x86827a)
  } else {
    canales(g, 8.1, 11.6, H, 1.25, 3.4, tejaV, { vuelo: 0.42, paso: 0.26 })
    canales(g, 0, 8.1, H, 1.15, 3.5, [0xd2d0c8, 0xb5b0a5, 0xc7bca9], { vuelo: 0.5, paso: 0.4, limatesa: 'inicio' })
    canales(g, 11.6, W, H, 1.15, 3.4, [0xb06c62, 0x9a574f, 0xb77a6c], { vuelo: 0.5, paso: 0.4 })
    // Remate festoneado de la capilla: bocas de teja encaladas.
    for (let k = 0; k < 13; k++) {
      const t = (Math.PI * (k + 0.5)) / 13
      round(px + Math.cos(t) * (rx + 0.06), 3.3 + Math.sin(t) * 1.18 - 0.08, 3.3 + Math.sin(t) * 1.18 + 0.08, 0.5, 0.09, 0xefeae0, 0.09, 6)
    }
    for (const a of [4.5, 5.3]) box(a, H + 0.9, -0.84, 0.07, 0.7, 0.05, 0xe9e2d2)
    for (const a of [7.35, 16.3]) box(a, H / 2, 0.09, 0.09, H, 0.09, 0x8f8a80)
    panel(8.05, 1.45, 0.03, 0.26, 0.34, 0x4b4b49)
  }
  vano(g, detalle, 0.3, 1.55, 1.2, 3.05, 0x59656c, { tile: 'cortina', hojas: 3, reja: 0x8fa0aa })
  hoja(g, detalle, 3.6, 4.65, 3.0, gris, { marco: 0x5b6466, montante: 0.45, paneles: 0xa9adab })
  hoja(g, detalle, px - 0.9, px + 0.9, 2.36, gris, { tile: 'porton', marco: 0x5b6466, hojas: 3, d: 0.04 })
  hoja(g, detalle, 13.05, 14.3, 2.68, gris, { marco: 0x5b6466, montante: 0.45, y0: 0.4, paneles: 0xa9adab })
}

// Tira de puertas en muro blanco bajo cubierta de calamina (11 m).
function tiraPuertasBolE(g, detalle) {
  const { W, H, panel } = g, miel = 0xa97a45
  if (!detalle) {
    zocalo(g, 0.72, 0xc3bcae, 'cemento')
    faldon(g, 0, W, H, 0.85, 3.6, 0xb3b1aa, { vuelo: 0.45, canto: 0x9b988f })
  } else {
    canales(g, 0, W, H, 0.85, 3.6, [0xc0beb6, 0xa19d94, 0xb7ab9a], { paso: 0.45 })
    for (const a of [5.3, 8.35]) panel(a, a < 6 ? 0.55 : 1.65, 0.03, 0.34, 0.42, 0x58544d)
    g.box(1.4, H / 2, 0.08, 0.08, H, 0.08, 0x8f8a80)
  }
  for (const a of [3.35, 7.25]) hoja(g, detalle, a, a + 0.92, 2.62, miel, { tile: 'madera', marco: 0x7c5530, montante: 0.45 })
  hoja(g, detalle, 8.9, 9.82, 2.62, 0x6d6a66, { tile: 'cristal', marco: 0x4a4744, montante: 0.45 })
}

// Portón de garaje pardo con tejadillo de calamina, pegado a L'Hexagone.
function portonGarajeBolE(g, detalle) {
  const { W, H } = g
  if (!detalle) {
    marquesina(g, 0, W, 2.62, 2.95, 0.7, 0xc3cbd0, 0xa9b0b2)
    caja(g, 0, W, H - 0.12, H, -0.2, 0.08, 0xd6cdb6)
  }
  hoja(g, detalle, 0.12, W - 0.35, 2.36, 0x6d3d31, { tile: 'cochera', marco: 0x4c2a21, hojas: 4 })
}

// L'Hexagone (14,7 m): azulejo vino con zócalo verde oscuro, toldo prismático,
// tres puertas con balcón de forja y alero pardo muy volado.
function hexagoneBolE(g, detalle) {
  const { W, H, box, panel, mosaico, quad, railing, line, label } = g
  const vino = 0xb04a57, oscuro = 0x23443f, toldo = [3.05, 5.3]
  if (!detalle) {
    mosaico(W / 2, 2.4, 0.012, W, 2.8, vino, 'azulejos', 0.75, 0.75)
    mosaico(W / 2, 0.5, 0.014, W, 0.96, 0x4c6963, 'azulejos', 0.75, 0.75)
    caja(g, 0, W, 3.8, 4.02, 0, 0.16, 0x34363a)
    // Alero: sofito pardo inclinado, frente y canalón blanco.
    quad([-0.1, H - 0.1, 0], [W + 0.1, H - 0.1, 0], [W + 0.1, H + 0.55, 1.15], [-0.1, H + 0.55, 1.15], 0x5b4033)
    caja(g, -0.1, W + 0.1, H + 0.5, H + 0.68, 1.05, 1.22, 0xe9e8e3)
    quad([-0.1, H + 0.68, 1.15], [W + 0.1, H + 0.68, 1.15], [W + 0.1, H + 1.7, -3.4], [-0.1, H + 1.7, -3.4], 0xa9a7a0)
    quad([-0.1, H + 1.7, -3.4], [W + 0.1, H + 1.7, -3.4], [W + 0.1, H, -7.5], [-0.1, H, -7.5], 0xa9a7a0)
    for (const a of [-0.02, W + 0.02]) quad([a, H - 0.1, 0], [a, H + 0.68, 1.1], [a, H + 1.7, -3.4], [a, H, -7.5], 0xd9cba9)
    // Hastial crema sobre el portón vecino, con dos ventanucos.
    const q = g.plano(0, -7.4, 0, 0)
    q.panel(3.7, H / 2 + 1.4, 0.02, 7.4, H - 2.9, 0xdccfae)
    for (const [x, y, b, h] of [[5.1, 5.1, 0.85, 1.15], [2.6, 4.4, 0.6, 0.7]]) {
      q.panel(x, y, 0.035, b + 0.14, h + 0.14, 0x6f8076)
      q.panel(x, y, 0.045, b, h, 0xffffff, 'visillo')
    }
    // Toldo verde oscuro en prisma: frente recto y costado este abierto.
    const [t0, t1] = toldo
    quad([t0, 4.02, 0.05], [t1, 4.02, 0.05], [t1, 3.95, 0.95], [t0 + 0.75, 3.95, 0.95], oscuro)
    quad([t0 + 0.75, 2.5, 0.95], [t1, 2.5, 0.95], [t1, 3.95, 0.95], [t0 + 0.75, 3.95, 0.95], oscuro)
    quad([t0, 2.5, 0.05], [t0 + 0.75, 2.5, 0.95], [t0 + 0.75, 3.95, 0.95], [t0, 4.02, 0.05], 0x1c3733)
    quad([t1, 2.5, 0.05], [t1, 2.5, 0.95], [t1, 3.95, 0.95], [t1, 4.02, 0.05], 0x1c3733)
    // Entrada bajo el toldo y salón abierto con el interior amarillo.
    pano(g, 3.45, 4.7, 0.08, 2.75, 0x2a211d, 0.03)
    pano(g, 3.55, 4.05, 0.1, 2.6, 0x5a3a2a, 0.045, 'porton')
    pano(g, 10.2, 13.2, 0.08, 2.65, 0x4a3226, 0.03)
    pano(g, 10.3, 11.75, 0.75, 2.3, 0xc7a24c, 0.04)
    pano(g, 10.45, 11.1, 1.35, 1.95, 0xffffff, 0.045, 'gastronomia')
    pano(g, 10.3, 11.75, 0.1, 0.75, 0x7a4a34, 0.04, 'madera')
    pano(g, 12.2, 13.1, 0.1, 2.5, 0x6d3f2d, 0.045, 'madera')
    // Bajante del canalón en la esquina este.
    box(0.35, H - 0.05, 0.55, 0.1, 0.1, 1.1, 0xe9e8e3)
    box(0.35, 3.6, 0.08, 0.1, 7.0, 0.1, 0xdad8d1)
  } else {
    label('L HEXAGONE', 4.55, 3.35, 0.965, 1.4, 0.24, blanco)
    box(3.98, 3.44, 0.97, 0.03, 0.08, 0.01, blanco)
    label('EUROPEAN TOUCH', 4.55, 3.05, 0.965, 0.9, 0.09, 0xd8d8d8)
    for (const a of [10.75, 11.25]) box(a, 1.55, 0.06, 0.05, 1.5, 0.04, 0x5a3a26)
    // Llagas claras del azulejo.
    for (let i = 0; i <= 38; i++) panel(0.2 + i * 0.382, 2.4, 0.018, 0.014, 2.78, 0xd9a3a5)
    for (let k = 0; k <= 7; k++) panel(W / 2, 1.05 + k * 0.38, 0.0185, W, 0.014, 0xd9a3a5)
    // Enredadera seca trepando por la medianera este.
    for (let i = 0; i < 22; i++) {
      const y = 3.9 + g.r() * 3, a = 0.2 + g.r() * 1.7
      line(a, y, a + (g.r() - 0.5) * 0.9, y + 0.4 + g.r() * 0.5, 0.05, 0.022, 0x8a7a68)
    }
  }
  hoja(g, detalle, 6.85, 8.15, 2.7, 0x6b5a55, { tile: 'porton', marco: 0x4b3d38, montante: 0.4 })
  for (const x of [4.5, 7.7, 11.0]) {
    hoja(g, detalle, x - 0.42, x + 0.42, 6.3, 0xffffff, { tile: 'visillo', marco: 0xb98a58, y0: 4.2, hojas: 2 })
    if (!detalle) {
      recuadro(g, x - 0.42, x + 0.42, 4.2, 6.3, 0.07, 0xb98a58, 0.08)
      box(x, 4.13, 0.24, 1.75, 0.1, 0.5, 0x4b4744)
    } else {
      railing(x, 4.17, 0.46, 1.7, 0.86, hierro, true)
      for (const s of lados) for (let k = 0; k < 3; k++) box(x + s * 0.85, 4.6, 0.12 + k * 0.15, 0.025, 0.82, 0.025, hierro)
    }
  }
}

// Dos casas gemelas de tres plantas (7,5 m): bajo alicatado rosa, frisos de
// listones rojos, aleta blanca entre ambas y ático acristalado de calamina.
function franjasRojasBolE(g, detalle) {
  const { W, box, mosaico, quad } = g
  const rosa = 0xe6cfc6, rojo = 0xa5564c, eje = 4.35
  if (!detalle) {
    mosaico(W / 2, 1.95, 0.012, W, 2.65, rosa, 'azulejos', 0.55, 0.55)
    pano(g, 0, W, 0.05, 0.62, rojo, 0.014, 'azulejos')
    pano(g, 3.4, 5.6, 0.05, 0.9, rojo, 0.015, 'azulejos')
    pano(g, eje, W, 3.28, 5.35, 0xe3cdbd, 0.01)
    for (let a = 0.2; a < W - 0.1; a += 0.36) if (Math.abs(a - eje) > 0.3) box(a, 4.92, 0.03, 0.16, 0.72, 0.05, rojo)
    for (const [a0, a1] of [[0, eje - 0.2], [eje + 0.2, W]]) caja(g, a0, a1, 5.32, 5.5, 0, 0.32, rojo)
    // Aleta blanca que baja en diagonal hasta la acera.
    caja(g, eje - 0.14, eje + 0.14, 4.7, 6.35, 0, 0.75, 0xf2efe8)
    quad([eje - 0.14, 4.7, 0.02], [eje - 0.14, 4.7, 0.75], [eje - 0.14, 0.9, 0.16], [eje - 0.14, 0.9, 0.02], 0xe9e4da)
    quad([eje + 0.14, 4.7, 0.02], [eje + 0.14, 4.7, 0.75], [eje + 0.14, 0.9, 0.16], [eje + 0.14, 0.9, 0.02], 0xe9e4da)
    // Ático: galería de vidrio con calamina caída y cuerpo este más alto.
    caja(g, 0, W, 5.5, 6.0, -5, 0, 0xe6dcd0)
    caja(g, 0.1, eje - 0.2, 6.0, 7.0, -4.5, -0.12, 0xb9c0bf)
    quad([-0.05, 7.75, 0.25], [eje, 7.0, 0.25], [eje, 7.0, -5], [-0.05, 7.75, -5], 0xc3c8c6)
    quad([0.1, 7.0, -0.12], [eje - 0.2, 7.0, -0.12], [eje - 0.2, 7.0, -0.12], [0.1, 7.7, -0.12], 0xaab2b0)
    caja(g, eje, W, 6.0, 7.05, -5, -0.1, 0xe0cbb8)
    quad([eje, 7.05, -0.1], [W, 7.05, -0.1], [W, 7.95, -0.1], [eje, 7.2, -0.1], 0xe0cbb8)
    quad([eje, 7.2, 0.1], [W + 0.05, 7.97, 0.1], [W + 0.05, 7.97, -5], [eje, 7.2, -5], 0xb1a89b)
    quad([W, 6.0, -0.1], [W, 6.0, -5], [W, 7.95, -5], [W, 7.95, -0.1], 0xd7a98a)
  }
  vano(g, detalle, 1.6, 2.85, 0.95, 2.15, 0xcfc4ba, { tile: 'cortina', reja: 0xf0ece6 })
  hoja(g, detalle, 4.95, 5.75, 2.2, 0x8c8f90, { tile: 'cristal', marco: 0x5f6263 })
  hoja(g, detalle, 6.45, 7.1, 2.1, 0xb07a40, { tile: 'madera', marco: 0xe4d8cc })
  vano(g, detalle, 1.45, 3.05, 3.4, 4.42, 0x55514c, { hojas: 3, reja: 0x6f6a64 })
  vano(g, detalle, 4.85, 6.6, 3.4, 4.42, 0x55514c, { hojas: 3 })
  vano(g, detalle, 0.3, 3.9, 6.12, 6.9, 0xaeb4b2, { hojas: 6, tile: 'cristal', d: -0.08 })
  vano(g, detalle, 4.55, 7.1, 6.1, 6.98, 0x4d4a45, { hojas: 4, tile: 'cristal', d: -0.06 })
}

// Casa angosta crema (2,8 m) con una ventana parda y puerta granate.
function angostaCremaBolE(g, detalle) {
  const { W, H, band } = g
  if (!detalle) {
    band(H - 0.08, 0.18, 0.16, 0xd8c8a0)
    band(4.75, 0.08, 0.08, 0xcbb98c)
    zocalo(g, 0.5, 0xb09a82, 'cemento')
    band(3.25, 0.09, 0.12, 0x7a5a45)
  }
  vano(g, detalle, 1.35, 2.4, 3.42, 4.5, nogal, { hojas: 3 })
  hoja(g, detalle, 0.3, 1.0, 2.2, 0x74332f, { tile: 'porton' })
  if (!detalle) pano(g, 1.5, W - 0.35, 0.08, 2.15, 0xb79f7d, 0.02, 'cortinaMetal')
}

// Casa blanca de carpintería verde (6,1 m) con bajo de azulejo gris jaspeado.
function azulejosBolE(g, detalle) {
  const { W, H, band, mosaico, box } = g, verde = 0x4a7c66
  if (!detalle) {
    mosaico(W / 2, 1.25, 0.012, W, 1.95, 0x6d7072, 'azulejos', 0.5, 0.5)
    zocalo(g, 0.32, 0x4e4c4a, null, 0.02)
    band(H - 0.42, 0.14, 0.14, verde)
    band(3.32, 0.13, 0.16, verde)
    for (const a of [0.4, 2.85, 3.35, W - 0.2]) box(a, 4.12, 0.06, 0.16, 1.5, 0.12, verde)
    for (const [a0, a1] of [[1.35, 2.15]]) recuadro(g, a0, a1, 1.0, 2.2, 0.08, blanco, 0.06, true)
  }
  vano(g, detalle, 0.75, 2.4, 3.48, 4.4, nogal, { hojas: 4 })
  vano(g, detalle, 3.65, 5.3, 3.48, 4.4, nogal, { hojas: 4 })
  hoja(g, detalle, 0.2, 0.9, 2.15, 0x8f5f38, { tile: 'madera' })
  vano(g, detalle, 1.35, 2.15, 1.0, 2.2, 0xecece6, { tile: 'cortina', reja: 0xf0efe9 })
  hoja(g, detalle, 3.9, 4.85, 2.15, 0xa36a3b, { tile: 'madera', hojas: 2 })
}

// Casa ocre de carpintería roja (8,7 m, nº 981).
function ocre981BolE(g, detalle) {
  const { H, band, panel, label } = g, rojo = 0x93382f
  if (!detalle) {
    band(H - 0.05, 0.1, 0.14, 0x8a4a35)
    zocalo(g, 0.55, 0x9a5a48, 'estuco')
    band(3.02, 0.05, 0.03, 0xa9783e)
  } else {
    panel(7.75, 2.52, 0.03, 0.26, 0.16, 0x25282c)
    label('981', 7.75, 2.52, 0.04, 0.22, 0.1, blanco)
    panel(8.4, 1.6, 0.05, 0.24, 0.3, 0x5b5a57)
  }
  for (const [a0, a1] of [[2.95, 4.3], [5.85, 7.2]]) vano(g, detalle, a0, a1, 3.32, 4.2, rojo, { hojas: 4 })
  hoja(g, detalle, 3.0, 4.35, 2.3, 0x8d3b2e, { tile: 'porton', marco: rojo, hojas: 3 })
  vano(g, detalle, 5.05, 6.45, 1.1, 2.4, rojo, { tile: 'cortina', hojas: 3, reja: 0x8d3b2e })
  hoja(g, detalle, 7.3, 8.15, 2.36, 0x973f31, { tile: 'porton', marco: rojo })
}

// Casa rosa viejo (6,4 m): repisa crema, cortina beige y puerta acristalada.
function rosaCortinaBolE(g, detalle) {
  const { W, H, band } = g, crema = 0xdcc398
  if (!detalle) {
    band(H - 0.05, 0.1, 0.14, 0x8f4a48)
    band(3.98, 0.1, 0.13, crema)
    zocalo(g, 0.5, 0x8a4a4a, 'cemento')
    pano(g, 0.85, 2.65, 0.08, 2.95, 0xc7b183, 0.025, 'cortinaMetal')
    recuadro(g, 0.85, 2.65, 0.08, 2.95, 0.09, 0xa35d5c, 0.06)
    pano(g, W - 1.6, W - 1.0, 0.6, 1.4, 0xb8b0a2, 0.02)
  }
  vano(g, detalle, 1.0, 2.5, 4.18, 4.72, 0x6e4a3a, { hojas: 3 })
  hoja(g, detalle, 3.45, 4.4, 2.9, 0xd7c190, { tile: 'cristal', marco: 0xb99c68, montante: 0.5 })
}

// Esquina crema de Camacho (8,7 m, a=W): moldura y cornisa pardas, zócalo de
// piedra granate, letrero azul de la tienda deportiva y ventana en la ochava.
function esquinaCremaBolE(g, detalle) {
  const { W, H, band, box, panel } = g
  const pardo = 0x8a5b48
  if (!detalle) {
    band(H - 0.06, 0.14, 0.2, pardo)
    band(3.62, 0.1, 0.12, pardo)
    zocalo(g, 0.66, 0x7a4744)
    caja(g, W - 2.4, W, H, H + 0.22, -2.4, 0.1, 0xe0cfa2)
    caja(g, W - 2.45, W + 0.05, H + 0.2, H + 0.32, -2.45, 0.18, pardo)
    box(W - 0.12, H / 2, 0.03, 0.24, H, 0.06, 0xd9c694)
  }
  letrero(g, detalle, 0.5, 2.15, 2.72, 3.32, 0x2b3f6e, [['SPORTUGAL', 0.22, blanco, 0.1], ['CONFECCIÓN DE ROPA DEPORTIVA', 0.09, 0xd8a07a, -0.16]], 0.12)
  hoja(g, detalle, 0.8, 1.75, 2.15, 0x5b3a30, { tile: 'porton', marco: 0xe9e2cf })
  if (!detalle) recuadro(g, 0.8, 1.75, 0.08, 2.15, 0.3, 0xe9dfc2, 0.03)
  vano(g, detalle, 3.25, 4.15, 1.05, 2.5, 0x4c3a30, { tile: 'cortina', reja: 0x3a302a })
  if (!detalle) pano(g, 4.6, 5.35, 1.6, 2.8, 0x8f9fae, 0.03)
  else g.frame(4.97, 2.2, 0.06, 0.75, 1.2, 0x6b5a4a, 0.05, 0.05)
  vano(g, detalle, W - 2.0, W - 1.15, 1.1, 2.4, 0x8a4038, { tile: 'cortina', reja: 0x9a4a40 })
  if (!detalle) panel(W - 0.7, 2.95, 0.03, 0.5, 0.34, 0x3f7a5a)
}

export const fachadasBolivarHexagone = {
  casonaArcoBolE,
  tiraPuertasBolE,
  portonGarajeBolE,
  hexagoneBolE,
  franjasRojasBolE,
  angostaCremaBolE,
  azulejosBolE,
  ocre981BolE,
  rosaCortinaBolE,
  esquinaCremaBolE,
}
