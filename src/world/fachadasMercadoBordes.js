import { aleroChaflan } from './aleroChaflan'
import { ventana } from './carpinteria'
import { volumen } from './colegiosPiezas'
import { lados, tinte, vano } from './mierPetotPiezas'
import { caja, letrero } from './piezasBolivarEste'
import { casaJunM, eje } from './piezasJuninMercado'
import { capota, tiras } from './piezasWashingtonNorte'

// Fachadas singulares de Junín (Presidente Montes–La Plata), La Plata
// (Junín–Adolfo Mier) y Caro (Camacho–Washington). Panorámicas de agosto de
// 2015 rectificadas sobre cada acera (ver fuentes-centro.md). S(s) pasa los
// metros medidos en la calle al alzado: a de izquierda a derecha mirando
// desde la acera, y sobre la acera, d positivo hacia la calle.
const blanco = 0xf4f2ec, tiza = 0xf4f1e8, teja = 0xb9604a, oxido = 0x9a4a38, humo = 0x23282c, tinta = 0x26282c

// Vanos en metros sobre un plano auxiliar paralelo a la calle.
const huecos = (g, detalle, lista, d = 0) => {
  const q = d ? g.plano(0, d, g.W, d) : g
  for (const [t, x, ...r] of lista) vano(q, detalle, [t, x / g.W, ...r])
}
// Paño acristalado de varias hojas con montantes del color de la carpintería.
function vidriera(g, detalle, a0, a1, y0, y1, d, c, { n = 4, tile = 'cortina', tono = 0xffffff, alto = .3 } = {}) {
  const { panel } = g, x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  if (!detalle) {
    panel(x, y, d, b, h, c)
    return panel(x, y, d + .01, b - .1, h - .1, tono, tile)
  }
  for (let i = 0; i <= n; i++) panel(a0 + b * i / n, y, d + .024, .055, h, c)
  for (const t of alto ? [y0, y0 + h * alto, y1] : [y0, y1]) panel(x, t, d + .026, b, .06, c)
}
// Ladrillo pintado o visto: paño liso y, de cerca, las juntas. La muestra del
// atlas oscurece demasiado los tonos claros de estas obras.
function tabique(g, detalle, a0, a1, y0, y1, d, c, junta = 0xd9cdbd) {
  const { panel } = g, m = (a0 + a1) / 2, b = a1 - a0
  if (!detalle) return panel(m, (y0 + y1) / 2, d, b, y1 - y0, c)
  const n = Math.max(2, Math.round((y1 - y0) / .17)), h = (y1 - y0) / n
  for (let i = 0; i < n; i++) {
    panel(m, y0 + i * h, d + .006, b, .018, junta)
    for (let a = a0 + (i % 2) * .22 + .2; a < a1; a += .44) panel(a, y0 + (i + .5) * h, d + .006, .016, h, junta)
  }
}
// Baranda de barrotes con montantes y dibujo opcional en rombo o en H.
function baranda(g, detalle, a0, a1, y, d, c, { alto = .92, dibujo, cierre = 0 } = {}) {
  if (!detalle) return
  const { panel, line, box } = g, n = Math.max(2, Math.round((a1 - a0) / .17))
  for (const t of [.07, alto]) box((a0 + a1) / 2, y + t, d, a1 - a0, .05, .05, c)
  for (let i = 0; i <= n; i++) panel(a0 + (a1 - a0) * i / n, y + alto / 2, d, .03, alto, c)
  if (cierre) for (const a of cierre < 0 ? [a0] : cierre === 1 ? [a1] : [a0, a1]) for (let k = d; k > .05; k -= .17) box(a, y + alto / 2, k, .03, alto, .03, c)
  const m = Math.max(1, Math.round((a1 - a0) / 1.5))
  for (let i = 0; i < m && dibujo; i++) {
    const x = a0 + (a1 - a0) * (i + .5) / m, t = y + alto * .52
    if (dibujo === 'rombo') for (const s of lados) for (const v of lados) line(x + s * .34, t, x, t + v * .2, d + .012, .03, c)
    else for (const s of lados) { panel(x + s * .16, t, d + .012, .05, alto * .6, c); panel(x + s * .16, t, d + .013, .3, .05, c) }
  }
}
// Reja de garabatos, bombonas y cajas: aparatos expuestos ante una tienda.
function enseres(g, detalle, S) {
  for (const [s, b, h, c] of g.p.enseres || []) {
    const x = S(s)
    if (!detalle) { g.box(x, .1 + h / 2, .36, b, h, .56, c); continue }
    if (h > 1.4) { g.panel(x, .1 + h * .66, .65, b * .94, .02, 0x6a6d70); g.box(x + b * .36, .1 + h * .5, .67, .03, h * .3, .04, 0x8a8d90) }
    else { g.panel(x, .1 + h * .42, .65, b * .72, h * .42, 0x3a3d40); g.panel(x, .1 + h * .86, .65, b * .8, .06, 0x3a3d40) }
  }
}

// ---------------------------------------------------------------------
// Junín, acera sur
// ---------------------------------------------------------------------
// Casa blanca de esquina con alero hondo de madera oscura y canecillos.
function esquinaAleroBor(g, detalle) {
  const { box } = g, S = eje(g)
  casaJunM(g, detalle)
  // Alero, molduras y faldón comunes con el chaflán y el ala de Montes.
  aleroChaflan(g, detalle, 'derecha')
  if (detalle) {
    // Rejas salientes de los dos zaguanes y farolillos sobre el rótulo.
    for (const [s, b, h] of [[69.15, 1.6, 3.2], [74.7, 1.7, 3.4]]) {
      const x = S(s)
      for (const q of lados) for (const d of [.18, .34]) box(x + q * b / 2, h / 2 + .1, d, .035, h, .035, 0x3f302e)
      box(x, h * .82, .34, b, .04, .04, 0x3f302e); box(x, h + .1, .34, b, .04, .04, 0x3f302e)
      for (let k = -4; k <= 4; k++) g.panel(x + k * b / 9, h * .91 + .05, .34, .025, h * .18, 0x3f302e)
    }
    for (const s of [70.95, 72.1]) box(S(s), 4.25, .16, .2, .1, .3, 0xb9b6ae)
  }
}

// Casa blanca de dos miradores acristalados y balcón central, con bajo
// verde, ocre y revoque; alero blanco bajo un borde de chapa rojiza.
function miradoresBor(g, detalle) {
  const { W, H, box, quad, panel, line } = g, S = eje(g), marfil = 0xe9e6e2
  casaJunM(g, detalle)
  if (!detalle) {
    box(W / 2, H - .02, .5, W, .1, 1.1, 0xe4e0da)
    box(W / 2, H + .08, 1.02, W, .16, .14, 0xa2604e)
    quad([0, H + .14, 1.08], [W, H + .14, 1.08], [W, H + 1.8, -4.2], [0, H + 1.8, -4.2], 0xa8705e)
    quad([W, H + 1.8, -4.2], [0, H + 1.8, -4.2], [0, H, -8.6], [W, H, -8.6], 0x986252)
    for (const a of [.02, W - .02]) quad([a, H, 0], [a, H, -8.5], [a, H + 1.75, -4.2], [a, H + 1.75, -4.2], 0xe6e3dc)
    for (const [y, h, d] of [[4.12, .2, .16], [4.3, .1, .24]]) box(W / 2, y, d / 2, W, h, d, marfil)
    for (const s of [54.55, 62.95, 67.9]) box(S(s), 4.6, .12, .11, 8.8, .11, 0xa05a4c)
  }
  for (const s of [51.9, 65.7]) {
    const x = S(s), b = 3.0, sale = .82, y0 = 4.62, y1 = 8.35
    if (!detalle) {
      volumen(g, x - b / 2, x + b / 2, 0, sale, y0, y1, 0xeeebe8)
      quad([x - b / 2 + .15, y0 - .28, .3], [x + b / 2 - .15, y0 - .28, .3], [x + b / 2 + .12, y0, sale + .1], [x - b / 2 - .12, y0, sale + .1], 0xd9d5cf)
      box(x, y0 + .03, sale / 2 + .04, b + .3, .1, sale + .16, marfil)
      box(x, y0 + 1.08, sale + .03, b + .06, .07, .08, marfil); box(x, y1 - .04, sale / 2 + .02, b + .12, .12, sale + .1, marfil)
      panel(x, y0 + 2.38, sale + .012, b - .14, 2.4, 0xffffff, 'cortina')
      for (const q of lados) { const l = g.plano(x + q * b / 2, q < 0 ? 0 : sale, x + q * b / 2, q < 0 ? sale : 0); l.panel(l.W / 2, y0 + 2.38, .012, sale - .14, 2.4, 0xffffff, 'cortina') }
    } else {
      for (let k = 0; k <= 4; k++) panel(x - b / 2 + .06 + k * (b - .12) / 4, y0 + 2.4, sale + .03, .1, 2.46, 0xf3f1ee)
      for (const t of [1.24, 1.95, 3.0]) panel(x, y0 + t, sale + .034, b, .055, 0xf3f1ee)
      for (let k = 0; k < 4; k++) panel(x - b / 2 + (k + .5) * b / 4, y0 + .55, sale + .012, b / 4 - .16, .72, 0xe0ddd8)
    }
  }
  // Balcón corrido con dos puertas entre pilastrillas corintias.
  const b0 = S(55.9), b1 = S(61.4)
  if (!detalle) { box((b0 + b1) / 2, 4.42, .45, b1 - b0, .14, .92, marfil); box((b0 + b1) / 2, 4.28, .36, b1 - b0 - .2, .16, .72, 0xdedad4) }
  else baranda(g, detalle, b0 + .03, b1 - .03, 4.5, .86, 0xeeece8, { cierre: 2 })
  for (const s of [57.0, 60.35]) {
    const x = S(s)
    ventana(g, detalle, x, 5.85, 1.0, 2.6, 0xe6e2da, 'visillo', .03, 2)
    if (!detalle) for (const q of lados) { panel(x + q * .8, 5.8, .03, .22, 2.7, 0xe9e6e0); box(x + q * .8, 7.2, .08, .36, .26, .16, 0xe2ddd4) }
    else for (const q of lados) for (const t of lados) line(x + q * .8 - .1 * t, 7.1, x + q * .8 + .12 * t, 7.3, .17, .03, 0xc9c3b8)
  }
}

// Casa de revoque verdoso con la onda de Viva borrándose sobre la puerta.
function huariBor(g, detalle) {
  casaJunM(g, detalle)
  if (!detalle) return
  const S = eje(g), a0 = S(42.9), a1 = S(47), n = 22, y = (t) => 3.05 + .2 * Math.sin(t * 13) * (1 - t * .3) - .1 * t
  for (let i = 0; i < n; i++) {
    const p = i / n, q = (i + 1) / n, x = a0 + (a1 - a0) * p, z = a0 + (a1 - a0) * q
    for (const [k, c, d] of [[.16, 0x8fa3b0, .02], [.1, tiza, .026]]) g.quad([x, y(p) - k, d], [z, y(q) - k, d], [z, y(q) + k, d], [x, y(p) + k, d], c)
  }
  for (const [r, c, d] of [[.17, 0xe6e0c8, .02], [.09, 0xc9bf8a, .026]]) g.ring(S(44.5), 3.42, d, 0, 0, r, c, 14)
}

// Restaurante Árabe: rótulo curvo volado sobre la puerta; al lado, balcón
// macizo de hormigón y la caja luminosa del segundo restaurante.
function arabeBor(g, detalle) {
  casaJunM(g, detalle)
  const { box, quad, label, ring, panel } = g, S = eje(g)
  const x = S(33.75), R = 1.42, y0 = 3.05, y1 = 4.5, n = 10
  const P = (k) => { const t = Math.PI * (k / n); return [x - R * Math.cos(t), .02 + .72 * Math.sin(t)] }
  if (!detalle) {
    for (let k = 0; k < n; k++) {
      const [a, d] = P(k), [b, e] = P(k + 1), centro = k > 1 && k < n - 2
      quad([a, y0, d], [b, y0, e], [b, y1, e], [a, y1, d], centro ? 0x4a86b8 : 0x1f2f63)
      if (centro) quad([a, y0, d + .006], [b, y0, e + .006], [b, y0 + .42, e + .006], [a, y0 + .42, d + .006], 0x5f8a5a)
      quad([a, y0, .02], [b, y0, .02], [b, y0, e], [a, y0, d], 0x9a9690); quad([b, y1, .02], [a, y1, .02], [a, y1, d], [b, y1, e], 0x3a4a70)
    }
    // Balcón macizo y caja de Huari.
    const b0 = S(38.3), b1 = S(41.35), m = (b0 + b1) / 2
    volumen(g, b0, b1, 0, .82, 3.95, 5.0, 0xcfccc3); box(m, 5.03, .41, b1 - b0 + .06, .1, .9, 0xbfbab0); box(m, 3.95, .41, b1 - b0 + .1, .1, .92, 0xb3aea4)
    volumen(g, b0 + .05, b1 - .05, .1, .55, 2.85, 3.7, 0xe9e8e2)
    panel(m + .35, 3.27, .556, (b1 - b0) * .62, .74, 0xf6f5f0)
  } else {
    // Cúpula y minaretes del Taj Mahal, dibujados sobre el paño central.
    const d = .77
    panel(x, y0 + .52, d, .8, .32, 0xe9dcc6); panel(x, y0 + .5, d + .008, .2, .24, 0x8a6a4a)
    ring(x, y0 + .78, d + .004, 0, 0, .2, 0xe9dcc6, 16); panel(x, y0 + 1.02, d + .004, .03, .16, 0xc9a45a)
    for (const s of lados) { ring(x + s * .3, y0 + .72, d + .004, 0, 0, .09, 0xe9dcc6, 10); panel(x + s * .55, y0 + .62, d - .02, .06, .52, 0xe9dcc6); ring(x + s * .55, y0 + .9, d - .014, 0, 0, .05, 0xe9dcc6, 8) }
    label('RESTAURANT', x, y1 - .16, d, 1.5, .17, 0xe0a63a); label('ÁRABE', x, y0 + .16, d + .012, 1.3, .24, 0x2a2f7a)
    for (const s of lados) { label('PEPSI', x + s * 1.2, y0 + .8, .5, .5, .16, tiza, -s * .9); ring(x + s * 1.13, y0 + .42, .56, 0, 0, .1, 0xc33a40, 12) }
    const m = (S(38.3) + S(41.35)) / 2
    label('HUARI', m + .35, 3.42, .575, 1.5, .34, 0xb5343c); label('Pureza de origen', m + .4, 3.12, .575, 1.2, .13, 0x4a4d52); label('RESTAURANT', m - .95, 3.55, .575, .75, .11, 0xc07a2a)
    label('AQUÍ ME', m - .95, 3.34, .575, .7, .15, 0x2f5f94); label('QUEDO', m - .95, 3.1, .575, .7, .16, 0x3f7f4a)
  }
  for (const s of [35.35, 41.75]) {
    // Discos de Coca-Cola perpendiculares a la fachada.
    if (!detalle) { box(S(s), 3.0, .45, .1, .62, .62, 0xc02a30); box(S(s), 3.35, .2, .04, .04, .4, 0x8a8d8c) }
    else for (const q of lados) label('COCA-COLA', S(s) + q * .06, 3.0, .45, .54, .1, tiza, -q * Math.PI / 2)
  }
}

// Edificio blanco de cuatro plantas: franjas de árido gris en los bordes,
// octógono central y bajo de azulejo celeste con portones azules.
function octogonosBor(g, detalle) {
  const { W, H, box, panel, mosaico, ring } = g, S = eje(g), gris = 0x8d959c, azul = 0x2f5a94
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 3.0, H, 0xefede9); volumen(g, 0, W, -.35, -9, 0, 3.0, 0x86a9ba)
    box(W / 2, H + .08, -4.3, W + .1, .18, 9.2, 0xd9d7d0); box(W / 2, H + .05, .22, W + .1, .14, .3, 0xeceae4)
    box(W / 2, 3.02, .02, W, .14, .1, 0xe4e1da)
    mosaico(W / 2, 1.9, -.34, W, 2.2, 0x9cc0d0, 'azulejos', 1.6, 1.6); mosaico(W / 2, .42, -.335, W, .85, 0xbdb3a2, 'piedra', 1.6, .8)
    for (const a of [.35, W - .4]) box(a, 7.2, .03, .38, 8.2, .06, gris)
    for (const [a, q] of [[.95, 1], [W - 1.05, -1]]) { box(a + q * .2, 3.62, .025, 1.1, .42, .05, gris); for (const s of lados) ring(a + q * .2 + s * .55, 3.62, .05, 0, 0, .21, gris, 12) }
    for (const a of [.15, W - .12]) box(a, 7.3, .16, .1, 8.5, .1, 0xc9ccce)
    ring(S(27.75), 6.65, .03, .5, .5, .26, 0xc2b8ac, 8)
    for (const [s, b, d] of [[25.35, 2.1, 0], [28.05, .95, 0]]) panel(S(s), 1.35, -.32, b, 2.6, d || 0x1d1a1a)
  }
  for (const [s, b, y, h, c, t] of [[25.3, 2.5, 4.6, 1.35, azul, 'cristal'], [29.75, 1.95, 4.65, 1.35, azul, 'cristal'], [25.2, 2.35, 7.3, 1.2, 0x47505a, 'cristal'], [29.85, 1.6, 7.35, 1.2, 0x4a6a94, 'visillo'],
    [24.55, 1.0, 9.95, .95, 0x5a5048, 'visillo'], [27.4, 1.55, 9.95, .95, 0x5a5048, 'cristal'], [30.45, 1.15, 9.95, .95, 0x5a5048, 'visillo']])
    ventana(g, detalle, S(s), y, b, h, c, t, .03, b > 1.8 ? 4 : 3)
  huecos(g, detalle, [['chapa', S(30.0), 1.95, 2.55, 0x2c4a80, .1, { hojas: 3 }], ['tienda', S(25.35), 1.25, 2.3, 0x23284a, .1, { tile: 'abarrotes' }]], -.33)
  if (detalle) {
    const q = g.plano(0, -.33, W, -.33)
    for (const s of [24.35, 26.35]) for (let k = 0; k < 3; k++) q.panel(S(s), .55 + k * .8, .06, .5, .62, 0x2b3058)
    for (let k = 0; k < 8; k++) { const t = Math.PI * (k + .5) / 4; g.line(S(27.75) + .5 * Math.cos(t), 6.65 + .5 * Math.sin(t), S(27.75) + .76 * Math.cos(t), 6.65 + .76 * Math.sin(t), .045, .02, 0x9a9088) }
    q.panel(S(29.0), 1.5, .05, .34, .45, 0xd8d6cf)
  }
}

// Casa forrada de paneles blancos y marco grafito, con balcón rojo metido y
// bajo de mosaico gris y puertas rojas.
function recreoRojoBor(g, detalle) {
  const { W, H, box, panel, mosaico, label } = g, S = eje(g), grafito = 0x3c484f, rojo = 0xc92b35, claro = 0xeceeed
  const corte = S(17.75), F = .4
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, 3.05, 0xaaa79e); volumen(g, 0, W, -.02, -9, 3.0, H - .1, 0xe4e4e0)
    volumen(g, 0, W, F, -9, H - .6, H, grafito); volumen(g, 0, W, F, 0, 3.0, 3.62, 0x36474f)
    for (const a of [.09, W - .13]) box(a, 6.3, F / 2, a < 1 ? .18 : .26, 6.6, F, grafito)
    mosaico(W / 2, 1.55, .012, W, 3.0, 0xb9b8b0, 'piedra', 1.1, .75)
    // Hueco rojo del balcón y cajas blancas de los antepechos.
    panel(corte / 2 + .05, 4.75, .02, corte - .2, 2.3, rojo); box(corte / 2, 3.66, F / 2, corte, .1, F, tinte(rojo, .8))
    volumen(g, corte, W - .26, F, 0, 3.62, 4.65, claro); volumen(g, .18, W - .26, F, 0, 6.0, 7.45, claro)
    volumen(g, corte, corte + .28, F, 0, 4.6, 6.05, claro)
  } else {
    for (let a = 1.35; a < W - .3; a += 1.35) { panel(a, 6.72, F + .008, .02, 1.45, 0xaab0b2); if (a > corte) panel(a, 4.13, F + .008, .02, 1.02, 0xaab0b2); panel(a, H - .3, F + .008, .02, .6, 0x222a2e); panel(a, 3.3, F + .008, .02, .62, 0x222a2e) }
    for (const y of [4.02, 4.32, 4.6]) box(corte / 2, y, F - .02, corte, .04, .04, 0xd9dcdc)
    for (const a of [.3, corte / 2, corte - .1]) box(a, 4.15, F - .02, .1, 1.0, .08, 0xcfd3d3)
    // Aplique cónico negro del antepecho.
    const x = S(20.6); g.quad([x - .05, 3.7, F + .1], [x + .05, 3.7, F + .1], [x + .2, 4.55, F + .1], [x - .2, 4.55, F + .1], 0x2c2e31)
    panel(S(21.65), 2.3, .05, .42, .6, 0x2a3f3a)
  }
  vidriera(g, detalle, corte + .32, W - .3, 4.68, 6.0, .22, 0xe9ebea, { n: 6, tile: 'cortina', alto: .72 })
  vidriera(g, detalle, .2, W - .28, 7.47, 9.15, .22, 0xe9ebea, { n: 11, tile: 'cortina', alto: .35 })
  huecos(g, detalle, [['ventana', S(16.0), 1.05, 1.3, 0xd9dcdc, 4.25, { hojas: 3 }], ['ventana', S(17.15), .8, 1.3, 0xd9dcdc, 4.25, { hojas: 2 }],
    ['puerta', S(15.95), 1.0, 2.35, 0x9a2d36, .1, { cuart: 5 }], ['puerta', S(17.35), 1.25, 2.15, 0x9a2d36, .3, { cuart: 5 }], ['reja', S(19.3), .95, 1.35, 0x8a2f36, .85, { reja: 0xe2e4e2 }], ['reja', S(20.75) - .1, .95, 1.35, 0x8a2f36, .85, { reja: 0xe2e4e2 }], ['puerta', S(22.35), .95, 2.55, 0xa8323a, .1, { hojas: 2, vidrio: .5, cuart: 2 }]])
}

// Casa celeste: bajo de azulejo azul con cinco huecos amarillos, balcón y
// terraza a la izquierda, y cuerpo de ladrillo pintado a la derecha.
function azulejoBor(g, detalle) {
  const { W, H, box, panel, mosaico } = g, S = eje(g), agua = 0x86b0ae, crema = 0xd9cf96, F = .42
  const a1 = S(8.85), a2 = S(10.8)
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, 3.05, 0x3f6388); mosaico(W / 2, 1.45, .01, W, 2.75, 0x5b86b0, 'azulejos', 1.9, 1.9)
    panel(W / 2, 2.8, .016, W, .45, 0x24364a)
    volumen(g, 0, a1, -1.15, -9, 3.05, 5.95, agua); volumen(g, a1, W, F, -9, 3.05, 5.95, 0xeeece6)
    for (const a of [.06, a1 - .02]) caja(g, a - .05, a + .05, 3.05, 5.95, -1.2, F - .1, agua)
    volumen(g, 0, W, F + .06, -1.2, 3.02, 3.2, 0xf1efe9); volumen(g, 0, a2 + .3, F + .12, -9, 5.95, 6.15, 0xf1efe9)
    volumen(g, a2, W, F, -9, 5.95, H, 0xeceae2); box((a2 + W) / 2, H + .08, -4, W - a2 + .5, .2, 9.4, 0xf1efe9)
    volumen(g, a2 - .02, a2 + .1, F, -8.6, 6.1, H, 0xa9c3c0)
    box((a1 + W) / 2, 4.46, F + .06, W - a1, .1, .16, 0xf1efe9); panel((a1 + W) / 2, 4.4, F + .145, W - a1, .04, 0x5f4a48)
  } else {
    baranda(g, detalle, .04, a1 - .05, 3.2, F - .04, 0xe4e6dc, { dibujo: 'rombo' }); baranda(g, detalle, .04, a2, 6.15, F, 0xe4e6dc, { dibujo: 'rombo', cierre: -1 })
    for (const s of [6.5, 13.15]) for (let k = 0; k < 5; k++) { const x = S(s) - .6 + k * .3; g.line(x - .15, 1.75, x, 2.0, .2, .03, blanco); g.line(x, 2.0, x + .15, 1.75, .2, .03, blanco) }
  }
  tabique(g, detalle, a1, W, 3.22, 4.42, F + .012, 0x9b7a74); tabique(g, detalle, a2 + .2, W - .1, 6.9, 7.72, F + .012, 0x9b7a74)
  huecos(g, detalle, [['reja', S(6.5), 1.45, 1.35, crema, 1.15, { reja: blanco, poyo: 0xe9e6da }], ['reja', S(13.15), 1.4, 1.35, crema, 1.15, { reja: blanco, poyo: 0xe9e6da }],
    ...[8.25, 9.85, 11.45].map((s) => ['puerta', S(s), .95, 2.55, 0xe6e0bc, .1, { mont: .35, cuart: 4, hojas: 2 }])])
  huecos(g, detalle, [['ventana', S(6.9), 1.35, 1.35, crema, 4.05, { hojas: 3 }], ['puerta', S(8.25), .8, 2.1, 0xd9d3a4, 3.25, { hojas: 1 }]], -1.13)
  vidriera(g, detalle, a1 + .15, a2 - .15, 4.55, 5.75, F + .02, 0xeceae2, { n: 2, tile: 'visillo', alto: .78 })
  vidriera(g, detalle, a2 + .25, W - .95, 4.55, 5.85, F + .02, 0xeceae2, { n: 4, alto: .78 })
  vidriera(g, detalle, a2 + .25, W - 1.1, 7.85, 8.75, F + .02, 0xeceae2, { n: 4, alto: .7 })
}

// Esquina blanca de La Plata: tres plantas con alero de canto teja, balcón
// que abraza la ochava y zócalo de baldosa anaranjada.
function esquinaBlancaBor(g, detalle) {
  const { W, H, p, box, panel, mosaico } = g, rojo = 0x9a4436, cara = p.cara, V = .95
  const izq = cara !== 'plata', der = cara !== 'junin', m = .4
  if (!detalle) {
    // Losa del alero: se prolonga en los vértices para casar con la ochava.
    const a0 = izq && cara === 'ochava' || cara === 'junin' ? -m : 0, a1 = der && cara !== 'junin' ? W + m : W, x = (a0 + a1) / 2, b = a1 - a0
    box(x, H + .06, (V - 7) / 2, b, .12, V + 7, 0xeceae2); box(x, H + .2, (V - 7) / 2 + .03, b, .2, V + 7.06, teja); box(x, H + .04, V + .02, b, .3, .08, 0xb05a45)
    if (cara !== 'junin') mosaico(W / 2, .76, .012, W, 1.42, 0xc7653c, 'baldosa', 1.6, 1.6)
    else mosaico(W / 2, .7, .012, W, 1.3, 0xc7653c, 'baldosa', 1.6, 1.6)
  }
  if (cara === 'plata') {
    const S = eje(g), a = S(77.6)
    if (!detalle) {
      volumen(g, .1, a, .5, 0, 3.05, H, 0xf2efe9); box(.08, H / 2, .56, .12, H, .12, rojo)
      for (const y of [3.1, 5.85]) box(a / 2, y, .3, a, .1, .62, 0xe4e0d8)
    }
    vidriera(g, detalle, .22, a - .1, 4.3, 5.75, .51, rojo, { n: 12, alto: .3 }); vidriera(g, detalle, .22, a - .1, 7.0, 8.55, .51, rojo, { n: 12, alto: .3 })
    huecos(g, detalle, [['puerta', S(71.75), 1.2, 2.55, 0xa8483a, .1, { mont: .3, cuart: 4 }], ['puerta', S(76.45), .95, 2.55, 0xa8483a, .1, { mont: .3, cuart: 4, hojas: 1 }], ['reja', S(74.15), 1.95, 1.1, rojo, 1.55, { reja: 0xd9d4c8, hojas: 4 }], ['rombos', S(78.8), 1.25, 1.1, rojo, 1.5, { reja: rojo }],
      ...[4.0, 6.95].map((y) => ['ventana', S(78.8), 1.35, 1.4, rojo, y, { hojas: 3 }])])
    if (detalle) for (const [t, s, y] of [['CLÍNICA', 73.55, 2.42], ['DENTAL', 74.8, 2.42], ['RAYOS X', 73.55, 2.12], ['CIRUJANO', 74.15, 1.95], ['DENTISTA', 74.8, 2.12], ['ATENCIÓN', 74.15, 1.72]]) g.label(t, S(s), y, .2, .6, .13, tinta)
    // El balcón de la ochava dobla hasta el cuerpo acristalado.
    balcones(g, detalle, a, W + m, V, rojo)
  } else if (cara === 'ochava') {
    balcones(g, detalle, -m, W + m, V, rojo)
    huecos(g, detalle, [['puerta', W / 2, 1.75, 2.65, 0xa8483a, .1, { mont: .35, cuart: 4 }],
      ...[3.35, 6.3].flatMap((y) => [['ventana', W / 2, Math.min(2.7, W - .7), 1.35, rojo, y + .75, { hojas: 4 }], ['puerta', W / 2, .8, 2.1, 0xa8483a, y, { hojas: 1, vidrio: .55, cuart: 1 }]])])
    if (detalle) for (const s of lados) panel(W / 2 + s * 1.35, 2.75, .02, .36, .2, 0x4a4a48)
  } else {
    const S = eje(g)
    balcones(g, detalle, -m, S(2.75), V, rojo)
    if (!detalle) box(S(2.85), H / 2, .12, .12, H, .12, rojo)
    huecos(g, detalle, [...[4.0, 6.95].flatMap((y) => [['ventana', S(2.1), .8, 1.25, rojo, y, { hojas: 2 }], ['ventana', S(3.8), 1.25, 1.25, rojo, y, { hojas: 3, poyo: 0xe0dcd2 }]]),
      ['puerta', S(2.15), .8, 2.45, 0x7a3a30, .1, { hojas: 1, mont: .3 }], ['rombos', S(3.8), 1.35, 1.15, rojo, 1.4, { reja: rojo }]])
  }
}
function balcones(g, detalle, a0, a1, V, c) {
  for (const y of [3.12, 6.07]) {
    if (!detalle) { g.box((a0 + a1) / 2, y, V / 2, a1 - a0, .16, V, 0xeeebe4); g.panel((a0 + a1) / 2, y, V + .005, a1 - a0, .17, 0xe0dbd0) }
    baranda(g, detalle, a0, a1, y + .08, V - .06, 0xa35a4a, { dibujo: 'h', alto: .95 })
  }
}

// ---------------------------------------------------------------------
// La Plata, acera oeste
// ---------------------------------------------------------------------
// Solar cerrado por una tapia de adobe con tres puertas viejas, portón de
// chapa gris y, al fondo, el bloque de ladrillo que asoma sobre el muro.
function solarTapiaBor(g, detalle) {
  const { W, H, box, panel, quad, r, mosaico } = g, S = eje(g), barro = 0x9a8871, a1 = S(66.4), a2 = S(70.1)
  if (!detalle) {
    volumen(g, 0, a1, 0, -.45, 0, H - .1, barro); volumen(g, a2, W, 0, -1.4, 0, 3.75, 0xa2937f)
    // Coronación desigual del adobe y plinto corrido.
    for (let a = 0; a < a1; a += .9) { const h = .12 + r() * .22; box(Math.min(a + .45, a1 - .45), H - .1 + h / 2, -.22, .9, h, .42, tinte(barro, .9 + r() * .12)) }
    box(S(57.6), .4, .1, S(61) - .2, .72, .2, 0xb0a793)
    panel((a1 + a2) / 2, 1.85, -.08, a2 - a1, 3.5, 0xa4adb0, 'metal'); box((a1 + a2) / 2, 3.62, -.08, a2 - a1, .08, .1, 0x7f888b)
    volumen(g, a1, a2, -.1, -.16, .1, 3.6, 0x98a1a4)
    // Bloque de ladrillo del interior.
    volumen(g, S(54), S(67), -15.5, -22, 0, 9.4, 0xb9775c)
    const q = g.plano(S(54), -15.48, S(67), -15.48); q.mosaico(q.W / 2, 7.9, 0, q.W, 3, 0xc98a6c, 'ladrillo', 2.4, 1.2); q.panel(q.W / 2, 5.4, 0, q.W, 1.9, 0xd2c4a6)
    for (let k = 0; k < 5; k++) for (const y of [5.6, 8.2]) q.panel(1.4 + k * (q.W - 2.8) / 4, y, .02, 1.3, .8, humo, 'cristal')
    for (let k = 0; k < 14; k++) { const x = r() * a1, y = .8 + r() * 2.8, b = .3 + r() * .7; quad([x, y, .008], [Math.min(a1, x + b), y + .1, .008], [Math.min(a1, x + b * .8), y + .5, .008], [x + .1, y + .42, .008], tinte(barro, .88 + r() * .22)) }
  } else {
    for (const [s, y, t] of [[56.3, 1.5, 1.1], [60.9, 1.15, .7], [67.9, 1.0, .6]]) { const x = S(s); for (let k = 0; k < 4; k++) g.line(x + k * .28 - .4 * t, y, x + k * .28 + (k % 2 ? .22 : -.1), y + .42 * t, .02, .04, 0x3f3a36) }
    for (const f of [.02, .34, .5, .98]) box(a1 + (a2 - a1) * f, 1.85, -.05, .06, 3.5, .06, 0x7c8588)
    const x = a1 + (a2 - a1) * .75; g.frame(x, 1.2, -.02, .95, 2.0, 0x7c8588, .04, .05); panel(x - .2, 1.7, -.02, .3, .12, 0xe6e4dc)
    g.flag(S(70.5), 4.6, .4, .9, 1.3, [0xc22b32, 0xf2c230, 0x1e7d4b]); panel(S(70.6), 1.5, .03, .4, .5, 0xd8d6cf)
  }
  huecos(g, detalle, [[59.2, 1.75, .75, 2.75], [62.45, 1.6, .1, 3.35], [65.15, 1.5, .1, 3.35]].map(([s, b, y, h]) => ['puerta', S(s), b, h, 0x9d9689, y, { mont: .55, cuart: 2, marco: 0x8f7d68, ancho: .12 }]))
}

// Edificio Oruro: planta baja metida, tres plantas con mirador quebrado de
// bandas ocres y ala derecha lisa.
function edificioOruroBor(g, detalle) {
  const { W, H, panel, box, label, quad } = g, S = eje(g), F = -2.5, V = -.7
  const banda = 0xb7a582, muro = 0xc9ae8a, claro = 0xe4dccd, madera = 0x9a6a3a, azul = 0x2d3f5c, x = S(48.6)
  const cara = [[0, F + .5], [S(40.4), V], [S(46.7), V], [x, F]]
  const planos = cara.slice(1).map((q, i) => g.plano(cara[i][0], cara[i][1], q[0], q[1]))
  // Plantas: antepecho, hueco y color de la carpintería.
  const pisos = [[4.55, 6.75, madera], [8.0, 10.15, azul], [11.75, 13.55, madera]]
  if (!detalle) {
    volumen(g, 0, W, F, -13, 0, H, muro); volumen(g, x, W, F + .02, -12.9, 3.2, H - .02, muro)
    // Suelo y techo del voladizo.
    for (const y of [3.35, H]) { quad([cara[0][0], y, F], ...[cara[3], cara[2], cara[1]].map(([a, d]) => [a, y, d]), y > 5 ? 0xb8ab95 : 0xd9d0bf); quad([cara[0][0], y, F], ...[cara[1], cara[2], cara[3]].map(([a, d]) => [a, y, d]), y > 5 ? 0xb8ab95 : 0xd9d0bf); quad([cara[0][0], y, cara[0][1]], [cara[1][0], y, cara[1][1]], [cara[0][0], y, F], [cara[0][0], y, F], 0xd9d0bf) }
    for (const q of planos) {
      q.panel(q.W / 2, (3.35 + H) / 2, 0, q.W, H - 3.35, claro)
      for (const [y0, y1] of [[3.35, 4.45], [6.85, 7.9], [10.25, 11.65], [13.65, H]]) q.panel(q.W / 2, (y0 + y1) / 2, .01, q.W, y1 - y0, y1 === H ? muro : banda)
    }
    g.plano(0, F, 0, F + .5).panel(.25, 9.6, 0, .5, 12.8, muro)
    // Pilares de pizarra del portal y zócalo del ala.
    for (const s of [38.95, 41.9, 44.5, 46.3, 48.6]) box(S(s), 1.6, F + .06, .42, 3.2, .14, 0x3f4c4c)
    const q = g.plano(x, F + .03, W, F + .03); q.mosaico(q.W / 2, 1.6, .02, q.W, 3.2, 0x6a7c7a, 'piedra', 1.5, 1.0)
    panel(S(43.5), 2.95, F + .05, S(47.9) - S(39.2), .3, 0xcfc9b8, 'metal')
    // Medianera norte sin pintar, sobre el solar, y pretil.
    g.plano(W, F, W, -13).panel(5.25, H / 2 + 1.6, .02, 10.4, H - 3.4, 0xd3cec4)
    for (const a of [0, W]) box(a, H + .12, -6.5, .3, .25, 13, 0xb8ab95)
  }
  for (const [y0, y1, c] of pisos) {
    const tile = c === azul ? 'espejo' : 'cortina', tono = c === azul ? 0x5a7aa8 : 0xffffff
    const [l, f, r] = planos
    vidriera(l, detalle, l.W * .28, l.W - .02, y0, y1, .02, c, { n: 2, tile, tono, alto: .64 }); vidriera(f, detalle, .02, f.W * .34, y0, y1, .02, c, { n: 2, tile, tono, alto: .64 })
    vidriera(f, detalle, f.W * .68, f.W - .02, y0, y1, .02, c, { n: 2, tile, tono, alto: .64 }); vidriera(r, detalle, .02, r.W * .6, y0, y1, .02, c, { n: 2, tile, tono, alto: .64 })
    const q = g.plano(x, F + .03, W, F + .03); ventana(q, detalle, q.W / 2 + .1, (y0 + y1) / 2 + .1, 2.6, (y1 - y0) * .92, c === azul ? 0x23283a : c, c === azul ? 'cristal' : 'cortina', .03, 3)
  }
  huecos(g, detalle, [['ventana', S(40.45), 2.0, 1.85, madera, .75, { hojas: 3, tile: 'cortina' }], ['tijera', S(43.2), 2.0, 2.7, 0x4a3a32, .1], ['ventana', S(45.4), 1.3, 1.85, madera, .75, { hojas: 2, tile: 'cortina' }], ['puerta', S(47.45), 1.3, 2.4, madera, .1, { vidrio: .7, cuart: 1 }], ['ventana', S(50.8), 2.7, 1.7, madera, .95, { hojas: 3, tile: 'cristal' }]], F + .05)
  if (detalle) {
    const f = planos[1], q = g.plano(0, F + .05, W, F + .05)
    f.label('EDIFICIO', f.W * .32, 4.08, .02, 1.9, .27, 0x4a4238); f.label('ORURO', f.W * .72, 3.72, .02, 1.5, .27, 0x4a4238)
    q.label('EDIFICIO ORURO', S(43.2), 2.62, .16, 1.7, .17, 0xd9c48a); q.label('ABOGADO', S(47.45), 2.62, .12, 1.1, .17, 0xe0b04a)
    q.panel(S(50.8), 2.92, .1, 2.8, .34, 0xd9d5c8); q.label('ESTUDIO JURÍDICO', S(50.8), 2.92, .11, 2.5, .22, 0x34302a); for (const s of [50.0, 51.6]) q.label('ABOGADO', S(s), 1.9, .14, .7, .12, 0x2a2622)
    planos[0].label('CONSULTORIO', planos[0].W * .62, 6.35, .06, .9, .16, 0xa03a44); f.label('MÉDICO GINECOLÓGICO', f.W * .17, 6.4, .06, 1.9, .16, 0x5a8a5a)
    for (const [i, t] of ['CONSULTORIO', 'DOMICILIO', 'URGENCIAS'].entries()) f.label(t, f.W * .17, 5.7 - i * .3, .06, 1.4, .17, 0x5a8a5a)
    // Atriles de los fotocopiadores en la acera.
    for (const [s, c] of [[44.2, 0xe9e6e0], [47.6, 0x3a5f8a]]) { g.box(S(s), .75, F + 1.0, .3, 1.35, .06, c); g.box(S(s), .06, F + 1.0, .55, .1, .5, 0x2c2c2e) }
    g.label('FOTOCOPIAS', S(44.2), .78, F + 1.05, 1.2, .16, 0xb5343c, 0, Math.PI / 2)
  }
}

// Casa de sillar de la tienda Monika: tres arcos rebajados con cortina, piso
// de ventanas pareadas, celosía de ladrillo y ático con alero de chapa.
function sillarMonikaBor(g, detalle) {
  const { W, H, box, panel, quad, arch, line, r, label, railing } = g, S = eje(g)
  const alto = 0xc9ad82, bajo = 0xb3a98f, junta = 0x9a8a6e, miel = 0xb5783a, xA = S(31.9), T = 12.9
  // Hueco de arco rebajado: rosca de dovelas, sombra y relleno.
  const arco = (x, y0, y1, b, fondo, tile, c) => {
    const f = b * .17
    if (!detalle) {
      panel(x, (y0 + y1 - f) / 2, .012, b + .12, y1 - f - y0, c); quad([x - b / 2, y1 - f, .012], [x + b / 2, y1 - f, .012], [x + b * .27, y1, .012], [x - b * .27, y1, .012], c)
      panel(x, (y0 + y1 - f) / 2, .024, b, y1 - f - y0, fondo, tile)
    } else for (let k = 0; k < 7; k++) {
      const t = (k + .5) / 7 * 2 - 1, u = x + t * (b / 2 + .12), y = y1 + .13 - t * t * f
      line(u - t * .03, y - .14, u + t * .05, y + .16, .03, .015, junta)
    }
  }
  if (!detalle) {
    volumen(g, 0, W, 0, -9.5, 0, H, alto); volumen(g, xA, W, -.12, -9.5, H - .2, T, 0xbb9f7d)
    panel(W / 2, 2.35, .006, W, 4.7, bajo); box(W / 2, .3, .05, W, .6, .1, 0xa39a83)
    for (const [y, h, d] of [[9.15, .12, .14], [9.95, .16, .24], [10.1, .1, .32]]) box(W / 2, y, d / 2, W, h, d, 0xd0b68c)
    for (const a of [.3, xA - .1, W - .3]) for (const k of [-.2, 0, .2]) box(a + k, 9.6, .05, .1, .62, .1, 0xbf9f72)
    // Celosía de ladrillo del pretil izquierdo.
    box(xA / 2, 10.62, -.12, xA, .86, .14, 0xa65f4a); box(xA / 2, 11.1, -.12, xA + .06, .1, .26, 0x9a5240)
    // Alero verdoso de chapa sobre el ático.
    quad([xA - .3, T - .25, .95], [W + .05, T - .25, .95], [W + .05, T + 1.1, -4.8], [xA - .3, T + 1.1, -4.8], 0x5f6a58); quad([W + .05, T + 1.1, -4.8], [xA - .3, T + 1.1, -4.8], [xA - .3, T - .1, -9.8], [W + .05, T - .1, -9.8], 0x55604f)
    box((xA + W) / 2, T - .3, .5, W - xA + .3, .06, .9, 0xc9b98f)
    for (const a of [xA - .02, W - .02]) quad([a, T - .1, -.1], [a, T - .1, -9.4], [a, T + 1.05, -4.8], [a, T + 1.05, -4.8], 0xb29878)
    box(S(30.2), 4.1, .12, S(32.4) - S(28.1), .98, .16, 0x1f4f8f)
  } else {
    // Hiladas y juntas del sillar.
    for (let y = .75, k = 0; y < 9; y += y < 4.6 ? .52 : .42, k++) { panel(W / 2, y, .009, W, .016, junta); for (let a = (k % 2) * .5 + r() * .3; a < W; a += .8 + r() * .5) panel(a, y + .22, .0095, .014, y < 4.4 ? .5 : .4, junta) }
    for (let a = .12; a < xA; a += .2) for (const y of [10.32, 10.52, 10.72, 10.92]) panel(a + (y * 5 % 2 > 1 ? .1 : 0), y, -.045, .1, .1, 0x6a3428)
    for (let a = xA; a < W; a += .22) g.quad([a, T - .22, .97], [a + .05, T - .22, .97], [a + .05, T + 1.12, -4.78], [a, T + 1.12, -4.78], 0x4a5446)
    label('MONIKA', S(30.2), 4.17, .215, 3.6, .56, 0xeef0f2); label('Altamoda', S(31), 3.8, .215, 1.5, .16, 0xd9dde2)
    label('MONIKA', S(30.3), 2.3, .06, 1.35, .3, 0x2a4f94)
    panel(S(35.3), 3.35, .4, .03, .7, 0x23302c); box(S(35.3), 3.75, .4, .05, .05, .75, 0x3a3a38)
    for (const s of lados) label('ABOGADOS', S(35.3) + s * .03, 3.3, .4, .62, .13, 0xd6dcd4, -s * Math.PI / 2)
    // Maraña de cables bajo la imposta.
    for (let k = 0; k < 5; k++) line(S(26) + k * .1, 4.75 + k * .03, S(38), 4.7 - k * .02, .1 + k * .01, .018, 0x2b2826)
    for (let k = 0; k < 6; k++) g.ring(S(34.6), 4.45, .12, .3 + k * .03, .22 + k * .035, .016, 0x2b2826, 12)
    panel(S(38.35), 2.7, .03, .24, .3, 0xb9b6ae)
  }
  for (const [s, y0, c] of [[27.1, .65, 0xd2d1cb], [30.3, .12, 0xd2d1cb], [34.1, .65, 0xd2d1cb]]) arco(S(s), y0, 3.5, 1.85, c, 'cortinaMetal', 0x57504a)
  arco(S(37.4), .12, 3.1, 1.15, 0x8b9aa2, undefined, 0x2a2826)
  if (!detalle) panel(S(37.4) + .28, 1.4, .03, .5, 2.5, 0x1c1a1a); else for (let k = 0; k < 3; k++) panel(S(37.4) - .28, .55 + k * .82, .034, .4, .66, 0x71828b)
  for (const [s, b, y0, y1] of [[26.5, .82, 5.85, 8.1], [27.75, .82, 5.85, 8.1], [32.95, .82, 5.85, 8.1], [34.35, .82, 5.85, 8.1], [37.35, .95, 5.75, 8.0], [30.5, 1.15, 5.35, 8.15]]) {
    arco(S(s), y0, y1, b, 0xffffff, 'visillo', 0x3f342a)
    if (!detalle) box(S(s), y0 - .06, .1, b + .3, .12, .2, 0xd9c096)
    else { g.frame(S(s), (y0 + y1) / 2 - .06, .06, b, y1 - y0 - .14, miel, .07, .06); panel(S(s), y0 + (y1 - y0) * .66, .06, b, .07, miel) }
  }
  if (detalle) railing(S(30.5), 5.2, .5, 1.6, .95, 0x4f5653, true)
  else box(S(30.5), 5.14, .28, 1.7, .12, .56, 0xc9ad82)
  const at = g.plano(0, -.1, W, -.1)
  for (const s of [33.3, 36.35]) { arch(S(s), 11.25, -.08, .78, .45, .12, 0xc9ae88, 0xf0e4c8, 14, .06); ventana(at, detalle, S(s), 10.75, 1.5, 1.0, miel, 'visillo', .03, 3) }
}

// ---------------------------------------------------------------------
// Caro
// ---------------------------------------------------------------------
// Casa baja de revoque pardo con pilastra y listeles rosados, aparatos en
// la puerta, marquesina de tienda o tejadillo de chapa según el predio.
function pardaBor(g, detalle) {
  casaJunM(g, detalle)
  const { box, panel, W, H, p } = g, S = eje(g)
  enseres(g, detalle, S)
  if (p.visera) {
    const [s0, s1, y] = p.visera, a0 = S(s0), a1 = S(s1)
    if (!detalle) { g.quad([a0, y, .95], [a1, y, .95], [a1, y + .42, .02], [a0, y + .42, .02], 0xb9b4a6); g.quad([a1, y - .02, .95], [a0, y - .02, .95], [a0, y + .4, .02], [a1, y + .4, .02], 0x7c776c) }
    else for (let a = a0 + .1; a < a1; a += .2) g.quad([a, y + .01, .96], [a + .06, y + .01, .96], [a + .06, y + .43, .03], [a, y + .43, .03], 0x8f8a7e)
  }
  for (const [s0, s1, y0, y1, t] of p.marquesinas || []) capota(g, detalle, S(s0), S(s1), y0, y1, .95, { c: 0x1f86c4, sube: .12, foto: [.32, .56], lado: ['SAMSUNG', .2], lineas: [['SAMSUNG', .3, tiza, 0, -(S(s1) - S(s0)) * .33, (S(s1) - S(s0)) * .3], [t.split(' ')[0], .17, tiza, .08, (S(s1) - S(s0)) * .28, 1.4]] })
  if (p.tramoJunin[0] === 16.6) {
    // Dos pretiles a distinta altura sobre un mismo muro.
    const c = S(25.6), rosa = 0xc58a7c
    if (!detalle) {
      caja(g, 0, c, H - .02, H + .62, -.32, .01, p.color); box(c / 2, H + .66, -.14, c, .1, .4, 0xa2937c); box((c + W) / 2, H + .02, -.12, W - c, .12, .36, 0xb5705f)
      panel(c / 2 + .4, H - .14, .02, c - .8, .16, rosa); panel((c + W) / 2, H - .75, .02, W - c, .14, rosa)
      for (const s of [24.45, 25.35]) box(S(s), 2.3, .05, s < 25 ? .85 : .5, 4.5, .1, rosa)
      box(S(18.6), 3.25, .22, S(20.6) - S(16.6), .07, .44, 0xa9a08e)
      for (const s of [19.35, 22.35]) box(S(s), .1, .42, 1.9, .2, .8, 0xd8c9b0)
    }
  }
}

// Ochava de la casa ocre de Caro y Camacho: reja de tijera ante la persiana y
// alero de calaminas remendadas sobre un dintel de ocre vivo.
function ochavaOcreBor(g, detalle) {
  const { W, H, box, panel, quad } = g, m = W / 2, ancho = Math.min(2.5, W - .5)
  if (!detalle) {
    box(m, H - .06, -.02, W + .1, .3, .32, 0xd2a860); panel(m, .85, .012, W, .06, 0xc09a68)
    box(m, 2.92, .1, ancho + .7, .56, .2, 0xc58a1e)
    const n = 4, a0 = m - W * .62, q = W * 1.24 / n
    for (let k = 0; k < n; k++) { const a = a0 + k * q, c = [0xb9c6cc, 0xb8a98a, 0xb0a49a, 0xb4b6b4][k]; quad([a, 3.16, 1.0], [a + q, 3.16, 1.0], [a + q, 3.42, .02], [a, 3.42, .02], c); quad([a + q, 3.14, 1.0], [a, 3.14, 1.0], [a, 3.4, .02], [a + q, 3.4, .02], 0x6d675e) }
    box(m, 3.13, 1.0, W * 1.24, .07, .05, 0xe9e6de)
  } else for (let a = m - W * .6; a < m + W * .6; a += .17) quad([a, 3.17, 1.01], [a + .06, 3.17, 1.01], [a + .06, 3.435, .03], [a, 3.435, .03], 0x8f8b82)
  huecos(g, detalle, [['tijera', m, ancho, 2.6, 0x35322f, .1]])
}

// Casa rosada de pretil en almenas y torreón, con planta alta volada.
function almenasBor(g, detalle) {
  const { W, box, panel, quad, line } = g, S = eje(g), rosa = 0xead9d3, a = S(12.95), V = .42, T = 10.4, B = 6.95
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, 3.0, 0xe2d6cc); volumen(g, 0, a, V, -9, 2.95, B, rosa); volumen(g, a, W, V, -9, 2.95, T, 0xecdcd6)
    // Pretil recortado en trapecios, con canto pardo.
    const n = 3, q = a / n, canto = 0xb59c8c
    for (let i = 0; i < n; i++) {
      const x = i * q, P = [[x, .62], [x + q * .22, .62], [x + q * .42, 0], [x + q * .8, 0], [x + q, .62]]
      for (let k = 1; k < P.length; k++) {
        const [u, h] = P[k - 1], [v, j] = P[k]
        for (const d of [V, V - .16]) quad([u, B - .02, d], [v, B - .02, d], [v, B + j + .02, d], [u, B + h + .02, d], rosa)
        quad([u, B + h, V + .05], [v, B + j, V + .05], [v, B + j, V - .2], [u, B + h, V - .2], canto); quad([u, B + h - .1, V + .052], [v, B + j - .1, V + .052], [v, B + j + .01, V + .052], [u, B + h + .01, V + .052], canto)
      }
    }
    for (const [y, x0, x1] of [[T, a - .05, W], [T - .75, a, W]]) box((x0 + x1) / 2, y, V - .1, x1 - x0, .1, .5, canto)
    box(W / 2, 3.02, V / 2, W, .12, V + .06, 0xd2bfb4); panel(W / 2, 2.62, .012, W, .09, oxido); panel(W / 2, .35, .012, W, .62, 0xd9cdbb)
    for (const s of [6.98, 13]) box(S(s), s < 10 ? 3.6 : 4.9, V + .06, .11, s < 10 ? 7 : 3.9, .11, 0x9a9690)
  } else {
    for (const y of [B + .28, B + .5]) line(0, y, a, y, V - .1, .05, 0x7a4038)
    for (let k = 0; k < 6; k++) g.ring(S(8) + k * .38, 2.98 - (k % 2) * .12, V + .04, .05, .05, .06, 0xeceae4, 8)
    for (const s of [14.0, 14.35, 14.0, 14.35].entries()) panel(S(s[1]), 1.55 + (s[0] > 1 ? .5 : 0), .03, .28, .4, 0xd8d6cf)
  }
  huecos(g, detalle, [...[8, 10.95, 14.4].map((s) => ['ventana', S(s), 1.75, 1.25, 0x8a6248, 4.45, { hojas: 4, poyo: 0xd9c6bb }]), ['ventana', S(14.85), 1.4, 1.1, 0x8a6248, 7.6, { hojas: 4, poyo: 0xd9c6bb }]], V)
  huecos(g, detalle, [['tienda', S(7.95), .85, 2.35, 0x4a3a36, .3, { tile: 'repuestos' }], ['reja', S(8.85), .75, 1.35, 0x2f2c2a, 1.3, { reja: 0x2a2827 }], ['reja', S(11.05), 1.6, 1.15, 0x2f2c2a, 1.55, { reja: 0x2a2827 }], ['chapa', S(14.4), 2.3, 2.45, 0x4a4440, .1, { hojas: 2 }]])
  if (!detalle) { for (let k = 0; k < 2; k++) box(S(7.95), .1 + k * .1, .5 - k * .2, 1.6, .2, .5, 0xd6cbbb) }
  else for (let k = 0; k < 13; k++) panel(S(14.4) - 1.1 + k * .18, 1.32, .05, .04, 2.4, 0x2b2725)
}

// Prolongación por Caro de la torre de bandas de cristal de Washington.
function cristalCaroBor(g, detalle) {
  const { W, H, box, panel, mosaico, label } = g, S = eje(g), V = .45, blancoRosa = 0xc98a94, marfil = 0xeceae4, a = S(4.7)
  if (!detalle) {
    volumen(g, 0, W, 0, -7.5, 0, H, marfil); volumen(g, 0, W, V, 0, 3.75, H, marfil)
    mosaico(W / 2, 1.85, .012, W, 3.7, 0x74302f, 'azulejos', 1.5, 1.5)
    for (const y of [4.7, 8.7]) { box(W / 2, y, V + .1, W, .2, .3, marfil); box(W / 2, y + .13, V + .12, W, .07, .36, 0xd9cfc0) }
    box(W / 2, H + .05, -3.4, W + .1, .16, 8.2, marfil)
    for (const y of [4.05, 8.32, 12.5]) { panel(W / 2, y, V + .012, W, .22, blancoRosa); panel(W / 2, y + .55 * (y > 12 ? 1 : 0), V + .013, W, .05, blancoRosa) }
    for (const [y0, y1] of [[4.6, 8.1], [8.9, 12.2]]) { box(S(5.8), (y0 + y1) / 2, V + .02, .1, y1 - y0, .03, blancoRosa) }
    for (const [y0, y1] of [[5.2, 7.8], [9.2, 11.8]]) panel(a / 2, (y0 + y1) / 2, V + .015, a, y1 - y0, 0xb07c48, 'cortina')
    volumen(g, .2, W - .2, -.5, -5, H, H + 1.9, 0x6a6058); box(W / 2, H + 2, -2.8, W, .16, 5.2, 0xdedbd2)
  } else {
    for (const [y0, y1] of [[5.2, 7.8], [9.2, 11.8]]) { for (let k = 0; k <= 8; k++) panel(a * k / 8, (y0 + y1) / 2, V + .03, .06, y1 - y0, 0x3a2f2a); for (const y of [y0, y1]) panel(a / 2, y, V + .032, a, .07, 0x3a2f2a); for (let k = 0; k < 4; k++) g.frame(a * (k * 2 + 1.2) / 8, (y0 + y1) / 2 - .1, V + .05, a / 8 * .9, (y1 - y0) * .8, 0x2a2320, .07, .05) }
    for (let k = 0; k * .32 < W; k++) for (const y of [4.83, 8.83]) panel(k * .32, y, V + .305, .1, .05, 0xb59a84)
    label('COMERCIAL', S(1.35), 3.72, 1.09, 1.0, .15, tiza)
    tiras(g, S(-4.2), S(-2.7), 2.95, [0xb5343c, 0xeceae4, 0xb5343c])
  }
  huecos(g, detalle, [['tienda', S(-3.5), 1.3, 2.75, 0x4a3030, .1, { tile: 'repuestos' }], ['cortina', S(-.65), 1.65, 2.6, 0xcfc9b0, .1], ['tienda', S(2.95), 1.6, 2.6, 0x4a3030, .1, { tile: 'repuestos' }], ['puerta', S(4.75), .95, 2.45, 0xb07a40, .1, { hojas: 1, cuart: 4 }]])
  capota(g, detalle, S(-3.1), S(2.3), 3.05, 4.15, 1.05, { c: 0x1f86c4, sube: .1, foto: [.5, .72], iconosEn: .92, lado: ['SAMSUNG', .2], lineas: [['SAMSUNG', .42, tiza, 0, -(S(2.3) - S(-3.1)) * .22, (S(2.3) - S(-3.1)) * .42]] })
}

// Solar de una casa caída: muros rotos de adobe, lonas atadas a un palo y
// sacos de escombro. El hastial de la casa verde queda a la vista.
function solarLonasBor(g, detalle) {
  const { W, box, quad, r, round, line } = g, S = eje(g), barro = 0xb99a72
  // Lona con comba entre dos puntos altos y el suelo.
  const lona = (a0, a1, y0, y1, b0, c, d) => {
    const n = 8
    for (let i = 0; i < n; i++) {
      const p = i / n, q = (i + 1) / n, y = (t) => y0 + (y1 - y0) * t - .5 * Math.sin(Math.PI * t), e = (t) => d + .1 * Math.sin(t * 9)
      const [x, z] = [a0 + (a1 - a0) * p, a0 + (a1 - a0) * q], m = (t) => (y(t) + b0) / 2 + .08 * Math.sin(t * 12)
      for (const [f, h, k] of [[() => b0, m, .93], [m, y, 1.04]]) for (const s of [1, -1]) {
        const v = [[x, f(p), e(p) + .06], [z, f(q), e(q) + .06], [z, h(q), e(q)], [x, h(p), e(p)]]
        quad(...(s > 0 ? v : v.reverse()), tinte(c, k * (.95 + .08 * Math.sin(i * 2.1))))
      }
    }
  }
  if (!detalle) {
    // Muros del fondo y laterales, con el remate desmoronado.
    for (let a = 0; a < W; a += .8) { const h = 2.6 + r() * .75; volumen(g, a, Math.min(W, a + .82), -4.2, -4.6, 0, h, tinte(a % 5 < 2.5 ? 0xe4ddcc : barro, .92 + r() * .14)) }
    volumen(g, 0, W, -4.6, -9, 0, 2.5, 0xb09a7c)
    for (const s of [37.6, 39.4]) volumen(g, S(s), S(s) + .75, 0, -.55, 0, s < 38 ? 2.6 : 2.2, 0xa38a6a)
    volumen(g, S(37.4), S(39.6), -.6, -4.2, 0, 2.9, 0xc08a6e); box(S(38.5), 3.1, -2.3, S(39.9) - S(37.4), .1, 4.2, 0xaeb0ac, .05)
    for (let k = 0; k < 9; k++) box(S(37.5) + .2 + r() * .5, .3 + k * .28, .02, .32, .2, .3, tinte(0xb9775c, .85 + r() * .25))
    lona(S(39.9), S(43.2), 2.3, 2.25, .5, 0xd9d0bf, -.05); lona(S(43.4), S(49.5), 2.75, 2.7, .12, 0x7fa3c4, -.12)
    round(S(43.3), 0, 3.3, .02, .06, 0x7a6248, .05, 8); box(S(43.3), 1.7, -.45, .4, 3.4, .4, 0xa88c66)
    // Hastial de adobe de la casa vecina.
    quad([W - .02, 0, 0], [W - .02, 0, -9], [W - .02, 3.4, -9], [W - .02, 6.1, -.2], 0xb7a184)
    for (let k = 0; k < 3; k++) quad([W - .04, 1.5 + k * 1.2, -1 - k], [W - .04, 1.4 + k * 1.2, -3.4 - k], [W - .04, 2.4 + k * .9, -3.6 - k], [W - .04, 2.6 + k * .9, -1.2 - k], 0xe2d8c4)
  } else {
    for (const [s, c, h] of [[40.2, 0xe4e1d8, .8], [40.9, 0xd9d5cb, .75], [41.9, 0x2f333a, .85], [42.5, 0xe6e3da, .8], [43.0, 0xdcd8cd, .7]]) { round(S(s), .05, .05 + h * .75, .4, .26, c, .3, 9); round(S(s), .05 + h * .75, .05 + h, .4, .3, tinte(c, .94), .08, 9) }
    for (const y of [.5, 1.2, 1.9]) line(S(43.5), y + .1, S(49.4), y, .02, .02, 0x5f86aa)
  }
}

// Casa geométrica en crema y verde: cuerpo saliente de dos plantas, acceso
// con gradas y marquesinas corridas.
function geometricaBor(g, detalle) {
  const { W, box, panel } = g, S = eje(g), crema = 0xe9e1cf, verde = 0x2f7560, a = S(19.4), V = .55
  if (!detalle) {
    volumen(g, 0, a, V, -9, 0, 6.5, crema); volumen(g, a, W, 0, -9, 0, 6.1, crema)
    box(a / 2, 6.52, V - .1, a, .12, .4, 0xb7ad98); box((a + W) / 2, 6.12, -.1, W - a, .12, .4, 0xb7ad98)
    box(a / 2, 5.55, V + .06, a + .1, .16, .22, verde); box((a + W) / 2, 5.5, .08, W - a, .16, .22, verde); box(a / 2, 3.32, V + .12, a + .1, .16, .3, verde); box((a + W) / 2 + .1, 3.3, .42, W - a, .16, .9, verde)
    // Paños verdes entre los huecos y en la arista del saliente.
    for (const [x, b] of [[.22, .44], [S(17.05), .4], [a - .55, 1.1]]) for (const [y, h] of [[2.15, 2.1], [4.6, 1.6]]) panel(x, y, V + .012, b, h, verde)
    g.plano(a, V, a, 0).panel(V / 2, 3.4, .012, V - .02, 4.4, verde)
    for (const [x, b, y, h] of [[a + .25, .4, 1.9, 2.4], [S(21.35), .45, 1.9, 2.4], [W - .2, .4, 4.45, 1.5]]) panel(x, y, .012, b, h, verde)
    panel(W / 2, .4, V * 0 + .013, W, .7, 0xd6ccb8); panel(a / 2, .4, V + .013, a, .7, 0xdad0bc)
    for (let k = 0; k < 3; k++) box(S(20.55), .1 + k * .13, .75 - k * .25, 1.9, .24, .5, 0xb08a80)
  }
  huecos(g, detalle, [[15.85, 1.35], [18.0, 1.15]].flatMap(([s, b]) => [['reja', S(s), b, 1.35, 0x7a4a34, 1.35, { reja: 0xb9a98c, hojas: 3 }], ['ventana', S(s), b, 1.2, 0x8a4a38, 4.05, { hojas: 3, cuadros: 2, tile: 'cristal' }]]), V)
  huecos(g, detalle, [['puerta', S(20.55), 1.15, 2.5, 0x7a3f34, .5, { cuart: 3 }], ['reja', S(21.75), .5, 1.2, 0x7a4a34, 1.45, { reja: 0xb9a98c, hojas: 1 }], ['ventana', S(20.75), 1.95, 1.05, 0x8a4a38, 4.05, { hojas: 4, cuadros: 2, tile: 'cristal' }]])
  if (detalle) { g.ring(S(20.55), 3.12, .03, .1, .1, .06, 0x2c2c2e, 10); panel(S(19.7), 1.0, .03, .4, .55, 0xe0dccf); for (let k = -2; k <= 2; k++) g.line(S(19.7) + k * .08 - .1, .75, S(19.7) + k * .08 + .1, 1.25, .036, .015, 0x4a4238) }
}

// Casa de carpintería roja: garaje a la izquierda y cuerpo volado con
// aplacado de lajas grises y juntas blancas.
function garajeRojoBor(g, detalle) {
  const { W, H, box, panel, line } = g, S = eje(g), muro = 0xf1efec, rojo = 0x8f3a34, laja = 0xb4b2b6, a = S(25.95), V = .5
  if (!detalle) {
    volumen(g, 0, a, V * .4, -9, 2.95, 6.25, muro); volumen(g, 0, W, 0, -9, 0, 3.0, laja); volumen(g, a, W, V, -9, 2.95, H, muro)
    for (const [x0, x1, y, d] of [[0, a, 6.2, V * .4], [0, a, 5.75, V * .4], [a - .05, W, H, V], [a - .05, W, H - .62, V]]) box((x0 + x1) / 2, y, d - .05, x1 - x0, .13, .4, 0x9a4a44)
    box(W / 2, .32, .03, W, .62, .06, 0x55636c); for (const x of [a, W - .15]) box(x, 1.5, .2, .3, 3.0, .4, 0xe4e1da)
    volumen(g, W - .02, W + .02, V, -8.8, 3, H, 0xb9a084)
  } else {
    // Lajas de despiece irregular, con la junta blanca.
    for (let y = .7, k = 0; y < 2.95; y += .46, k++) { panel(W / 2, y, .014, W, .03, blanco); for (let x = (k * .7) % 1.1; x < W; x += .9 + ((k * 7 + x * 3) % 1) * .5) { panel(x, y + .23, .014, .03, .46, blanco); if (k % 2) panel(x + .45, y + .23, .0145, .7, .025, blanco) } }
    panel(S(28.15), 1.15, .03, .4, .55, 0xe0dccf); for (let k = -2; k <= 2; k++) line(S(28.15) + k * .08 - .1, .9, S(28.15) + k * .08 + .1, 1.4, .036, .015, 0x4a4238)
  }
  huecos(g, detalle, [['porton', S(24.15), 2.45, 2.2, 0xa83e3a, .1, { hojas: 4, cuart: 5, vidrio: .12 }], ['puerta', S(27), 1.35, 2.35, 0x9a3a34, .1, { hojas: 2, vidrio: .4, cuart: 2 }], ['rombos', S(30.7), 2.9, 1.5, rojo, .95, { hojas: 4, reja: 0xe2e0d8, poyo: rojo }]])
  huecos(g, detalle, [['ventana', S(23.95), 2.3, 1.55, rojo, 3.85, { hojas: 4, cuadros: 2, tile: 'cortina', poyo: rojo }]], V * .4)
  huecos(g, detalle, [['ventana', S(27.0), 1.2, 1.65, rojo, 4.35, { hojas: 3, cuadros: 2, tile: 'cortina', poyo: rojo }], ['ventana', S(30.8), 4.0, 1.7, rojo, 4.3, { hojas: 5, cuadros: 2, tile: 'cortina', poyo: rojo }]], V)
}

// Casona de tres plantas de revoque descascarado entre pilastras rosadas y
// cornisa de yeso.
function pilastrasRosadasBor(g, detalle) {
  const { W, H, box, panel, r, quad, line } = g, S = eje(g), muro = 0xa8937d, rosa = 0xdba995, yeso = 0xe4dbc6
  if (!detalle) {
    volumen(g, 0, W, 0, -9.5, 0, H, muro)
    const f = g.plano(0, -9.5, 0, 0); f.panel(f.W / 2, 7, .02, f.W, 4.6, 0xe9e6de)
    for (const a of [.24, W - .24]) box(a, H / 2, .06, .46, H, .12, rosa)
    for (const [y, h, d] of [[H - .55, .16, .2], [H - .25, .26, .36], [H - .02, .16, .5]]) box(W / 2, y, d / 2, W, h, d, yeso)
    quad([0, H + .05, .7], [W, H + .05, .7], [W, H + 1.3, -4.6], [0, H + 1.3, -4.6], 0x9a6a55); quad([W, H + 1.3, -4.6], [0, H + 1.3, -4.6], [0, H, -9.8], [W, H, -9.8], 0x8d604d)
    box(W / 2, H + .03, .66, W, .1, .12, 0x7a5242); for (const a of [.02, W - .02]) quad([a, H, 0], [a, H, -9.4], [a, H + 1.25, -4.6], [a, H + 1.25, -4.6], 0xcfc4b0)
    panel(W / 2, .4, .012, W, .75, 0x9a8f80)
    for (let k = 0; k < 34; k++) { const x = .6 + r() * (W - 1.6), y = 1 + r() * 7, b = .3 + r() * .9, h = .2 + r() * .6; quad([x, y, .008], [x + b, y + (r() - .5) * .2, .008], [x + b * (.7 + r() * .3), y + h, .008], [x + b * r() * .4, y + h * (.8 + r() * .3), .008], [0xb7a48f, 0x978370, 0xc2b19c][k % 3]) }
    box(S(62.95), 3.12, .3, 1.75, .12, .6, 0xb3a99a)
    box(S(63.0), 5.6, .06, .07, 6, .07, 0x3a3634)
  } else for (const s of [61.5, 62.0]) panel(S(s), 1.6, .03, .3, .45, 0xd8d6cf)
  huecos(g, detalle, [...[59.85, 62.95, 66.05].flatMap((s) => [['ventana', S(s), 1.35, 1.0, 0x6a3a30, 7.05, { hojas: 4, cuadros: 2, marco: yeso, ancho: .12, poyo: yeso, tile: 'cristal' }], ['ventana', S(s), 1.4, 1.0, 0x8a3f34, 4.5, { hojas: 4, cuadros: 2, poyo: yeso, tile: 'cristal' }]]),
    ['tablas', S(60.35), 1.0, 2.55, 0x9a4040, .1, { hojas: 1, marco: rosa, ancho: .16 }], ['chapa', S(62.95), 1.4, 2.85, 0x3f4648, .1, { hojas: 2, marco: 0xc9b8a4, ancho: .1 }], ['cortina', S(66.2), 1.55, 2.75, 0x8f6250, .1, { marco: 0xb39a86, ancho: .16 }]])
  if (detalle) { for (let k = 0; k < 7; k++) panel(S(62.95) - .6 + k * .2, 1.5, .05, .035, 2.7, 0x23282a); line(S(58), 5.1, S(68.4), 4.7, .12, .025, 0x2b2826) }
  capota(g, detalle, S(58.0), S(62.0), 3.2, 4.0, .35, { c: 0x1f86c4, sube: .04, foto: [.36, .66], lado: ['SAMSUNG', .12], lineas: [['SAMSUNG', .28, tiza, 0, -(S(62) - S(58)) * .32, (S(62) - S(58)) * .32], ['COMERCIAL', .15, tiza, .08, (S(62) - S(58)) * .33, 1.1]] })
}

// Comercial Washington: obra de ladrillo de cuatro plantas sobre una tienda
// terminada, con bajo de azulejo blanco y listeles pardos, losas quebradas y
// plantas altas sin cerrar. cara: caro, ochava o washington.
function ladrilloCaroBor(g, detalle) {
  const { W, H, p, box, panel, label, round } = g, losa = 0xa39a8e, V = .75, ladr = 0xb97459, junta = 0xa79a8c
  const ochava = p.cara === 'ochava', caro = p.cara === 'caro', plantas = [4.35, 7.4, 10.45, 13.5, 16.55, 19.6]
  // Tramos del voladizo: los cuerpos avanzan y retroceden en planta.
  const S = p.tramoJunin ? eje(g) : (s) => s, corte = ochava ? W : W * (caro ? .46 : .5)
  const vuelos = ochava ? [[-.3, W + .3, V]] : caro ? [[0, corte, V * .35], [corte, W + .3, V]] : [[-.3, corte, V], [corte, W, V * .35]]
  if (!detalle) {
    volumen(g, 0, W, 0, ochava ? -2 : -9, 0, 4.3, 0xe9e6de); volumen(g, .15, W - .15, ochava ? -2.4 : -5.5, ochava ? -3 : -9, 4.3, H, 0x9b6450)
    for (const y of [...plantas, H]) for (const [x0, x1, d] of vuelos) box((x0 + x1) / 2, y, (d - 5.4) / 2, x1 - x0, .28, d + 5.4, losa)
    for (const y of [3.95, 3.1, 1.15]) panel(W / 2, y, .012, W, .09, 0x7a4a40)
    for (const [x0, x1, d] of vuelos) for (const y of plantas) volumen(g, x0, x1, d - .05, d - .2, y + .14, y + 1.2, ladr)
    for (const a of ochava ? [.25, W - .25] : [.25, corte, W - .25]) for (const y of plantas) box(a, y + 1.5, -.12, .34, 3.0, .34, losa)
    // Fondo en sombra de las plantas sin cerrar, con machones de ladrillo. La
    // ochava sólo queda diáfana en la primera; arriba el hueco va entre machones.
    for (const [k, y] of plantas.entries()) {
      if (ochava) {
        panel(W / 2, y + 1.7, .02, W, 2.7, k ? ladr : 0x54443c)
        if (k) panel(W / 2, y + 2.05, .035, W * .56, 1.75, 0x4a3b34)
        else for (const s of lados) { round(W / 2 + s * W * .33, y + .1, y + 2.9, .5, .17, 0xb9ac9c, .17, 10); box(W / 2 + s * W * .48, y + 1.5, .1, .3, 2.8, .3, ladr) }
        continue
      }
      panel(W / 2, y + 2.05, .02, W, 1.75, 0x54443c)
      const n = Math.max(2, Math.round(W / 3))
      for (let q = 0; q < n; q++) panel(W * (q + (k % 2 ? .3 : .7)) / n, y + 2.05, .035, .9, 1.75, tinte(ladr, .78))
      // Dos vanos de la segunda planta ya tienen el alféizar y las jambas blancas.
      if (caro && k === 1) for (const f of [.24, .74]) { panel(W * f, y + 2.05, .05, 2.6, 1.8, 0xe9e7e1); panel(W * f, y + 2.0, .06, 2.2, 1.45, 0x6f655d) }
    }
    // Casetón de la escalera, retirado de la calle de Washington.
    if (!ochava && !caro) volumen(g, W * .38, W * .72, -2.6, -6.4, H, H + 2.7, 0xa8674f)
  }
  for (const [x0, x1, d] of vuelos) for (const y of plantas) tabique(g, detalle, x0, x1, y + .14, y + 1.2, d - .04, ladr, junta)
  if (detalle && !ochava) for (let k = 0; k < 10; k++) box(.3 + k * W / 10, H + .5, -.4 - (k % 2) * 3, .035, .9, .035, 0x6a4a3a)
  if (ochava) {
    // Portada entre columnas, con el rótulo del comercio y la valla DAKO.
    const m = W / 2
    if (!detalle) {
      for (const s of lados) round(m + s * 1.25, .1, 4.2, .12, .24, 0xd9cfc0, .24, 12)
      panel(m, 1.5, .02, 2.2, 2.9, humo); panel(m, 1.55, .03, 2.0, 2.6, 0xffffff, 'repuestos'); box(m, 3.55, .05, 2.2, 1.15, .1, 0xc3c6c8)
      for (const s of lados) panel(m + s * (W / 2 - .3), 2.5, .06, .62, 2.6, s < 0 ? 0x2f7fae : 0x4f9a3f)
      // Malla naranja de obra colgada de la tercera losa.
      g.quad([m - W * .3, 8.7, V + .06], [m + W * .34, 8.55, V + .1], [m + W * .3, 10.3, V + .04], [m - W * .33, 10.4, V + .04], 0xcf7a58)
      // Lona rasgada de AOC sobre las dos últimas plantas.
      g.quad([m - W * .36, 16.35, V + .1], [m + W * .37, 16.1, V + .14], [m + W * .33, 22.75, V + .06], [m - W * .34, 22.7, V + .06], 0xeceae6)
      panel(m, 19.75, V + .16, W * .54, 2.3, 0x2c3f7a); panel(m + W * .12, 20.35, V + .168, W * .3, .9, 0xb8344a); panel(m + W * .02, 20.2, V + .176, W * .3, .75, 0x7fc0d8)
      box(m, 5.2, V + .12, W + .7, 1.5, .16, 0x3a2f78); panel(m, 5.2, V + .205, W * .5, 1.3, 0x44388c)
    } else {
      label('COMERCIAL', m, 3.93, .11, 1.6, .2, 0x6a6d70); label('WASHINGTON', m, 3.55, .11, 2.05, .3, 0xf3f4f4); label('ELECTRODOMÉSTICOS', m, 3.2, .11, 2.0, .18, 0xf3f4f4)
      label('AOC', m, 21.75, V + .15, W * .6, .95, 0x2b2c30); label('3 AÑOS', m + W * .02, 20.28, V + .185, W * .27, .3, tiza); label('DE GARANTÍA', m + W * .02, 19.98, V + .185, W * .27, .16, tiza)
      label('EL ESPECIALISTA EN', m, 18.0, V + .16, W * .6, .24, 0x2f3033); label('LA DEFINICIÓN', m, 17.6, V + .16, W * .46, .24, 0x2f3033)
      label('DAKO', m - .1, 5.25, V + .22, 1.9, .6, tiza); label('ELECTRODOMÉSTICOS', m - .1, 5.72, V + .22, 1.4, .12, 0xd9d2ee)
      for (const s of lados) { g.ring(m + s * (W / 2 - .15), 5.35, V + .21, .3, .3, .03, tiza, 16); label('DAKO', m + s * (W / 2 - .15), 5.35, V + .215, .42, .14, tiza) }
      label('INDURAMA', m - W / 2 + .3, 2.5, .08, 2.0, .26, tiza, 0, Math.PI / 2.6); label('HACEB', m + W / 2 - .3, 2.5, .08, 1.6, .3, 0x1f3f2a, 0, Math.PI / 2.6)
      for (const s of lados) panel(m + s * 1.02, 1.55, .05, .06, 2.7, 0x3a3634)
    }
    return
  }
  const lista = caro ? [[69.6, 1.15, 'espiga'], [71.45, 1.35, 'tienda'], [73.6, 2.0, 'tienda'], [76.05, 1.75, 'cortina']].map(([s, ...r]) => [S(s), ...r])
    : [[.2, 1.9, 'cortina'], [.45, 1.8, 'tienda'], [.72, 1.9, 'tienda']].map(([f, ...r]) => [f * W, ...r])
  for (const [x, b, tipo] of lista) {
    if (!detalle) for (const s of lados) box(x + s * (b / 2 + .2), 2.1, .06, .32, 4.2, .12, 0xefede6)
    if (!detalle && tipo !== 'espiga') { panel(x, 3.52, .02, b, .74, 0x5a5f62, 'cristal'); panel(x, 3.05, .024, b, .22, 0x7a4038) }
  }
  huecos(g, detalle, lista.map(([x, b, tipo]) => tipo === 'espiga' ? ['espiga', x, b, 2.75, 0x8a4f34, .1, { mont: .35 }] : tipo === 'tienda' ? ['tienda', x, b, 2.6, 0x6a3a38, .1, { tile: 'repuestos' }] : ['cortina', x, b, 2.7, 0xb9bcbe, .1]))
  if (detalle) tiras(g, W * .5, W * .96, 2.85, [0xb5343c, 0xeceae4, 0xb5343c, 0x4f86b8], .5)
}

// Edificio de cristal azulado y pilares crema de la cuesta de Washington.
function cristalWashBor(g, detalle) {
  const { W, H, box } = g, crema = 0xd9cdb0
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, 3.4, 0xcdbf9f); volumen(g, 0, W, .55, -9, 3.4, H, crema)
    for (const y of [3.45, 6.6, 9.75, H]) box(W / 2, y, .35, W, .3, .9, 0xe4dbc4)
  }
  for (const y of [3.75, 6.9, 10.05]) { vidriera(g, detalle, W * .3, W - .35, y, y + 2.7, .57, 0x31444c, { n: 5, tile: 'cristal', tono: 0x6fa0a8, alto: .4 }); vidriera(g, detalle, .45, W * .24, y + .7, y + 2.3, .57, 0x6a5a48, { n: 2, alto: .7 }) }
  huecos(g, detalle, [['cortina', W * .26, W * .34, 2.7, 0xc9b98a, .1], ['cortina', W * .66, W * .3, 2.95, 0xa9adb0, .1], ['puerta', W * .91, .95, 3.15, 0x5a4a3a, .1, { hojas: 1, vidrio: .5, cuart: 2 }]])
}

// Edificio Consul, en la esquina de Camacho: bajo verde menta con fajas
// oscuras, esquina curva acristalada y cuerpos rojizos volados.
function consulBor(g, detalle) {
  const { W, H, p, box, panel, label } = g, menta = 0x9fdcb2, fresa = 0xd55842, marino = 0x26356b, faja = 0x3f6a6c, naranja = 0xc8562c
  const toldete = (q, x0, x1, y, n) => {
    if (!detalle) { q.quad([x0, y, .85], [x1, y, .85], [x1, y + .62, .03], [x0, y + .62, .03], marino); q.box((x0 + x1) / 2, y - .1, .84, x1 - x0, .26, .04, marino); for (const a of [x0, x1]) q.quad([a, y - .2, .03], [a, y - .2, .85], [a, y, .85], [a, y + .62, .03], tinte(marino, .8)) }
    else for (let k = 0; k < n; k++) q.label('CONSUL', x0 + (x1 - x0) * (k + .5) / n, y + .02, .875, (x1 - x0) / n * .8, .26, tiza)
  }
  if (p.cara === 'ochava') {
    // Cuerda de la esquina curva: cinco paños que abomban hacia el cruce.
    const n = 5, R = .95, P = (k) => { const t = Math.PI * k / n; return [W / 2 - (W / 2) * Math.cos(t * .72 + Math.PI * .14) / Math.cos(Math.PI * .14), R * (Math.sin(t * .72 + Math.PI * .14) - Math.sin(Math.PI * .14)) / (1 - Math.sin(Math.PI * .14))] }
    if (!detalle) volumen(g, 0, W, 0, -3, 0, H, menta)
    for (let k = 0; k < n; k++) {
      const [a, d] = P(k), [b, e] = P(k + 1), alto = g.plano(a, d + .35, b, e + .35), x = alto.W / 2
      if (!detalle) {
        alto.panel(x, H / 2 + 2.4, 0, alto.W + .02, H - 4.8, menta)
        alto.panel(x, 4.85, .02, alto.W + .02, 1.3, k < 3 ? marino : 0xeceef0)
        for (const [y0, y1] of [[5.75, 8.7], [9.4, 12.1]]) { alto.panel(x, (y0 + y1) / 2, .02, alto.W, y1 - y0, 0x7fb3c4, 'espejo') }
        g.quad([a, 4.2, d + .35], [W / 2, 4.2, -1], [W / 2, 4.2, -1], [b, 4.2, e + .35], 0x8cc8a0); g.quad([b, H, e + .5], [W / 2, H, -2], [W / 2, H, -2], [a, H, d + .5], 0xa8a69c)
        alto.box(x, 9.05, .1, alto.W + .1, .6, .24, menta); alto.box(x, H - .3, .16, alto.W + .1, .6, .4, menta)
      } else { for (const f of [0, .5]) alto.panel(alto.W * f, 7.2, .04, .035, 2.9, 0x4a6a74); for (const f of [0, .5]) alto.panel(alto.W * f, 10.7, .04, .035, 2.7, 0x4a6a74) }
      if (detalle && k === 1) alto.label('CONSUL', alto.W * .7, 4.95, .05, 1.5, .5, tiza)
      if (detalle && k === 3) { alto.ring(x, 4.98, .04, 0, 0, .34, 0x3f4c66, 18); alto.label('WHIRLPOOL', x, 4.98, .06, .7, .17, tiza); alto.label('SIENTE LA DIFERENCIA', x, 4.45, .04, 1.0, .1, 0x5a6478) }
    }
    if (!detalle) { panel(W / 2, 3.7, .03, W * .5, .85, 0x8fc0d4, 'espejo'); for (let y = .55; y < 4.1; y += .52) for (const s of lados) panel(W / 2 + s * W * .39, y, .014, W * .2, .05, faja) }
    huecos(g, detalle, [['tienda', W / 2, W * .5, 2.6, 0x3a4a4a, .1, { tile: 'repuestos' }]]); toldete(g, W * .2, W * .8, 2.85, 3)
    return
  }
  const izq = p.cara === 'camacho', V = .8
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, 4.4, menta); volumen(g, 0, W, 0, -9, 4.4, H, menta)
    // Dos cuerpos volados de distinta anchura.
    for (const [f0, f1, e] of [[.04, .5, V], [.56, .97, V * .8]]) {
      volumen(g, W * f0, W * f1, e, 0, 4.45, H - .3, fresa)
      for (const y of [5.15, 8.15, 11.15]) panel(W * (f0 + f1) / 2, y, e + .012, W * (f1 - f0), .26, menta)
    }
    for (let y = .55; y < 4.2; y += .52) panel(W / 2, y, .012, W, .05, faja)
    box(W / 2, H + .05, -4, W + .1, .18, 9.6, 0xa8a69c)
  }
  for (const [f0, f1, e] of [[.04, .5, V], [.56, .97, V * .8]]) for (const y of [5.7, 8.7, 11.3]) if (y < H - 1.9) vidriera(g, detalle, W * (f0 + .06), W * (f1 - .06), y, y + 1.75, e + .015, 0x3f6a5a, { n: 3, tile: 'cristal', tono: 0x7fb8bc, alto: .3 })
  if (!detalle) for (const f of [.27, .74]) panel(W * f, 3.75, .02, W * .3, .75, 0x6f9fa8, 'cristal')
  huecos(g, detalle, [['cortina', W * .27, W * .32, 3.05, naranja, .1], ['cortina', W * .74, W * .28, 3.05, naranja, .1], ['puerta', W * .52, .9, 2.4, 0x2f3a3a, .1, { hojas: 1 }]])
  toldete(g, W * (izq ? .56 : .08), W * (izq ? .92 : .46), 3.12, 3)
}

export const fachadasMercadoBordes = {
  esquinaAleroBor, miradoresBor, huariBor, arabeBor, octogonosBor, recreoRojoBor, azulejoBor, esquinaBlancaBor,
  solarTapiaBor, edificioOruroBor, sillarMonikaBor, pardaBor, almenasBor, cristalCaroBor, solarLonasBor,
  geometricaBor, garajeRojoBor, pilastrasRosadasBor, ladrilloCaroBor, cristalWashBor, consulBor, ochavaOcreBor,
}
