import { ventana } from './carpinteria'
import {
  abscisa, bloque, blanco, cal, casaSucM, cornisa, enPredio, faldones, hierro, hueco, lados, lienzo, losa,
  medianeras, prisma, tejado, tono, vidriera,
} from './piezasSucreMontes'
import { fachadasBooth } from './boothSucre'
import { fachadasTorreFundem } from './torreFundem'
import { jirones, pegada } from './cercosCalle'

// Fachadas singulares de Sucre (Camacho–Presidente Montes) y Presidente
// Montes, acera oeste (Bolívar–Sucre). Panorámicas de agosto de 2015; medidas
// tomadas sobre alzados rectificados. a=0 a la izquierda mirando desde la
// calle; las abscisas de calle se pasan al predio con abscisa().
const nogal = 0x5c3424, pino = 0xc18c4b, rojizo = 0x6e3426

// ---------------------------------------------------------------------------
// Casa de tres crujías con miradores de madera en dos plantas, retirada 1,3 m
// (acera norte, entre Camacho y Washington): antepechos crema con dos listones
// oscuros, machones de laja y portones de tableros de pino.
function maderaSucM(g, detalle) {
  const { W, H, box, panel } = g, en = abscisa(g)
  const crema = 0xdccfb4, liston = 0x4a3731, V = .72
  const cuerpos = [[17.75, 21.4], [22, 27.3], [27.9, 31.4]].map(r => r.map(en))
  if (!detalle) {
    lienzo(g, 0, W, 0, 3.25, .006, 0xc9bfae, 'estuco')
    for (const y of [.55, 1.15, 2.35]) panel(W / 2, y, .012, W, .035, 0x57483f)
    lienzo(g, 0, W, 3.2, H, .006, 0xa8865f, 'ladrillo')
    for (const y of [5.75, 8.85]) panel(W / 2, y, .014, W, .36, 0x57403a)
    for (const [a0, a1] of cuerpos) {
      const x = (a0 + a1) / 2, b = a1 - a0
      bloque(g, a0, a1, 0, V, 3.25, 10.35, crema)
      for (const y of [3.3, 3.9, 4.42, 6.14, 6.78, 7.36, 9.25, 9.8]) box(x, y, V / 2 + .02, b + .06, y === 4.42 || y === 7.36 ? .1 : .055, V + .06, liston)
    }
    // Alero de calamina parda con viguetas, muy volado.
    faldones(g, { a0: -.15, a1: W + .15, d0: 1.75, d1: -8.2, y: 10.72, alto: 1.1, cumbre: .5, c: 0x74483a })
    bloque(g, 0, W, 0, .2, 10.35, 10.6, 0x8a6a4c)
  } else {
    for (let a = .3; a < W; a += .95) box(a, 10.58, .85, .1, .14, 1.7, 0x6b4a34)
    // Medidor y mirilla enrejada junto a la puerta doble.
    hueco(g, true, ['v', en(24.65), en(25.2), .9, 1.7, { reja: hierro, tile: 'cristal' }], {}, 0)
  }
  for (const [a0, a1] of cuerpos) for (const y of [5.28, 8.3]) {
    const h = y < 6 ? 1.62 : 1.78, x = (a0 + a1) / 2, b = a1 - a0
    // Paño central de cortinas claras y tiras de vidrios pequeños al borde.
    vidriera(g, detalle, x, y, b - .12, h, V + .02, { marco: pino, tinte: 0xf6f8ff, hojas: Math.round(b / .72), cruz: .3 })
    if (detalle) for (const s of lados) {
      for (let j = 1; j < 5; j++) panel(x + s * (b / 2 - .4), y + h * (j / 5 - .5), V + .056, .68, .045, pino)
      panel(x + s * (b / 2 - .76), y, V + .056, .07, h, pino)
    }
    for (const s of lados) {
      const c = s < 0 ? g.plano(a0, 0, a0, V) : g.plano(a1, V, a1, 0)
      vidriera(c, detalle, V / 2, y, V - .12, h, .012, { marco: pino, tinte: 0xf6f8ff, hojas: 1 })
    }
  }
  const madera = { col: pino, tile: 'madera', cerco: 0xa97638, rec: null }
  for (const v of [[19.7, 21.55], [22.6, 24.5], [28.4, 30.3]]) hueco(g, detalle, enPredio(en, ['p', ...v, .06, 2.27, { ...madera, hojas: 2 }]))
  for (const v of [[25.5, 26.75], [26.9, 28.1], [30.5, 31.3]]) hueco(g, detalle, enPredio(en, ['p', ...v, .06, 2.27, { ...madera, hojas: 1 }]))
  for (const [a0, a1] of [[18.7, 19.95], [20.35, 21.55], [22.5, 24.4], [25.4, 28.1], [28.5, 30.2]])
    vidriera(g, detalle, en((a0 + a1) / 2), 2.78, a1 - a0, .4, .02, { marco: pino, tile: 'cristal', hojas: Math.round((a1 - a0) / .4), cruz: null })
  if (!detalle) for (const a of [21.95, 27.6]) box(en(a), 5.3, .12, .12, 10.4, .12, 0x4b2f2b)
}

// ---------------------------------------------------------------------------
// Solar con valla de calamina a franjas empapelada de afiches; detrás, a
// cuatro metros, la casa beige de tres plantas con el cuerpo central volado.
function obraVallaSucM(g, detalle) {
  const { W, panel, box } = g, en = abscisa(g), D = -4
  const beige = 0xd2ba8c, marco = 0x6b3b2c
  const b0 = en(31.75), b1 = en(44.4)
  const casa = g.plano(b0, D, b1, D), x = a => en(a) - b0
  if (!detalle) {
    g.quad([0, .06, 0], [W, .06, 0], [W, .06, D], [0, .06, D], 0x8f8472)
    prisma(g, [[b0, D], [b1, D], [b1, -12], [b0, -12]], 0, 11.1, beige, 0xb8b0a2)
    lienzo(casa, 0, casa.W, 0, 11.1, .006, beige, 'estuco')
    bloque(casa, x(35.6), x(42), 0, .85, 3.9, 12.3, beige)
    bloque(casa, x(35.6) - .05, x(42) + .05, 0, .95, 12.3, 12.42, 0x9d8f78)
    bloque(casa, 0, casa.W, 0, .12, 11, 11.16, 0x9d8f78)
    // Valla.
    const n = Math.round(W / .52), b = W / n
    bloque(g, 0, W, -.1, -.05, .1, 3.1, 0x6b6257)
    for (let i = 0; i < n; i++) panel((i + .5) * b, 1.6, 0, b, 3.15 + (i % 3) * .05, tono(i % 2 ? 0x3a3a3c : 0xd6a72a, 'metal'), 'metal')
  } else {
    // Afiches de varias campañas pegados unos sobre otros entre 0,5 y 2,2 m.
    const campañas = [[0xdcdad2, 0x3d4a5c, 0x9c6b58], [0xb3c0c5, 0x3f5b73], [0xb26f78, 0xf0e6dd], [0x3f79a8, 0xf0efe8], [0xd2cab2, 0x7c3434], [0x55796f, 0xe9e6da], [0x43535e, 0xd9d3c0]]
    pegada(g, .2, W - .2, .5, 3, .02, campañas, { semilla: 41, b: .46, h: .56, falta: .12, mezcla: true })
    pegada(g, .35, W - .3, .78, 2, .04, campañas, { semilla: 42, b: .4, h: .54, falta: .55, mezcla: true })
    jirones(g, .2, W - .2, 1.4, 1.5, .06, { semilla: 43, densidad: 18, tintas: [0x3f79a8, 0xb26f78, 0x55796f] })
    for (let a = 1.6; a < W; a += 2.7) box(a, 1.6, -.16, .08, 3.2, .08, hierro)
  }
  const v = (a0, a1, y0, y1, d) => vidriera(casa, detalle, x((a0 + a1) / 2), (y0 + y1) / 2, a1 - a0, y1 - y0, d, { marco, tile: 'oficina', tinte: 0xd8cdbd, hojas: Math.max(1, Math.round((a1 - a0) / .8)), alf: marco })
  for (const [y0, y1] of [[5.15, 7.85], [8.75, 11.1]]) v(36.8, 40.8, y0, y1, .87)
  for (const [y0, y1] of [[4.9, 6.45], [7.85, 9.45]]) {
    v(32, 32.55, y0 + .4, y1, .02); v(33.1, 35.1, y0, y1, .02)
    v(42.35, 43.5, y0, y1, .02); v(43.8, 44.2, y0 + .4, y1, .02)
  }
}

// ---------------------------------------------------------------------------
// Esquina verde redondeada de Sucre y Washington (acera norte), con el revoque
// cuarteado, ventanas blancas y terraza de calamina plástica naranja.
function esquinaVerdeSucM(g, detalle) {
  const { W, H, box, panel, quad } = g, en = abscisa(g)
  const verde = 0x4f8a78, F = -8.5, R = 1.9, a0 = W - R
  const arco = Array.from({ length: 7 }, (_, i) => {
    const t = i / 6 * Math.PI / 2
    return [a0 + R * Math.sin(t), -R + R * Math.cos(t)]
  })
  if (!detalle) {
    prisma(g, [[0, 0], ...arco, [W, F], [0, F]], 0, H, verde, 0xb9b3a5)
    lienzo(g, 0, a0, 0, H, .006, verde, 'estuco')
    const vuelta = (y, h, d, c) => {
      for (let i = 0; i < 6; i++) {
        const [a, p] = arco[i], [b, q] = arco[i + 1], k = i / 6 * Math.PI / 2, l = (i + 1) / 6 * Math.PI / 2
        const o = (s, u, t) => [s + d * Math.sin(t), y, u + d * Math.cos(t)]
        const [p0, p1] = [o(a, p, k), o(b, q, l)]
        quad(p0, p1, [p1[0], y + h, p1[2]], [p0[0], y + h, p0[2]], c)
        quad([a, y + h, p], [p0[0], y + h, p0[2]], [p1[0], y + h, p1[2]], [b, y + h, q], c)
      }
      bloque(g, 0, a0, 0, d, y, y + h, c)
    }
    vuelta(0, .45, .03, 0x8d8a80)
    vuelta(6.72, .14, .07, 0xe4e6de)
    vuelta(3.2, .07, .04, 0x35604f)
    vuelta(H - .22, .24, .16, 0xe4e6de)
    // Cobertizo naranja de la terraza.
    for (let i = 0; i < 8; i++) quad([.1 + i * .46, H + 1.2, -.5], [.1 + (i + 1) * .46, H + 1.2, -.5], [.1 + (i + 1) * .46, H + 2, -4], [.1 + i * .46, H + 2, -4], i % 2 ? 0xe88a3a : 0xd96f2a)
    for (const a of [.2, 3.6]) box(a, H + .6, -.6, .07, 1.2, .07, hierro)
  } else {
    // Placa azul de la calle y grietas del revoque.
    box(en(85.9), 2.95, -.12, .55, .32, .06, 0x2a62a8)
    g.label('CALLE SUCRE', en(85.9), 2.95, -.08, .48, .08, cal)
    for (const [a, y, b, z] of [[.7, 5.4, 1.5, 5.15], [1.5, 5.15, 2.2, 5.35], [.4, 3.7, 1.2, 3.55], [1.8, 6.4, 2.5, 6.1]]) g.line(a, y, b, z, .012, .03, 0x9db3a4)
  }
  const claro = { marco: 0xeceee6, hojas: 3, rec: 0xe4e6de, m: .1, alf: 0xe4e6de, tile: 'cortina' }
  hueco(g, detalle, ['v', .55, 2.35, .9, 2.2, { ...claro, reja: 0xe9ebe4, barras: true }])
  hueco(g, detalle, ['v', .6, 2.3, 3.8, 5, claro])
  hueco(g, detalle, ['v', .45, 2.35, 7.05, 8.1, claro])
  const s = Math.PI / 4, m = [a0 + R * Math.sin(s), -R + R * Math.cos(s)], q = .62
  const curva = g.plano(m[0] - q * Math.cos(s), m[1] + q * Math.sin(s), m[0] + q * Math.cos(s), m[1] - q * Math.sin(s))
  hueco(curva, detalle, ['v', .1, 1.14, 7.05, 8.1, { ...claro, hojas: 2 }], {}, .06)
}

// ---------------------------------------------------------------------------
// Casa blanca de tres plantas (acera sur, junto a Camacho): mirador de
// cemento sin pintar y galería superior con parteluces de madera.
function galeriaAltaSucM(g, detalle) {
  const { W, H, box, panel } = g, en = abscisa(g)
  casaSucM(g, detalle)
  const y0 = 7.95, y1 = 9.75
  if (!detalle) {
    panel(W / 2, (y0 + y1) / 2, .012, W - .7, y1 - y0, 0x6d675d)
    panel(W / 2, y0 + .5, .02, W - .8, .95, 0xffffff, 'cortina')
    for (const a of [0, .37, .52, 1]) box(.17 + a * (W - .34), (y0 + y1) / 2, .1, .3, y1 - y0, .2, blanco)
    g.quad([-.1, H - .15, .75], [W + .15, H - .3, .75], [W + .15, H + .55, -7.5], [-.1, H + .7, -7.5], 0xb9aea0)
    bloque(g, -.1, W + .15, .7, .78, H - .3, H - .12, 0xe5e2da)
  } else {
    // Parteluces, en parte vencidos.
    for (const [a, b] of [[.8, .8], [1.5, 1.5], [2.05, 2.05], [4.5, 4.65], [5.1, 5.3], [5.7, 5.95]]) g.line(a, y0, b, y0 + 1.15, .06, .08, 0x5a3c2e)
    for (const [a, b] of [[.35, 2.6], [4, 6.4]]) box((a + b) / 2, y0 + 1.1, .06, b - a, .07, .07, 0x5a3c2e)
    ventana(g, true, en(78.75), 8.85, .75, 1.6, nogal, 'visillo', .05, 2)
  }
}

// ---------------------------------------------------------------------------
// Oficina de Migración: cerámica rojiza, cornisa blanca con ménsulas y pretil
// de recuadros. Abscisas desde Presidente Montes (a=0 al este).
function migracionSucM(g, detalle) {
  const { W, H, box, panel, label } = g, en = abscisa(g)
  const ceramica = 0x86503c, junta = 0xa98a78, marfil = 0xefe8d8
  if (!detalle) {
    lienzo(g, 0, W, 0, 4.45, .006, ceramica)
    lienzo(g, 0, W, 0, .5, .012, 0x74432f)
    lienzo(g, 0, W, 4.45, H, .006, 0xe5cfa2, 'estuco')
    bloque(g, 0, W, 0, .16, 4.42, 4.6, marfil)
    bloque(g, 0, W, 0, .62, 5.28, 5.42, marfil)
    bloque(g, 0, W, 0, .5, 5.18, 5.28, marfil)
    bloque(g, 0, W, 0, .2, 5.42, 6.05, marfil)
    cornisa(g, 6.05, H, .5, marfil)
    losa(g)
  } else {
    for (let a = .43; a < W; a += .43) panel(a, 2.22, .014, .02, 4.4, junta)
    for (let y = .43; y < 4.4; y += .43) panel(W / 2, y, .015, W, .02, junta)
    for (let a = .5; a < W; a += 1.95) {
      box(a, 4.95, .2, .2, .5, .4, marfil)
      box(a, 4.78, .12, .16, .35, .24, 0xd9cfba)
      panel(a + .95, 5.74, .212, 1.35, .3, 0xf9f7f0)
    }
    label('JENNY TE AMO', en(28.9), 1.75, .03, 1.2, .26, 0x3a2723, 0, .25)
  }
  const puerta = { col: 0x3c4650, hojas: 2, montante: .75, vidrio: 'malla', rec: 0x6a3026, m: .16, cerco: 0x343c44 }
  for (const v of [[29.85, 30.95], [33.75, 34.85], [37.1, 38.4]]) hueco(g, detalle, enPredio(en, ['p', ...v, .3, 3.4, puerta]))
  const x = en(34.6)
  if (!detalle) {
    for (const v of [30.4, 34.3, 37.75]) bloque(g, en(v) - .8, en(v) + .8, 0, .3, 0, .28, 0x9d9488)
    bloque(g, x - 1.75, x + 1.75, .02, .16, 3.1, 4.3, 0xf4f4f0)
    panel(x, 3.17, .17, 3.4, .06, 0x2f6d46)
    g.ring(x + .9, 4.18, .17, .02, .02, .05, 0x2c6fae, 8)
    panel(en(32.4), 2.95, .045, .28, .18, 0x24452f)
  } else {
    label('Estado Plurinacional de Bolivia', x - .7, 4.18, .175, 1.3, .07, 0x55565a)
    label('DIGEMIG', x + 1.3, 4.18, .175, .6, .1, 0x55565a)
    label('835', en(32.4), 2.95, .06, .2, .1, 0xd9c84a)
    label('DIRECCIÓN GENERAL DE', x + .1, 3.95, .175, 2.6, .16, 0x33363c)
    label('MIGRACIÓN', x + .1, 3.67, .175, 2.75, .34, 0x23262c)
    label('ORURO', x + .25, 3.36, .175, 1.1, .15, 0xb3343a)
    g.ring(x - 1.45, 4.08, .175, .07, .07, .03, 0x3a7f4b, 10)
  }
}

// ---------------------------------------------------------------------------
// Casa rosada art déco al fondo de un jardín con verja blanca. a=0 al este.
function jardinSucM(g, detalle) {
  const { W, box, panel, quad, railing } = g, en = abscisa(g)
  const rosa = 0xc98a8e, rosaPalo = 0xd8a3a2, D = -6, fondo = -13, piedra = 0x9c9488
  const c0 = en(44.2), c1 = W, cu = en(46.6)
  if (!detalle) {
    quad([0, .05, 0], [W, .05, 0], [W, .05, D], [0, .05, D], 0x97886f)
    quad([en(43.9), .06, -.3], [en(46), .06, -.3], [en(46), .06, D], [en(43.9), .06, D], 0xc3b8a6)
    quad([en(46.4), .07, -.4], [W - .3, .07, -.4], [W - .3, .07, D + 1], [en(46.4), .07, D + 1], 0x6f8350)
    // Cuerpo de la casa, con el salón curvo adelantado al este del ingreso.
    prisma(g, [[c0, D], [c1, D], [c1, fondo], [c0, fondo]], 0, 3.95, rosa, 0xb7aea3)
    const n = 7, R = 1.5, curva = Array.from({ length: n + 1 }, (_, i) => {
      const t = Math.PI * (1 - i / n)
      return [cu + 1.6 + R * Math.cos(t), D + R * .8 * Math.sin(t)]
    })
    prisma(g, curva, 0, 3.75, rosaPalo, 0xb7aea3)
    for (const y of [.75, 2.95, 3.75]) prisma(g, curva.map(([a, d], i) => [a + (i / n - .5) * .16, d + .08]), y, y + .16, blanco)
    for (const y of [2.95, 3.95]) bloque(g, c0, c1, D - .02, D + .14, y, y + .16, blanco)
    // Tapia lateral del garaje y edificio posterior.
    prisma(g, [[0, 0], [.18, 0], [.18, D - 3], [0, D - 3]], 0, 3.1, 0xc58f92)
    prisma(g, [[.18, D - 1], [c0, D - 1], [c0, fondo], [.18, fondo]], 0, 3.3, 0xb9828a, 0xa49b90)
    for (let k = 0; k < 4; k++) box(en(45), .1 + k * .14, D + .9 - k * .24, 1.5, .2 + k * .02, .5, 0xb8aea2)
    panel(en(45), 1.75, D + .03, 1.05, 2.2, tono(rojizo, 'madera'), 'madera')
    // Bandera extendida en la ventana del salón.
    for (const [i, c] of [0xc22b32, 0xf2c230, 0x1e7d4b].entries()) panel(cu + 1.6, 2.35 - i * .3, D + 1.24, 1.2, .3, c)
    // Murete y pilares de la verja.
    bloque(g, en(44), W, -.3, -.06, 0, .55, 0xb58a86)
    for (const a of [44.35, 46.3, 49.4]) {
      box(en(a), 1.2, -.18, .5, 2.4, .42, piedra)
      box(en(a), 2.45, -.18, .6, .12, .52, 0xe1dcd2)
    }
  } else {
    for (const [a0, a1] of [[44.65, 46], [46.6, 49.1]]) {
      railing(en((a0 + a1) / 2), .55, -.18, en(a1) - en(a0), 1.55, 0xf4f4f0)
      const n = Math.round((a1 - a0) / .62)
      for (let i = 0; i < n; i++) g.arch(en(a0) + (en(a1) - en(a0)) * (i + .5) / n, 2.1, -.175, .22, .24, .035, 0xf4f4f0, null, 8, 0)
    }
    // Portón blanco de verja con la puerta ciruela en medio.
    railing(en(42.35), .12, -.18, en(44) - en(40.8), 2.15, 0xf4f4f0)
    for (const a of [40.85, 41.85, 42.85, 43.95]) box(en(a), 1.2, -.18, .08, 2.4, .08, 0xf4f4f0)
    panel(en(42.35), 1.15, -.14, .9, 2, 0x6a4054)
    for (const a of [41.35, 43.4]) panel(en(a), .5, -.15, .85, .75, 0xf4f4f0)
    for (const [a, h] of [[47, .8], [48.2, .65], [48.8, .9]]) {
      box(en(a), .35, -1.4, .9, h, .9, 0x55733f)
      box(en(a) + .2, .7, -1.5, .5, h * .5, .5, 0x688a4c)
    }
  }
}

// ---------------------------------------------------------------------------
// Edificio de la Clínica de Jean's «San Luis»: bajo gris con dos comercios,
// primer piso verde claro con ventanas en arco y dos plantas blancas voladas.
function jeansSucM(g, detalle) {
  const { W, H, box, panel, label, arch } = g, en = abscisa(g)
  const V = 1.05
  if (!detalle) {
    lienzo(g, 0, W, 0, 3.7, .006, 0x8d8f92, 'estuco')
    lienzo(g, 0, W, 0, .7, .012, 0x77736c, 'piedra')
    lienzo(g, 0, W, 3.7, 6.3, .006, 0xb4d2b0, 'estuco')
    bloque(g, 0, W, 0, .16, 3.62, 3.78, cal)
    bloque(g, 0, W, 0, V, 6.3, H, 0xefeee8)
    for (const y of [6.3, 8.95]) bloque(g, -.02, W + .02, 0, V + .12, y, y + .2, 0xd6d4cc)
    bloque(g, -.05, W + .05, 0, V + .25, H - .1, H + .12, 0xc9c6bd)
    for (const s of [.12, W - .12]) bloque(g, s - .12, s + .12, 0, .16, 0, 6.3, cal)
    bloque(g, en(49.85), en(52.1), .02, .5, 2.35, 3.4, 0x2a2022)
    panel(en(51.6), 2.88, .51, 1, 1, 0xb52a34)
    bloque(g, en(52.85), en(56.75), .02, .14, 2.75, 3.6, 0xf4e8d8)
    panel(en(53.25), 1.65, .02, .8, 2.1, 0xf0ece2)
    panel(en(56.45), 1.6, .02, .55, 2.2, 0xe9ecef)
  } else {
    label("CLÍNICA DE JEAN'S", en(54.8), 3.36, .155, 3.5, .34, 0xc23b2a)
    panel(en(54.8) + 1.43, 3.47, .155, .05, .11, 0xc23b2a)
    label('"SAN LUIS"', en(54.8), 2.96, .155, 1.9, .28, 0xc23b2a)
    label('Centro de Adelgazamiento', en(50.45), 3.27, .515, .96, .09, 0xe9ddd6)
    label('Corporal y Estético', en(50.45), 3.15, .515, .8, .09, 0xe9ddd6)
    label('SPINNING', en(50.35), 2.55, .515, .8, .14, 0xe9ddd6)
    label('MASAJES', en(51.6), 2.9, .525, .85, .17, cal)
    for (const [t, y] of [['Arreglos en gral.', 2.45], ['Los trabajos', 2.22], ['son originales', 2.08]]) label(t, en(53.25), y, .03, .72, .1, 0x3f7a6e)
    for (const [t, y] of [['Realizamos todo', 2.52], ['tipo de trabajos', 2.38], ["en jean's:", 2.24], ['cambio de cierres,', 2], ['subir largos', 1.86]]) label(t, en(56.4), y, .03, .4, .07, 0x2f5f8a)
  }
  hueco(g, detalle, enPredio(en, ['p', 50.1, 51.1, .06, 2.3, { col: 0x7a4a2c, rec: null }]))
  hueco(g, detalle, enPredio(en, ['t', 53.8, 56.1, .06, 2.6, { tile: 'ropa', marco: 0xc9a23f }]))
  for (const a of [50.3, 51.45, 52.6, 53.75, 54.9, 56.05]) {
    const x = en(a)
    if (!detalle) {
      panel(x, 4.72, .02, .78, 1.35, 0x5a5048)
      arch(x, 5.4, .05, .39, .39, .11, cal, 0x5a5048, 10, .03)
      panel(x, 4.72, .03, .66, 1.3, 0xffffff, 'cortina')
      box(x, 4, .09, 1, .1, .18, cal)
    } else {
      for (const s of lados) panel(x + s * .39, 4.72, .06, .07, 1.35, 0x74452e)
      panel(x, 4.95, .062, .72, .06, 0x74452e)
    }
  }
  if (!detalle) losa(g)
  medianeras(g, detalle)
  for (const y of [7.65, 10.1]) vidriera(g, detalle, W / 2, y, W - .7, 1.35, V + .015, { marco: 0xaaa79f, tile: 'visillo', tinte: 0xe9edf2, hojas: 8 })
}

// ---------------------------------------------------------------------------
// Edificio de ladrillo rosado (acera sur): bajo retirado con dos puertas tras
// una verja negra, mirador de ventanales metálicos y dos plantas voladas de
// sofito inclinado.
function ladrilloRejaSucM(g, detalle) {
  const { W, H, box, railing } = g, en = abscisa(g)
  const rosado = 0xc59a8d, sofito = 0xcbb387, losa = 0xddd5c6, D = -2.2, F = -9.5
  const acero = { marco: 0x4a4b4d, tile: 'cristal', tinte: 0xffffff }
  const atras = g.plano(0, D, W, D)
  if (!detalle) {
    g.quad([0, .06, 0], [W, .06, 0], [W, .06, D], [0, .06, D], 0xa39c91)
    prisma(g, [[0, D], [W, D], [W, F], [0, F]], 0, 3.2, 0x8a6255)
    lienzo(atras, 0, W, 0, 3.2, .006, 0x8f6b5e, 'ladrillo')
    prisma(g, [[0, 0], [W, 0], [W, F], [0, F]], 3.2, 5.95, rosado)
    lienzo(g, 0, W, 3.2, 5.95, .006, rosado, 'pintado')
    // Pisos altos: cada losa sale más que la inferior, con la cara inferior
    // inclinada y revocada.
    prisma(g, [[0, .1], [W, .1], [W, F], [0, F]], 5.95, H, rosado, 0xb5aea2)
    lienzo(g, 0, W, 5.95, H, .106, rosado, 'pintado')
    for (const [y, h, v] of [[5.95, .2, .35], [8.1, .75, .95], [10.3, .75, 1.2]]) {
      g.quad([0, y, .12], [W, y, .12], [W, y + h, v], [0, y + h, v], sofito)
      bloque(g, 0, W, .1, v, y + h, y + h + .14, losa)
      for (const a of [0, W]) g.quad([a, y, .1], [a, y + h, v], [a, y + h + .1, v], [a, y + h, .1], losa)
    }
    bloque(g, 0, W, -.1, .12, 3.05, 3.25, losa)
    for (const a of [.25, W * .5, W - .25]) bloque(g, a - .16, a + .16, D, D + .3, 0, 3.1, 0x6f4b43)
    // Mirador trapecial del primer piso, junto a la esquina.
    prisma(g, [[en(70.6), 0], [en(71.4), .6], [en(74.1), .6], [en(74.7), 0]], 3.35, 5.75, rosado, losa)
    // Medianera oeste de ladrillo con la estructura vista.
    for (const [m, y0] of [[g.plano(0, F, 0, 0), 4.6], [g.plano(W, 0, W, F), 5]]) {
      lienzo(m, 0, m.W, y0, H, .02, 0xb06a4c, 'ladrillo')
      for (const y of [5.95, 8.6]) m.panel(m.W / 2, y, .03, m.W, .28, 0xb9b0a3)
      for (const f of [.3, .65]) m.panel(m.W * f, (y0 + H) / 2, .032, .28, H - y0, 0xb9b0a3)
    }
    bloque(g, 0, W, -.1, .02, 0, .16, 0x8c867c)
  } else {
    railing(W / 2, .16, -.04, W - .1, 1.95, 0x1d1e20)
    for (const a of [.05, W * .36, W * .54, W - .05]) box(a, 1.1, -.04, .08, 2.2, .08, 0x1d1e20)
    box(en(73.1), 1.95, .02, .34, .3, .05, 0xe9ecef)
    for (const y of [8.1, 10.3]) for (const f of [.02, .34, .67, .98]) g.line(W * f, y + .02, W * f, y + .75, .55, .12, 0x9a8a68)
  }
  for (const a of [.3, .74]) hueco(atras, detalle, ['p', W * a - .8, W * a + .8, .1, 2.3, { col: 0x7b4a30, hojas: 2 }], {}, 0)
  if (!detalle) atras.panel(W * .52, 1.5, .02, .75, 1.5, 0x9cc98c)
  const frente = g.plano(en(71.4), .6, en(74.1), .6)
  vidriera(frente, detalle, frente.W / 2, 4.7, frente.W - .1, 1.6, .015, acero)
  for (const [a, d, b, e] of [[70.6, 0, 71.4, .6], [74.1, .6, 74.7, 0]]) {
    const c = g.plano(en(a), d, en(b), e)
    vidriera(c, detalle, c.W / 2, 4.7, c.W - .1, 1.6, .015, { ...acero, hojas: 1 })
  }
  vidriera(g, detalle, en(76.3), 4.7, 2.7, 1.6, .02, acero)
  for (const [y, d] of [[7.3, .12], [9.65, .12]]) for (const [a0, a1] of [[70.7, 73.2], [74, 77.9]])
    vidriera(g, detalle, en((a0 + a1) / 2), y, a1 - a0, 1.2, d, acero)
}

// ---------------------------------------------------------------------------
// Casa baja lila y blanca de la esquina sureste de Washington. El paño de
// Sucre termina en la ochava de la puerta vidriada de «Punto Viva»; la ochava
// la dibuja este lote y el costado, el de Washington. a=W en la esquina.
const lila = 0xbab7c0, piedraLila = 0x9a938b, verdeViva = 0xa9c897
function esquinaLilaSucM(g, detalle) {
  const { W, H, box, panel, label } = g, CH = 2.3, f = W - CH, F = -6
  if (!detalle) {
    prisma(g, [[0, 0], [f, 0], [W, -CH], [W, F], [0, F]], 0, H, lila, 0xa79f94)
    lienzo(g, 0, f, .95, H, .006, lila, 'estuco')
    lienzo(g, 0, f, 0, .95, .014, piedraLila, 'piedra')
    panel(f - .45, 2.3, .012, .85, 2.7, verdeViva)
    cornisa(g, H - .75, H, .5, 0xe6e2dc, 0, f + .1)
    faldones(g, { a0: 0, a1: f + .3, d0: .55, d1: F, y: H, alto: .9, c: 0x8f8a84 })
  } else {
    for (const [t, y] of [['PRINCESA', 2.05], ['SHECCID TE AMO', 1.8], ["T'NECESITO", 1.56]]) label(t, 1.25, y, .03, 1.5, .19, 0x2b2b30)
    box(f - .5, H - .3, .35, .1, .9, .1, 0xe9e9e6, .5)
  }
  const c = g.plano(f, 0, W, -CH), C = c.W / 2
  if (!detalle) {
    lienzo(c, 0, c.W, 0, H, .006, 0xe9e7e4, 'estuco')
    lienzo(c, 0, C - .7, 0, 2.9, .012, verdeViva)
    for (const s of lados) lienzo(c, s < 0 ? 0 : C + .75, s < 0 ? C - .75 : c.W, 0, .95, .016, piedraLila, 'piedra')
    cornisa(c, H - .75, H, .5, 0xe6e2dc, -.1, c.W + .1)
    g.quad([f, H + .02, .55], [W + .55, H + .02, -CH], [W - 1.2, H + .85, F * .5], [f, H + .85, F * .5], 0x8f8a84)
    c.ring(C + 1.15, 2.5, .02, .001, .001, .3, 0x4a5f96, 16)
  } else {
    c.label('PUNTO VIVA', C + 1.15, 2.5, .03, .5, .1, cal)
    for (const x of [-.32, .32]) for (const y of [1.3, 1.85]) c.panel(C + x, y, .05, .42, .42, 0xd8d3c8)
    c.label('TE AMO', C - 1.05, 1.75, .03, .75, .2, 0x2b332c, 0, .15)
  }
  hueco(c, detalle, ['p', C - .68, C + .68, .2, 2.95, { col: 0x7c3b34, hojas: 2, montante: .5, vidrio: 'cristal', rec: null }])
}
function costadoLilaSucM(g, detalle) {
  const { W, H } = g, a0 = 2.35, x = (a0 + W) / 2
  if (!detalle) {
    prisma(g, [[a0, 0], [W, 0], [W, -5], [a0, -5]], 0, H, 0xe3dfdd, 0xa79f94)
    lienzo(g, a0, W, .9, H, .006, 0xe3dfdd, 'estuco')
    lienzo(g, a0, W, 0, .9, .014, piedraLila, 'piedra')
    cornisa(g, H - .75, H, .5, 0xe6e2dc, a0, W)
    faldones(g, { a0, a1: W, d0: .55, d1: -5, y: H, alto: .9, c: 0x8f8a84 })
  }
  hueco(g, detalle, ['v', x - .5, x + .5, 1.05, 2.5, { reja: hierro, rec: 0xf3f1ec }])
}

// ---------------------------------------------------------------------------
// Punto Viva, esquina suroeste de Sucre y Presidente Montes: planta alta ocre
// bajo un alero de calamina muy volado y planta baja blanca con la ola verde
// de la marca. a=0 en la esquina.
function vivaSucM(g, detalle) {
  const { W, H, box, panel, quad, label, ring } = g, en = abscisa(g)
  const verde = 0x8fc048
  if (!detalle) {
    lienzo(g, 0, W, 0, 4.7, .006, 0xd9d8d2, 'estuco')
    lienzo(g, 0, W, 4.7, H, .006, 0xd3ae76, 'estuco')
    const ola = a => .85 + 1.95 * Math.pow(Math.max(0, a / W - .18) / .82, 2.1)
    for (let i = 0; i < 12; i++) {
      const a = W * i / 12, b = W * (i + 1) / 12
      quad([a, 0, .013], [b, 0, .013], [b, ola(b), .013], [a, ola(a), .013], verde)
    }
    cornisa(g, H - .8, H, .85, 0x9b8569, -.7, W + .1)
    faldones(g, { a0: -.8, a1: W + .15, d0: 1.05, d1: -7.5, y: H + .02, alto: 1.1, c: 0x7c7770 })
    ring(en(2.35), 2.95, .02, .001, .001, .52, 0x5b6488, 20)
    ring(en(2.75), 3.35, .022, .001, .001, .17, 0x5b6488, 12)
    box(en(.05), 3.55, .05, .7, .2, .05, 0xe4ad2e)
  } else {
    label('VIVA', en(4.1), 4.02, .03, 2.15, .58, verde)
    label('ESTÁS VIVO', en(4.65), 3.55, .03, 1.1, .13, 0x6f7070)
    label('PUNTO', en(2.25), 2.95, .04, .72, .2, cal)
    label('VIVA', en(3.35), 2.95, .03, .85, .2, verde)
    label('SUCRE', en(2.75), 1.28, .03, 1.3, .26, 0x2a2a2c)
    label('AMAR', en(2.2), 1.6, .03, .9, .24, 0x4d9cc4, 0, .15)
    label('TE QUIERE', en(3.4), 1.62, .03, 1, .18, 0x4d9cc4)
    label('BCP', en(.15), 3.55, .08, .26, .1, 0x203a70)
  }
  const reja = { marco: 0x6f5a48, reja: 0x5f5348, tile: 'visillo', rec: null, hojas: 2 }
  for (const [a0, a1] of [[.6, 1.65], [4, 5.05]]) hueco(g, detalle, enPredio(en, ['v', a0, a1, .6, 3.15, reja]))
  for (const [a0, a1] of [[.5, 1.65], [4.1, 5.25]]) hueco(g, detalle, enPredio(en, ['v', a0, a1, 5, 6.65, { ...reja, rec: 0xcaa56d, m: .08 }]))
}

// La misma casa sobre Presidente Montes: puerta verde, toldo del centro de
// llamadas, ventana enrejada y la ola clara. a=W en la esquina de Sucre.
function vivaMontesSucM(g, detalle) {
  const { W, H, panel, quad, label, ring } = g, k = W / 9.4, x = a => a * k
  const verde = 0x8fc048, claro = 0xb5d58c, azulViva = 0x5b6488, ocre = 0xd3ae76
  if (!detalle) {
    lienzo(g, 0, W, 0, 4.7, .006, 0xe4e4dc, 'estuco'); lienzo(g, 0, W, 4.7, H, .006, ocre, 'estuco')
    quad([0, 0, .013], [x(6.2), 0, .013], [x(5.4), 4.7, .013], [0, 4.7, .013], verde)
    quad([0, 3.5, .018], [x(4.3), 3.5, .018], [x(4), 4.7, .018], [0, 4.7, .018], 0x9fcdb0)
    quad([x(6.2), 0, .013], [W, 0, .013], [W, 1.1, .013], [x(6), 1.9, .013], verde)
    ring(x(7.3), 2.75, .02, .001, .001, .78, claro, 22)
    lienzo(g, 0, W, 0, .45, .02, 0x9c9d84)
    cornisa(g, H - .8, H, .85, 0x9b8569, -.1, W + .7)
    faldones(g, { a0: -.15, a1: W + .8, d0: 1.05, d1: -7.5, y: H + .02, alto: 1.1, c: 0x7c7770 })
    bloque(g, 0, x(4.1), 0, .5, 2.95, 3.85, 0x2f9a6c); bloque(g, 0, x(4.1), .5, .52, 2.88, 3.08, 0x24446e)
    ring(x(3.05), 2, .02, .001, .001, .42, 0xf0efe8, 18); ring(x(3.18), 2.04, .024, .001, .001, .26, azulViva, 16)
  } else {
    for (const a of [.35, 2.9]) { ring(x(a), 3.5, .53, .001, .001, .3, 0xeef0e8, 18); ring(x(a) + .14, 3.52, .535, .001, .001, .18, azulViva, 14); label('VIVA', x(a) + .14, 3.5, .54, .3, .1, 0xc8dc6a) }
    label('CENTRO DE LLAMADAS', x(2.75), 2.98, .53, 1.5, .11, 0xf0efe8)
    label('PUNTO VIVA', x(3.1), 2.02, .03, .8, .13, 0xf0efe8); label('MÁS CERCA', x(3.05), 1.35, .02, .9, .13, azulViva); label('DE TU CASA', x(3.05), 1.18, .02, .9, .13, azulViva)
    label('VIVA', x(8.45), 4.15, .02, 1.5, .5, verde); label('SUCRE', x(6.75), 3.62, .05, .6, .12, 0x26262a)
    panel(x(6.75), 3.62, .04, .75, .2, 0xd9b63e)
  }
  hueco(g, detalle, ['p', x(1), x(2.15), .12, 2.8, { hoja: 0x9cc24f, rec: 0x86b244, m: .1 }])
  const reja = { marco: 0xe2ded2, reja: 0xcfcac0, tile: 'visillo', rec: null, hojas: 2 }
  hueco(g, detalle, ['v', x(4.35), x(5.65), .75, 3.35, reja])
  for (const [a0, a1] of [[1.35, 2.5], [4.5, 5.75]]) hueco(g, detalle, ['v', x(a0), x(a1), 5, 6.75, { ...reja, rec: 0xcaa56d, m: .08 }])
}

// ---------------------------------------------------------------------------
// Unidad Educativa Adolfo Mier: ladrillo pintado de naranja con fajas azules,
// columnas redondas azules y remate verde agua. a=0 al sur (Sucre).
function adolfoMierSucM(g, detalle) {
  const { W, H, box, panel, label, round } = g, en = abscisa(g)
  const naranja = 0xc96c47, azulMier = 0x274b74, verde = 0x2f7f72
  if (!detalle) {
    lienzo(g, 0, W, .8, H - .9, .006, naranja, 'pintado')
    lienzo(g, 0, W, 0, .8, .012, azulMier)
    bloque(g, 0, W, 0, .1, 6.3, 7, azulMier)
    bloque(g, 0, W, 0, .06, 7, 7.75, 0xd9bd87)
    bloque(g, -.02, W + .02, 0, .45, 7.72, H, verde)
    bloque(g, 0, W, 0, .55, 3.42, 3.75, azulMier)
    panel(W / 2, 3.41, .3, W, .02, 0x9e9a92)
    faldones(g, { a0: -.02, a1: W + .02, d0: .5, d1: -9, y: H, alto: 1, c: 0x86908b })
    for (const a of [31.2, 36.9]) round(en(a), 0, 3.42, .36, .17, azulMier, .17, 12)
    for (const a of [30.1, 41.2]) box(en(a), 5.35, .16, .13, 3.9, .13, verde)
    for (const a of [28.75, 39.55]) box(en(a), 1.75, .12, .12, 3.4, .12, verde)
    for (const a of [27.4, 33.55, 36.3, 38.75, 41.9]) bloque(g, en(a) - .3, en(a) + .3, 0, .14, 3.75, 6.3, naranja)
    // Mirador trapecial y ventanas altas tapadas sobre el ingreso.
    prisma(g, [[en(36.55), 0], [en(37), .5], [en(38.35), .5], [en(38.75), 0]], 4.05, 6.3, naranja, azulMier)
    for (const [a0, a1] of [[31.8, 33.3], [33.9, 35.5]]) panel(en((a0 + a1) / 2), 5.65, .02, a1 - a0, 1.3, 0xb98a4e)
    // Ingreso con portón metálico abierto.
    panel(en(34.1), 1.5, .02, 2.4, 2.95, 0x262325)
    for (const s of lados) box(en(34.1) + s * 1.22, 1.5, .1, .1, 3, .16, 0x6c7884)
    box(en(34.1), 2.85, .1, 2.5, .28, .16, 0x6c7884)
    bloque(g, en(32), en(35), .55, .63, 4.15, 5.35, 0xeceae4)
    // Quiosco rojo de chapa junto a la casona.
    box(en(41.1), .95, .32, 2, 1.8, .5, 0xa92f33)
    g.quad([en(41.1) - 1.1, 1.75, .62], [en(41.1) + 1.1, 1.75, .62], [en(41.1) + 1.1, 2.15, .05], [en(41.1) - 1.1, 2.15, .05], 0xc03a3c)
    panel(en(34.1) - 2.25, 2.1, .03, .28, .5, 0xd9d3c2)
  } else {
    label('UNIDAD', en(33.45), 5.17, .645, 1.05, .2, 0x263f84)
    label('EDUCATIVA', en(33.45), 4.94, .645, 1.5, .2, 0x263f84)
    label('"ADOLFO MIER"', en(33.5), 4.66, .645, 2.7, .3, 0x263f84)
    label('1936 - 2007', en(33.5), 4.33, .645, 1.7, .2, 0x263f84)
    for (const s of lados) g.ring(en(33.5) + s * 1.18, 5.08, .645, .001, .001, .13, s < 0 ? 0x7fa3c9 : 0x2f5fa0, 10)
    for (let i = 0; i < 6; i++) for (const s of lados) panel(en(34.1) + s * (1.12 - i * .07), 1.4, .07, .025, 2.7, 0x7a8791)
    for (let i = 1; i < 6; i++) panel(en(41.1) - 1 + i * .33, .95, .58, .03, 1.7, 0x7e2227)
    label('PLACA', en(36.2), 2.45, .04, .3, .07, 0x3a372f)
  }
  const claro = { marco: 0x2f6f68, alf: verde, tile: 'visillo', hojas: 1, rec: null }
  for (const v of [[26.6, 27.55, 4.75, 6.25], [28.4, 29.25, 4.7, 6.25], [39.3, 40.2, 4.6, 6.2], [42.2, 42.95, 5.4, 5.85],
    [26.4, 27.35, 1.85, 2.95], [29.05, 29.9, 1.85, 3], [36.95, 38.1, 1.8, 3], [39.95, 40.85, 1.85, 3]])
    hueco(g, detalle, enPredio(en, ['v', ...v, claro]))
  const m = g.plano(en(37), .5, en(38.35), .5)
  hueco(m, detalle, ['v', .08, m.W - .08, 4.95, 6.25, claro], {}, .01)
}

// ---------------------------------------------------------------------------
// Casona de adobe con portada en arco y puerta de recerco dentado, ambos verde
// agua (Presidente Montes). a=0 al sur.
function casonaArcoSucM(g, detalle) {
  const { W, H, box, panel, arch, line } = g, en = abscisa(g)
  const verde = 0x5bb59d, revoque = 0xcfc5b1, hojaRoja = 0x5d3029
  const xa = en(53.45), xp = en(47.25), r = .66, y0 = 2.55
  if (!detalle) {
    lienzo(g, 0, W, 0, H, .006, revoque, 'estuco')
    lienzo(g, 0, W, 0, .5, .016, 0x9a7a72, 'piedra')
    panel(xa, y0 / 2 + .1, .012, 2 * r + .72, y0 + .2, verde)
    arch(xa, y0, .07, r, r, .36, verde, 0x4b2c26, 16, .05)
    panel(xa, y0 / 2 + .05, .03, 2 * r, y0, tono(hojaRoja, 'porton'), 'porton')
    for (const s of lados) box(xa + s * (r + .18), y0, .09, .46, .14, .18, verde)
    box(xa, y0 + r + .22, .1, .3, .42, .2, verde)
    panel(xp, 1.55, .012, 1.5, 2.95, verde)
  } else {
    for (let i = 0; i < 6; i++) for (const s of lados) box(xp + s * .77, .55 + i * .46, .05, .2, .24, .07, verde)
    for (let j = 1; j < 8; j++) line(xa, y0, xa + r * .94 * Math.cos(j * Math.PI / 8), y0 + r * .94 * Math.sin(j * Math.PI / 8), .04, .035, 0x8a5b4c)
    box(xa, y0, .06, 2 * r, .08, .08, 0x6d3b31)
  }
  tejado(g, detalle, { d0: .5, alto: 1.6 })
  hueco(g, detalle, ['p', xp - .5, xp + .5, .3, 2.75, { col: hojaRoja, hojas: 2, rec: null }])
  hueco(g, detalle, enPredio(en, ['v', 49.15, 50.5, 1, 3, { marco: nogal, reja: 0x4c2f2a, rec: null, tile: 'cortina' }]))
}

// ---------------------------------------------------------------------------
// Anexo del BCP en Presidente Montes: garaje y torre de ventanas al sur, caja
// de escalera acristalada y cuerpo rematado en arco de todo el ancho, con la
// columna azul que lo atraviesa. a=0 al sur; a=W junto al banco.
function anexoBcpSucM(g, detalle) {
  const { W, box, panel, round, quad } = g, en = abscisa(g)
  const azulBcp = 0x26408c, azulGris = 0x5f7d8c, granito = 0xb3a994, claro = 0xe8e4d9, F = -11
  const a0 = en(62.5), a1 = en(69.4), xm = (a0 + a1) / 2, R = (a1 - a0) / 2, Y = 18.6 - R * .92
  const oscuro = { marco: 0x57483c, tile: 'cristal', tinte: 0xffffff }
  if (!detalle) {
    // Tapia blanca, torre de ventanas, caja de escalera y cuerpo del arco.
    prisma(g, [[.35, -1], [en(58.3), -1], [en(58.3), F], [.35, F]], 0, 14.2, claro, 0xd8d5cd)
    prisma(g, [[0, 0], [.35, 0], [.35, F], [0, F]], 0, 4.6, claro)
    prisma(g, [[en(58.3), 0], [en(61.2), 0], [en(61.2), F], [en(58.3), F]], 3.4, 16.5, claro, 0xd8d5cd)
    prisma(g, [[en(58.3), -.9], [en(61.2), -.9], [en(61.2), F], [en(58.3), F]], 0, 3.4, claro)
    prisma(g, [[en(61.2), -.35], [a0, -.35], [a0, F], [en(61.2), F]], 0, 15.6, claro, 0xd8d5cd)
    prisma(g, [[a0, 0], [a1, 0], [a1, F], [a0, F]], 3.75, Y, claro, null)
    prisma(g, [[a0, -.7], [W, -.7], [W, F], [a0, F]], 0, 3.75, claro, null)
    prisma(g, [[a1, -.5], [W, -.5], [W, F], [a1, F]], 3.75, 11.6, claro, 0xd8d5cd)
    // Bóveda del remate: frente y lomo.
    const n = 14, p = i => [xm - R * Math.cos(Math.PI * i / n), Y + R * .92 * Math.sin(Math.PI * i / n)]
    for (let i = 0; i < n; i++) {
      const [x, y] = p(i), [u, v] = p(i + 1)
      quad([x, Y, .004], [u, Y, .004], [u, v, .004], [x, y, .004], claro)
      quad([x, y, .12], [u, v, .12], [u, v, F], [x, y, F], 0xd8d5cd)
      quad([x, y - .14, .12], [u, v - .14, .12], [u, v, .12], [x, y, .12], 0xe2dfd7)
    }
    // Arco interior con reja, sobre la columna.
    const ri = 1.62
    for (let i = 0; i < 10; i++) {
      const c = k => [xm - ri * Math.cos(Math.PI * k / 10), 15.25 + ri * .8 * Math.sin(Math.PI * k / 10)]
      const [x, y] = c(i), [u, v] = c(i + 1)
      quad([x, 15.25, .02], [u, 15.25, .02], [u, v, .02], [x, y, .02], 0x3b3a3a)
    }
    // Garaje gris con visera y zócalo de granito con banda de pavés.
    panel(en(56.7), 1.7, -.96, 2.9, 3.4, tono(0x90979b, 'metal'), 'metal')
    bloque(g, en(55.1), en(58.4), -1, .35, 3.42, 3.5, 0xa9aeb0)
    lienzo(g, a0 - .55, W, 0, 1.5, .08, granito, 'baldosa')
    bloque(g, a0 - .6, W, -.7, .07, 0, 1.5, granito)
    // Vidrio oscuro de la planta baja y del ingreso.
    panel(en(59.4), 1.75, -.88, 2.1, 2.9, 0x8f959b, 'cristal')
    panel((a0 + W) / 2, 2.62, -.68, W - a0 - .1, 2.2, 0x9aa4ad, 'espejo')
    panel((a0 + W) / 2, 2.62, -.67, W - a0 - .1, 2.2, 0x3a3b3d)
    for (let i = 0; i < 5; i++) panel(a0 + .7 + i * 1.5, 2.4, -.66, .8, 1.5, 0x63645f)
    bloque(g, a0 - .1, a1 + .1, -.7, .06, 3.72, 3.95, claro)
    // Franja de vidrio de la escalera.
    panel(en(59.6), 8.8, .02, 1.5, 9.6, 0x9fb0bc, 'espejo')
    panel(en(59.35), 8.8, .025, .55, 9.6, 0x4d565e)
    bloque(g, en(58.3), en(61.2), 0, .12, 3.4, 3.9, claro)
    // Paño de vidrio de doble altura hacia el banco.
    panel((en(66) + a1) / 2 + .15, 5.1, .02, a1 - en(66) + .2, 2.4, 0x3d4247)
    panel((en(66) + a1) / 2 + .15, 5.1, .026, a1 - en(66), 2.2, 0x8a949c, 'espejo')
    for (const a of [62.75, 68.9]) round(en(a), 1.5, 3.75, -.28, .22, azulBcp, .22, 14)
    round(en(60.95), 0, 3.4, -.55, .1, azulBcp, .1, 10)
    round(xm, 1.5, 6.5, .3, .22, azulBcp, .22, 14)
    round(xm, 6.5, 15.4, .3, .22, azulGris, .22, 14)
    box(xm, 15.5, .15, .6, .2, .6, claro)
    // Tramo de unión con el banco.
    panel((a1 + W) / 2, 5.2, -.48, W - a1 - .1, 2.6, 0x3d4247)
  } else {
    for (let i = 0; i < 2; i++) {
      const x = i ? (xm + W) / 2 + .2 : (a0 + xm) / 2
      for (let j = 0; j < 9; j++) panel(x - 1.1 + j * .28, .7, .1, .24, .34, 0xc6d0cb)
    }
    for (let y = 4.9; y < 13.5; y += 1.45) panel(en(59.6), y, .035, 1.5, .05, 0x555c61)
    for (let i = 0; i <= 5; i++) panel(a0 + .1 + (W - a0 - .2) * i / 5, 2.62, -.64, .06, 2.2, 0x55585b)
    for (const x of [-1.1, -.5, .5, 1.1]) panel(xm + x, 15.65, .035, .05, .8, 0x8d8a84)
    panel(en(59.4), 1.75, -.86, .05, 2.9, 0x8d9194)
    g.ring(en(56.9), 1.85, -.93, .1, .1, .04, 0xc0302c, 14)
    g.label('E', en(56.9), 1.85, -.92, .1, .13, 0x23242a)
  }
  for (const [y0, y1] of [[4.25, 5.95], [6.75, 8.4], [9.15, 10.7], [11.5, 13]]) vidriera(g, detalle, en(57.45), (y0 + y1) / 2, 1.3, y1 - y0, -.98, { ...oscuro, hojas: 2, alf: claro })
  for (const [y0, y1] of [[4.5, 6.3], [7.3, 9], [10, 11.6], [12.7, 13.9]]) for (const s of lados)
    if (y0 > 5 || s < 0) vidriera(g, detalle, xm + s * .97, (y0 + y1) / 2, 1.45, y1 - y0, .012, { ...oscuro, hojas: 2, alf: claro })
}

// Vereda ancha delante del chaflán del William Booth: el lote de Washington
// empieza donde acaba la ochava que dibuja el de Sucre.
function atrioBoothSucM(g, detalle) {
  if (!detalle) g.quad([0, .05, 0], [g.W, .05, 0], [g.W, .05, -5], [0, .05, -5], 0xa9a196)
}

export const fachadasSucreMontes = {
  casaSucM, maderaSucM, obraVallaSucM, esquinaVerdeSucM, galeriaAltaSucM, migracionSucM, jardinSucM, jeansSucM,
  ladrilloRejaSucM, esquinaLilaSucM, costadoLilaSucM, vivaSucM, vivaMontesSucM, adolfoMierSucM, casonaArcoSucM, anexoBcpSucM,
  atrioBoothSucM, ...fachadasBooth, ...fachadasTorreFundem,
}
