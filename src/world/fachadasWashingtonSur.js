import { blanco, caja, canales, faldon, hoja, letrero, nogal, pano, recuadro, vano, zocalo } from './piezasBolivarEste'

// Washington entre Bolívar y Sucre. a=0 al norte en la acera este y al sur en
// la oeste. Medidas sobre los alzados rectificados de agosto de 2015.

const tejaV = [0xb98265, 0xa56d52, 0xc29277, 0x9a624a]

// ---------------------------------------------------------------------------
// Acera este
// ---------------------------------------------------------------------------

// Costado de Maukas (12,5 m): el pretil sube a 4,8 m de la esquina. Bajo
// blanco con hiladas pardas, friso salmón, dos ventanas y cortina granate.
function maukasWashBolE(g, detalle) {
  const { W, H, band } = g
  const salmon = 0xcb9684, pardo = 0x9a5a4a, q = 4.8, alto = 6.62, granate = 0x7e3530
  if (!detalle) {
    pano(g, 0, q, 4.45, H, salmon)
    pano(g, q, W, 4.92, H, salmon)
    caja(g, q, W, H - 0.02, alto, -6.5, 0.012, salmon)
    caja(g, 0, q, H - 0.12, H + 0.02, 0, 0.12, 0x8d4a3e)
    caja(g, q, W, alto - 0.1, alto + 0.04, -0.2, 0.14, 0x8d4a3e)
    caja(g, 0, q, 4.24, 4.47, 0, 0.07, 0xf3efe6)
    for (const y of [3.05, 1.95]) band(y, 0.05, 0.02, pardo)
    caja(g, q, W, 4.08, 4.13, 0, 0.02, pardo)
    pano(g, 0, 4.5, 0.03, 0.4, salmon, 0.012)
    pano(g, 4.5, W, 0.03, 0.68, 0xb98274, 0.012)
    for (const [a0, a1] of [[6.3, 8.05], [10.15, 11.8]]) recuadro(g, a0, a1, 3.88, 5.0, 0.1, 0xbf8a7a, 0.05, true)
    recuadro(g, 6.45, 7.75, 1.32, 2.0, 0.11, 0xbf8a7a, 0.05, true)
    recuadro(g, 9.95, 12.2, 0.05, 2.5, 0.18, 0xbf8a7a, 0.05)
    pano(g, 9.95, 12.2, 0.05, 2.5, granate, 0.03, 'cortinaMetal')
  }
  vano(g, detalle, 6.3, 8.05, 3.88, 5.0, nogal, { hojas: 3, tile: 'cortina', d: 0.02 })
  vano(g, detalle, 10.15, 11.8, 3.88, 5.0, nogal, { hojas: 3, tile: 'cortina', d: 0.02 })
  vano(g, detalle, 6.45, 7.75, 1.32, 2.0, 0x7a3a34, { hojas: 3, tile: 'cortina', reja: 0x4a2622, d: 0.02 })
}

// El Ciudadano (10 m): semanario con letrero azul sobre su quiosco, tres
// ventanales pardos y bajo de revoque gris con ranuras de pavés.
function ciudadanoBolE(g, detalle) {
  const { W, H, band, panel } = g, marco = 0x65503f
  if (!detalle) {
    band(H - 0.06, 0.16, 0.12, 0xb8705e)
    pano(g, 4.4, W, 0.05, 2.95, 0xb9b1a4, 0.01, 'cemento')
    band(2.98, 0.1, 0.12, 0xa79a8b)
    pano(g, 2.85, 4.35, 0.08, 2.75, 0x3a322c, 0.025)
    pano(g, 2.95, 4.25, 0.8, 2.3, 0xffffff, 0.035, 'abarrotes')
    for (const a of [5.25, 6.75]) pano(g, a - 0.15, a + 0.15, 1.65, 2.7, 0x8fa3a3, 0.03)
    pano(g, 7.5, 9.05, 1.6, 2.7, 0xffffff, 0.03, 'afiches')
    pano(g, 0.1, 0.6, 0.05, 2.25, 0x4a3b30, 0.02)
  } else {
    g.frame(8.28, 2.15, 0.08, 1.55, 1.1, 0x6d6257, 0.05, 0.07)
    for (const a of [5.25, 6.75]) for (let k = 0; k < 5; k++) panel(a, 1.75 + k * 0.21, 0.04, 0.26, 0.02, 0x5f6f70)
  }
  letrero(g, detalle, 0.35, 3.55, 2.32, 3.85, 0x2c62a8, [['EL CIUDADANO', 0.42, 0x16233c, 0.32], ['FORJANDO FUTURO', 0.13, blanco, -0.08], ['SEMANARIO DE CIRCULACIÓN NACIONAL', 0.09, 0xe9d24a, -0.32]], 0.16)
  for (const [a0, a1] of [[0.5, 2.8], [4.0, 6.55], [7.85, W - 0.05]]) vano(g, detalle, a0, a1, 3.98, 5.25, marco, { hojas: 4, tile: 'visillo' })
  hoja(g, detalle, 0.7, 1.4, 2.2, 0x3a2a22, { tile: 'madera' })
  hoja(g, detalle, W - 0.42, W - 0.04, 2.6, 0x4f3a2e, { tile: 'porton' })
}

// Casa angosta de tres plantas de la agencia de Página Siete (3,9 m).
function agenciaBolE(g, detalle) {
  const { W, H, band, box, ring, label } = g, marco = 0x6b3e33
  if (!detalle) {
    caja(g, -0.1, W + 0.2, H - 0.16, H + 0.02, -0.2, 0.55, 0xe2ddd2)
    for (const y of [6.52, 3.68]) band(y, 0.09, 0.15, 0xa7604f)
    pano(g, 0, W, 0.05, 2.5, 0xbab2a4, 0.01, 'cemento')
    box(W - 0.08, H / 2, 0.12, 0.09, H, 0.09, 0xb9b6ad)
    // Medianera de ladrillo visto sobre la casa baja vecina.
    const q = g.plano(W, 0, W, -6)
    q.mosaico(3, 7.0, 0.03, 6, 3.1, 0xd08a70, 'ladrillo', 1.2, 0.9)
  } else {
    ring(W - 0.36, 2.1, 0.06, 0.02, 0.02, 0.17, 0x27489a, 14)
    label('tigo', W - 0.36, 2.1, 0.07, 0.28, 0.12, blanco)
    box(1.15, 0.8, 0.05, 0.35, 0.5, 0.08, 0x9b9488)
  }
  vano(g, detalle, 0.75, 3.25, 6.68, 7.72, marco, { hojas: 4 })
  vano(g, detalle, 0.82, 3.45, 3.8, 5.05, marco, { hojas: 4, tile: 'cortina' })
  letrero(g, detalle, 1.45, 3.05, 2.65, 3.55, 0xc0322f, [['AGENCIA ORURO', 0.15, blanco, 0.28, -0.12], ['SÚPER 7', 0.17, 0xf3b04a, -0.12, -0.2], ['PÁGINA', 0.07, blanco, 0.24, 0.52], ['SIETE', 0.1, blanco, 0.12, 0.52]], 0.1)
  hoja(g, detalle, 0.5, 1.2, 2.3, 0x5b3a2e, { tile: 'porton' })
  hoja(g, detalle, 2.05, 3.0, 2.25, 0xc58a3c, { tile: 'madera', marco: 0x8f5f24, hojas: 2 })
}

// Casa de revoque pardo sin pintar (15,5 m): ventanales de reja, ventanas
// altas apaisadas y un paño central de chapa negra acanalada.
function panelNegroBolE(g, detalle) {
  const { H, band, box, panel } = g, marco = 0x3c3833
  if (!detalle) {
    band(H - 0.05, 0.12, 0.1, 0xa9604c)
    zocalo(g, 0.5, 0x9b9080, 'cemento')
    caja(g, 4.15, 10.95, 2.6, 4.05, 0, 0.07, 0x26272a)
    for (const [a0, a1] of [[7.9, 8.2], [8.3, 8.6]]) caja(g, a0, a1, 1.4, 1.8, 0, 0.09, 0x6b6963)
  } else {
    for (let i = 0; i < 34; i++) box(4.25 + i * 0.2, 3.32, 0.085, 0.05, 1.42, 0.03, 0x3a3c40)
    panel(13.8, 1.1, 0.02, 0.5, 0.05, 0x3a3a3a)
  }
  for (const [a0, a1, b0, b1] of [[1.9, 4.2, 2.2, 4.0], [10.8, 13.15, 11.1, 12.95]]) {
    vano(g, detalle, a0, a1, 0.8, 2.2, marco, { hojas: 4, tile: 'cortina', reja: 0x2a2725 })
    vano(g, detalle, b0, b1, 2.75, 3.6, marco, { hojas: 4, tile: 'visillo' })
  }
  hoja(g, detalle, 7.6, 8.65, 2.58, 0x2a2a2c, { tile: 'porton', marco: 0x1b1b1b })
}

// Casa larga de una planta (16,8 m): rojo abajo, rosa pálido arriba, dos
// molduras blancas, ventanas de reja con diagonales y portón de reja blanca.
function rojaRosaBolE(g, detalle) {
  const { H, band, line, ring, panel, label } = g
  const reja = 0xf2f2ee
  if (!detalle) {
    pano(g, 0, g.W, 0.62, 2.42, 0xb1565a, 0.01)
    zocalo(g, 0.58, 0xa9bcbd, 'azulejos')
    band(4.5, 0.13, 0.14, blanco)
    band(H - 0.07, 0.16, 0.2, 0xf3eee8)
    pano(g, 5.0, 6.9, 0.05, 2.78, 0x8f9999, 0.02)
    recuadro(g, 5.0, 6.9, 0.05, 2.6, 0.08, 0xe6e4df, 0.06)
    pano(g, 4.3, 4.75, 0.72, 1.1, 0xb9bcb8, 0.03)
  } else {
    for (let i = 0; i <= 10; i++) panel(5.05 + i * 0.18, 1.35, 0.06, 0.05, 2.5, 0xc9cdcb)
    for (const y of [0.4, 1.3, 2.25]) panel(5.95, y, 0.065, 1.85, 0.07, 0xc9cdcb)
    label('MIDA', 11.6, 1.25, 0.02, 1.0, 0.4, 0x33242a)
  }
  for (const x of [2.45, 9.6, 13.9]) {
    vano(g, detalle, x - 1.0, x + 1.0, 1.12, 2.42, 0xf3f3ef, { hojas: 4, tile: 'cortina' })
    if (!detalle) recuadro(g, x - 1.0, x + 1.0, 1.12, 2.42, 0.07, blanco, 0.07, true)
    else {
      ring(x, 1.78, 0.15, 0.22, 0.22, 0.035, reja, 12)
      for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) line(x + dx * 0.17, 1.78 + dy * 0.17, x + dx * 0.98, 1.78 + dy * 0.62, 0.15, 0.03, reja)
      for (const a of [-0.98, -0.5, 0.5, 0.98]) panel(x + a, 1.77, 0.148, 0.03, 1.28, reja)
      for (const y of [1.16, 2.38]) panel(x, y, 0.149, 2.0, 0.03, reja)
    }
  }
}

// Edificio blanco de tres plantas (13 m): las dos altas vuelan sobre el bajo
// crema; ventanales pardos entre paños de ladrillo y gran alero blanco.
function ladrilloFranjasBolE(g, detalle) {
  const { W, H, box, mosaico, quad } = g
  const v = 0.42, marco = 0x57352c
  if (!detalle) {
    zocalo(g, 1.0, 0xa8a398, 'cemento')
    caja(g, 0, W, 2.72, H - 0.6, 0, v, 0xf1efe8)
    for (const y of [4.75, 7.22]) mosaico(W / 2, y, v + 0.01, W - 0.5, 1.12, 0xc9a294, 'ladrillo', 1.2, 0.9)
    for (const y of [4.12, 6.6]) caja(g, 0, W, y - 0.07, y + 0.05, v, v + 0.1, 0xe4e0d6)
    // Alero inclinado hacia arriba y hacia la calle.
    quad([-0.1, H - 0.75, v], [W + 0.1, H - 0.75, v], [W + 0.1, H - 0.1, v + 1.05], [-0.1, H - 0.1, v + 1.05], 0xe7e3d8)
    caja(g, -0.1, W + 0.1, H - 0.12, H + 0.1, -0.3, v + 1.1, 0xf4f2ec)
    for (const a of [0.12, W - 0.12]) box(a, 5.6, v + 0.08, 0.1, 5.8, 0.1, 0xb4b2aa)
  }
  for (const [y0, y1] of [[4.25, 5.28], [6.72, 7.75]])
    for (const [a0, a1] of [[1.0, 3.4], [4.35, 7.2], [8.8, 11.4]]) {
      if (!detalle) pano(g, a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, 0xe9e5da, v + 0.02)
      vano(g, detalle, a0, a1, y0, y1, marco, { hojas: 5, d: v + 0.03 })
    }
  hoja(g, detalle, 0.7, 2.75, 2.35, 0x5e332c, { tile: 'cochera', marco: 0x43241f, hojas: 4 })
  hoja(g, detalle, 4.3, 5.25, 2.35, 0x5e332c, { tile: 'porton', marco: 0x43241f })
  vano(g, detalle, 8.95, 11.3, 1.35, 2.35, 0x4c4844, { hojas: 4, tile: 'cortina', reja: 0xe9e6dd })
}

// Casona roja de la esquina de Sucre (11,6 m): cornisa crema muy marcada,
// tejado, zócalo de sillar y vanos con recercado y cornisilla blancos.
function casonaRojaBolE(g, detalle) {
  const { W, H, railing } = g, cremaC = 0xefe7d4
  if (!detalle) {
    zocalo(g, 0.85, 0xa9a498, 'piedra', 0.03)
    caja(g, 0, W, H - 0.62, H - 0.36, 0, 0.14, 0xe0d4b8)
    caja(g, 0, W, H - 0.38, H - 0.14, 0, 0.32, cremaC)
    caja(g, 0, W, H - 0.16, H, 0, 0.5, 0xe6dac0)
    faldon(g, 0, W, H, 1.35, 4.2, 0xa77055, { vuelo: 0.62 })
  } else canales(g, 0, W, H, 1.35, 4.2, tejaV, { vuelo: 0.62, paso: 0.27 })
  // Los últimos metros antes de Sucre son la casa ocre de la esquina.
  if (!detalle) { pano(g, 8.1, W, 0.85, H - 0.62, 0xd0a850, 0.012); caja(g, 8.02, 8.16, 0, H - 0.5, 0, 0.07, 0xa9473f) }
  for (const [x, b, y0, ocre] of [[1.55, 1.0, 0.85], [4.05, 1.12, 0.08], [6.75, 1.1, 0.85], [9.9, 1.05, 0.2, true]]) {
    const a0 = x - b / 2, a1 = x + b / 2, y1 = 3.4
    hoja(g, detalle, a0, a1, y1, y0 > 0.5 ? 0xffffff : 0x4b2b22, { tile: y0 > 0.5 ? 'visillo' : 'porton', marco: 0x3f2923, y0, hojas: 2, montante: 0.6 })
    if (!detalle) {
      recuadro(g, a0, a1, y0, y1, ocre ? 0.2 : 0.3, ocre ? 0xc08a4a : 0xf3f0e8, 0.09)
      if (!ocre) caja(g, a0 - 0.45, a1 + 0.45, y1 + 0.3, y1 + 0.5, 0, 0.3, 0xf3f0e8)
      if (y0 > 0.5) caja(g, a0 - 0.12, a1 + 0.12, 0.76, 0.86, 0, 0.4, 0xb9b4a8)
    } else if (y0 > 0.5) railing(x, 0.87, 0.34, b + 0.14, 0.82, 0xe4e2dc, true)
  }
}

// ---------------------------------------------------------------------------
// Acera oeste: a=0 al sur (Sucre).
// ---------------------------------------------------------------------------

// Casa verde azulada de la esquina de Sucre (13 m, nº 1580).
function tealEsquinaBolE(g, detalle) {
  const { H, band, panel, label } = g
  const barras = (a0, a1, y0, y1) => {
    const n = Math.round((y1 - y0) / 0.14)
    for (let k = 1; k < n; k++) panel((a0 + a1) / 2, y0 + ((y1 - y0) * k) / n, 0.13, a1 - a0, 0.035, 0xf2f2ee)
  }
  if (!detalle) {
    band(H - 0.06, 0.14, 0.12, 0xb9c4b6)
    zocalo(g, 0.66, 0xa39b8c, 'piedra')
    // Tercer piso sólo sobre la esquina de Sucre, con alero blanco.
    caja(g, 0, 2.6, H, H + 2.5, -6.5, -0.05, 0xe9e4d6)
    caja(g, -0.4, 3.1, H + 2.5, H + 2.72, -7, 0.55, 0xefece2)
    pano(g, 0.35, 2.2, H + 0.7, H + 1.9, 0x5b2f28, -0.035)
    pano(g, 0.45, 2.1, H + 0.8, H + 1.8, 0xffffff, -0.025, 'visillo')
  } else {
    label('1580', 1.75, 2.95, 0.03, 0.3, 0.12, 0xd9b04a)
  }
  for (const [a0, a1, y0, y1] of [[4.7, 6.7, 1.3, 2.72], [9.55, 11.65, 1.3, 2.72], [3.1, 5.7, 4.75, 5.92], [8.95, 11.75, 4.75, 5.92]]) {
    if (!detalle) recuadro(g, a0, a1, y0, y1, 0.08, blanco, 0.07, true)
    vano(g, detalle, a0, a1, y0, y1, 0xf3f3ef, { hojas: 3, tile: 'cristal' })
    if (detalle) barras(a0, a1, y0, y1)
  }
  hoja(g, detalle, 1.2, 2.42, 2.75, 0xe4e2da, { tile: 'porton', marco: 0xf1f0ea, montante: 0.25 })
}

// Casa de tres plantas crema rosado con fajas rojizas (8,9 m): ventanal, pilar
// de piedra oscura, balcón remetido de arquillos bajo una capilla de teja.
function balconRojoBolE(g, detalle) {
  const { W, H, band, box, quad, ring } = g
  const faja = 0xb06464, oscura = 0x4a4e50, miel = 0xa66a33, muro = 0xe9d3c6
  if (!detalle) {
    caja(g, 0, W, 3.0, 3.32, 0, 0.5, faja)
    caja(g, 0, W, 2.86, 3.0, 0, 0.55, 0xeee6db)
    caja(g, 0.75, 4.55, 3.95, 4.3, 0, 0.2, faja)
    caja(g, 0, W, 6.95, 7.3, 0, 0.22, faja)
    band(H - 0.1, 0.24, 0.35, faja)
    pano(g, 0, W, 0.05, 0.95, oscura, 0.014, 'azulejos')
    caja(g, 4.45, 4.85, 0.05, 6.95, 0, 0.12, 0x5b5c5a)
    // Balcón remetido: fondo oscuro, puerta de madera y baranda blanca.
    pano(g, 4.9, 6.8, 3.35, 5.9, 0xcdbba9, 0.014)
    pano(g, 5.1, 6.6, 3.4, 5.4, miel, 0.03, 'madera')
    caja(g, 4.85, 6.85, 4.35, 4.45, 0.1, 0.5, blanco)
    // Capilla de teja sobre ménsulas blancas.
    quad([4.5, 6.35, 0.75], [7.0, 6.35, 0.75], [7.0, 7.15, 0.05], [4.5, 7.15, 0.05], 0xa8583f)
    quad([4.5, 6.35, 0.75], [4.5, 7.15, 0.05], [4.5, 6.35, 0.05], [4.5, 6.35, 0.05], muro)
    caja(g, 4.5, 7.0, 6.2, 6.36, 0.05, 0.72, 0xeee6db)
    for (const a of [4.75, 6.75]) quad([a, 5.6, 0.05], [a, 6.2, 0.05], [a, 6.2, 0.65], [a, 6.05, 0.65], 0xf3efe8)
    // Bajo: ranuras de pavés, placa y tableros pétreos.
    for (const a of [1.05, 2.55, 4.05, 6.05, 7.5]) pano(g, a - 0.09, a + 0.09, 1.0, 2.55, 0xb9d3d6, 0.03)
    pano(g, 0.1, 0.8, 0.1, 2.6, 0x3a3431, 0.025, 'porton')
    pano(g, 2.75, 3.1, 2.1, 2.6, 0x55524d, 0.04)
    pano(g, 3.3, 3.95, 2.1, 2.55, 0x3a3f42, 0.03, 'cristal')
    pano(g, 4.9, 7.3, 0.08, 2.62, 0x4b3a33, 0.02)
    // Terraza de cubierta translúcida amarilla.
    quad([1.0, H, -1.5], [W - 1, H, -1.5], [W - 1, H + 0.9, -3.4], [1.0, H + 0.9, -3.4], 0xd8c472)
    quad([1.0, H + 0.9, -3.4], [W - 1, H + 0.9, -3.4], [W - 1, H, -5.3], [1.0, H, -5.3], 0xd8c472)
  } else {
    for (let i = 0; i < 7; i++) {
      const a = 5.0 + i * 0.29
      box(a, 3.85, 0.45, 0.035, 1.0, 0.035, blanco)
      if (i < 6) ring(a + 0.145, 4.12, 0.46, 0.11, 0.18, 0.03, blanco, 10)
    }
  }
  // Puertas de rombos del portal, del zaguán y del garaje.
  for (const [a0, a1, hojas] of [[1.35, 2.3, 2], [5.1, 5.95, 2], [7.75, 8.85, 3]]) {
    hoja(g, detalle, a0, a1, 2.62, miel, { tile: 'madera', marco: 0x5a3820, hojas })
    if (detalle) for (let h = 0; h < hojas; h++) {
      const x = a0 + ((h + 0.5) * (a1 - a0)) / hojas, r = (a1 - a0) / hojas / 2 - 0.06
      for (const y of [1.0, 1.75]) quad([x - r, y, 0.06], [x, y - 0.32, 0.06], [x + r, y, 0.06], [x, y + 0.32, 0.06], 0x6b421f)
    }
  }
  vano(g, detalle, 0.95, 4.3, 4.4, 6.55, 0x6d3f2c, { hojas: 4, tile: 'visillo' })
  vano(g, detalle, 6.95, W - 0.15, 4.75, 6.45, 0x6d3f2c, { hojas: 2, tile: 'cristal' })
  vano(g, detalle, 0.6, 3.9, 7.75, 9.1, 0x6d3f2c, { hojas: 4 })
  vano(g, detalle, 5.0, 8.2, 7.75, 9.1, 0x6d3f2c, { hojas: 4 })
}

// Cornisa moldurada y tejado compartidos por SOBODAYCO y La Razón.
function cornisaVieja(g, detalle, c1, c2) {
  const { W, H } = g
  if (!detalle) {
    zocalo(g, 1.18, 0xa39f98, 'piedra', 0.04)
    caja(g, 0, W, 1.16, 1.28, 0, 0.1, 0x8f8b84)
    caja(g, 0, W, H - 0.85, H - 0.68, 0, 0.12, c2)
    caja(g, 0, W, H - 0.68, H - 0.4, 0, 0.3, c1)
    caja(g, 0, W, H - 0.4, H - 0.02, 0, 0.55, c1)
    caja(g, 0, W, H - 0.1, H, 0, 0.66, c2)
    faldon(g, 0, W, H + 0.03, 1.25, 4, 0x8e6a55, { vuelo: 0.78, canto: 0x6b5a4c })
  } else canales(g, 0, W, H + 0.03, 1.25, 4, [0x9a7460, 0x84604c, 0xa98570], { vuelo: 0.78, paso: 0.27 })
}

// SOBODAYCO (13,7 m, nº 1658): portón amarillo de dos hojas y una ventana
// amarilla con reja roja de óvalo.
function sobodaycoBolE(g, detalle) {
  const { ring, panel, label } = g, amarillo = 0xd9a83c, reja = 0xa84a3a
  cornisaVieja(g, detalle, 0xdb9a4a, 0xc9853a)
  if (!detalle) {
    caja(g, 3.2, 5.4, 1.04, 1.18, 0, 0.16, amarillo)
    recuadro(g, 3.28, 5.32, 1.18, 3.4, 0.12, amarillo, 0.07)
    recuadro(g, 10.75, 12.4, 0.08, 3.6, 0.14, amarillo, 0.07)
  } else {
    ring(4.3, 2.3, 0.16, 0.34, 0.62, 0.05, reja, 16)
    for (let i = 0; i <= 8; i++) panel(3.3 + i * 0.25, 2.3, 0.15, 0.035, 2.2, reja)
    for (const y of [1.3, 1.75, 2.85, 3.3]) panel(4.3, y, 0.155, 2.05, 0.035, reja)
    label('1658', 12.75, 2.9, 0.05, 0.26, 0.11, blanco)
  }
  if (!detalle) pano(g, 12.6, 12.9, 2.82, 2.98, 0x2f4a3a, 0.035)
  vano(g, detalle, 3.28, 5.32, 1.18, 3.4, amarillo, { hojas: 3, tile: 'cortina', d: 0.02 })
  hoja(g, detalle, 10.75, 12.4, 3.55, amarillo, { tile: 'madera', marco: 0xa97a22, hojas: 2 })
  letrero(g, detalle, 10.7, 11.75, 2.72, 3.45, 0xf0f0ec, [['SOBODAYCO', 0.15, 0x24406e, 0.18], ['WASHINGTON Nº 1658', 0.07, 0x24406e, -0.02], ['ORURO - BOLIVIA', 0.07, 0x24406e, -0.18]], 0.1)
}

// Agencia de La Razón y Extra (7,7 m): letreros rojos, ventana con el tablero
// de periódicos, puerta granate y rótulo vertical pintado en el machón.
function laRazonBolE(g, detalle) {
  const { W, panel, label } = g, granate = 0x5b332e
  cornisaVieja(g, detalle, 0xeee6d6, 0xdcd0bc)
  if (!detalle) {
    caja(g, 0.55, 6.6, 4.2, 6.05, 0, 0.05, 0xf0ece4)
    caja(g, 1.25, 3.9, 4.55, 5.85, 0.05, 0.1, 0xc8443c)
    caja(g, 0.95, 1.22, 4.55, 5.85, 0.05, 0.09, 0xd9d2c4)
    caja(g, 0.95, 3.9, 4.32, 4.52, 0.05, 0.09, 0x25262a)
    caja(g, 3.95, 6.05, 4.65, 6.1, 0.05, 0.13, 0xb02c30)
    recuadro(g, 2.2, 3.95, 0.1, 3.6, 0.1, granate, 0.06)
    // Tablero de la distribuidora sobre la reja.
    pano(g, 2.45, 3.6, 1.75, 3.3, 0xe6d24a, 0.19)
    pano(g, 2.5, 3.55, 2.75, 3.0, 0xc0322f, 0.2)
    pano(g, 2.5, 3.55, 2.42, 2.72, 0xc8443c, 0.2)
    pano(g, 2.5, 3.55, 2.1, 2.38, 0x4d8fb8, 0.2)
  } else {
    label('EXTRA', 2.57, 5.2, 0.115, 2.4, 0.85, 0xf0ece4)
    label('EL DIARIO POPULAR', 2.4, 4.42, 0.1, 1.9, 0.13, blanco)
    label('LA RAZÓN', 5.0, 5.5, 0.145, 1.9, 0.52, blanco)
    label('EL DIARIO NACIONAL DE BOLIVIA', 5.0, 4.88, 0.145, 1.8, 0.09, blanco)
    label('DISTRIBUCIÓN', 3.02, 3.14, 0.2, 0.95, 0.12, 0x1f2a24)
    label('LA RAZÓN', 3.02, 2.88, 0.21, 0.85, 0.15, blanco)
    label('EXTRA', 3.02, 2.57, 0.21, 0.75, 0.18, 0xf3e6a0)
    label('LA GACETA JURÍDICA', 3.02, 2.24, 0.21, 0.95, 0.1, blanco)
    label('PÁGINAS AZULES', 3.02, 1.9, 0.2, 0.95, 0.1, 0x23407a)
    const letras = 'LA RAZÓN'
    for (let j = 0; j < letras.length; j++) label(letras[j], W - 0.28, 4.9 - j * 0.46, 0.03, 0.36, 0.38, 0xb23a34)
    panel(4.35, 2.4, 0.03, 0.22, 0.14, 0x2c4c8c)
  }
  vano(g, detalle, 2.2, 3.95, 1.2, 3.6, granate, { hojas: 3, tile: 'cortina', reja: 0x2e2522 })
  hoja(g, detalle, 4.55, 6.2, 3.62, 0x5b332e, { tile: 'porton', marco: 0x3c211e, montante: 0.6 })
}

// Edificio de los setenta (11 m): cuerpo volado de granulado con ventanales,
// losa blanca y bajo naranja con cortinas verdes entre pantallas de celosía.
function celosiaVerdeBolE(g, detalle) {
  const { W, H, panel, quad, ring, grille } = g
  const v = 0.85, grano = 0xb7aa98, verde = 0x3f7f4c, x0 = 0.95, x1 = 10.2
  if (!detalle) {
    pano(g, 0, x0, 0.05, H - 0.6, 0xc4b8a6, 0.01, 'cemento')
    caja(g, x0, x1, 4.2, H, 0, v, grano)
    caja(g, x0 - 0.12, x1 + 0.12, 3.95, 4.2, 0, v + 0.1, blanco)
    for (const a of [x0, 4.68, x1]) caja(g, a - 0.1, a + 0.1, 4.2, H + 0.05, 0, v + 0.06, 0xf0ede6)
    caja(g, x0, x1, H - 0.1, H + 0.08, -0.1, v + 0.12, 0xf0ede6)
    // Bajo naranja: dos cortinas verdes con antepecho y el portón verde.
    pano(g, x0, W, 0.05, 3.95, 0xd98d58, 0.008)
    zocalo(g, 1.0, 0xa7a198, 'cemento', 0.03, x0, 3.4)
    zocalo(g, 1.0, 0xa7a198, 'cemento', 0.03, 8.4, W)
    for (const [a0, a1] of [[1.35, 3.1], [8.75, 10.45]]) {
      pano(g, a0, a1, 1.1, 2.95, verde, 0.04, 'cortinaMetal')
      pano(g, a0, a1, 3.0, 3.3, 0x565a55, 0.04, 'malla')
      recuadro(g, a0, a1, 1.05, 3.32, 0.09, 0xe9e6dd, 0.1, true)
      pano(g, a0 - 0.1, a1 + 0.35, 3.42, 3.92, 0xd6d3ca, 0.05)
    }
    pano(g, 3.8, 5.6, 0.08, 2.95, verde, 0.03, 'porton')
    pano(g, 3.9, 6.6, 3.1, 3.9, 0xd6d3ca, 0.04)
    // Pantallas blancas inclinadas en V que recogen la losa.
    for (const [a0, a1] of [[3.95, 3.3], [6.6, 7.7], [x1 - 0.1, x1 + 0.35]]) {
      quad([a0 - 0.14, 3.95, 0.75], [a0 + 0.14, 3.95, 0.75], [a1 + 0.14, 0.05, 0.4], [a1 - 0.14, 0.05, 0.4], blanco)
      quad([a0 + 0.14, 3.95, 0.75], [a0 + 0.14, 3.95, 0.02], [a1 + 0.14, 0.05, 0.02], [a1 + 0.14, 0.05, 0.4], 0xdedbd2)
      quad([a0 - 0.14, 3.95, 0.75], [a0 - 0.14, 3.95, 0.02], [a1 - 0.14, 0.05, 0.02], [a1 - 0.14, 0.05, 0.4], 0xdedbd2)
    }
    pano(g, 6.95, 8.05, 1.2, 3.9, 0xd6d3ca, 0.035)
  } else {
    ring(0.5, 5.65, 0.02, 0.24, 0.24, 0.1, 0xece9e1, 16)
    for (const [a, y, b, h] of [[2.35, 3.67, 2.0, 0.46], [5.25, 3.5, 2.6, 0.75], [9.7, 3.67, 2.0, 0.46], [7.5, 2.55, 1.05, 2.6]]) grille(a, y, 0.06, b, h, 0.13, 0x8a857b)
    for (let i = 0; i < 6; i++) panel(4.0 + (i % 3) * 0.6, i < 3 ? 1.2 : 2.0, 0.045, 0.4, 0.5, 0x357043)
  }
  vano(g, detalle, 1.35, 4.4, 5.2, 7.0, 0x8a857b, { hojas: 5, tile: 'cristal', d: v + 0.02 })
  vano(g, detalle, 4.95, 9.4, 5.2, 7.0, 0x8a857b, { hojas: 7, tile: 'cristal', d: v + 0.02 })
}

// Tramo angosto de garaje bajo siete aletas verticales de hormigón blanco.
function aletasBolE(g, detalle) {
  const { W, H } = g
  if (!detalle) {
    pano(g, 0, W, 3.3, H, 0x6e675d, 0.01)
    caja(g, 0, W, 3.12, 3.34, 0, 0.35, 0xd8d2c4)
    caja(g, 0, W, H - 0.25, H, 0, 0.35, 0xd8d2c4)
    for (let k = 0; k < 7; k++) caja(g, 0.1 + k * 0.36, 0.24 + k * 0.36, 3.34, H - 0.2, 0, 0.42, 0xeae5da)
  }
  hoja(g, detalle, 0.3, W - 0.3, 3.05, 0x6a463c, { tile: 'cochera', marco: 0x4b302a, hojas: 4 })
}

// Casa ocre de dos plantas y pilastras pardas (5,1 m), junto a la de alero.
function ocrePilastrasBolE(g, detalle) {
  const { W, H, box, band } = g, pardo = 0x8a7565
  if (!detalle) {
    for (const a of [1.35, 3.85]) box(a, H / 2 + 0.4, 0.05, 0.28, H - 0.8, 0.12, pardo)
    pano(g, 1.35, 3.85, 5.35, H, 0xa39483, 0.012)
    band(H - 0.05, 0.12, 0.14, 0xa08a78)
    caja(g, 0, W, 3.3, 3.45, 0, 0.18, 0xd6bd90)
    zocalo(g, 0.35, 0x9a8c78, 'cemento')
  }
  vano(g, detalle, 1.6, 2.75, 3.7, 5.2, 0x8f8576, { hojas: 3, tile: 'cristal' })
  vano(g, detalle, 4.35, 4.95, 3.7, 5.2, 0x8f8576, { hojas: 2, tile: 'cristal' })
  hoja(g, detalle, 1.5, 2.4, 3.15, 0x6b352d, { tile: 'porton', marco: 0x4a241f, montante: 0.4 })
  hoja(g, detalle, 4.2, 5.05, 3.35, 0x57332b, { tile: 'porton', marco: 0x3c231e, montante: 0.4 })
}

// Casa ocre de alero pardo (5,3 m): ventana alta apaisada y ventana de reja
// bajo una faja parda que simula el dintel.
function ocreAleroBolE(g, detalle) {
  const { W, H } = g, pardo = 0x8b6f5c
  if (!detalle) {
    pano(g, 0, W, 0.05, 2.25, 0xc99a55, 0.01)
    pano(g, 1.55, 3.0, 3.25, 4.55, pardo, 0.014)
    pano(g, 1.65, 2.95, 1.4, 1.55, 0xc0a070, 0.02)
    g.quad([-0.1, H - 0.35, 0], [W + 0.1, H - 0.35, 0], [W + 0.1, H + 0.08, 0.85], [-0.1, H + 0.08, 0.85], 0xefe3c4)
    caja(g, -0.1, W + 0.1, H + 0.02, H + 0.3, -0.2, 0.92, 0x7c5c4b)
  }
  vano(g, detalle, 1.6, 3.85, 4.9, 6.15, 0x8f8576, { hojas: 4, tile: 'visillo' })
  vano(g, detalle, 1.95, 2.8, 1.58, 3.2, 0x5b4a40, { tile: 'cortina', reja: 0x3a2f2a })
}

// Costado de la casona de la esquina de Bolívar sobre Washington (15,8 m).
function casonaOcreBolE(g, detalle) {
  const { W, H, box, panel } = g, pardo = 0x6b5349
  if (!detalle) {
    pano(g, 0, W, 0.03, 1.95, 0xd3b47a, 0.012, 'estuco')
    pano(g, 0, W, 1.95, 2.0, 0xa98d5c, 0.014)
    zocalo(g, 0.32, 0x9a9184, 'cemento')
    for (const [a0, a1] of [[2.15, 3.3], [7.55, 9.15], [14.6, 15.5]]) pano(g, a0, a1, 3.2, H - 0.05, pardo, 0.016)
    caja(g, 0, W, H - 0.28, H - 0.06, 0, 0.4, 0xefe9da)
    faldon(g, 0, W, H, 1.15, 3.5, 0xb9b2a4, { vuelo: 0.5, canto: 0x7c5c4b, limatesa: 'fin' })
    for (const a of [0.2, 14.0]) box(a, H / 2, 0.08, 0.11, H - 0.2, 0.11, 0x6b5a4e)
  } else {
    canales(g, 0, W, H, 1.15, 3.5, [0xc4bdb0, 0xa79f92, 0xb8a792], { vuelo: 0.5, paso: 0.42, limatesa: 'fin' })
    for (const a of [7.4, 9.35]) panel(a, 2.65, 0.03, 0.2, 0.13, 0x33413a)
    g.label('1602', 7.4, 2.65, 0.04, 0.17, 0.08, 0xd9cf9a)
  }
  vano(g, detalle, 2.2, 3.25, 1.45, 3.2, 0x5b4a40, { tile: 'cortina', reja: 0x3a3a38 })
  hoja(g, detalle, 7.65, 9.05, 3.25, 0x6b6756, { marco: 0x4a4638, montante: 0.6, hojas: 3, paneles: 0xb5b0a0 })
  vano(g, detalle, 14.65, 15.45, 1.45, 3.1, 0x5b4a40, { tile: 'cortina', reja: 0x3a3a38 })
}

export const fachadasWashingtonSur = {
  maukasWashBolE,
  ciudadanoBolE,
  agenciaBolE,
  panelNegroBolE,
  rojaRosaBolE,
  ladrilloFranjasBolE,
  casonaRojaBolE,
  tealEsquinaBolE,
  balconRojoBolE,
  sobodaycoBolE,
  laRazonBolE,
  celosiaVerdeBolE,
  aletasBolE,
  ocrePilastrasBolE,
  ocreAleroBolE,
  casonaOcreBolE,
}
