import { rejas } from './edificiosPagador'
import { blanco, caja, cal, canales, faldon, hierro, hoja, lados, marquesina, pano, recuadro, vano, zocalo } from './piezasBolivarEste'

// Bolívar entre Washington y Camacho, acera norte: a=0 al oeste (Camacho).
// Medidas sobre los alzados rectificados de agosto de 2015.

const pardoT = 0x86604f, blancoT = 0xf2f0ec, vidrioT = 0x7488a6, salmonT = 0xc0716a, marino = 0x1b2230

// Cuerpos de la torre: bandas blancas y cristal azul siguiendo una quebrada
// [a, d] de izquierda a derecha. base es la cota de la primera losa.
export const torreDatos = { base: 4.35, pisos: 12, paso: 2.88, alto: 40.1, fondo: 21.5 }
export function cristaleras(g, puntos, base = torreDatos.base, pisos = torreDatos.pisos, paso = torreDatos.paso, banda = 1.02) {
  for (let i = 1; i < puntos.length; i++) {
    const [a0, d0] = puntos[i - 1], [a1, d1, liso] = puntos[i]
    const q = g.plano(a0, d0, a1, d1), w = q.W, x = w / 2
    for (let k = 0; k < pisos; k++) {
      const y = base + k * paso
      q.panel(x, y + banda / 2 - 0.35, 0, w, banda, blancoT)
      q.panel(x, y + banda - 0.35 + (paso - banda) / 2, -0.03, w, paso - banda, vidrioT, liso ? undefined : 'espejo')
    }
    q.panel(x, base + pisos * paso + 0.2, 0, w, 1.1, blancoT)
  }
  // Cara inferior de los voladizos.
  const y = base - 0.35
  for (let i = 1; i < puntos.length; i++) {
    const [a0, d0] = puntos[i - 1], [a1, d1] = puntos[i]
    g.quad([a0, y, 0], [a1, y, 0], [a1, y, d1], [a0, y, d0], 0xd9d6cf)
  }
}
// Montantes verticales del cristal, sólo de cerca.
export function montantes(g, puntos, n = 3) {
  const { base, pisos, paso } = torreDatos
  for (let i = 1; i < puntos.length; i++) {
    const [a0, d0] = puntos[i - 1], [a1, d1] = puntos[i]
    if (Math.hypot(a1 - a0, d1 - d0) < 1.6) continue
    const q = g.plano(a0, d0, a1, d1)
    for (let k = 0; k < Math.min(5, pisos); k++)
      for (let j = 1; j < n; j++) q.panel((q.W * j) / n, base + k * paso + 0.67 + (paso - 1.02) / 2, -0.015, 0.05, paso - 1.02, 0x1f2937)
  }
}
export function fajaBravos(g, detalle, a0, a1, d, textos = 1) {
  if (!detalle) return caja(g, a0, a1, 3.3, 4.2, 0, d, marino)
  const paso = (a1 - a0) / textos
  for (let i = 0; i < textos; i++) {
    const x = a0 + (i + 0.5) * paso, b = Math.min(paso * 0.86, 3)
    // El alfabeto de la fachada no tiene apóstrofo: se dibuja aparte.
    g.label('BRAVO', x - b * 0.27, 3.75, d + 0.015, b * 0.42, 0.36, 0xd8323a)
    g.box(x - b * 0.045, 3.9, d + 0.02, 0.05, 0.12, 0.01, 0xd8323a)
    g.label('S', x + b * 0.01, 3.75, d + 0.015, b * 0.08, 0.36, 0xd8323a)
    g.label('PIZZA', x + b * 0.29, 3.75, d + 0.015, b * 0.42, 0.36, 0xd8323a)
  }
}

// Torre de Bravo's Pizza y del número 948: doce plantas sobre un bajo. La
// esquina de Camacho forma una proa sobre el acceso achaflanado; la sigue un
// mirador blanco, el paño pardo de la escalera y el mirador prismático del 948.
const proa = [[-0.25, 0.25], [4.1, 0.25], [4.1, 0.75], [6.8, 0.75], [6.8, 0]]
const mirador948 = [[11.95, 0], [11.95, 0.55], [16.2, 0.55], [16.9, 0.95], [19.8, 0.95], [20.35, 0]]
function torreBravosBolE(g, detalle) {
  const { W, box, panel, quad, label, frame } = g
  const { alto, fondo, base, pisos, paso } = torreDatos, k = W / 20.5, e = (p) => p.map(([a, d]) => [a * k, d])
  const c = 2.7
  if (!detalle) {
    // Bajo salmón con el chaflán del acceso; el resto del bajo es blanco.
    quad([c, 0.02, 0], [6.8 * k, 0.02, 0], [6.8 * k, base, 0], [c, base, 0], salmonT)
    quad([0, 0.02, -c], [c, 0.02, 0], [c, base, 0], [0, base, -c], 0x2c2422)
    panel((6.8 * k + W) / 2, base / 2, 0, W - 6.8 * k, base, blancoT)
    quad([0, 3.35, 0], [c, 3.35, 0], [c, 3.35, 0], [0, 3.35, -c], 0xb9857a)
    quad([0, 3.35, 0], [c, 3.35, 0], [0, 3.35, -c], [0, 3.35, -c], 0xb9857a)
    zocalo(g, 0.85, 0xb3625c, null, 0.05, c, 6.8 * k)
    zocalo(g, 0.95, 0xe6e3dc, null, 0.05, 6.8 * k, W)
    const q = g.plano(0, -c, c, 0)
    q.panel(q.W / 2, 0.3, 0.06, q.W, 0.6, 0xb3625c)
    q.panel(q.W / 2, 1.62, 0.07, 1.45, 3.0, 0x31383c, 'cristal')
    q.panel(q.W / 2 + 0.15, 1.9, 0.08, 0.5, 1.5, 0xd8c98a, 'afiches')
    for (const s of lados) q.panel(q.W / 2 + s * 1.33, 1.98, 0.065, 1.05, 2.7, 0x2e2f30, 'cristal')
    // Paño pardo de la escalera y medianeras blancas.
    panel(9.4 * k, (base + alto - 1.2) / 2 + 1.5, 0.01, 5.2 * k, alto - base - 1.2 + 3, pardoT)
    quad([W, 0, 0], [W, 0, -fondo], [W, alto, -fondo], [W, alto, 0], 0xe9e7e2)
    quad([0, 0, -fondo], [W, 0, -fondo], [W, alto, -fondo], [0, alto, -fondo], 0xf1efeb)
    quad([0, alto - 1, 0], [W, alto - 1, 0], [W, alto - 1, -fondo], [0, alto - 1, -fondo], 0xb7b2a8)
    panel(9.4 * k, alto - 0.45, 0.01, 5.2 * k, 1.1, blancoT)
    // Caja de escalera y depósito de la azotea.
    box(9.2 * k, alto + 1.2, -7, 5.4, 4.4, 6.2, 0xefede8)
    box(6.0 * k, alto + 0.4, -12, 4.2, 2.8, 5.0, 0xe9e7e2)
    cristaleras(g, e(proa))
    cristaleras(g, e(mirador948))
    for (let i = 0; i < pisos; i++) {
      const y = base + i * paso + 1.35
      for (const x of [7.6, 10.75]) panel(x * k, y, 0.03, 1.3, 1.75, vidrioT, 'espejo')
      // Galerías abiertas de las medianeras norte y este.
      const este = g.plano(W, 0, W, -fondo), norte = g.plano(W, -fondo, 0, -fondo)
      este.panel(fondo - 4.2, y + 0.1, 0.03, 4.4, 1.25, 0x4c4a48)
      norte.panel(5.2, y + 0.1, 0.03, 4.6, 1.25, 0x55524f)
      norte.panel(W - 1.0, y + 0.1, 0.03, 1.3, 1.2, 0x3b434d)
    }
    // Bajo del 948: ventanillas, puerta de vidrio negro y dos vitrinas.
    for (const y of [2.0, 2.95]) pano(g, 6.95 * k, 8.15 * k, y - 0.32, y + 0.32, 0xffffff, 0.03, 'cristal')
    for (const y of [2.0, 2.95]) pano(g, 10.1 * k, 11.5 * k, y - 0.32, y + 0.32, 0xffffff, 0.03, 'cristal')
    pano(g, 13.45 * k, 14.55 * k, 0.12, 3.2, 0x2b3034, 0.03, 'cristal')
    pano(g, 15.05 * k, 16.25 * k, 1.75, 3.25, 0x4a4f52, 0.03, 'cristal')
    pano(g, 16.7 * k, 18.3 * k, 1.75, 3.25, 0x4a4f52, 0.03, 'cristal')
    caja(g, 13.0 * k, 15.0 * k, 0.04, 0.2, 0, 0.5, 0xe4e2dc)
    pano(g, 15.95 * k, 16.3 * k, 0.95, 1.4, 0x232323, 0.07)
  } else {
    montantes(g, e(proa))
    montantes(g, e(mirador948))
    const q = g.plano(0, -c, c, 0)
    for (const s of lados) {
      // Reja de forja de volutas a los lados de la puerta.
      q.railing(q.W / 2 + s * 1.33, 0.65, 0.12, 1.05, 2.65, 0x191919, true)
      q.panel(q.W / 2 + s * 0.74, 1.62, 0.09, 0.07, 3.0, 0x1b1b1b)
    }
    q.box(q.W / 2 + 0.05, 1.25, 0.12, 0.05, 0.7, 0.05, 0xd9d9d6)
    frame(14 * k, 1.66, 0.09, 1.1, 3.05, 0x1a1a1c, 0.06, 0.08)
    panel(14 * k, 1.25, 0.05, 1.08, 0.1, 0xb9e01e)
    label('948', 14.8 * k, 2.75, 0.04, 0.34, 0.2, 0x5d2c28)
    for (const [a0, a1] of [[15.05, 16.25], [16.7, 18.3]]) frame(((a0 + a1) / 2) * k, 2.5, 0.09, (a1 - a0) * k, 1.5, 0x2a2624, 0.05, 0.07)
  }
  fajaBravos(g, detalle, -0.35, 4.1 * k, 0.4)
  fajaBravos(g, detalle, 4.1 * k, 6.85 * k, 0.9)
}

// Casa turquesa de una planta con pilastras y recuadros blancos (nº 974).
function turquesaBolE(g, detalle) {
  const { W, H, box, band } = g, verde = 0x2f5a45
  if (!detalle) {
    band(H - 0.05, 0.14, 0.14, 0xb9cdc6)
    band(4.55, 0.16, 0.14, blanco)
    for (const a of [0.32, 4.6]) box(a, 2.3, 0.06, 0.42, 4.6, 0.12, blanco)
    for (const a of [1.35, 2.75]) box(a, 5.0, 0.03, 0.42, 0.26, 0.06, blanco)
    zocalo(g, 0.35, 0x7fa195, null)
    recuadro(g, 2.28, 3.22, 0.05, 3.08, 0.34, blanco, 0.09)
    caja(g, 2.28, 3.22, 2.36, 2.62, 0, 0.09, blanco)
    pano(g, 6.02, W, 0.05, 3.15, 0x274d3b, 0.02, 'porton')
    caja(g, 5.72, 6.0, 0.05, 3.2, 0, 0.09, blanco)
  } else {
    box(6.45, 1.6, 0.05, 0.05, 3.0, 0.05, 0x1f3f30)
    g.label('974', 5.86, 2.75, 0.105, 0.24, 0.1, 0x2b2b2b)
  }
  hoja(g, detalle, 2.33, 3.17, 2.34, verde, { marco: 0x234533 })
  vano(g, detalle, 2.4, 3.1, 2.66, 3.04, 0x3a4a44, { tile: 'cristal', hojas: 3, d: 0.03 })
}

// Edificio en obra (2015): ocho losas de hormigón con antepechos en V, vanos
// sin carpintería, portón de chapa azulada y cerco de calamina oxidada.
function obraGrisBolE(g, detalle) {
  const { W, H, box, panel, band } = g
  const base = 3.95, pisos = 8, paso = (H - base) / pisos, hormigon = 0xaaa294
  if (!detalle) {
    pano(g, 0, W, 0.05, base - 0.4, 0x8f887b, 0.01)
    band(base - 0.2, 0.42, 0.3, hormigon)
    for (const a of [0.12, 2.35, 4.6, W - 0.12]) box(a, base / 2, 0.08, 0.26, base, 0.22, 0xb3ab9d)
    pano(g, 0.3, 2.2, 0.1, 3.1, 0x4d6173, 0.05, 'cortinaMetal')
    pano(g, 2.45, 4.5, 0.05, 3.1, 0x3b3631, 0.03)
    const v = [[0, 0.25], [W * 0.26, 0.95], [W * 0.5, 0.3], [W * 0.76, 0.95], [W, 0.25]]
    for (let k = 0; k < pisos; k++) {
      const y = base + k * paso
      pano(g, 0.3, W - 0.3, y + 0.1, y + paso - 0.25, 0x4a443d, 0.012)
      for (const a of [0.15, W / 2, W - 0.15]) box(a, y + paso / 2, 0.1, 0.34, paso, 0.2, hormigon)
      for (let i = 1; i < v.length; i++) {
        const q = g.plano(v[i - 1][0], v[i - 1][1], v[i][0], v[i][1])
        q.panel(q.W / 2, y + 0.48, 0, q.W, 1.25, i % 2 ? 0xb8b0a1 : 0xa59d8f)
        g.quad([v[i - 1][0], y - 0.14, 0], [v[i][0], y - 0.14, 0], [v[i][0], y - 0.14, v[i][1]], [v[i - 1][0], y - 0.14, v[i - 1][1]], 0x8b8375)
      }
    }
    band(H - 0.1, 0.25, 0.3, hormigon)
  } else {
    rejas(g, 1.25, 1.6, 0.1, 1.9, 3.0, 0x3c4d5c)
    for (let i = 0; i < 14; i++) panel(2.55 + i * 0.145, 1.25 + (i % 3) * 0.06, 0.16, 0.14, 2.35, i % 2 ? 0x8d8375 : 0x7a5f4b)
    rejas(g, 3.5, 2.75, 0.14, 2.0, 0.7, 0x5c5750)
  }
  hoja(g, detalle, W - 0.75, W - 0.1, 2.2, 0x8a6240, { tile: 'madera' })
}

// Casa blanca con galería volada de marcos granate (9,3 m): puerta con
// tejadillo, óculo, cortinas blanca y granate sobre zócalo de piedra.
function galeriaBlancaBolE(g, detalle) {
  const { W, H, box, ring, mosaico } = g
  const rojo = 0x81302b, muro = 0xefece4
  if (!detalle) {
    // Cuerpo estrecho del oeste, más bajo, y volumen principal.
    caja(g, 0, 1.85, 0.05, 4.95, -7, 0, 0xe9e1d0)
    caja(g, -0.05, 1.9, 4.9, 5.1, -7, 0.15, 0x7b5648)
    caja(g, 1.85, W, 0.05, H, -7, 0, muro)
    quadZinc(g, 1.85, W, H)
    marquesina(g, 0.2, 1.7, 2.95, 3.2, 0.5, 0x9a5b4a, 0x7c3d31)
    // Galería: antepecho blanco, ventanal y alero.
    caja(g, 1.95, 8.65, 2.62, 3.92, 0, 0.62, blanco)
    caja(g, 1.95, 8.65, 3.92, 5.5, 0, 0.55, 0xdadfe0)
    caja(g, 1.9, 8.7, 5.5, 5.85, 0, 0.7, 0xe7e2d6)
    mosaico(W / 2 + 0.95, 0.55, 0.012, W - 1.9, 1.0, 0xd6c3a6, 'piedra', 1.3, 0.8)
    recuadro(g, 2.05, 4.3, 0.95, 2.3, 0.1, rojo, 0.06)
    pano(g, 3.1, 4.25, 0.98, 2.28, muro, 0.03)
    pano(g, 5.05, 5.75, 0.1, 2.15, 0xf0efec, 0.03, 'cortinaMetal')
    pano(g, 5.8, 6.9, 0.1, 2.15, 0xdcd8ce, 0.02)
    recuadro(g, 4.95, W - 0.7, 0.98, 2.35, 0.12, rojo, 0.06)
    pano(g, 6.95, W - 0.72, 0.1, 2.3, 0x8d3a35, 0.03, 'cortinaMetal')
    ring(3.7, 1.85, 0.045, 0.01, 0.01, 0.27, 0x4a3b36, 16)
  } else {
    ring(3.7, 1.85, 0.06, 0.27, 0.27, 0.07, 0x8a6a5c, 16)
    for (let i = 0; i <= 10; i++) box(2.0 + i * 0.66, 4.72, 0.57, 0.06, 1.55, 0.05, rojo)
    for (const y of [3.96, 4.95, 5.46]) box(5.3, y, 0.57, 6.7, 0.07, 0.06, rojo)
    for (let i = 0; i < 10; i++) g.panel(2.33 + i * 0.66, 4.7, 0.56, 0.56, 1.45, 0xffffff, i % 3 ? 'visillo' : 'cortina')
    for (const x of [1.45, 4.75]) g.panel(x, 1.75, 0.05, 0.22, 0.34, 0x8f8b80)
  }
  hoja(g, detalle, 0.42, 1.28, 2.6, 0x8e3330, { marco: rojo })
  hoja(g, detalle, 2.12, 3.0, 2.25, 0x8e3330, { marco: rojo })
}
function quadZinc(g, a0, a1, H) {
  g.quad([a0, H, 0.72], [a1, H, 0.72], [a1, H + 0.55, -7], [a0, H + 0.55, -7], 0xb6bcbd)
}

// Estudio de abogados (4,7 m): puertas blancas con reja de rayos y jambas de
// ladrillo dentado; alero de zinc.
function abogadosBolE(g, detalle) {
  const { H, box, line, band } = g
  const ladrillo = 0x8b4a3c, blancoR = 0xf4f4ef
  for (const [a0, a1, hojas] of [[1.25, 1.9, 1], [2.62, 4.08, 3]]) {
    hoja(g, detalle, a0, a1, 2.55, 0xecebe5, { tile: 'cristal', marco: blancoR, hojas })
    if (!detalle) {
      pano(g, a0, a1, 0.08, 0.95, 0xe9e8e2, 0.04)
      for (let k = 0; k < 7; k++) {
        const largo = k % 2 ? 0.2 : 0.34
        for (const s of lados) box((a0 + a1) / 2 + s * ((a1 - a0) / 2 + largo / 2), 0.2 + k * 0.36, 0.04, largo, 0.3, 0.09, ladrillo)
      }
      caja(g, a0 - 0.22, a1 + 0.22, 2.55, 2.78, 0, 0.09, ladrillo)
    } else for (let h = 0; h < hojas; h++) {
      const x = a0 + ((h + 0.5) * (a1 - a0)) / hojas, r = (a1 - a0) / hojas / 2
      for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1], [-1, 0], [1, 0]]) line(x, 1.65, x + dx * r * 0.9, 1.65 + dy * 0.62, 0.08, 0.035, blancoR)
    }
  }
  for (const [a0, a1] of [[0.7, 1.95], [2.5, 4.2]]) vano(g, detalle, a0, a1, 3.42, 4.45, 0xe9e2cc, { hojas: 3, reja: blancoR })
  if (!detalle) {
    band(H - 0.06, 0.14, 0.42, 0x9aa09f)
    zocalo(g, 0.4, 0xb3a184, 'cemento')
    band(4.7, 0.05, 0.03, 0xd4c190)
  } else g.label('ABOGADOS', 3.35, 3.95, 0.2, 1.5, 0.24, 0x7a5a22)
}

// Casita de adobe con tejado de barro y el mural de Pil y Nestlé Savory.
function pilMuralBolE(g, detalle) {
  const { W, H, panel, ring, box } = g, azul = 0x2b5f9c
  if (!detalle) {
    pano(g, 0.3, 2.38, 2.1, 3.08, 0xa9c9e2, 0.012)
    pano(g, 0.3, 2.38, 0.5, 2.1, azul, 0.012)
    pano(g, 0.3, 2.38, 0.05, 0.5, 0xb9a88e, 0.012, 'cemento')
    for (const x of [0.82, 1.86]) panel(x, 2.58, 0.02, 0.82, 0.62, 0xf1f0ea)
    zocalo(g, 0.6, 0xb7a183, 'estuco', 0.012, 4.2, W)
    faldon(g, 0, W, H, 1.35, 3.6, 0xa77055, { vuelo: 0.5 })
    pano(g, 2.68, 4.02, 0.06, 2.65, 0x1f1c1a, 0.02)
    caja(g, 2.55, 4.15, 2.65, 2.8, 0, 0.08, 0x7a5a42)
  } else {
    canales(g, 0, W, H, 1.35, 3.6, [0xb98265, 0xa56d52, 0xc29277, 0x9a624a], { vuelo: 0.5 })
    ring(1.34, 1.32, 0.03, 0.62, 0.42, 0.1, blanco, 18)
    g.label('PIL', 1.34, 1.32, 0.035, 0.95, 0.52, blanco)
    for (const x of [0.82, 1.86]) {
      ring(x, 2.58, 0.032, 0.3, 0.25, 0.04, 0x5f97c8, 14)
      g.label('SAVORY', x, 2.52, 0.04, 0.5, 0.12, 0xd8282a)
      g.label('NESTLÉ', x, 2.72, 0.04, 0.34, 0.07, azul)
    }
    // Reja plegable negra recogida en tijera.
    g.grille(3.35, 1.4, 0.1, 1.3, 2.5, 0.22, 0x15151a)
    for (let i = 0; i <= 6; i++) box(2.72 + i * 0.21, 1.4, 0.1, 0.03, 2.55, 0.04, 0x15151a)
  }
  hoja(g, detalle, 6.1, 6.75, 2.15, 0x8a5f3e, { tile: 'madera' })
}

// WKM Radio: portal alicatado bajo marquesina de calamina y el gran cartel
// rojo oblicuo a la calle (2015).
function wkmBolE(g, detalle) {
  const { W, H, box, label } = g
  if (!detalle) {
    pano(g, 0.12, W - 0.12, 0.05, 2.45, 0xd8a596, 0.012, 'azulejos')
    pano(g, 0.55, W - 0.5, 0.08, 2.35, 0x2f2320, 0.03)
    pano(g, 1.2, W - 0.52, 0.08, 2.3, 0x7c3533, 0.045, 'porton')
    marquesina(g, 0.05, W - 0.05, 2.5, 2.92, 0.7, 0xc3cbd0, 0x9da5a8)
    faldon(g, 0, W, H, 0.9, 3.4, 0xb4b9b8, { vuelo: 0.4, canto: 0x9aa09f })
    // Cartel de dos caras en voladizo, inclinado como en 2015.
    for (const y of [4.1, 6.4]) box(0.25, y, 0.45, 0.07, 0.07, 1.4, hierro)
    box(0.25, 5.25, 1.15, 0.16, 2.75, 1.9, 0xc4232b)
    box(0.25, 6.66, 1.15, 0.2, 0.08, 1.95, 0xe9e7e1)
  } else for (const s of lados) {
    const giro = (-s * Math.PI) / 2, a = 0.25 + s * 0.095
    label('WKM', a, 5.6, 1.15, 1.6, 0.78, 0xe6e4e0, giro)
    label('EXCELENCIA EN RADIO', a, 4.75, 1.15, 1.7, 0.17, blanco, giro)
    label('WWW.WKMRADIO.COM', a, 4.38, 1.15, 1.3, 0.12, blanco, giro)
  }
}

// Federación sindical (11,5 m): dos plantas mostaza, cornisa y alféizares
// rojizos, reja plegable y la pancarta roja de 2015.
function mostazaBolE(g, detalle) {
  const { H, band, box, label } = g
  const rojo = 0x96463f, marco = 0x59392d
  if (!detalle) {
    band(H - 0.06, 0.16, 0.2, rojo)
    zocalo(g, 0.32, rojo, null, 0.016)
    for (const [a0, a1, y] of [[0.95, 3.45, 1.26], [8.05, 10.45, 1.26], [1.85, 2.95, 3.96], [5.1, 6.2, 3.96], [9.35, 10.45, 3.96]]) caja(g, a0, a1, y - 0.08, y + 0.04, 0, 0.17, rojo)
    pano(g, 4.65, 5.95, 0.05, 2.45, 0x2b2622, 0.02)
    pano(g, 4.65, 5.0, 0.06, 2.35, 0x3c3a3a, 0.04, 'porton')
    pano(g, 10.65, 11.45, 0.05, 2.5, 0x8f3a30, 0.02, 'porton')
    box(7.45, 3.05, 0.05, 4.5, 1.22, 0.06, 0xb2333a)
    box(4.2, 1.25, 0.16, 0.42, 0.85, 0.3, 0xb8bcb8)
  } else {
    for (let i = 0; i <= 5; i++) box(10.68 + i * 0.15, 1.3, 0.09, 0.03, 2.5, 0.04, 0x1a1a1d)
    g.grille(11.05, 1.3, 0.1, 0.8, 2.4, 0.2, 0x1a1a1d)
    label('ESTA FEDERACIÓN NO ES CASA DE CAMPAÑA', 7.6, 3.5, 0.09, 3.9, 0.13, blanco)
    label('DE NINGÚN PARTIDO BURGUÉS', 7.75, 3.28, 0.09, 3.0, 0.14, blanco)
    label('¡VIVA LA', 8.4, 3.02, 0.09, 1.1, 0.18, 0xf6e04a)
    label('INDEPENDENCIA', 8.4, 2.8, 0.09, 1.9, 0.18, 0xf6e04a)
    label('SINDICAL!', 8.4, 2.58, 0.09, 1.2, 0.18, 0xf6e04a)
    for (const r of [0.2, 0.38]) g.ring(5.75, 3.0, 0.09, r, r, 0.05, blanco, 16)
  }
  for (const [a0, a1] of [[1.1, 1.95], [2.45, 3.25], [8.25, 8.95], [9.55, 10.3]]) {
    vano(g, detalle, a0, a1, 1.35, 2.42, marco, { tile: 'cortina' })
    if (detalle) g.grille((a0 + a1) / 2, 1.88, 0.14, a1 - a0, 1.05, 0.2, 0x2b2521)
  }
  for (const x of [2.4, 5.65, 9.9]) vano(g, detalle, x - 0.42, x + 0.42, 4.08, 5.0, marco)
}

// Casona neoclásica naranja de tres plantas (esquina de Washington, a=W):
// medias columnas blancas, cornisas, frontones en zigzag y portada jónica.
function naranjaBolE(g, detalle) {
  const { W, H, box, band, quad, round } = g
  const c1 = 3.15, c2 = 6.05, fuerte = 0xdd8848
  if (!detalle) {
    pano(g, 0, W, 0.05, 1.05, fuerte, 0.008)
    zocalo(g, 0.32, 0xa79d8f, 'piedra', 0.03)
    for (const y of [c1, c2]) {
      band(y, 0.12, 0.3, cal)
      band(y - 0.14, 0.18, 0.18, 0xe9e3d4)
    }
    // Alero de madera con su canecillo pintado.
    caja(g, -0.05, W + 0.05, H - 0.16, H + 0.1, 0, 0.8, 0x7f4a3e)
    caja(g, 0, W, H - 0.62, H - 0.16, 0, 0.28, 0xeae4d6)
    for (const x of [0.55, 3.5, 8.9, W - 0.28]) {
      round(x, 0.35, H - 0.6, 0.06, 0.17, cal, 0.15, 10)
      for (const y of [0.4, c1 - 0.36, c1 + 0.25, c2 - 0.36, c2 + 0.25]) box(x, y, 0.12, 0.46, 0.16, 0.36, cal)
    }
  }
  const marco = 0x5b2f2a
  const abajo = [[1.4, 2.65], [4.2, 5.3], [6.0, 7.1], [10.55, 10.95], [14.0, 14.55]]
  const medio = [[1.2, 2.45], [4.15, 5.3], [5.85, 6.95], [10.15, 10.95], [11.35, 12.15]]
  const altas = [[1.05, 2.35, 0], [4.2, 5.35, 0], [5.9, 7.1, 0], [9.75, 10.65, 1], [11.0, 11.9, 1], [13.85, 14.6, 1]]
  const zigzag = (a0, a1, y) => {
    const x = (a0 + a1) / 2, b = (a1 - a0) / 2 + 0.2
    g.line(x - b, y, x, y + 0.26, 0.16, 0.1, cal)
    g.line(x, y + 0.26, x + b, y, 0.16, 0.1, cal)
    quad([x - b, y, 0.1], [x + b, y, 0.1], [x, y + 0.26, 0.1], [x, y + 0.26, 0.1], 0xe7a06a)
  }
  for (const [lista, y0, y1] of [[abajo, 1.18, 2.3], [medio, 3.95, 5.05]]) for (const [a0, a1] of lista) {
    vano(g, detalle, a0, a1, y0, y1, marco, { tile: 'cortina', reja: y0 < 2 ? 0x3d2a26 : undefined, hojas: a1 - a0 > 0.7 ? 3 : 1 })
    if (!detalle) {
      recuadro(g, a0, a1, y0, y1, 0.16, cal, 0.13, true)
      zigzag(a0, a1, y1 + 0.2)
    }
  }
  for (const [a0, a1, blancas] of altas) {
    vano(g, detalle, a0, a1, 6.95, 8.1, marco, { hojas: 3 })
    if (!detalle && blancas) recuadro(g, a0, a1, 6.95, 8.1, 0.16, cal, 0.13, true)
  }
  // Portada: puerta de madera entre columnas jónicas, frontón y placa.
  hoja(g, detalle, 12.0, 12.85, 2.45, 0xb38246, { marco: 0x7c5327, hojas: 2 })
  if (!detalle) {
    for (const x of [11.5, 13.35]) {
      round(x, 0.3, 2.5, 0.2, 0.17, cal, 0.14, 10)
      box(x, 0.2, 0.2, 0.44, 0.36, 0.42, cal)
      box(x, 2.6, 0.2, 0.46, 0.2, 0.4, cal)
    }
    caja(g, 11.2, 13.65, 2.7, 2.88, 0, 0.44, cal)
    quad([11.15, 2.88, 0.42], [13.7, 2.88, 0.42], [12.42, 3.4, 0.42], [12.42, 3.4, 0.42], 0xece6d8)
    pano(g, 13.62, 13.95, 2.25, 2.5, 0x27313a, 0.03)
  } else {
    g.lamp?.(13.8, 1.95, 0.25)
    g.line(11.15, 2.9, 12.42, 3.44, 0.44, 0.09, cal)
    g.line(12.42, 3.44, 13.7, 2.9, 0.44, 0.09, cal)
  }
  // La esquina real es un cilindro con la entrada entre dos columnas; aquí se
  // resuelve con dos balcones circulares que abrazan la arista.
  const cx = W - 0.95, cd = -0.95, r = 1.85
  for (const y of [c1 + 0.06, c2 + 0.06]) {
    if (!detalle) {
      round(cx, y - 0.16, y, cd, r - 0.12, cal, r, 20)
      round(cx, y + 0.78, y + 0.9, cd, r, cal, r, 20)
      for (let i = 0; i < 20; i++) {
        const p = (k, y, q) => [cx + q * Math.cos((Math.PI * k) / 10), y, cd + q * Math.sin((Math.PI * k) / 10)]
        quad(p(i, y, r), p(i + 1, y, r), p(i + 1, y, 0), p(i, y, 0), 0xe4decf)
        quad(p(i, y + 0.9, r), p(i + 1, y + 0.9, r), p(i + 1, y + 0.9, r - 0.16), p(i, y + 0.9, r - 0.16), cal)
      }
    } else for (let i = 0; i < 26; i++) {
      const t = -0.62 * Math.PI + (i / 25) * 1.25 * Math.PI + 0.12
      const a = cx + (r - 0.09) * Math.cos(t), d = cd + (r - 0.09) * Math.sin(t)
      if (a < W + 0.02 && d < 0.02) continue
      round(a, y, y + 0.4, d, 0.05, cal, 0.08, 6)
      round(a, y + 0.4, y + 0.78, d, 0.08, cal, 0.045, 6)
    }
  }
}

export const fachadasBolivarTorre = {
  torreBravosBolE,
  turquesaBolE,
  obraGrisBolE,
  galeriaBlancaBolE,
  abogadosBolE,
  pilMuralBolE,
  wkmBolE,
  mostazaBolE,
  naranjaBolE,
}
