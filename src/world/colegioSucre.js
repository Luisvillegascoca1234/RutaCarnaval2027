import { garabato } from './potosiNorteCasas'
import { volumen, cuatroAguas, dosAguas } from './colegiosPiezas'
import { tinte } from './mierPetotPiezas'
import { enSuSitio } from './oeste/esquinas'
import { casaWashN, ventanal, caja } from './piezasWashingtonNorte'

// Colegio Nacional Mariscal Sucre, en Washington y Junín: el pabellón de
// aulas de tres niveles sobre Washington, la portería, los jardines de niños
// y los patios de la manzana, que se dibujan desde estos lotes hacia adentro
// (d negativo). Las plantas interiores salen de la imagen de satélite y sus
// alturas son estimadas. El ala de Junín la declara juninMercado.js.
// El azul y el gris siguen a sucreJunM, el ala de Junín.
const azul = 0x2772cc, blanco = 0xe9ebe9, pilar = 0x9fb0ba, zocalo = 0xcfc2a2, marron = 0x6b4634, verde = 0x4f6a4e
const metros = ({ W, p }) => (s) => (s - p.desde) * W / p.ancho

// Rectángulo de los patios en coordenadas de la acera: s desde la esquina de
// Ayacucho hacia Junín, t hacia el interior de la manzana.
const origen = enSuSitio([-1068.78, 932.33]), sur = [-.31, .9507], adentro = [.9507, .31]
export function enPatiosWashingtonNorte(x, z) {
  const dx = x - origen[0], dz = z - origen[1]
  const s = dx * sur[0] + dz * sur[1], t = dx * adentro[0] + dz * adentro[1]
  return s > 22 && s < 80 && t > -2 && t < 43
}

// Conífera vieja de copa ancha y abierta: tronco y masas de follaje desde la
// fracción `pie` de la altura.
const follaje = [0x3d5136, 0x4a5f3f, 0x34472f, 0x56693f]
function arbol(g, a, d, h, r, pie = .3) {
  const { round, r: azar } = g, n = 22
  round(a, 0, h * .7, d, .34, 0x5f4f3f, .16, 8)
  // Masa central que tapa los huecos y racimos solapados alrededor.
  round(a, h * (pie + .02), h * (pie + .24), d, r * .3, tinte(follaje[2], .8), r * .74, 9)
  round(a, h * (pie + .24), h * .97, d, r * .74, tinte(follaje[0], .86), r * .12, 9)
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), ancho = r * Math.sin(.6 + 2.3 * t) * (i % 2 ? .7 : .44), q = i * 2.4 + azar() * .8
    const k = r * (.44 - .2 * t) * (.85 + azar() * .4), c = follaje[Math.floor(azar() * 4)]
    const x = a + Math.cos(q) * ancho, z = d + Math.sin(q) * ancho, y = h * (pie + .06 + (.88 - pie) * t) + azar() * .4
    round(x, y - k * .8, y, z, k * .34, tinte(c, .78), k, 7)
    round(x, y, y + k * .62, z, k, tinte(c, .92 + azar() * .1), k * .64, 7)
    round(x, y + k * .62, y + k, z, k * .64, tinte(c, 1.04 + azar() * .1), k * .1, 7)
  }
}

export const fachadasColegioSucre = {
  // Tres niveles de aulas entre pilares que se abren bajo el alero.
  aulasWashN(g, detalle) {
    const { W, box, panel, grille } = g, n = 10, q = W / n, F = 8.6, X = metros(g)
    if (!detalle) {
      volumen(g, 0, W, 0, -F, -.8, 10.05, blanco)
      for (const [y0, y1, c, d] of [[-.6, .32, zocalo, .1], [.32, 1.3, azul, .16], [2.2, 2.72, zocalo, .05], [2.72, 3.85, azul, .22], [5.72, 6.25, 0xb9c4ca, .05], [6.25, 7.45, blanco, .24], [9.1, 10.05, blanco, .05]]) caja(g, 0, W, y0, y1, 0, d, c)
      caja(g, -.25, W + .1, 10.05, 10.32, -F - .5, 1.05, 0xf1f2ef)
      dosAguas(g, 0, W, .55, -F - .1, 10.32, .95, 0x8d7a6d, { vuelo: .1, hastial: blanco })
    }
    for (let i = 0; i <= n; i++) {
      const a = Math.min(W - .19, Math.max(.19, i * q))
      if (!detalle) {
        caja(g, a - .19, a + .19, -.6, 2.72, 0, .34, zocalo)
        caja(g, a - .17, a + .17, 2.72, 10.05, 0, .34, pilar)
        g.quad([a - .17, 8.95, .34], [a + .17, 8.95, .34], [a + .17, 10.05, .98], [a - .17, 10.05, .98], pilar)
        for (const s of [-.17, .17]) g.quad([a + s, 8.95, .3], [a + s, 8.95, .34], [a + s, 10.05, .98], [a + s, 10.05, .3], tinte(pilar, .85))
      } else if (i % 3 === 1) box(a + .3, 5.1, .2, .1, 9.7, .1, 0xc3cbcd)
      if (i === n) continue
      const a0 = i * q + .24, a1 = (i + 1) * q - .24, m = (a0 + a1) / 2
      ventanal(g, detalle, a0, a1, 1.32, 2.18, marron, { tile: 'cristal', tono: 0xa59a8e, hojas: 4, filas: [], d: .02 })
      ventanal(g, detalle, a0, a1, 3.88, 5.7, marron, { tile: 'cristal', tono: 0xb9a996, hojas: 5, filas: [.36, .7], d: .02 })
      ventanal(g, detalle, a0, a1, 7.5, 9.08, marron, { tile: 'cristal', tono: 0xc6ccce, hojas: 5, filas: [.4], d: .02 })
      if (detalle) {
        // Malla de rombos en los dos niveles bajos.
        grille(m, 1.75, .13, a1 - a0, .84, .62, 0x7d5a44)
        grille(m, 4.79, .13, a1 - a0, 1.8, .82, 0x7d5a44)
      }
    }
    patios(g, detalle, X)
  },

  // Torreón de la esquina, blanco sobre azul. En la foto es redondo; aquí
  // cierra en ángulo vivo contra el cuerpo que levanta sucreJunM en Junín.
  torreSucreWashN(g, detalle) {
    const { W, H, panel } = g, F = 8
    if (!detalle) {
      volumen(g, 0, W, 0, -F, -.8, H, blanco)
      caja(g, 0, W, .62, 3.45, 0, .016, azul)
      caja(g, 0, W, -.6, .62, 0, .018, 0xa59a86)
      caja(g, 0, W, H, H + .12, -F, .1, 0xd9d8d2)
      caja(g, .35, .47, 0, H, .02, .13, 0xe3e6e4)
    } else for (const [y, c] of [[2.2, tinte(azul, .9)], [5.75, 0xd3d7d5]]) panel(W * .55, y, .022, W * .84, .02, c)
  },

  // Portería: balcón de ladrillo calado y gran faldón verde inclinado.
  porteriaWashN(g, detalle) {
    const X = metros(g), { W, quad, panel, box } = g, muro = 0xe4dcc2, F = 9.4
    const a0 = X(41), a1 = X(45.3)
    if (!detalle) {
      volumen(g, 0, W, 0, -F, -.8, 6.3, muro)
      caja(g, 0, W, 2.75, 3.25, 0, .95, 0xefe9d6)
      quad([0, 6.2, .95], [W, 6.2, .95], [W, 8.6, .4], [0, 8.6, .4], verde)
      quad([0, 6.2, 0], [W, 6.2, 0], [W, 6.2, .95], [0, 6.2, .95], 0xd8d0b8)
      for (const a of [0, W]) quad([a, 6.2, -F], [a, 6.2, .95], [a, 8.6, .4], [a, 8.6, -F], tinte(verde, .85))
      quad([0, 8.2, .48], [W, 8.2, .48], [W, 8.2, -F], [0, 8.2, -F], 0x8d8f88)
      quad([0, 6.2, -F], [W, 6.2, -F], [W, 8.6, -F], [0, 8.6, -F], verde)
      panel((a0 + a1) / 2, 4.85, .02, a1 - a0 + .3, 2.1, 0x3f79b4)
      for (const s of [0, W - .12]) caja(g, s, s + .12, 3.25, 6.2, 0, .5, muro)
      caja(g, 0, W, -.6, .35, 0, .06, 0xb9ad92)
    } else {
      // Celosía de ladrillo en los extremos del balcón.
      for (const [s, t] of [[.1, 1.3], [W - 1.3, W - .1]]) {
        for (let a = s; a < t; a += .22) for (let j = 0; j < 3; j++) box(a + (j % 2) * .1, 3.36 + j * .2, .84, .12, .18, .14, 0xa9563f)
        box((s + t) / 2, 4, .84, t - s + .1, .08, .2, 0xa9563f)
      }
      for (let a = .5; a < W; a += .9) panel(a, 7, .7, .02, .01, verde)
    }
    ventanal(g, detalle, a0, a1, 3.95, 5.8, 0x2f5f93, { tile: 'cristal', tono: 0x9fc0dc, hojas: 4, filas: [.7], d: .03 })
    ventanal(g, detalle, X(40.9), X(44.7), 1.3, 2.65, 0x4a3a32, { tile: 'cristal', tono: 0xa9a9a4, hojas: 4, filas: [], reja: 0x2f2d2b })
    ventanal(g, detalle, X(45.2), X(46.1), .08, 2.3, 0x5a4a42, { tile: 'madera', hojas: 1, filas: [] })
  },

  // Jardines de niños: muro escalonado con portón y, seis metros atrás, el
  // pabellón de dos plantas en paños escalonados, con el mismo faldón verde
  // de la portería. Dos árboles altos asoman entre ambos.
  jardinWashN(g, detalle) {
    const X = metros(g), { W, quad } = g, muro = 0xe8e2cf, claro = 0xe4dcc2
    const panos = [[28.1, 33.9, -6], [33.9, 37.2, -7.1], [37.2, 39.3, -6]]
    casaWashN(g, detalle)
    for (const [s, t, d] of panos) {
      const a = X(Math.max(s + .12, 30.7)), b = X(t - .12)
      ventanal(g, detalle, a, b, 3.95, 6.15, 0x3a3f45, { d: d + .03, tile: 'cristal', tono: s > 37 ? 0x7f9fc0 : 0xa9b0b4, hojas: 3, filas: [], poyo: 0xd9bf7a, reja: s < 33 ? 0x8a7348 : undefined })
      ventanal(g, detalle, a, b, 1, 2.6, 0x4a3a32, { d: d + .03, tile: 'cristal', tono: 0xa9a9a4, hojas: 3, filas: [] })
    }
    if (detalle) {
      for (const [s, t] of [[27.6, 28.8], [36.2, 37.6]]) garabato(g, X(s), X(t), 1.1, 0x55606a, .02)
      return
    }
    for (const [s, t, y] of [[27.3, 29.4, 2.7], [29.4, 31.6, 2.45], [35.5, 37.4, 2.3], [37.4, 39.2, 2.1]]) {
      caja(g, X(s), X(t), -.6, y, -.24, 0, muro)
      caja(g, X(s), X(t), y - .42, y + .1, -.3, .05, 0xf3efe2)
    }
    for (const s of [31.6, 35.3]) caja(g, X(s) - .02, X(s) + .22, -.6, 2.8, -.3, .06, 0x9c7360)
    caja(g, X(31.6), X(35.5), 2.55, 2.72, -.2, .1, 0x8d8f88)
    quad([0, .2, -.3], [W, .2, -.3], [W, .2, -7.4], [0, .2, -7.4], 0xb7ab98)
    for (const [s, t, d] of panos) {
      const a = X(s), b = X(t), F = -10
      volumen(g, a, b, d, F, -.4, 6.3, claro)
      quad([a, 6.2, d + .5], [b, 6.2, d + .5], [b, 8.6, d + .1], [a, 8.6, d + .1], verde)
      quad([a, 6.2, d], [b, 6.2, d], [b, 6.2, d + .5], [a, 6.2, d + .5], 0xd8d0b8)
      for (const e of [a, b]) quad([e, 6.2, F], [e, 6.2, d + .5], [e, 8.6, d + .1], [e, 8.6, F], tinte(verde, .85))
      quad([a, 8.25, d + .15], [b, 8.25, d + .15], [b, 8.25, F], [a, 8.25, F], 0x8d8f88)
      quad([a, 6.2, F], [b, 6.2, F], [b, 8.6, F], [a, 8.6, F], verde)
    }
    // Detrás, el tejado rojo a cuatro aguas y las aulas de techo azul.
    volumen(g, X(28.1), W + 7.6, -10, -18, -.4, 5.6, claro)
    cuatroAguas(g, X(28.1), W + 7.6, -10, -18, 5.6, 1.9, 0xb8432f, .2)
    volumen(g, X(28.1), W + 8.4, -19, -25.4, -.4, 3.8, 0xdcd6c4)
    dosAguas(g, X(28.1), W + 8.4, -19, -25.4, 3.8, 1.2, 0x3d4f9a, { hastial: 0xdcd6c4 })
    volumen(g, 1.5, 9.5, -26.2, -31, -.4, 3.4, 0xdcd6c4)
    dosAguas(g, 1.5, 9.5, -26.2, -31, 3.4, 1, 0x46589f, { hastial: 0xdcd6c4 })
    arbol(g, X(33.3), -2.7, 13, 2.6, .44)
    arbol(g, X(36.4), -3.4, 12.4, 2.5, .42)
  },
}

// Patios de la manzana detrás del pabellón: el ala larga de techo gris, el
// corredor y la cancha bajo una cubierta de plancha translúcida a franjas.
function patios(g, detalle, X) {
  const { box, quad } = g
  const A = X(48), B = X(57.6), C0 = X(60.6), C1 = X(80.4)
  if (detalle) {
    // Carpintería del ala que mira a la cancha.
    const q = g.plano(B, -9.2, B, -38)
    for (let k = 0; k < 8; k++) for (const y of [1, 4.1]) ventanal(q, true, .8 + k * 3.5, 3.4 + k * 3.5, y, y + 1.5, blanco, { hojas: 3 })
    return
  }
  // El suelo de la manzana está a la altura de la acera, 15 cm.
  quad([X(47), .2, -8.6], [X(85.6), .2, -8.6], [X(85.6), .2, -42], [X(47), .2, -42], 0xa9a294)
  volumen(g, A, B, -8.7, -38.4, -.4, 6.4, 0xe3e6e6)
  dosAguas(g, A, B, -8.7, -38.4, 6.4, 1.2, 0x9aa1a3, { paralela: false, hastial: 0xe3e6e6 })
  const q = g.plano(B, -9.2, B, -38)
  q.panel(q.W / 2, 3.3, .02, q.W, .9, azul)
  q.panel(q.W / 2, .55, .02, q.W, .8, azul)
  for (let k = 0; k < 8; k++) for (const y of [1, 4.1]) ventanal(q, false, .8 + k * 3.5, 3.4 + k * 3.5, y, y + 1.5, blanco, { hojas: 3 })
  // Corredor de losa plana entre las aulas y la cancha.
  caja(g, X(63.4), X(80.8), 3, 3.22, -12.6, -8.6, 0xb3b2ab)
  for (const s of [64, 69.5, 75, 80.2]) box(X(s), 1.5, -12.3, .28, 3, .28, blanco)
  // Cancha cubierta: bóveda rebajada de franjas blancas y verdosas.
  const D0 = -13, D1 = -40.5, n = 16, m = 6, y0 = 7.2, f = 2.1
  const en = (i) => { const t = i / m; return [C0 + (C1 - C0) * t, y0 + f * Math.sin(Math.PI * t)] }
  for (let j = 0; j < n; j++) {
    const d = D0 + (D1 - D0) * j / n, e = D0 + (D1 - D0) * (j + 1) / n, c = j % 2 ? 0xe9ece6 : 0xb4b89c
    for (let i = 0; i < m; i++) { const [a, y] = en(i), [b, z] = en(i + 1); quad([a, y, d], [b, z, d], [b, z, e], [a, y, e], c) }
  }
  for (let j = 0; j <= 5; j++) for (const a of [C0, C1]) box(a, y0 / 2, D0 + (D1 - D0) * j / 5, .26, y0, .26, 0x5f7f9c)
  quad([C0 + .4, .26, D0], [C1 - .4, .26, D0], [C1 - .4, .26, D1], [C0 + .4, .26, D1], 0x6f8f7c)
  arbol(g, X(43), -34, 10.5, 2.6)
}
