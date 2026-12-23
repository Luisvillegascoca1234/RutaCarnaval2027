import { estirado } from './alzadoEstirado'
import { banderaBolivia, hoja, medioPunto, vano as hueco } from './piezasBolivarEste'
import { roturas, zocalo } from './mierPetotPiezas'
import { rejas } from './edificiosPagador'
import {
  balconada, blanco, caja, calamina, casaCochaM, colgante, comercio, fabrica, hormigon, lados, laja,
  letrero, lona, medianera, persiana, regla, tijera, tinte,
} from './piezasCochabambaMercado'

// Fachadas singulares de Cochabamba (Camacho–Montes), Presidente Montes
// (Caro–Cochabamba) y Caro (Washington–Montes). Panorámicas de agosto de
// 2015 rectificadas en el plano de cada acera (ver fuentes-centro.md). Las
// abscisas son las medidas sobre la acera, de izquierda a derecha mirando
// desde la calle; X las pasa a los metros del alzado.

// Fondo liso de la fachada cuando el volumen lleva medianeras de ladrillo.
const muro = (g, c, y0 = 0, y1 = g.H) => g.panel(g.W / 2, (y0 + y1) / 2, .002, g.W, y1 - y0, c)
const lienzo = (g, a0, a1, y0, y1, c, d = .008) => g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c)

// =====================================================================
// Cochabamba, acera sur, Washington–Camacho
// =====================================================================
// Tienda SONY: laja de piedra, carpintería naranja y, en la mitad este, un
// cuerpo volado con la ventana triangular de marco rosado.
function sonyCochaM(g, detalle) {
  const { W, H, quad, line, panel, box, label } = g, X = regla(g, 1.3, 10.25)
  const naranja = 0xc8512e, rosado = 0xc08a7c, M = X(5.25)
  // Machones de laja entre los vanos y franja entre las ventanas altas.
  for (const [a, b, y0, y1] of [[1.3, 2, 0, 5.75], [4.15, 5, 0, 5.75], [6.2, 6.65, 0, 5.1], [9.6, 10.25, 0, 5.1], [5.35, 5.65, 6.3, 7.9], [6.45, 7.15, 6.3, 7.9], [8.05, 8.7, 6.3, 7.9], [9.6, 10.25, 6.3, 7.9]])
    laja(g, detalle, X(a), X(b), y0, y1, .02)
  laja(g, detalle, 0, M, 6.5, 10.75, .556, .5)
  if (!detalle) {
    lienzo(g, 0, M, 0, 5.75, 0xb0a48c, .01)
    lienzo(g, M, W, 0, 5.05, 0xb0a48c, .01)
    lienzo(g, M, W, 5.05, H, blanco)
    box((M + W) / 2, H + .04, .02, W - M + .1, .12, .3, 0x77706a)
    // Cuerpo volado: sube por encima del resto de la casa.
    caja(g, 0, M, H, 10.8, -5, 0, 0xb59a74)
    caja(g, 0, M, 5.75, 10.8, 0, .55, 0xb59a74)
    lienzo(g, 0, M, 5.75, 6.5, blanco, .56)
    quad([X(1.65), 6.5, .566], [X(4.3), 6.5, .566], [X(3), 8.85, .566], [X(3), 8.85, .566], 0x4b463d)
    for (const [a, b] of [[2.25, 4.2], [5.1, 6.25], [6.7, 9.5]]) lienzo(g, X(a) - .08, X(b) + .08, 2.75, 3.6, blanco, .016)
    quad([X(1.3), 3.3, .05], [X(4.8), 3.3, .05], [X(4.8), 2.75, .58], [X(1.3), 2.75, .58], 0x8d918f)
  } else {
    for (const [a, y, b, z] of [[1.65, 6.5, 3, 8.9], [4.3, 6.5, 3, 8.9]]) line(X(a), y, X(b), z, .6, .17, rosado)
    panel(X(2.98), 6.5, .6, X(4.45) - X(1.5), .16, rosado)
    for (let k = -4; k <= 4; k++) { const a = X(3) + k * .27, y1 = 8.85 - Math.abs(k) * .48; if (y1 > 6.6) panel(a, (6.5 + y1) / 2, .575, .03, y1 - 6.5, 0x7a7266) }
    // Rótulo sobre la lona de la derecha.
    label('SONY', X(8.4), 2.62, .5, 2.2, .3, 0xf4f3ee)
    label('MAKE.BELIEVE', X(8.4), 2.32, .59, 1.7, .13, 0xe6e4dc)
    label('SONY', X(2.6), 2.98, .4, 1.1, .16, 0xe6e4dc)
  }
  hueco(g, detalle, X(4.45), X(5.05), 7.2, 8.75, 0x7c6c60, { d: .58, hojas: 1 })
  for (const [a, b] of [[5.7, 6.4], [7.2, 8], [8.75, 9.55]]) hueco(g, detalle, X(a), X(b), 6.45, 7.75, 0x57595a, { hojas: 2 })
  hueco(g, detalle, X(2.25), X(4.2), 3.8, 5.05, naranja, { hojas: 4 })
  hueco(g, detalle, X(5.1), X(6.25), 3.7, 4.95, naranja, { hojas: 2, tile: 'visillo' })
  hueco(g, detalle, X(6.7), X(9.5), 3.6, 4.9, naranja, { hojas: 6 })
  comercio(g, detalle, X(2), X(3.9), .08, 2.5, 'celulares')
  hoja(g, detalle, X(5), X(6.1), 2.2, naranja, { hojas: 2, marco: 0x8c3a22 })
  comercio(g, detalle, X(6.9), X(9.8), .08, 2.45, 'celulares')
  lona(g, detalle, X(1.3), X(4.8), 3.3, 2.75, .58, 0x8d918f, { ondas: 0x3f7fc0, cFaldon: blanco, faldon: .3 })
  lona(g, detalle, X(6.45), W - .05, 2.85, 2.2, .58, 0x8d918f, { ondas: 0x3f7fc0, cFaldon: blanco, faldon: .4 })
}

// Edificio de ladrillo de dos plantas a medio terminar: pilares y vigas de
// hormigón, ventanales oscuros y losa volada con nervios a la vista.
function obraLadrilloCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 10.25, 23.3)
  const pilares = [10.4, 13.6, 16.85, 19.7, 23.1]
  if (!detalle) {
    fabrica(g, 0, W, 0, H)
    for (const s of pilares) caja(g, X(s) - .15, X(s) + .15, 0, H, 0, .06, 0xa89d8c)
    box(W / 2, 3.35, .04, W, .3, .1, 0xa89d8c)
    box(W / 2, H - .1, .45, W, .16, 1.1, 0xc9c0ac)
    box(W / 2, H - .32, .06, W, .28, .14, 0xa89d8c)
  } else {
    for (let a = .3; a < W; a += .62) box(a, H - .27, .5, .3, .2, .9, 0x9c7f5e)
    panel(W / 2, H - .1, 1.01, W, .05, 0x8a8172)
  }
  for (const [a, b] of [[10.6, 13], [14.4, 16.6], [17.05, 19.15], [20.1, 22.4]]) hueco(g, detalle, X(a), X(b), 4.35, 6.4, 0x59534c, { tile: 'cristal', hojas: 4 })
  // Bajos: rejas de barrotes negros y locales abiertos.
  for (const [a, b, y1] of [[10.9, 12.75, 2.9], [14, 15.9, 3]]) {
    comercio(g, detalle, X(a), X(b), .08, y1, 'cortinaMetal')
    if (detalle) rejas(g, (X(a) + X(b)) / 2, .08 + y1 / 2, .09, X(b) - X(a), y1, 0x1f1f20)
  }
  comercio(g, detalle, X(16.95), X(18.9), .08, 2.55, 'celulares')
  comercio(g, detalle, X(19.6), X(21.5), .08, 2.9, 'afiches')
  if (!detalle) {
    lienzo(g, X(18.95), X(19.05), .08, 3.0, blanco, .07)
    g.quad([X(10.7), 3.3, .55], [X(12.95), 3.3, .55], [X(12.95), 3.6, .05], [X(10.7), 3.6, .05], 0xb9b3a4)
  }
  letrero(g, detalle, X(13.75), X(16.65), 3.05, 4.25, 0x2f6f9c, [['SONY', .2, blanco, .38, -.95], ['GAME STOP', .22, blanco, -.02], ['PS3', .22, 0xd7e6ef, -.36, .6]], .12)
}

// Torre de miradores: antepechos blancos sobre franjas granates de grano
// grueso y, en el centro, un prisma de vidrio que sube toda la fachada.
function miradoresCochaM(g, detalle) {
  const { W, H, quad, panel, box, line } = g, X = regla(g, 45.7, 53.3)
  const granate = 0x8e4655, base = 3.7, piso = 2.85, ladrilloBajo = 0x8a6a52
  const cuerpos = [[0, X(48.5), .6], [X(51), W, .6]]
  const facetas = [[X(48.5), .05], [X(49.05), .42], [X(50.35), .42], [X(51), .05]]
  if (!detalle) {
    muro(g, blanco)
    lienzo(g, 0, W, 0, base, ladrilloBajo, .01)
    for (const s of [46, 48.15, 50.5, 53]) lienzo(g, X(s) - .18, X(s) + .18, 0, base, 0xa87a58, .02)
    box(W / 2, base - .06, .2, W, .14, .5, 0xb0553f)
    for (const [a0, a1, d] of cuerpos) {
      for (let i = 0; i < 4; i++) {
        const y = base + piso * i
        caja(g, a0, a1, y, y + .58, 0, d, granate)
        caja(g, a0, a1, y + .58, y + 1.34, 0, d - .02, blanco)
        caja(g, a0 - .02, a1 + .02, y + 1.34, y + 1.46, 0, d + .1, blanco)
        lienzo(g, a0, a1, y + 1.28, y + 1.34, granate, d + .11)
        caja(g, a0, a1, y + 1.46, y + piso, 0, d - .12, 0x2d3236)
        panel((a0 + a1) / 2, y + 2.15, d - .11, a1 - a0 - .5, 1.28, 0xd8d2ca, i % 2 ? 'cristal' : 'cortina')
        for (const a of [a0 + .11, a1 - .11]) caja(g, a - .11, a + .11, y + 1.46, y + piso, 0, d - .02, blanco)
      }
      caja(g, a0, a1, base + piso * 4, H + .25, 0, d, granate)
      caja(g, a0 - .02, a1 + .02, H + .25, H + .42, -.3, d + .08, blanco)
    }
    const tonos = [0x5f7688, 0x7189a0, 0x56697a]
    facetas.slice(0, -1).forEach(([a, d], i) => {
      const [b, e] = facetas[i + 1]
      quad([a, base + .1, d], [b, base + .1, e], [b, H - .4, e], [a, H - .4, d], tonos[i])
    })
    panel((facetas[1][0] + facetas[2][0]) / 2, (base + H) / 2, .425, facetas[2][0] - facetas[1][0], H - base - .5, 0xb9cbd8, 'espejo')
    // Remate de tejado rojo sobre el patio trasero.
    quad([X(47), H + .1, -5], [W, H + .1, -5], [W, H + 1.7, -8], [X(47), H + 1.7, -8], 0xa13a34)
    quad([W, H + .1, -5], [W, H + .1, -8], [W, H + 1.7, -8], [W, H + 1.7, -8], 0xc4b9a2)
  } else {
    for (const [a0, a1, d] of cuerpos) for (let i = 0; i < 4; i++) {
      const y = base + piso * i + 2.15
      for (const t of [.12, .38, .64, .9]) panel(a0 + (a1 - a0) * t, y, d - .1, .05, 1.36, 0x24282b)
      panel((a0 + a1) / 2, y - .1, d - .098, (a1 - a0) * .5, .05, 0x24282b)
    }
    facetas.slice(0, -1).forEach(([a, d], i) => {
      const [b, e] = facetas[i + 1]
      for (let y = base + .95; y < H - .5; y += .93) quad([a, y, d + .012], [b, y, e + .012], [b, y + .045, e + .012], [a, y + .045, d + .012], 0x39454f)
      for (const t of [0, .5, 1]) { const q = a + (b - a) * t, f = d + (e - d) * t + .014; panel(q, (base + H) / 2, f, .05, H - base - .5, 0x39454f) }
    })
  }
  persiana(g, detalle, X(46.2), X(48), .35, 3.0, 0xb4b8b8)
  persiana(g, detalle, X(50.75), X(52.6), .35, 3.0, 0xb4b8b8)
  if (!detalle) {
    lienzo(g, X(48.32), X(50.3), .2, 3.6, 0x3b332b, .02)
    g.box(X(49.3), .1, .25, 2, .18, .5, 0xb8b2a4)
  } else {
    tijera(g, true, X(48.35), X(50.3), .25, 2.8, 0xc7b07a, .06)
    for (const f of [.1, 1.2, 2.35]) panel(X(49.3), .4 + f, .08, 1.9, .08, 0xb59a5c)
  }
  letrero(g, detalle, X(48.4), X(49.4), 2.7, 3.36, 0xf1ece0, [['NUESTRA BODA', .11, 0xb8862c, .24], ['EVENTOS', .19, 0xc23a7a, .02], ['DECORACIÓN', .1, 0x3a4a8a, -.22]], .1)
  if (detalle) g.label('979', X(49.85), 2.92, .1, .4, .14, 0xe0cf9a)
}

// Casa de piedra de una planta: teja vieja con el borde de calamina, revoque
// gris y zócalo de bloques; portón de chapa ondulada.
function casaPiedraCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { W, H, quad } = g
  if (!detalle) quad([0, H - .2, .72], [W, H - .2, .72], [W, H + .12, .3], [0, H + .12, .3], 0xa7a79f)
  else for (let a = .08; a < W; a += .19) quad([a, H - .19, .728], [a + .07, H - .19, .728], [a + .07, H + .13, .305], [a, H + .13, .305], 0x7f8079)
}

// Casa roja de la esquina de Camacho: vanos entre pilastras verdes
// estriadas, uno con frontón, y ménsulas del mismo verde bajo el alero.
const verdeCam = 0x74c27a
function rojaCamachoCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { W, H, box, quad, panel } = g, X = regla(g, 62.4, 73.6)
  for (const [a, b, fronton] of [[64.65, 66.35, true], [69.5, 71.4]]) {
    const x = (X(a) + X(b)) / 2, w = X(b) - X(a)
    if (!detalle) {
      for (const s of lados) box(x + s * (w / 2 - .14), 1.95, .07, .28, 2.5, .14, verdeCam)
      box(x, 3.18, .1, w + .16, .2, .2, verdeCam)
      box(x, .72, .1, w + .1, .14, .2, verdeCam)
      if (fronton) { quad([x - w * .5, 3.28, .15], [x + w * .5, 3.28, .15], [x, 3.68, .15], [x, 3.68, .15], verdeCam); quad([x - w * .32, 3.31, .16], [x + w * .32, 3.31, .16], [x, 3.55, .16], [x, 3.55, .16], 0xc96552) }
    } else for (const s of lados) for (const k of [-.07, 0, .07]) panel(x + s * (w / 2 - .14) + k, 1.95, .146, .025, 2.2, tinte(verdeCam, .72))
  }
  if (!detalle) for (const s of [62.7, 67.9, 73.2]) { box(X(s), H - .28, .14, .16, .3, .26, verdeCam); box(X(s), H - .5, .08, .12, .2, .14, verdeCam) }
}

// Solar cercado con calamina; al fondo, el ladrillo de las casas vecinas.
function solarCochaM(g, detalle) {
  const { W, p, quad, panel } = g, F = 13
  if (!detalle) {
    quad([0, .02, 0], [W, .02, 0], [W, .02, -F], [0, .02, -F], 0x9d8f7a)
    panel(W / 2, 1.5, -F, W, 3, 0xa8977c)
    panel(W * .3, 1.9, -F + .02, W * .3, 3.8, 0x4d6f80)
    panel(W * .72, 1.6, -F + .02, W * .34, 3.2, 0x8c5a45)
  }
  // Medianeras de los vecinos: [alto, revoque] o solo ladrillo.
  for (const [a, m] of [[.02, p.izq], [W - .02, p.der]]) if (m) medianera(g, detalle, a, 0, -F, 0, m[0], { liso: m[1] })
  for (const [f0, f1, alto, c, d, base] of p.vallas || []) calamina(g, detalle, f0 * W, f1 * W, alto, c, d, base)
  for (const [f0, f1, y0, y1, fondo, lineas, d] of p.letreros || []) letrero(g, detalle, f0 * W, f1 * W, y0, y1, fondo, lineas, d)
  if (detalle) for (const [f0, f1, y0, y1, c] of p.carteles || []) panel((f0 + f1) * W / 2, (y0 + y1) / 2, .085, (f1 - f0) * W, y1 - y0, c, 'afiches')
}

// =====================================================================
// Cochabamba, acera norte, Camacho–Washington
// =====================================================================
// Edificio de cuatro plantas en crema y ocre: fajas verticales ocres que
// cruzan los ventanales, con el cuerpo oeste volado sobre la acera.
function ocreAltoCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 2.6, 12.4)
  const crema = 0xd9c7a0, ocre = 0xcb8f3c, sale = .6, M = X(8.3)
  if (!detalle) {
    muro(g, crema)
    caja(g, 0, M, 3.05, H - .35, 0, sale, crema)
    for (const [a, b, d] of [[2.6, 3.45, sale], [5.3, 5.8, sale], [7.75, 8.3, sale], [8.3, 9.05, 0], [10.2, 10.65, 0], [11.7, 12.4, 0]]) lienzo(g, X(a), X(b), 3.05, d ? H - .35 : H, ocre, d + .006)
    caja(g, M - .01, M + .01, 3.05, H - .35, 0, sale, ocre)
    g.mosaico(W / 2, 1.53, .008, W, 3.05, 0xd9cfba, 'azulejos', 3.4, 3.4)
    box(W / 2, 3.08, .1, W, .1, .2, 0xb9a886)
    box((M + W) / 2, H + .02, .02, W - M, .12, .3, 0xb98a48)
  } else {
    // Revoque caído en el canto del cuerpo volado.
    roturas(g, X(6.4), X(7.7), 7.2, 8.2, 3, 0x9b917c, sale + .02)
  }
  for (let i = 0; i < 3; i++) {
    const y = 5.05 + i * 2.95
    hueco(g, detalle, X(3.95), X(7.55), y, y + 1.7, 0x4a3a30, { d: sale + .012, hojas: 6, tile: i === 1 ? 'cortina' : 'cristal' })
    hueco(g, detalle, X(9.3), X(11.5), y - .35, y + 1.05, 0x4a3a30, { hojas: 4, tile: 'cristal' })
    if (!detalle) { box(X(5.75), y - .1, sale + .1, X(7.7) - X(3.8), .1, .2, 0xe2d6b6); box(X(10.4), y - .45, .1, X(11.6) - X(9.2), .1, .2, 0xe2d6b6) }
  }
  comercio(g, detalle, X(3.5), X(5.6), .08, 2.55, 'gastronomia')
  if (!detalle) {
    panel(X(4.55), 2.78, .03, X(5.6) - X(3.5), .4, 0xb5b4ac, 'cortinaMetal')
    lienzo(g, X(5.05), X(5.6), .25, 2, 0xd98a45, .05)
  }
  persiana(g, detalle, X(6.9), X(8.15), .4, 3, 0xbdb9ae)
  hoja(g, detalle, X(8.35), X(8.95), 2.9, 0x4d342a)
  persiana(g, detalle, X(9.7), X(11.75), .4, 3.05, 0xc4c2ba)
}

// Casa esmeralda «Moda Unica»: carpintería y portones amarillos, banda de
// ladrillo entre plantas y mirador blanco acristalado sobre el garaje.
const amarillo = 0xe8c22a
function modaUnicaCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { panel, box, line, ring } = g, X = regla(g, 54.1, 67)
  if (!detalle) {
    fabrica(g, 0, g.W, 2.95, 4.1, 0xe0d0c0, .012)
    caja(g, X(58.5), X(62.4), 3.1, 4.5, 0, .5, 0x84563f)
    fabrica(g, X(58.5), X(62.4), 3.25, 4.5, 0xe0d0c0, .506)
    caja(g, X(58.4), X(62.5), 3.0, 3.22, 0, .55, blanco)
    for (const [a, b] of [[54.9, 56.25], [56.9, 58.3], [62.7, 64.25], [64.8, 66.25]]) {
      const x = (X(a) + X(b)) / 2, w = X(b) - X(a)
      for (const s of lados) panel(x + s * (w / 2 + .07), 4.9, .02, .14, 1.6, blanco)
      panel(x, 5.75, .02, w + .28, .16, blanco)
    }
  } else {
    // Banderines sobre la puerta oeste y volutas de las rejas.
    line(X(55.3), 2.95, X(58), 2.75, .1, .02, 0x3a3a3a)
    for (let k = 0; k < 7; k++) panel(X(55.45) + k * .33, 2.78 - k * .015, .11, .2, .24, k % 2 ? 0xc0343c : blanco)
    for (const s of [57.75, 63.75]) for (const q of [-.28, .28]) for (const h of [1.78, 2.35]) ring(X(s) + q, h, .19, .14, .2, .02, 0xe6e4da, 10)
  }
}

// Esquina ocre de Washington: friso y cornisa blancos, vanos con jambas de
// piedra y una pilastra estriada en el ángulo.
function esquinaOcreCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { W, H, box, panel, mosaico } = g, X = regla(g, 67.1, 80.7)
  if (!detalle) {
    for (const [a, b, y0, y1] of [[68.55, 69.75, .1, 3.35], [74.4, 75.55, 1.45, 3.5]]) {
      const x = (X(a) + X(b)) / 2, w = X(b) - X(a)
      for (const s of lados) mosaico(x + s * (w / 2 + .16), (y0 + y1) / 2 + .1, .03, .32, y1 - y0 + .2, 0xb8a78e, 'piedra', 1.4, 1.4)
      mosaico(x, y1 + .22, .032, w + .64, .4, 0xb8a78e, 'piedra', 1.4, 1.4)
    }
    box(X(79.95), 2.6, .1, .55, 4.4, .2, 0xe4ddca)
    box(X(79.95), 4.75, .13, .75, .22, .3, 0xe4ddca)
    box(X(79.95), .65, .13, .7, 1.1, .28, 0x9d8f7a)
    box(W / 2, H - .16, .28, W, .1, .5, 0x7a7266)
  } else {
    for (const k of [-.18, -.06, .06, .18]) panel(X(79.95) + k, 2.9, .205, .035, 3.2, 0xb9b09a)
    for (let a = 1; a < W; a += 2.35) panel(a, 5.02, .12, .16, .12, 0xb58a4e)
  }
}

// =====================================================================
// Cochabamba, acera norte, Washington–Montes
// =====================================================================
// Esquina de «punto Entel»: casa parda de dos plantas; el paño encalado del
// rincón lleva la onda azul de la publicidad pintada.
function entelCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { quad } = g, X = regla(g, 8.25, 23.05), a0 = X(9.75), a1 = X(12.95), n = 8
  if (detalle) return
  const onda = (y0, y1, amp) => (i) => y0 + (y1 - y0) * i / n + amp * Math.sin((i / n) * Math.PI * 1.4)
  const abajo = onda(1.35, 2.35, -.35), alto = onda(4.25, 4.7, .12)
  for (let i = 0; i < n; i++) {
    const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n
    quad([a, .25, .013], [b, .25, .013], [b, abajo(i + 1), .013], [a, abajo(i), .013], 0x2f4690)
    if (i < 5) quad([a, alto(i) - .55 + i * .13, .013], [b, alto(i + 1) - .42 + i * .13, .013], [b, 4.72, .013], [a, 4.72, .013], 0x4fa3cc)
  }
}

// «Kenny's House & Office»: pilastras blancas y salmón, cornisas de listeles
// pardos y crema y dos frontones triangulares volados sobre los accesos.
function kennysCochaM(g, detalle) {
  const { W, H, box, panel, quad, band } = g, X = regla(g, 23.05, 31.05)
  const salmon = 0xc98a6a, pardo = 0x9c6a50, negro = 0x2b2726, claro = 0xf0ebe0
  const pil = [23.25, 25.75, 28.5, 30.85]
  if (!detalle) {
    muro(g, claro)
    // Planta baja: pilastras salmón con basas y anillos negros.
    for (const s of [...pil, 29.15]) {
      box(X(s), 1.55, .1, .42, 3.1, .2, salmon)
      for (const y of [.35, 1.15, 2.95]) box(X(s), y, .11, .44, y < .5 ? .5 : .22, .22, negro)
    }
    lienzo(g, 0, W, 3.0, 3.3, negro, .012)
    lienzo(g, 0, W, 3.3, 3.42, salmon, .014)
    for (const [y, h, d, c] of [[4.5, .14, .16, pardo], [4.66, .18, .24, claro], [4.84, .1, .14, pardo]]) band(y, h, d, c)
    // Primera planta: ventanales altos entre pilastras blancas.
    for (const s of [23.35, 25.05, 26.8, 28.5, 30.75]) box(X(s), 6.15, .12, .34, 2.6, .24, claro)
    // Segunda planta volada y ático retranqueado.
    caja(g, 0, W, 7.7, 11.6, 0, .85, claro)
    for (const [y, h, s, c] of [[7.95, .2, .94, pardo], [8.17, .16, 1.0, claro], [8.34, .1, .92, pardo], [10.95, .16, .94, pardo], [11.16, .24, 1.04, claro], [11.42, .12, .96, pardo], [11.6, .16, 1.08, claro]]) band(y, h, s, c)
    for (const s of [23.4, 25.1, 26.95, 28.8, 30.7]) box(X(s), 9.6, .9, .4, 2.5, .14, 0xe8ddcc)
    // Frontoncillos de la coronación.
    for (const s of [25.1, 28.8]) { quad([X(s) - 1.25, 11.65, .98], [X(s) + 1.25, 11.65, .98], [X(s), 12.6, .98], [X(s), 12.6, .98], pardo); quad([X(s) - .95, 11.7, .99], [X(s) + .95, 11.7, .99], [X(s), 12.4, .99], [X(s), 12.4, .99], claro) }
    caja(g, X(24), X(30), H - .1, H + 2.4, -3.6, -1.2, 0x5c7f8a)
    caja(g, X(23.9), X(30.1), H + 2.4, H + 2.55, -3.7, -1.0, 0xc9cfcf)
    // Frontones de los accesos: dos faldones blancos gruesos en V invertida.
    for (const [a, b] of [[24.2, 26.35], [28.6, 30.65]]) {
      const l = X(a), r = X(b), m = (l + r) / 2
      quad([l, 3.35, .06], [r, 3.35, .06], [m, 4.7, .06], [m, 4.7, .06], negro)
      for (const [x, s] of [[l, 1], [r, -1]]) {
        const u = [x, 3.3], v = [m, 4.85], w = [m, 4.5], q = [x + s * .28, 3.3]
        quad([...u, .95], [...q, .95], [...w, .95], [...v, .95], blanco)
        quad([...u, 0], [...u, .95], [...v, .95], [...v, 0], 0xdedbd2)
        quad([...q, 0], [...q, .95], [...w, .95], [...w, 0], 0xb9b5aa)
      }
    }
  } else {
    for (const [a, b] of [[24.2, 26.35], [28.6, 30.65]]) {
      const l = X(a), r = X(b), m = (l + r) / 2
      for (let k = -3; k <= 3; k++) { const h = 1.25 - Math.abs(k) * .38; if (h > .15) panel(m + k * .24, 3.35 + h / 2, .08, .035, h, 0x8a857c) }
      panel(m, 3.75, .085, .95, .03, 0x8a857c)
      g.ring(m, 4.02, .97, .05, .05, .03, 0x6a655c, 8)
    }
    for (const s of [24.1, 26, 27.7, 29.5]) box(X(s), 7.55, .5, .1, .16, .1, 0x3a3835)
  }
  for (const [a, b] of [[23.6, 24.8], [25.3, 26.55], [27.05, 28.25], [28.8, 30.5]]) hueco(g, detalle, X(a), X(b), 5, 7.35, 0x3a3c3e, { tile: 'cortina', hojas: 2 })
  for (const [a, b] of [[23.65, 24.9], [25.35, 26.7], [27.2, 28.55], [29.05, 30.45]]) hueco(g, detalle, X(a), X(b), 8.6, 10.7, 0x3a3c3e, { tile: 'cristal', hojas: 2, d: .87 })
  for (const [a, b] of [[23.5, 24.1], [26.9, 28.3]]) {
    if (!detalle) lienzo(g, X(a), X(b), 3.5, 4.35, 0x24211f, .012)
    else rejas(g, (X(a) + X(b)) / 2, 3.92, .05, X(b) - X(a), .85, 0x6a655c)
  }
  comercio(g, detalle, X(23.85), X(25.5), .1, 2.85, 'oficina', 0x8a8d8f)
  comercio(g, detalle, X(26.5), X(28.25), .1, 2.5, 'metal')
  hoja(g, detalle, X(29.4), X(30.65), 2.95, 0x2b2a2b, { hojas: 2, tile: 'metal' })
  tijera(g, detalle, X(29.4), X(30.65), .1, 2.9, 0x19191a, .08)
  colgante(g, detalle, X(26.2), 4.15, 5.5, .5, 2.95, 0x4f9fae, [['COMERCIAL J&A', .28, 0xb5262c, .44], ['TOYOTA JUKI SINGER', .14, 0xf4f3ee, -.12], ['VENTA DE MÁQUINAS Y ACCESORIOS', .15, 0xe9dd4a, -.45]])
  colgante(g, detalle, X(30.6), 4.4, 5.75, .8, 2.95, 0x8c2630, [["KENNY’S", .3, 0xf4f1e6, .4], ['HOUSE & OFFICE', .2, 0xf4f1e6, .04], ['IMPORTACIONES', .15, 0xe6d9c0, -.24], ['EL MUEBLE PERFECTO PARA SU HOGAR', .09, 0xe6d9c0, -.48]])
}

// «Edificio San Miguel»: seis plantas de miradores crema con frisos de
// rombos, vidrio cobrizo y columnas estriadas a los lados del cuerpo central.
function sanMiguelCochaM(g, detalle) {
  const { W, H, box, panel, quad, round, label, ring } = g, X = regla(g, 31.05, 37.5)
  const crema = 0xe0c795, cobre = 0xb98a7c, base = 3.7, piso = 2.85
  const alas = [[0, X(33.35)], [X(36.3), W]], cols = [33.62, 36.02]
  if (!detalle) {
    muro(g, crema)
    const vidrios = [0x6f6a88, 0x7a6f8c, 0x8a6a72, 0x64688a, 0x967062]
    for (let i = 0; i < 12; i++) for (let k = 0; k < 4; k++) {
      const b = (X(35.85) - X(33.8)) / 4, h = (H - base - .5) / 12
      panel(X(33.8) + (k + .5) * b, base + .1 + (i + .5) * h, .03, b, h, vidrios[(i * 3 + k * 2 + (i >> 2)) % 5])
    }
    for (const s of cols) {
      round(X(s), .05, base, .42, .17, 0xcdb48c, .16, 10)
      box(X(s), .2, .42, .44, .3, .36, 0xbfa57c)
      round(X(s), base, H - .6, .3, .15, 0xe6d2a4, .15, 10)
    }
    for (let i = 0; i < 6; i++) {
      const y = base + piso * i
      for (const [a0, a1] of alas) {
        caja(g, a0, a1, y, y + 1.0, 0, .62, crema)
        lienzo(g, a0 + .06, a1 - .06, y + .24, y + .66, 0xc7a07e, .626)
        caja(g, a0 - .03, a1 + .03, y + .74, y + .86, 0, .7, 0xeed9ab)
        caja(g, a0 - .05, a1 + .05, y + .96, y + 1.1, 0, .78, 0xeed9ab)
        caja(g, a0, a1, y + 1.1, y + piso, 0, .56, 0x4b3d3c)
        panel((a0 + a1) / 2, y + 1.94, .57, a1 - a0 - .06, 1.62, i % 2 ? cobre : 0xa9808a, 'cortina')
        caja(g, a0 - .03, a1 + .03, y + piso - .12, y + piso + .02, 0, .7, 0xeed9ab)
      }
      for (const s of cols) { box(X(s), y + .06, .3, .44, .2, .42, 0xe6d2a4); box(X(s), y + .9, .3, .38, .1, .38, 0xcdb48c) }
      box(X(34.82), y + .5, .05, X(35.85) - X(33.8), .5, .08, 0x9c5f4c)
    }
    for (const [a0, a1] of alas) caja(g, a0 - .05, a1 + .05, H - .1, H + .75, -.3, .7, crema)
    box(W / 2, H + .1, .1, W, .3, .5, crema)
    // Tejadillo a dos aguas sobre la entrada.
    const l = X(33.1), r = X(36.55), m = (l + r) / 2
    for (const x of [l, r]) quad([x, 4.25, 0], [x, 4.25, 1.35], [m, 6.15, 1.35], [m, 6.15, 0], 0xb9b3a0)
    for (const [x, s] of [[l, 1], [r, -1]]) quad([x, 4.25, 1.36], [x + s * .34, 4.25, 1.36], [m, 5.8, 1.36], [m, 6.15, 1.36], 0xe6dfc9)
    box(m, 4.2, .7, r - l, .14, 1.3, 0xb59a70)
  } else {
    for (let i = 0; i < 6; i++) {
      const y = base + piso * i
      for (const [a0, a1] of alas) {
        for (let k = 0, n = Math.max(2, Math.round((a1 - a0) / .42)); k < n; k++) ring(a0 + (k + .5) * (a1 - a0) / n, y + .45, .632, 0, 0, .15, k % 2 ? 0x9c5a4c : 0x8a7a70, 6)
        for (const t of [.02, .34, .66, .98]) panel(a0 + (a1 - a0) * t, y + 1.94, .578, .05, 1.62, 0x3a3130)
      }
    }
    for (let y = base + 1.4; y < H - .6; y += 1.42) panel(X(34.82), y, .04, X(35.85) - X(33.8), .05, 0x3a3130)
    for (const t of [.25, .5, .75]) panel(X(33.8) + (X(35.85) - X(33.8)) * t, (base + H) / 2, .042, .045, H - base - 1, 0x3a3130)
    for (const s of cols) for (const k of [-.08, 0, .08]) panel(X(s) + k, (base + H) / 2, .452, .02, H - base - 1, 0xc4ab78)
    label('EDIFICIO SAN MIGUEL', X(34.82), 4.2, 1.37, 2.6, .14, 0x5a3a2c)
  }
  // Bajos: zaguán acristalado y dos locales de informática.
  comercio(g, detalle, X(33.95), X(35.75), .1, 3.4, 'oficina', 0xcfc8b8)
  comercio(g, detalle, X(31.35), X(33.2), .1, 2.7, 'celulares', 0xb08a68)
  comercio(g, detalle, X(36.35), X(37.35), .1, 2.7, 'celulares', 0xb08a68)
  letrero(g, detalle, X(31.15), X(33.35), 2.95, 3.95, 0x5a2024, [['COMPUVEL', .26, 0xf4f1e6, .1], ['COMPUTADORAS DE ESCRITORIO', .12, 0xf4f1e6, -.14], ['PORTÁTILES Y ACCESORIOS', .12, 0xf4f1e6, -.34]], .5)
  letrero(g, detalle, X(31.15), X(33.35), 2.7, 2.95, 0xd8c43a, [['INTEL AMD HP SONY LG', .13, 0x2f3a5a]], .5)
  colgante(g, detalle, X(31.12), 2.85, 3.9, .6, 3.0, 0xa9c3cf, [['COMPUVEL', .34, 0x2f3f6a, .24], ['VENTA DE COMPUTADORAS', .13, 0x7a5a24, -.12], ['Y ACCESORIOS', .11, 0x7a5a24, -.33]])
  letrero(g, detalle, X(36.3), X(37.45), 2.95, 3.6, 0x26425f, [['SERLICOMP', .17, 0xf4f1e6]], .5)
}

// Casona crema de una sola planta alta: llagas horizontales, entablamento
// con dentículos y alero de un metro bajo un tejado muy viejo.
function casonaCremaCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 56.7, 70.7)
  casaCochaM(g, detalle)
  if (!detalle) {
    for (const [y, h, d, c] of [[6.35, .16, .12, 0xeadcb2], [6.75, .5, .07, 0xd8c794], [7.2, .24, .28, 0xeadcb2], [7.5, .3, .46, 0xe4d5a8]]) g.band(y, h, d, c)
    // Portadas de molduras blancas, altas como toda la planta.
    for (const [a, b, y1] of [[57.85, 59.95, 4.6], [63.25, 66.15, 5]]) {
      const x = (X(a) + X(b)) / 2, w = X(b) - X(a)
      for (const s of lados) { box(x + s * (w / 2 + .17), y1 / 2, .07, .34, y1, .14, 0xe9e4d6); box(x + s * (w / 2 + .09), y1 / 2, .1, .1, y1, .18, 0xd5cdb8) }
      box(x, y1 + .2, .09, w + .68, .4, .18, 0xe9e4d6)
      box(x, y1 + .44, .14, w + .84, .12, .3, 0xe9e4d6)
    }
  } else {
    for (let a = .12; a < W; a += .26) box(a, 7.02, .16, .13, .13, .16, 0xeadcb2)
    // Friso de publicidad celeste dentro del vano de la tienda.
    const m = (X(63.25) + X(66.15)) / 2, b = X(66.15) - X(63.25)
    panel(m, 4.55, .06, b * .92, .55, 0x3f8fc4); panel(m, 3.75, .06, b * .92, .4, 0x2f6fb0)
    for (let k = 0; k < 6; k++) { panel(m - b * .38 + k * b * .15, 4.55, .066, .2, .22, k % 2 ? 0xf0d040 : blanco); panel(m - b * .38 + k * b * .15, 3.75, .066, .16, .16, blanco) }
    panel(X(57.9) - .3, .6, .09, .1, .5, 0xb9b09a)
  }
}

// Torre crema de cinco plantas sobre los comercios: mirador corrido al oeste
// con antepechos de azulejo rosado y, al este, plano retranqueado.
function torreCremaCochaM(g, detalle) {
  const { W, H, box, panel, band } = g, X = regla(g, 70.7, 78.4)
  const crema = 0xd9bd8a, base = 3.3, piso = 2.72, M = X(75), sale = .8
  if (!detalle) {
    muro(g, crema)
    lienzo(g, 0, W, 0, base, 0xb5a488, .006)
    caja(g, 0, M, base, H, 0, sale, crema)
    for (let i = 0; i < 5; i++) {
      const y = base + piso * i
      lienzo(g, X(71.1), X(74.4), y + .42, y + .82, 0xd3b0a0, sale + .008)
      box(X(72.75), y + .92, sale + .06, X(74.6) - X(70.9), .1, .14, 0xe6cd9c)
      box(X(76.7), y + .72, .06, X(78.1) - X(75.05), .1, .14, 0xe6cd9c)
      // Dado volado junto al mirador, uno por planta.
      if (i) caja(g, M, X(75.95), y - .55, y + .45, 0, .55, tinte(crema, .95))
    }
    band(H, .16, .1, 0xe6cd9c)
    box(X(75.02), H / 2 + .8, sale + .1 - .1, .1, H - 2, .1, blanco)
  } else for (let i = 0; i < 5; i++) for (let k = 1; k < 8; k++) panel(X(71.1) + k * (X(74.4) - X(71.1)) / 8, base + piso * i + .62, sale + .012, .02, .4, 0xe9d6c8)
  for (let i = 0; i < 5; i++) {
    const y = base + piso * i
    hueco(g, detalle, X(71.1), X(74.4), y + 1.0, y + 2.45, 0x3f3a36, { d: sale + .012, hojas: 5, tile: i % 2 ? 'cristal' : 'cortina' })
    if (!i) hueco(g, detalle, X(75.15), X(75.7), y + .8, y + 2.2, 0x3f3a36, { hojas: 1, tile: 'cortina' })
    hueco(g, detalle, X(76), X(77.95), y + .8, y + 2.2, 0x3f3a36, { hojas: 4, tile: i % 2 ? 'cortina' : 'cristal' })
  }
  for (const [a, b] of [[72.2, 73.9], [76.2, 78]]) {
    comercio(g, detalle, X(a), X(b), .08, 2.6, 'celulares')
    if (!detalle) panel((X(a) + X(b)) / 2, 2.85, .03, X(b) - X(a), .5, 0xb9bbb8, 'cortinaMetal')
    else for (const q of [X(a) + .22, X(b) - .22]) tijera(g, true, q - .2, q + .2, .08, 2.6, 0x9aa0a0)
  }
  hoja(g, detalle, X(74.55), X(75.6), 2.5, 0x7a3f30, { hojas: 2, montante: .5 })
  colgante(g, detalle, X(77.9), 2.78, 3.93, .95, 2.9, 0xe6e3d2, [['COMPUTADORAS', .12, 0xb5342c, .26], ['COMEXAL BOLIVIA', .24, 0x27407e, .04], ['LG COMPAQ EPSON', .1, 0xb5342c, -.44]])
}

// ---------------------------------------------------------------------
// Edificio granate de la esquina: granito y ladrillo vidriado, entreplanta
// acristalada, prisma de vidrio azul en el ángulo y, hacia Cochabamba, un
// cuerpo blanco de tres nervios rojos. Montes repite granito y miradores.
// ---------------------------------------------------------------------
const granito = 0x5a2a28, vidriado = 0x7d3a30, rombo = 0x9c5f48, vuelta = 0xe0c48a
const bajosGranate = (g, detalle, persianas, montantes, ventanas) => {
  const { W, panel, box } = g
  if (!detalle) {
    lienzo(g, 0, W, 0, 7.3, granito, .008)
    for (const [a, b] of montantes) { lienzo(g, a, b, 3.5, 3.72, 0xbca88a, .02); panel((a + b) / 2, 3.9, .02, b - a, .34, 0x9aa8a4, 'cristal') }
  } else {
    // Juntas del aplacado.
    for (let y = .62; y < 7.2; y += .62) panel(W / 2, y, .012, W, .014, 0x3d1b1a)
    for (let a = .7; a < W; a += .92) panel(a, 3.6, .012, .014, 7.2, 0x3d1b1a)
  }
  for (const [a, b, c] of persianas) c === 'abierta' ? (comercio(g, detalle, a, b, .1, 2.7, 'oficina', 0xa8643f), !detalle && panel((a + b) / 2, 3.05, .04, b - a, .7, 0xa8643f, 'cortinaMetal')) : persiana(g, detalle, a, b, .1, 3.4, 0xa8643f)
  for (const [a, b, hojas] of ventanas) hueco(g, detalle, a, b, 4.4, 7, 0x2c2422, { hojas, tile: 'cortina' })
  if (!detalle) for (const [a, b] of ventanas) box((a + b) / 2, 5.75, .07, b - a, .05, .06, 0x2c2422)
}
// Plantas altas: bandas de ladrillo vidriado y ventanas corridas.
const plantasGranate = (g, detalle, a0, a1, y0, pisos, alto, sale, hojas, tile = 'cristal') => {
  if (!detalle) caja(g, a0, a1, y0, y0 + pisos * alto + .5, 0, sale, vidriado)
  for (let i = 0; i < pisos; i++) hueco(g, detalle, a0 + .14, a1 - .14, y0 + i * alto + .72, y0 + i * alto + 2.1, 0x2c2422, { hojas, tile: i % 2 ? 'cortina' : tile, d: sale + .012 })
}
const prismaGranate = (g, detalle, a0, a1, y0, y1, sale, junto) => {
  const { panel, quad } = g, m = (a0 + a1) / 2
  if (!detalle) {
    caja(g, a0, a1, y0 - .16, y0, 0, sale, vuelta)
    caja(g, a0, a1, y0, y1, 0, sale - .02, 0x5f7d98)
    // Un tono por cristal, como en el reflejo partido del original.
    const n = Math.max(2, Math.round((a1 - a0) / .85)), f = Math.round((y1 - y0) / 1.15), tonos = [0x6b8aa6, 0x5a7894, 0x7d9ab2, 0x64829e]
    for (let i = 0; i < n; i++) for (let j = 0; j < f; j++) panel(a0 + (i + .5) * (a1 - a0) / n, y0 + (j + .5) * (y1 - y0) / f, sale, (a1 - a0) / n, (y1 - y0) / f, tonos[(i * 3 + j * 2 + (j >> 1)) % 4])
    caja(g, a0 - .02, a1 + .02, y1, y1 + .3, -.2, sale + .06, vuelta)
    if (junto != null) quad([junto, y0, 0], [junto, y0, sale], [junto, y1, sale], [junto, y1, 0], 0x5d7488)
  } else {
    const n = Math.max(2, Math.round((a1 - a0) / .85)), f = Math.round((y1 - y0) / 1.15)
    for (let i = 0; i <= n; i++) panel(a0 + (a1 - a0) * i / n, (y0 + y1) / 2, sale + .012, .06, y1 - y0, 0x1d2226)
    for (let j = 0; j <= f; j++) panel(m, y0 + (y1 - y0) * j / f, sale + .014, a1 - a0, .06, 0x1d2226)
  }
}
const rombos = (g, detalle, a0, a1, y0, y1, d) => {
  if (!detalle) return lienzo(g, a0, a1, y0, y1, rombo, d)
  const b = a1 - a0
  for (let y = y0 + .3; y < y1 - b; y += .62) { g.line(a0, y, a1, y + b, d + .006, .025, 0x7d4634); g.line(a0, y + b, a1, y, d + .006, .025, 0x7d4634) }
}
function granateOesteCochaM(g, detalle) {
  const { W, H, box } = g, X = regla(g, 78.4, 85.8)
  if (!detalle) { muro(g, vidriado); box(W / 2, 7.4, .5, W, .2, 1.0, vuelta) }
  bajosGranate(g, detalle, [[X(78.65), X(81.4)], [X(82.4), X(85.3), 'abierta']], [[X(78.65), X(81.4)], [X(82.4), X(85.3)]], [[X(78.6), X(81.2), 4], [X(81.7), X(85.5), 6]])
  plantasGranate(g, detalle, X(78.75), X(81.35), 7.5, 3, 2.3, 1.0, 4)
  plantasGranate(g, detalle, X(81.35), X(83.9), 7.5, 3, 2.3, .6, 4, 'cortina')
  if (!detalle) caja(g, X(83.9), X(85.55), 7.5, H, 0, .6, rombo)
  rombos(g, detalle, X(83.9), X(85.55), 7.5, H, .606)
  if (detalle) g.railing(W / 2, H + .05, .3, W - .4, .8, 0x2f3032)
}
function granateEsquinaCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 85.8, 94.5)
  if (!detalle) { muro(g, vidriado); box(W / 2, 7.4, .5, W, .2, 1.0, vuelta) }
  bajosGranate(g, detalle, [[X(87.2), X(89.1), 'abierta'], [X(89.9), X(92.8), 'abierta']], [[X(89.9), X(92.8)]], [[X(86.1), X(88.8), 4], [X(89.3), X(91.6), 4], [X(92), X(94.3), 3]])
  // Cuerpo blanco con tres nervios rojos que rebasan la coronación.
  const a0 = X(86.1), a1 = X(92.4), nervios = [88.1, 89.45, 90.8].map(X)
  if (!detalle) {
    caja(g, a0, a1, 7.55, H + .1, 0, 1.1, 0xeadcb8)
    for (const a of nervios) caja(g, a - .15, a + .15, 7.8, H + .55, 1.0, 1.3, 0xa8423a)
    for (let i = 0; i < 4; i++) for (const k of [0, 1]) lienzo(g, nervios[k] + .15, nervios[k + 1] - .15, 8.1 + i * 2.35, 9.75 + i * 2.35, 0x2f2a2c, 1.108)
    for (let a = a0 + .3; a < a1; a += .85) caja(g, a - .2, a + .2, H + .1, H + .42, .7, 1.1, 0xeadcb8)
    // Marquesina de chapa nervada sobre la entrada.
    const m0 = X(85.95), m1 = X(91.2), c = 0x3e302a
    caja(g, m0, m1, 6.2, 6.7, 0, 1.45, c); caja(g, m0, m0 + .5, 4.2, 6.2, 0, 1.45, c); caja(g, m1 - .5, m1, 4.7, 6.2, 0, 1.45, c)
    lienzo(g, m0 + .5, m1 - .5, 4.3, 6.2, 0x2a2320, .05)
    box(X(86.55), 2.05, .07, X(87.1) - X(85.95), 4.0, .08, 0x6a5636)
  } else {
    for (let i = 0; i < 4; i++) for (const k of [0, 1]) { const x = (nervios[k] + nervios[k + 1]) / 2, y = 8.92 + i * 2.35; panel(x, y, 1.116, .05, 1.6, 0x6b5c50); panel(x, y + .35, 1.116, .9, .05, 0x6b5c50) }
    for (let a = X(85.95) + .12; a < X(91.2); a += .24) panel(a, 6.45, 1.457, .07, .48, 0x5a483e)
    for (let a = X(86); a < X(87.1); a += .16) panel(a, 2.05, .12, .06, 3.9, 0xb39a5a)
  }
  prismaGranate(g, detalle, X(92.55), W, 7.6, H + .3, 1.0, X(92.55))
}
function granateMontesCochaM(g, detalle) {
  const { W, H, box } = g, X = regla(g, -2, 10.75)
  if (!detalle) { muro(g, vidriado); box(X(1), 7.4, .5, X(2.2) * 2, .2, 1.0, vuelta) }
  bajosGranate(g, detalle, [[X(-1.6), X(.4)], [X(4.1), X(7.1)], [X(7.4), X(9.4), 'abierta']], [[X(-1.6), X(.4)], [X(4.1), X(6.6)], [X(7.5), X(10.3)]], [[X(-1.9), X(.7), 3], [X(1), X(1.9), 1], [X(3.5), X(6.6), 4], [X(7.6), X(10.4), 5]])
  prismaGranate(g, detalle, 0, X(1), 7.6, H + .3, 1.0, X(1))
  if (!detalle) { caja(g, X(1), X(2.4), 7.6, H, 0, .8, rombo); caja(g, X(3.3), X(7.3), 7.3, 7.6, 0, 1.0, vuelta) }
  rombos(g, detalle, X(1), X(2.4), 7.6, H, .806)
  plantasGranate(g, detalle, X(3.3), X(7.3), 7.6, 4, 2.3, 1.0, 5)
  plantasGranate(g, detalle, X(7.3), W - .2, 7.4, 2, 2.3, .03, 4, 'cortina')
  plantasGranate(g, detalle, X(7.3), W - .2, 12.0, 2, 2.3, .8, 4)
  if (!detalle) { caja(g, W - .2, W, 7.4, H + .3, 0, .85, 0xe9e2d2); caja(g, X(7.1), X(7.35), 7.4, H + .2, .02, 1.1, vuelta); box(W / 2, H + .1, .15, W, .3, .5, vuelta) }
}

// =====================================================================
// Presidente Montes, acera oeste, Cochabamba–Caro
// =====================================================================
// Casa estrecha amarilla de fajas y ventanas azules, volada sobre la
// entreplanta de madera.
function azulAmarilloCochaM(g, detalle) {
  const { W, H, panel, box } = g, X = regla(g, 18.95, 22.9)
  const amarilla = 0xe8d25a, azul = 0x2f6fb4, sale = .7
  if (!detalle) {
    muro(g, amarilla, 4.2)
    lienzo(g, 0, W, 0, 3.3, 0x34363a, .006)
    lienzo(g, 0, W, 3.2, 4.2, 0x8a6238, .008)
    caja(g, 0, W, 4.25, H, 0, sale, amarilla)
    for (const y of [5.2, 7.7]) { caja(g, -.02, W + .02, y, y + .24, 0, sale + .1, azul); caja(g, 0, W, y - .32, y - .1, 0, sale + .04, 0x7fb0d8) }
    box(W / 2, H + .06, .3, W + .1, .14, 1.0, 0xe9e4d2)
    lienzo(g, X(18.98), X(19.2), .2, 2.6, 0x2a5c94, .09)
  } else {
    for (let y = .5; y < 3.2; y += .42) panel(W / 2, y, .012, W, .014, 0x5a5d62)
    rejas(g, X(20), 1.15, .1, X(20.9) - X(19.1), 2.1, 0x5f9fc4)
    rejas(g, X(21.75), 1.15, .1, X(22.6) - X(20.95), 2.1, 0x5f9fc4)
  }
  for (const y of [5.5, 8]) {
    hueco(g, detalle, X(19.1), X(20.9), y, y + 1.4, 0xd8dcda, { d: sale + .012, hojas: 3, tile: y > 6 ? 'espejo' : 'visillo' })
    hueco(g, detalle, X(20.95), X(22.75), y, y + 1.4, 0xd8dcda, { d: sale + .012, hojas: 3, tile: 'espejo' })
  }
  hueco(g, detalle, X(19.2), X(22.6), 3.32, 4.1, 0x9a6a3a, { hojas: 6, tile: 'visillo' })
  hoja(g, detalle, X(21), X(22.4), 2.3, 0x9a6838, { hojas: 2 })
  letrero(g, detalle, X(19.4), X(19.85), 2.6, 3.25, 0xc03a34, [['', .1, blanco]], .05)
}

// Torre de vidrio azul con antepechos de azulejo crema y juntas granates:
// remate de frontón al sur y de arco rebajado al norte.
function torreAzulCochaM(g, detalle) {
  const { W, H, box, panel, quad, arch } = g, X = regla(g, 73.6, 81)
  const azul = 0x1f55c4, azulejo = 0xd9ad74, junta = 0x8a3f3a, base = 3.4, piso = 2.86
  const [i0, i1, d0, d1] = [X(74.05), X(76.75), X(78.75), W]
  if (!detalle) {
    muro(g, azulejo)
    lienzo(g, 0, W, 0, base, 0x5c2226, .008)
    box(W / 2, base, .3, W, .2, .62, 0xe4c594)
    caja(g, X(73.65), X(77.1), base, H - .7, 0, .55, azulejo)
    caja(g, d0 - .2, W, base, H - .7, 0, .55, azulejo)
    for (const s of [73.7, 74, 76.85, 77.1]) box(X(s), (base + H) / 2, .6, .12, H - base, .14, junta)
    for (let i = 0; i < 4; i++) {
      const y = base + piso * i
      for (const [a, b, c] of [[i0, i1, 0], [d0, d1, 1]]) {
        panel((a + b) / 2, y + 1.9, .56, b - a, 1.75, azul); panel(a + (b - a) * .5, y + 1.85, .564, (b - a) * .42, 1.2, 0x2a66dc)
        if (c && i) box((a + b) / 2, y + .92, .64, b - a, .12, .24, 0xeadfc8)
      }
      if (i) lienzo(g, X(73.65), W, y - .04, y + .08, junta, .566)
    }
    // Paño de vidrio corrido entre los dos cuerpos.
    panel(X(77.95), (base + H) / 2 - .4, .3, X(78.6) - X(77.2), H - base - .8, 0x1c49a4)
    box(X(78.62), (base + H) / 2 - .4, .3, .16, H - base - .6, .6, 0xc9923e)
    // Remates.
    const m = (X(73.65) + X(77.1)) / 2, r = (X(77.1) - X(73.65)) / 2
    caja(g, X(73.65), X(77.1), H - .75, H - .55, 0, .6, junta)
    quad([m - r, H - .55, .56], [m + r, H - .55, .56], [m, H + .25, .56], [m, H + .25, .56], azulejo)
    arch((d0 + W) / 2 - .1, H - .7, .56, (W - d0) / 2, .7, .12, 0xeadfc8, azulejo, 14, .02)
  } else {
    for (let i = 0; i < 4; i++) {
      const y = base + piso * i
      for (const [a, b] of [[i0, i1], [d0, d1]]) {
        for (const t of [.03, .3, .7, .97]) panel(a + (b - a) * t, y + 1.9, .572, .04, 1.75, 0x16337a)
        panel((a + b) / 2, y + 2.35, .572, (b - a) * .4, .04, 0x16337a)
        for (let k = 1; k < 5; k++) panel(a + (b - a) * k / 5, y + .5, .566, .02, .9, 0xeedab4)
        panel((a + b) / 2, y + .52, .567, b - a, .02, 0xeedab4)
      }
      panel(X(77.95), y + 1.3, .31, X(78.6) - X(77.2), .04, 0x16337a)
    }
    // Verja dorada de tablas en diagonal.
    const a0 = X(77.15), a1 = W - .15
    for (let k = 0; k < 7; k++) { const a = a0 + .1 + k * (a1 - a0 - .2) / 7, s = k % 2 ? 1 : -1; g.line(a, s > 0 ? .3 : 2.1, a + .45, s > 0 ? 2.1 : .3, .1, .1, 0xc4a64c) }
  }
  persiana(g, detalle, X(74.55), X(76.4), .15, 2.6, 0x8a4a42)
  if (!detalle) { panel((X(74.55) + X(76.4)) / 2, 2.9, .03, X(76.4) - X(74.55), .4, 0x55504a, 'cristal'); lienzo(g, X(77.15), W - .15, .12, 3.0, 0x4a3e24, .02) }
  else { const a0 = X(77.15), a1 = W - .15; for (const y of [.14, 2.3, 2.98]) panel((a0 + a1) / 2, y, .09, a1 - a0, .09, 0xb3943c); for (let k = 0; k <= 8; k++) panel(a0 + (a1 - a0) * k / 8, 1.55, .085, .07, 2.9, 0xb3943c) }
}

// Avícola: casa baja turquesa con rombos blancos y una gallina amarilla
// pintada dentro de un círculo.
function avicolaCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { quad, ring, line, label } = g, X = regla(g, 47.6, 55.8), x = X(50.15), cartel = X(51.5)
  // Gallina erguida sobre un montón de piedras; la misma del emblema.
  const gallina = (a, y, k, d) => {
    const c = 0xd8b52e, pardo = 0x6a4a2c
    for (const [s, h, r] of [[-.22, -.98, .1], [0, -1.02, .12], [.22, -.98, .1], [-.1, -.86, .1], [.12, -.86, .1]]) ring(a + s * k, y + h * k, d, 0, 0, r * k, 0xe9e8e2, 8)
    for (const s of [-.21, .17]) ring(a + s * k, y - .32 * k, d + .001, 0, 0, .09 * k, pardo, 8)
    ring(a, y - .6 * k, d + .002, 0, 0, .31 * k, c, 14)
    quad([a - .12 * k, y - .4 * k, d + .003], [a + .12 * k, y - .4 * k, d + .003], [a + .09 * k, y + .2 * k, d + .003], [a - .09 * k, y + .2 * k, d + .003], c)
    quad([a - .28 * k, y - .62 * k, d + .003], [a - .12 * k, y - .42 * k, d + .003], [a - .32 * k, y - .3 * k, d + .003], [a - .38 * k, y - .34 * k, d + .003], tinte(c, .9))
    // Cabeza redonda, copete revuelto y el pico de lado.
    ring(a, y + .17 * k, d + .003, 0, 0, .115 * k, c, 12); ring(a, y + .27 * k, d + .004, 0, 0, .085 * k, pardo, 8)
    for (const s of [-.09, .02, .1]) line(a + s * .6 * k, y + .3 * k, a + s * 1.3 * k, y + .38 * k, d + .004, .03 * k, pardo)
    quad([a - .09 * k, y + .18 * k, d + .005], [a - .21 * k, y + .11 * k, d + .005], [a - .08 * k, y + .08 * k, d + .005], [a - .08 * k, y + .08 * k, d + .005], 0xc9762c)
    ring(a - .04 * k, y + .17 * k, d + .006, 0, 0, .022 * k, 0x2a2422, 6)
  }
  if (!detalle) {
    for (const [s, y, k] of [[48.6, 2.85, .34], [50.68, 1.4, .46], [53.1, 2.9, .38], [54.8, 1.4, .56]]) quad([X(s) - k * .55, y, .014], [X(s), y - k, .014], [X(s) + k * .55, y, .014], [X(s), y + k, .014], blanco)
    ring(x, 2.9, .014, 0, 0, .5, 0xdfe6e2, 22)
  } else {
    gallina(x, 2.95, 1.12, .02)
    ring(cartel, 3.17, .072, .15, .15, .014, 0x27407e, 18)
    gallina(cartel, 3.19, .25, .073)
    label('AVICOLA ROLON', cartel, 3.41, .072, .74, .08, 0xb8342c)
    label('ÚNICOS CON FECHA DE VENCIMIENTO', cartel, 2.84, .072, 1.1, .05, 0x27407e)
  }
}

// =====================================================================
// Presidente Montes, acera este, Caro–Cochabamba
// =====================================================================
// Muro pintado de la ferretería: el óvalo rojo de MONOPOL y un bote de
// pintura que salpica, sobre un gran paño blanco.
function monopolCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { quad, ring, label } = g, X = regla(g, 2.4, 14.9), rojo = 0xcf2a2e
  if (!detalle) {
    ring(X(5.75), 2.15, .016, 1, 0, .95, rojo, 30)
    ring(X(7), 2.85, .018, .22, .02, .2, rojo, 16)
    ring(X(6.75), 2.6, .02, .16, .0, .1, blanco, 12)
    ring(X(13.7), 3.85, .012, .26, .26, .07, 0x9c8468, 16); ring(X(13.7), 3.85, .011, 0, 0, .27, 0x3a2e26, 16)
    // Bote naranja inclinado.
    const p = (u, v) => [X(11.5) + (u * .97 - v * .24) * 1.2, 1.95 + (v * .97 + u * .24) * 1.2, .018]
    quad(p(-.32, -.6), p(.32, -.6), p(.32, .55), p(-.32, .55), 0xe9962c)
    quad(p(-.33, .38), p(.33, .38), p(.33, .55), p(-.33, .55), 0xc9c6bd)
    ring(X(11.38), 3.0, .02, .16, 0, .4, rojo, 16)
  } else {
    label('MONOPOL', X(5.7), 2.15, .03, 2.7, .52, 0xf6f3ea, 0, .05)
    label('FERRETERÍA', X(9.35), 3.3, .02, 2.7, .42, 0xc23a34, 0, .03)
    label('MONOPOL', X(11.5), 1.95, .026, .66, .15, rojo, 0, .24)
    const { r } = g
    for (let k = 0; k < 13; k++) {
      const t = .25 + k * .22, m = .55 + r() * .32, c = [X(11.38), 3.0]
      const e = [c[0] + Math.cos(t) * m, c[1] + Math.sin(t) * m]
      g.line(c[0] + Math.cos(t) * .3, c[1] + Math.sin(t) * .3, ...e, .022, .09, rojo)
      ring(e[0], e[1], .023, 0, 0, .045 + r() * .04, rojo, 8)
    }
  }
}

// Casa azul de grano grueso: dos plantas de ventanas corridas de cuadrícula
// blanca sobre un vuelo, y azotea con baranda.
function azulOficinasCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 14.9, 22.2)
  const azul = 0x4478a8, sale = .62, y1 = H - .9
  if (!detalle) {
    muro(g, azul)
    g.mosaico(W / 2, 1.3, .006, W, 2.6, 0x7f93a4, 'azulejos', 3, 3)
    caja(g, 0, W, 2.62, y1, 0, sale, azul)
    caja(g, -.02, W + .02, 4.1, 4.24, 0, sale + .1, blanco)
    caja(g, -.02, W + .02, 7.0, 7.12, 0, sale + .1, blanco)
    caja(g, -.02, W + .02, y1 - .12, y1 + .04, 0, sale + .14, blanco)
    caja(g, X(20), W, y1, H + 1.4, -3, sale, azul)
    caja(g, 0, X(.0 + 20), y1, H - .85, -3, 0, 0x9a9a92)
    // Ménsula en cuña junto a la medianera.
    g.quad([X(14.95), 2.62, sale], [X(15.15), 2.62, sale], [X(15.15), 1.9, .02], [X(14.95), 1.9, .02], azul)
  } else {
    g.railing((X(14.95) + X(20)) / 2, y1 + .04, sale, X(20) - X(14.95), .8, 0xf1f0ea, true)
    for (const [a, b, y0, h] of [[15.35, 18.55, 4.35, 1.6], [19.1, 21.95, 4.35, 1.6], [15.1, 21.95, 7.15, 1.1]]) {
      const m = (X(a) + X(b)) / 2, w = X(b) - X(a), n = Math.round(w / .62)
      for (let k = 1; k < n; k++) panel(X(a) + w * k / n, y0 + h / 2, sale + .09, .05, h, blanco)
      for (const t of h > 1.3 ? [.18, .78] : [.75]) panel(m, y0 + h * t, sale + .092, w, .05, blanco)
    }
  }
  for (const [a, b, y0, h, tile] of [[15.35, 18.55, 4.35, 1.6, 'visillo'], [19.1, 21.95, 4.35, 1.6, 'visillo'], [15.1, 21.95, 7.15, 1.1, 'cortina']])
    hueco(g, detalle, X(a), X(b), y0, y0 + h, blanco, { d: sale + .012, hojas: 1, tile })
  for (const [a, b] of [[15.2, 16.4], [20.1, 21.55]]) hoja(g, detalle, X(a), X(b), 2.35, 0x6f7e88, { hojas: 1, montante: .25, marco: 0x4d5a64 })
  hueco(g, detalle, X(17.6), X(19.3), 1.3, 2.35, 0x6f7e88, { reja: 0xd9d2b8, hojas: 3 })
}

// Casa volada sobre un zaguán de azulejo blanco: antepecho de ladrillo con
// junta blanca, dos ventanales pardos y losa inclinada.
function voladaCochaM(g, detalle) {
  const { W, H, box, panel, quad } = g, X = regla(g, 52.3, 60), sale = .75, viga = 2.62
  if (!detalle) {
    muro(g, 0xe9e8e2)
    g.mosaico(W / 2, 1.35, .008, W, 2.6, 0xe6e6e0, 'azulejos', 3, 3)
    caja(g, 0, W, viga, viga + .32, 0, sale + .05, blanco)
    caja(g, 0, W, viga + .32, H - .5, 0, sale, blanco)
    fabrica(g, .02, W - .02, viga + .32, 3.95, 0xe6cfc2, sale + .006)
    caja(g, 0, W, 3.95, 4.05, 0, sale + .06, 0x8a4f38)
    quad([-.1, H - .5, sale + .5], [W + .1, H - .5, sale + .5], [W + .1, H - .05, -.3], [-.1, H - .05, -.3], 0x9a5a40)
    caja(g, -.1, W + .1, H - .68, H - .5, sale - .1, sale + .5, 0x9a5a40)
    caja(g, 0, W, H - .72, H - .6, 0, sale + .3, blanco)
  } else for (let y = viga + .42; y < 3.95; y += .19) panel(W / 2, y, sale + .012, W, .022, 0xece7df)
  zocalo(g, detalle, X(56), W, 1, 0x9a8f80, 'sillar')
  if (!detalle) g.mosaico((X(52.6) + X(54.4)) / 2, 1.1, .014, X(54.4) - X(52.6), 2.1, 0xa39a8a, 'piedra', 1.6, 1.1)
  for (const [a, b] of [[52.7, 56], [56.4, 59.6]]) hueco(g, detalle, X(a), X(b), 4.1, 5.85, 0x8a4f38, { d: sale + .012, hojas: 4 })
  hoja(g, detalle, X(54.75), X(55.7), 2.2, 0x8a4f3c, { hojas: 1, marco: 0x6a3a2c })
  hueco(g, detalle, X(56.2), X(58.3), 1.15, 2.3, 0x8a4f3c, { hojas: 4 })
}

// Edificio ocre con un prisma de vidrio gris azulado que avanza en cuña
// sobre la acera desde la primera planta.
function prismaCochaM(g, detalle) {
  const { W, H, quad, panel, box } = g, X = regla(g, 60, 66)
  const ocre = 0xd8b878, y0 = 4.95, y1 = 11.9
  const A = [X(61.2), .05], B = [X(62.75), 1.35], C = [X(65.75), .3]
  const cara = (p, q, a, b, c, e = 0) => quad([p[0], a, p[1] + e], [q[0], a, q[1] + e], [q[0], b, q[1] + e], [p[0], b, p[1] + e], c)
  if (!detalle) {
    muro(g, ocre)
    lienzo(g, 0, W, 0, 3.4, 0xc98f62, .006)
    // Repisa que enlaza el muro con el prisma.
    quad([A[0], y0, A[1]], [B[0], y0, B[1]], [X(62.9), 4.15, .05], [X(61.2), 4.15, .05], ocre)
    quad([B[0], y0, B[1]], [C[0], y0, C[1]], [X(65.75), 4.15, .05], [X(62.9), 4.15, .05], tinte(ocre, .94))
    const pisos = 7, tonos = [0x76899a, 0x8397a8, 0x6b7e90, 0x8fa3b2]
    for (let i = 0; i < pisos; i++) {
      const a = y0 + (y1 - y0) * i / pisos, b = y0 + (y1 - y0) * (i + 1) / pisos
      cara(A, B, a, b, tonos[(i + 1) % 4]); cara(B, C, a, b, tinte(tonos[i % 4], .78))
    }
    cara(A, B, y1, H, ocre); cara(B, C, y1, H, tinte(ocre, .92))
    quad([A[0], H, A[1]], [B[0], H, B[1]], [C[0], H, C[1]], [X(65.75), H, 0], 0xb9a070)
    quad([C[0], y0, 0], [C[0], y0, C[1]], [C[0], H, C[1]], [C[0], H, 0], 0x6b7e90)
    for (const a of [61.35, 62.75]) lienzo(g, X(a) - .2, X(a) + .2, 0, 3.4, 0xd9a878, .02)
  } else {
    for (let i = 0; i <= 7; i++) { const y = y0 + (y1 - y0) * i / 7; cara(A, B, y - .03, y + .03, 0x39454f, .014); cara(B, C, y - .03, y + .03, 0x39454f, .014) }
    for (const t of [.5, 1]) { const x = A[0] + (B[0] - A[0]) * t, d = A[1] + (B[1] - A[1]) * t; panel(x, (y0 + y1) / 2, d + .016, .05, y1 - y0, 0x39454f) }
    for (const t of [.25, .5, .75]) { const x = B[0] + (C[0] - B[0]) * t, d = B[1] + (C[1] - B[1]) * t; panel(x, (y0 + y1) / 2, d + .016, .05, y1 - y0, 0x39454f) }
    g.label('Nº 1155', X(65.55), 2.2, .04, .42, .11, 0x4a4643)
    for (const y of [1.55, 1.2]) panel(X(65.55), y, .04, .34, .3, 0x4a4643)
  }
  for (const [a, b] of [[60.2, 61.1], [61.6, 62.5], [63, 65.2]]) { comercio(g, detalle, X(a), X(b), .1, 2.35, 'celulares', 0x5a3f32); tijera(g, detalle, X(a), X(a) + .4, .1, 2.35, 0x4a332a) }
  letrero(g, detalle, X(61.25), X(65.85), 2.55, 4.05, 0xb9bbbd, [['PC.COM', .24, 0x2a2c30, -.42, -1.55], ['SOLUCIONES INFORMÁTICAS', .08, 0x2a2c30, -.62, -1.55]], .2)
  const cintasPc = [['INSTALACIÓN DE HARDWARE', 3.86], ['VENTA DE COMPUTADORAS Y NOTEBOOKS', 3.66], ['MANTENIMIENTO PREVENTIVO Y CORRECTIVO', 3.46]]
  if (!detalle) {
    for (const [, y] of cintasPc) lienzo(g, X(63.15), X(65.7), y - .075, y + .075, 0xb0262c, .206)
    lienzo(g, X(61.6), X(62.75), 3.2, 3.9, 0x3b4148, .206); lienzo(g, X(64.1), X(65.7), 2.62, 3.32, 0x2a2430, .206); lienzo(g, X(64.5), X(65.3), 2.8, 3.14, 0x7f9fb0, .209)
  } else for (const [t, y] of cintasPc) g.label(t, X(64.42), y, .214, 2.4, .1, 0xf4f1ea)
  banderaBolivia(g, detalle, X(60.6), 5.9)
}

// Edificio beige de grano con cintas blancas que cuadriculan las tres
// plantas; bajos de mármol claro.
function cintasCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 66, 74.5)
  const grano = 0xc9b08c, cinta = 0xeeebe2, base = 3.9, piso = 2.95
  if (!detalle) {
    muro(g, grano, base)
    g.mosaico(W / 2, base / 2, .006, W, base, 0xdedcd4, 'azulejos', 3.6, 3.6)
    box(W / 2, base, .1, W, .3, .2, cinta)
    for (const s of [66.15, 69.95, 71.75, 74.35]) box(X(s), (base + H) / 2, .05, .22, H - base, .1, cinta)
    for (let i = 1; i <= 3; i++) box(W / 2, base + piso * i + .06, .05, W, .2, .1, cinta)
    box(W / 2, H + .05, .1, W, .16, .3, cinta)
    for (const s of [69, 70.4, 73]) panel(X(s), 3.35, .02, .9, .35, 0x6f7a7c, 'cristal')
  }
  for (let i = 0; i < 3; i++) {
    const y = base + piso * i + .72
    hueco(g, detalle, X(66.55), X(69.5), y, y + 1.75, 0x7a4a38, { hojas: 3, tile: i % 2 ? 'cristal' : 'visillo' })
    hueco(g, detalle, X(70.3), X(71.45), y + .15, y + 1.6, 0x7a4a38, { hojas: 2, tile: 'visillo' })
    hueco(g, detalle, X(72.05), X(74), y + .15, y + 1.75, 0x7a4a38, { hojas: 3, tile: i % 2 ? 'visillo' : 'cristal' })
  }
  persiana(g, detalle, X(66.65), X(68.75), .1, 2.5, 0x9a938a)
  tijera(g, detalle, X(66.65), X(68.75), .1, 2.5, 0x5a4a40, .1)
  if (!detalle) { box(X(67.75), 2.98, .3, X(69.1) - X(66.45), .36, .5, 0xcdbf9e); lienzo(g, X(66.45), X(69.1), 2.76, 2.86, 0xb0392f, .556) }
  else g.label('FLAPES', X(67.75), 3.02, .56, 1.6, .22, 0xb0392f)
  hoja(g, detalle, X(69.35), X(70.05), 2.6, 0x4f3a30, { hojas: 1 })
  comercio(g, detalle, X(72.2), X(74), .1, 2.45, 'celulares', 0x4a3a32)
  if (detalle) { g.label('SITEC', X(73.1), 2.35, .05, 1.2, .2, 0x3a2c28); g.label('MANTENIMIENTO DE COMPUTADORAS', X(73.1), 2.12, .05, 1.6, .09, 0xa8302c) }
  if (!detalle) { lienzo(g, X(72.2), X(74), 1.85, 2.5, 0xc98a4a, .04); panel(X(73.1), 2.68, .03, X(74) - X(72.2), .32, 0x9a9a92, 'cortinaMetal') }
}

// Casona de la esquina de Cochabamba: pilastras estriadas, balcones de
// hierro sobre ménsulas de figura, vanos altos de medio punto y cornisa de
// canes. Comparte rasante, bandas y color con la cara que da a Cochabamba.
// Niveles medidos después desde tomas lejanas (cornisa a 9,6 m), comunes a
// la cara de Montes y a la de Cochabamba (biomaticaMonM).
export const nivelesCasonaMontes = [[0, 0], [4.4, 4.85], [8.5, 9.6]]
function casonaEsquinaCochaM(g, detalle) {
  const { W, H, box, panel, round, ring } = g, X = regla(g, 74.5, 92.5)
  const molde = 0xeee8d6, banda = 0xd8c38a, pardo = 0x4b2e25, hierroV = 0x2b2624
  const ejes = [76.45, 80, 84, 88, 91.2], pil = [74.8, 78.2, 82, 86, 89.9, 92.25]
  if (!detalle) {
    box(W / 2, .5, .05, W, 1, .1, 0xb5a88c)
    g.band(4.25, .26, .32, banda); g.band(4.02, .14, .18, molde)
    g.band(H - .18, .32, .38, banda); g.band(H - .46, .18, .2, molde)
    for (const s of pil) {
      const b = s === 74.8 || s === 92.25 ? .5 : .95
      box(X(s), 2.5, .07, b, 3.0, .14, molde)
      box(X(s), .75, .1, b + .14, 1.1, .2, 0xc9bda2)
      box(X(s), 3.9, .1, b + .16, .22, .22, molde)
      box(X(s), 6.2, .05, b * .8, 3.6, .1, molde)
    }
  } else {
    for (const s of pil) for (let k = -2; k <= 2; k++) panel(X(s) + k * .17, 2.45, .146, .05, 2.7, Math.abs(k) * .17 < .45 ? tinte(molde, .78) : molde)
    for (let a = .3; a < W; a += .62) box(a, H - .42, .28, .16, .22, .3, molde)
  }
  ejes.forEach((s, i) => {
    const x = X(s), balconado = i % 2 === 1, b = i === 4 ? .95 : 1.25
    medioPunto(g, detalle, x - b / 2, x + b / 2, 4.55, 7.35, { rim: .16, marco: molde, tile: 'visillo', reja: null, d: .1 })
    if (detalle) { panel(x, 5.75, .05, .06, 2.4, pardo); for (const y of [5.5, 6.7]) panel(x, y, .05, b, .07, pardo); for (const k of lados) panel(x + k * b / 2, 5.6, .05, .09, 2.2, pardo) }
    if (balconado) {
      balconada(g, detalle, x - 1.1, x + 1.1, 4.45, .72, { losa: molde, baranda: hierroV, alto: .9 })
      for (const k of lados) {
        // Ménsulas en forma de figura: busto, talle y voluta.
        const q = x + k * .72
        if (!detalle) { box(q, 4.28, .3, .3, .16, .5, molde); box(q, 3.65, .13, .26, 1, .2, 0xf4f1e6); continue }
        round(q, 3.35, 3.75, .3, .1, 0xf4f1e6, .19, 8); round(q, 3.75, 4.05, .32, .17, 0xf4f1e6, .1, 8); ring(q, 4.17, .42, 0, 0, .12, 0xf4f1e6, 10)
        round(q, 3.1, 3.35, .22, .04, 0xf4f1e6, .12, 8)
      }
    } else if (detalle) g.railing(x, 4.5, .16, b, .85, hierroV, true)
  })
  // Bajos: portada con montante, la tienda y los locales con abanico de hierro.
  hoja(g, detalle, X(75.7), X(77.2), 3.7, pardo, { hojas: 2, montante: 1, marco: 0x33211b })
  comercio(g, detalle, X(79), X(80.95), .1, 2.45, 'celulares', pardo)
  for (const [a, b] of [[83, 84.9], [87.05, 88.95], [90.7, 91.75]]) {
    const m = (X(a) + X(b)) / 2, w = X(b) - X(a)
    if (!detalle) panel(m, 1.95, .02, w, 3.7, 0x231c19)
    else { tijera(g, true, X(a), X(b), .1, 2.6, 0x4a3630, .05); for (let k = 0; k <= 8; k++) { const t = Math.PI * k / 8; g.line(m, 2.65, m + Math.cos(t) * w * .48, 2.65 + Math.sin(t) * 1.08, .06, .025, 0x8a8272) } panel(m, 2.64, .06, w, .07, 0x5a463c) }
  }
  letrero(g, detalle, X(78.95), X(81), 2.28, 3.08, 0xd0402c, [['GABEL', .32, 0x24509c, .18], ['COMPUTADORAS', .11, 0x24509c, -.09], ['SERVICIO TÉCNICO', .1, 0xf4f1ea, -.28]], .3)
  if (!detalle) g.ring(X(79.97), 2.78, .306, 0, 0, .28, 0xf0b83a, 16)
}

// =====================================================================
// Caro, acera sur, Montes–Washington
// =====================================================================
// Casa roja de carpintería blanca con garajes tras una verja y pretil volado.
function rojaCaroCochaM(g, detalle) {
  const { W, H, box, panel } = g, X = regla(g, 11.4, 17.3), rojo = 0xb0625c
  if (!detalle) {
    muro(g, rojo)
    lienzo(g, X(11.55), X(16.2), 0, 3, 0xcfcdc4, .01)
    lienzo(g, 0, W, 2.98, 3.2, 0xb0452c, .02)
    caja(g, 0, W, 8.55, H, 0, .8, rojo)
    box(W / 2, H + .02, .35, W + .1, .1, 1.0, 0xe9e6dc)
    for (const s of [14, 16.35]) lienzo(g, X(s) - .12, X(s) + .12, 6.7, 8.5, 0xc95a34, .012)
    caja(g, X(11.5), X(14.3), H, H + 2.1, -5, -1.2, 0xa9674c)
    caja(g, X(11.4), X(14.4), H + 2.1, H + 2.25, -5.2, -1, hormigon)
  } else {
    // Verja blanca al filo de la acera.
    g.railing((X(11.5) + X(16.3)) / 2, .1, .3, X(16.3) - X(11.5), 1.95, 0xf4f3ee, true)
    for (const s of [11.5, 13.1, 14.7, 16.3]) box(X(s), 1.1, .3, .07, 2.2, .07, 0xf4f3ee)
  }
  for (const [a, b, n] of [[11.9, 13.75, 3], [14.2, 16.1, 4], [16.6, 17.2, 2]]) for (const [y0, y1] of [[4.3, 5.75], [6.8, 8.1]]) {
    if (!detalle) g.frame((X(a) + X(b)) / 2, (y0 + y1) / 2, .07, X(b) - X(a), y1 - y0, blanco, .1, .1)
    hueco(g, detalle, X(a), X(b), y0, y1, blanco, { hojas: n, tile: 'visillo' })
  }
  for (const [a, b] of [[11.8, 13.4], [13.7, 15.4]]) hoja(g, detalle, X(a), X(b), 2.75, 0xe6e6e0, { hojas: 3, montante: .5, marco: 0xb9b9b2 })
}

// Torre de mirador curvo: vidrio combado, fajas rosas y antepechos crema
// sobre unos bajos rojos con rejas de tijera.
function torreCurvaCochaM(g, detalle) {
  const { W, H, box, quad, panel } = g, X = regla(g, 31.3, 37.8)
  const crema = 0xeedcb4, rosa = 0xc25a70, naranja = 0xe0963c, base = 3.7, piso = 2.75
  const a0 = X(31.45), a1 = X(35.75), n = 8
  const curva = (i) => { const t = i / n; return [a0 + (a1 - a0) * t, .3 + .75 * Math.sin(Math.PI * Math.min(1, t * 1.12)) * (t < .1 ? t * 10 : 1)] }
  const faja = (y0, y1, c, e = 0) => { for (let i = 0; i < n; i++) { const [p, d] = curva(i), [q, f] = curva(i + 1); quad([p, y0, d + e], [q, y0, f + e], [q, y1, f + e], [p, y1, d + e], typeof c === 'function' ? c(i) : c) } }
  const tapa = (y, c) => { for (let i = 0; i < n; i++) { const [p, d] = curva(i), [q, f] = curva(i + 1); quad([p, y, 0], [q, y, 0], [q, y, f + .03], [p, y, d + .03], c) } }
  if (!detalle) {
    muro(g, crema)
    lienzo(g, 0, W, 0, base, 0xb8332f, .008)
    lienzo(g, X(35.85), W, base - .1, base + .35, rosa, .012)
    for (let i = 0; i < 4; i++) {
      const y = base + piso * i
      tapa(y, 0xb59a70)
      faja(y, y + .55, rosa); faja(y + .55, y + 1.0, crema); faja(y + 1.0, y + 1.08, naranja, .05)
      faja(y + 1.08, y + 2.55, (k) => k < 1 || k > n - 2 ? 0xe9dcc0 : [0x6f8aa6, 0x86a0b8, 0x5f7a98][k % 3])
      faja(y + 2.55, y + piso, naranja, .04)
      lienzo(g, X(35.85), W, y + piso - .1, y + piso + .35, rosa, .012)
    }
    faja(base + piso * 4, H + .1, rosa, .02); tapa(H + .1, crema)
    box(W / 2, H + .05, -.1, W, .14, .5, naranja)
    lienzo(g, X(31.55), X(36.3), .1, 2.9, 0x3a1a1a, .014)
  } else for (let i = 0; i < 4; i++) for (const k of [1, 3, 5, 7]) { const [p, d] = curva(k), y = base + piso * i + 1.8; panel(p, y, d + .02, .05, 1.45, 0x3d4c5a) }
  for (let i = 0; i < 4; i++) hueco(g, detalle, X(36.25), X(37.05), base + piso * i + 1.15, base + piso * i + 2.15, 0x3a3a3c, { hojas: 2, tile: 'cristal' })
  tijera(g, detalle, X(31.6), X(34.8), .1, 2.9, 0xc9c2b8, .08)
  tijera(g, detalle, X(34.95), X(36.3), .1, 2.9, 0xc9c2b8, .08)
  hoja(g, detalle, X(36.95), X(37.6), 2.85, 0xa8743c, { hojas: 1, montante: .4 })
}

// Edificio de ladrillo sin revocar: fajas de hormigón, ventanas corridas y
// dos casetones laterales que suben una planta más.
function torreonesCochaM(g, detalle) {
  const { W, H, box, panel, quad } = g, X = regla(g, 37.8, 51)
  if (!detalle) {
    fabrica(g, 0, W, 3.3, H)
    lienzo(g, 0, W, 0, 3.3, 0x9a6a70, .012)
    caja(g, 0, W, 3.3, 4.6, 0, .22, 0x9c9a90)
    for (const [y, h] of [[6.45, .32], [9.55, .34]]) lienzo(g, 0, W, y, y + h, 0xa39f94, .016)
    box(W / 2, H, .02, W, .12, .24, hormigon)
    for (const [a, b, agua] of [[37.8, 41.2, 1], [47.7, 51, -1]]) {
      const l = X(a), r = X(b)
      caja(g, l, r, H, 12.6, -4.5, 0, 0xa9674c)
      fabrica(g, l, r, H, 12.6)
      lienzo(g, l, r, 11.1, 11.32, 0xa39f94, .016)
      const [ya, yb] = agua > 0 ? [13.3, 12.6] : [12.6, 13.3]
      quad([l - .2, ya, .4], [r + .2, yb, .4], [r + .2, yb, -4.8], [l - .2, ya, -4.8], 0x8d8a80)
      quad([l, 12.6, .01], [r, 12.6, .01], [r, yb, .01], [l, ya, .01], 0xa9674c)
    }
    lienzo(g, X(47.8), X(48.6), 11.6, 12.2, 0x9ab0b8, .02)
  } else {
    // Bajante, extractor y tomas sobre la faja de hormigón.
    box(X(39.6), 3.95, .26, 2.6, .07, .07, 0xb9b5a8); box(X(39.95), 3, .06, .07, 1.9, .07, 0xb9b5a8)
    panel(X(39.2), 4.3, .235, .4, .3, 0xd9d6cc)
    for (const s of [41.4, 42.2, 44.4]) panel(X(s), 4.1, .235, .16, .16, 0x4a4844)
  }
  for (const [y0, y1] of [[4.75, 6.35], [7.95, 9.4]]) for (const [a, b, h] of [[38.2, 41.2, 4], [41.75, 44.9, 5], [45.25, 47.1, 3], [47.5, 50.6, 5]]) hueco(g, detalle, X(a), X(b), y0, y1, 0x5f5b54, { hojas: h, tile: 'cortina' })
  hoja(g, detalle, X(38.35), X(39.15), 2.8, 0x55504e, { hojas: 1, montante: .4 })
  persiana(g, detalle, X(41.9), X(43.9), .15, 3, 0xc4c6c2)
  persiana(g, detalle, X(44.9), X(46.8), .15, 2.8, 0xc4c6c2)
  hueco(g, detalle, X(47.9), X(49.1), .9, 2.7, 0xa8743c, { hojas: 3, reja: 0x6a4a34 })
  hoja(g, detalle, X(49.75), X(50.6), 2.6, 0x5a4448, { hojas: 1, montante: .3 })
}

// Estructura de hormigón en obra: cuatro losas, pilares y esperas de hierro
// tras una valla de calamina.
function estructuraCochaM(g, detalle) {
  const { W, box, quad, line } = g, X = regla(g, 51, 59), F = 8
  const losas = [3.85, 6.95, 9.4, 11.8], gris = 0xb0ab9f
  if (!detalle) {
    quad([0, .03, 0], [W, .03, 0], [W, .03, -F], [0, .03, -F], 0x9d9284)
    for (const y of losas) { caja(g, 0, W, y - .02, y + .3, -F, .5, gris); caja(g, 0, W, y - .3, y, -.3, 0, tinte(gris, .9)) }
    for (const d of [-.2, -3.9, -F + .2]) for (const s of [51.3, 53.8, 56.4, 58.7]) box(X(s), 5.9, d, .32, 11.8, .32, tinte(gris, .93))
    g.panel(W / 2, 5.9, -F, W, 11.8, 0x9c6a52)
    // Rampa de escalera entre la segunda y la cuarta losa.
    for (const [y0, y1] of [[4.1, 6.95], [7.2, 9.4], [9.7, 11.8]]) quad([X(54.2), y0, -2.4], [X(54.2), y0, -3.6], [X(57.6), y1, -3.6], [X(57.6), y1, -2.4], tinte(gris, .8))
    for (const [a, y, b, h, d] of [[52, 5.4, 1.8, 2.6, -F + .05], [55.4, 8.4, 2, 2, -F + .05]]) g.panel(X(a), y, d, b, h, 0x6a4a3c)
  } else {
    for (const y of losas) for (let d = -.9; d > -F; d -= 1) box(W / 2, y - .1, d, W, .16, .12, tinte(gris, .82))
    for (const s of [51.3, 53.8, 56.4, 58.7]) for (const k of [-.1, .1]) line(X(s) + k, 12.1, X(s) + k * 1.4, 12.8, -.2, .025, 0x6a5044)
  }
  calamina(g, detalle, 0, X(57), 2.6, 0x8f979c, .08)
  calamina(g, detalle, X(57), X(57.7), 2.62, 0x9a4a44, .08)
  calamina(g, detalle, X(57.7), W, 2.55, 0x8f979c, .08)
}

// Tienda de Comercial Garnica: dos vallas publicitarias sobre el pretil.
function vallasGarnicaCochaM(g, detalle) {
  casaCochaM(g, detalle)
  const { H, panel, label, box, quad } = g, X = regla(g, 65.7, 73.5)
  const a0 = X(65.75), a1 = X(73.4), b0 = X(66), b1 = X(72.8), d = .12
  if (!detalle) {
    caja(g, a0, a1, H - .1, 7.1, 0, .1, 0x5fa844)
    caja(g, b0, b1, 7.2, 8.8, 0, .1, 0x2f86c4)
    quad([a0 + .1, 6.4, d], [a0 + .55, 5.85, d], [a0 + .55, 6.95, d], [a0 + .55, 6.95, d], blanco)
    panel(a0 + 1.55, 6.4, d, 2, 1.1, blanco)
    quad([a0 + 2.55, 5.85, d], [a0 + 3, 6.4, d], [a0 + 2.55, 6.95, d], [a0 + 2.55, 6.95, d], blanco)
    panel(X(69.9), 6.3, d, 1.8, .8, 0xb9bdba); panel(X(71.3), 6.35, d, .7, 1.2, 0xc9cfd2)
    panel(X(72.7), 6.4, d, X(73.4) - X(72), 1.36, 0xb8283c)
    panel(X(69.9), 8, d, 2.4, 1.5, 0xd9cdb8); panel(X(69.3), 7.7, d + .006, .7, .8, 0xf4f3ee); panel(X(70.6), 8.1, d + .006, .5, .9, 0x9a6a50)
    for (const s of [67, 69.5, 72]) box(X(s), 8, -.5, .08, 3.4, .08, 0x5f6264)
  } else {
    label('HACEB', a0 + 1.55, 6.4, d + .012, 1.9, .5, 0xb8283c)
    label('LO MEJOR', X(72.7), 6.8, d + .012, 1.1, .2, blanco)
    for (const k of [-.7, -.23, .23, .7]) g.ring(X(69.9) + k, 6.62, d + .01, .1, .04, .03, 0x2f3234, 8)
    label('SAMSUNG', X(67.35), 8.05, d + .012, 2.3, .42, blanco)
    label('COMERCIAL GARNICA', X(71.95), 7.9, d + .012, 1.5, .17, blanco)
  }
}

export const fachadasCochabambaMercado = {
  casaCochaM, solarCochaM, sonyCochaM, obraLadrilloCochaM, miradoresCochaM, casaPiedraCochaM, rojaCamachoCochaM,
  ocreAltoCochaM, modaUnicaCochaM, esquinaOcreCochaM,
  entelCochaM, kennysCochaM, sanMiguelCochaM, casonaCremaCochaM, torreCremaCochaM, granateOesteCochaM, granateEsquinaCochaM,
  granateMontesCochaM, azulAmarilloCochaM, torreAzulCochaM, avicolaCochaM,
  monopolCochaM, azulOficinasCochaM, voladaCochaM, prismaCochaM, cintasCochaM, casonaEsquinaCochaM: estirado(casonaEsquinaCochaM, nivelesCasonaMontes),
  rojaCaroCochaM, torreCurvaCochaM, torreonesCochaM, estructuraCochaM, vallasGarnicaCochaM,
}
