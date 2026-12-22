import { blanco, caja, colgante, faldon, hoja, pano, recuadro, vano, zocalo } from './piezasBolivarEste'
import { cristaleras, fajaBravos, montantes, torreDatos } from './fachadasBolivarTorre'

// Camacho entre Adolfo Mier y Bolívar, acera este: a=0 al norte (Mier). La
// calle no tiene panorámicas propias; se midió de costado desde los cruces de
// Mier y de Bolívar (agosto de 2015), así que los anchos son estimados.

const ocre = 0xdcae6a, maiz = 0xe4c07c

// Funeraria Santa María (11 m): cuerpo alto crema sobre losa corrida, bajo
// ocre con pavés, vitrina y zócalo de piedra; letrero colgante de dos caras.
function funerariaCamBolE(g, detalle) {
  const { W, H, band } = g, marron = 0x5e3f34
  if (!detalle) {
    pano(g, 0, W, 0.05, 3.35, ocre, 0.01)
    zocalo(g, 0.8, 0xa3937a, 'piedra', 0.016, 0, 5.1)
    caja(g, -0.02, W, 3.35, 3.52, 0, 0.42, 0xefe0bd)
    band(H - 0.06, 0.14, 0.14, ocre)
    for (const [a0, a1] of [[0.45, 2.95], [3.75, 6.65], [7.5, 10.35]]) {
      pano(g, a0, a1, 3.72, 4.08, 0xd3a368, 0.02)
      pano(g, a0, a1, 6.45, 6.95, 0xd3a368, 0.02)
      caja(g, a0 - 0.12, a1 + 0.12, 4.2, 4.32, 0, 0.16, 0xe6c78d)
    }
    for (const [a0, a1] of [[0.5, 1.55], [2.5, 2.95]]) {
      recuadro(g, a0, a1, 0.95, 2.75, 0.14, 0xf0e4c6, 0.05, true)
      pano(g, a0, a1, 0.95, 2.75, 0xb7d0d2, 0.03, 'azulejos')
    }
    recuadro(g, 3.6, 4.35, 0.08, 2.75, 0.15, 0xf0e4c6, 0.05)
    pano(g, 5.2, 7.65, 0.1, 2.9, 0x3a2d28, 0.02)
    pano(g, 5.35, 7.5, 0.55, 2.75, 0xffffff, 0.03, 'cristal')
    pano(g, 8.75, 10.6, 0.08, 2.95, 0x33423a, 0.02)
  } else {
    for (let i = 0; i <= 8; i++) g.panel(8.85 + i * 0.21, 1.5, 0.05, 0.035, 2.8, 0x5b7a66)
  }
  for (const [a0, a1, y0] of [[0.45, 2.95, 4.45], [3.75, 6.65, 4.3], [7.5, 10.35, 4.45]]) vano(g, detalle, a0, a1, y0, 6.3, marron, { hojas: 5, tile: 'cortina' })
  hoja(g, detalle, 3.6, 4.35, 2.75, 0x56362c, { tile: 'porton' })
  colgante(g, detalle, 0.75, 4.75, 6.0, 0.35, 2.35, 0xe7eaea, [['FUNERARIA', 0.36, 0x3b5674, 0.32], ['SANTA MARÍA', 0.24, 0x3b5674, -0.06], ['DE LOS ÁNGELES', 0.12, 0x3b5674, -0.36]], { grueso: 0.26, marco: 0x9fb5a8 })
}

// Casa ocre de carpintería verde (12,5 m): losa corrida, cuerpo saliente y
// balcón remetido con antepecho de calamina verde en el extremo sur.
function ocreVerdeCamBolE(g, detalle) {
  const { W, H, box, quad } = g, verde = 0x3f6f4e
  if (!detalle) {
    zocalo(g, 0.7, 0x8f7f69, 'piedra')
    caja(g, 0, W, 3.42, 3.64, 0, 0.72, verde)
    caja(g, 1.0, 8.4, 3.64, H, 0, 0.5, maiz)
    pano(g, 1.3, 8.1, 3.8, 4.5, 0xcf9d5c, 0.515)
    caja(g, 11.95, W, 3.64, H, 0, 0.5, maiz)
    caja(g, 0.9, W, H - 0.16, H, 0, 0.6, 0xe6c78d)
    pano(g, 8.5, 11.9, 3.7, H - 0.2, 0xb98d50, 0.02)
    caja(g, 8.4, 11.95, 3.64, 4.7, 0.42, 0.48, verde)
    box(10.2, 4.78, 0.45, 3.6, 0.06, 0.08, 0x2f5a3e)
    for (const a of [1.4, 4.2, 7.0, 11.2]) quad([a, 3.42, 0.02], [a, 2.95, 0.02], [a, 3.42, 0.62], [a, 3.42, 0.62], 0xc99a58)
    pano(g, 0.1, 0.8, 0.1, 2.7, 0x4c3b30, 0.03, 'porton')
  } else for (let i = 0; i < 20; i++) box(8.5 + i * 0.18, 4.15, 0.49, 0.04, 0.95, 0.02, 0x5a8a66)
  vano(g, detalle, 3.0, 7.0, 4.75, 6.25, verde, { hojas: 6, tile: 'visillo', d: 0.52 })
  vano(g, detalle, 1.4, 3.4, 1.35, 2.75, 0x3f4a42, { hojas: 3, tile: 'cortina', reja: 0x2f3a33 })
  vano(g, detalle, 4.8, 6.6, 1.35, 2.75, 0x3f4a42, { hojas: 3, tile: 'cortina', reja: 0x2f3a33 })
  hoja(g, detalle, 9.6, 10.9, 2.7, 0x5b4030, { tile: 'porton' })
}

// Casona crema de una planta alta (13 m): pilastras, friso de paños y
// ventanas blancas altas sobre zócalo de piedra.
function pilastrasCamBolE(g, detalle) {
  const { W, H, band } = g, n = 5, paso = W / n
  if (!detalle) {
    zocalo(g, 1.05, 0xa89a85, 'piedra')
    band(H - 0.08, 0.2, 0.24, 0xe9dcc0)
    band(3.85, 0.14, 0.16, 0xd9caa8)
    for (let i = 0; i <= n; i++) {
      const a = Math.min(W - 0.2, Math.max(0.2, i * paso))
      caja(g, a - 0.18, a + 0.18, 1.05, H - 0.2, 0, 0.09, 0xd8c8a4)
    }
    for (let i = 0; i < n; i++) pano(g, (i + 0.5) * paso - 0.8, (i + 0.5) * paso + 0.8, 4.1, H - 0.4, 0xd9cdb2, 0.014)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * paso
    if (i === 2) hoja(g, detalle, x - 0.6, x + 0.6, 3.1, 0xe4e0d4, { tile: 'porton', marco: 0xf1efe8, montante: 0.5 })
    else vano(g, detalle, x - 0.5, x + 0.5, 1.2, 3.15, 0xf3f1ea, { tile: 'visillo' })
  }
}

// Casa angosta de ladrillo visto y pórtico de hormigón (6 m), tres plantas.
function ladrilloCamBolE(g, detalle) {
  const { W, H, band, mosaico, box } = g
  if (!detalle) {
    mosaico(W / 2, H / 2, 0.012, W, H - 0.1, 0xcf8b72, 'ladrillo', 1.2, 0.9)
    for (const y of [2.95, 5.75, H - 0.1]) band(y, 0.26, 0.08, 0xb5aa9b)
    for (const a of [0.14, W / 2, W - 0.14]) box(a, H / 2, 0.05, 0.26, H, 0.1, 0xb5aa9b)
    pano(g, 3.3, 5.5, 0.08, 2.6, 0x6b4438, 0.03, 'cochera')
  }
  hoja(g, detalle, 1.0, 1.95, 2.35, 0x5b3a30, { tile: 'porton' })
  for (const y of [3.95, 6.7]) for (const x of [1.55, 4.45]) vano(g, detalle, x - 0.75, x + 0.75, y, y + 1.25, 0x4f3a32, { hojas: 3 })
}

// Tres plantas con antepechos blancos volados y carpintería oscura (7,5 m).
function balconesCamBolE(g, detalle) {
  const { W, H, band } = g
  if (!detalle) {
    pano(g, 0, W, 0.05, 2.9, 0x7d776d, 0.01, 'cemento')
    for (const y of [3.0, 5.75]) {
      caja(g, 0.4, W - 0.4, y, y + 0.16, 0, 0.95, 0xb9b4aa)
      caja(g, 0.4, W - 0.4, y + 0.16, y + 1.1, 0.85, 0.95, blanco)
      for (const a of [0.4, W - 0.5]) caja(g, a, a + 0.1, y + 0.16, y + 1.1, 0, 0.9, 0xe4e1d9)
    }
    band(H - 0.12, 0.25, 0.7, 0x8d877c)
    pano(g, 0.7, 4.4, 0.08, 2.6, 0x3d4a47, 0.03, 'cortinaMetal')
  }
  hoja(g, detalle, 5.5, 6.5, 2.4, 0x3b4643, { tile: 'cristal' })
  for (const y of [3.2, 5.95]) for (const [a0, a1] of [[0.9, 3.4], [4.2, 6.6]]) vano(g, detalle, a0, a1, y + 0.1, y + 2.15, 0x39332f, { hojas: 3, tile: 'cristal' })
}

// Muro crema bajo con tres ventanas oscuras corridas (8,5 m) y, detrás, la
// casa de dos plantas cuyo hastial liso mira a Bolívar.
function tapiaCremaCamBolE(g, detalle) {
  const { W, H } = g
  if (!detalle) {
    zocalo(g, 0.6, 0xa79a88, 'cemento')
    caja(g, 0, W, H - 0.14, H, -0.2, 0.12, 0xc9b99a)
    caja(g, 0.3, W - 0.2, H, 6.6, -7.2, -1.4, 0xd9cbae)
    faldon(g, 0.2, W - 0.1, 6.6, 0.75, 4.4, 0x6f665c, { vuelo: -1.1, canto: 0x5b5148 })
    pano(g, 1.2, 3.6, 4.4, 5.8, 0x3d3833, -1.38)
    pano(g, 1.3, 3.5, 4.5, 5.7, 0xffffff, -1.37, 'visillo')
  }
  for (const [a0, a1] of [[1.9, 3.9], [4.2, 5.9], [6.2, 8.0]]) vano(g, detalle, a0, a1, 1.1, 2.75, 0x4b3f37, { hojas: 3, tile: 'espejo' })
  hoja(g, detalle, 0.35, 1.35, 2.4, 0x4b3a33, { tile: 'porton' })
}

// Vitrina corrida bajo losa que comparten el edificio crema y la torre.
function escaparateCam(g, detalle, a0, a1) {
  const n = Math.round((a1 - a0) / 1.25), b = (a1 - a0) / n
  if (!detalle) {
    pano(g, a0, a1, 0.05, 3.3, 0x48524f, 0.015)
    for (let i = 0; i < n; i++) pano(g, a0 + i * b + 0.05, a0 + (i + 1) * b - 0.05, 0.3, 3.15, 0xffffff, 0.03, i % 3 ? 'cristal' : 'cortina')
    caja(g, a0, a1, 3.35, 3.72, 0, 1.0, 0xe9e2cf)
  } else for (let i = 0; i <= n; i++) g.box(a0 + i * b, 1.7, 0.06, 0.07, 3.2, 0.06, 0x8d9692)
}

// Edificio crema de tres plantas (8,5 m): escaparate y pilastras que enmarcan
// ventanas de doble altura con baranda.
function cristalCamBolE(g, detalle) {
  const { W, H, band, railing } = g, n = 4, paso = W / n
  escaparateCam(g, detalle, 0.15, W)
  if (!detalle) {
    for (let i = 0; i <= n; i++) {
      const a = Math.min(W - 0.16, Math.max(0.16, i * paso))
      caja(g, a - 0.16, a + 0.16, 3.72, H - 0.4, 0, 0.22, 0xf0e8d5)
    }
    for (const y of [6.95, H - 0.35]) band(y, 0.7, 0.24, 0xeae0c9)
    for (const y of [4.75, 8.1]) pano(g, 0, W, y - 0.9, y - 0.55, 0xd9cdb2, 0.01)
  }
  for (const y of [4.1, 7.45]) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * paso
    vano(g, detalle, x - 0.75, x + 0.75, y, y + 2.45, 0x8a8578, { tile: 'cristal' })
    if (detalle && i % 2 === 0) railing(x, y, 0.2, 1.6, 0.85, 0x3b3a38)
  }
}

// Costado de la torre de Bravo's Pizza sobre Camacho (el volumen lo levanta
// torreBravosBolE en Bolívar): miradores en zigzag y la proa de la esquina.
const zigzag = (W) => [[0, 0], [0, 0.2], [2.4, 0.2], [3.3, 0.8], [5.9, 0.8], [6.8, 0.2], [8.8, 0.2], [9.7, 0.8], [12.2, 0.8], [13.1, 0.2], [W - 7.2, 0.2], [W - 7.2, 0.75], [W - 4.1, 0.75], [W - 4.1, 0.25], [W + 0.25, 0.25]]
function torreCamachoBolE(g, detalle) {
  const { W, quad, frame } = g, { base } = torreDatos, salmon = 0xc0716a, c = 2.7
  escaparateCam(g, detalle, 0, W - 14.6)
  if (!detalle) {
    cristaleras(g, zigzag(W))
    quad([0, 0, 0], [W - c, 0, 0], [W - c, base, 0], [0, base, 0], salmon)
    zocalo(g, 0.8, 0xb3625c, null, 0.05, W - 11, W - c)
    pano(g, W - 14.5, W - 11.1, 0.06, 3.0, 0x6f7472, 0.03, 'cortinaMetal')
    for (const [a0, a1] of [[W - 10.5, W - 7.1], [W - 6.8, W - 3.1]]) pano(g, a0, a1, 0.95, 2.6, 0x3a3d40, 0.03, 'cristal')
  } else {
    montantes(g, zigzag(W))
    for (const [a0, a1] of [[W - 10.5, W - 7.1], [W - 6.8, W - 3.1]]) frame((a0 + a1) / 2, 1.78, 0.09, a1 - a0, 1.65, 0x231f1e, 0.06, 0.07)
  }
  fajaBravos(g, detalle, W - 14.6, W - 7.2, 0.45, 2)
  fajaBravos(g, detalle, W - 7.2, W - 4.1, 0.9)
  fajaBravos(g, detalle, W - 4.1, W + 0.4, 0.4)
}

export const fachadasCamachoEste = {
  funerariaCamBolE,
  ocreVerdeCamBolE,
  pilastrasCamBolE,
  ladrilloCamBolE,
  balconesCamBolE,
  tapiaCremaCamBolE,
  cristalCamBolE,
  torreCamachoBolE,
}
