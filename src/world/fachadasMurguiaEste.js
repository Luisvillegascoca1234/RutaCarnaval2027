import { garabato } from './potosiNorteCasas'
import { volumen, suelo } from './colegiosPiezas'
import { lados, hierro, tinte, pano, caja, vano, hoja, marquesina } from './piezasBolivarEste'
import { prisma, vidriera, cierro, ventanas } from './fachadasSucreColegios'
import { juntas, mata } from './fachadasMurguiaColegios'
import { cespedVivo } from './jardinFachada'

// Murguía entre Camacho y Washington, y las bocacalles que cruza, según las panorámicas de
// agosto de 2015 (ver fuentes-centro.md). `a` va de izquierda a derecha
// mirando desde la calle y d es positivo hacia ella.
const blanco = 0xf0ede4, teja = 0xb06d55
const azar = (k) => ((Math.sin(k * 78.233) * 43758.5453) % 1 + 1) % 1

// Portón de tablas en espiga, dos rombos concéntricos.
function espiga({ line, panel, frame }, detalle, a0, a1, y1, c) {
  if (!detalle) return panel((a0 + a1) / 2, y1 / 2 + .03, .012, a1 - a0, y1 - .06, c)
  const b = (a1 - a0) / 4
  for (const m of [a0 + b, a1 - b]) for (let k = -10; k < 12; k++) for (const s of lados) {
    const y0 = y1 / 2 + k * .24, a = Math.max(0, .1 - y0), t = Math.min(b, y1 - .05 - y0)
    if (t > a) line(m + s * a, y0 + a, m + s * t, y0 + t, .022, .018, tinte(c, .62))
  }
  panel((a0 + a1) / 2, y1 / 2, .024, .05, y1 - .1, tinte(c, .5)); frame((a0 + a1) / 2 + b, 1.1, .03, .8, 1.9, tinte(c, .45), .03, .03)
}

// Acera norte ─────────────────────────────────────────────────────────

// Casa de teja de la esquina con el mural del hombre del sombrero que
// cabalga un monstruo rojo; la puerta de reja le hace de boca.
function muralMge(g, detalle) {
  const { W, panel, quad, ring, box, line } = g, azul = 0x3685ab, rojo = 0xb52f33
  if (!detalle) {
    volumen(g, 0, W, 0, -7, 0, 4.4, 0xe6dfcc); panel(.8, 2.4, .012, 1.6, 3.9, 0xf0efec); panel(.8, .75, .014, 1.6, 1.4, 0x8cc63f); panel(4.6, 2.05, .012, 5.9, 3.9, azul)
    quad([-.3, 4.4, .5], [W, 4.4, .5], [W, 5.6, -3.6], [-.3, 5.6, -3.6], 0xb8957a); quad([W, 5.6, -3.6], [-.3, 5.6, -3.6], [-.3, 4.4, -7.3], [W, 4.4, -7.3], 0xb8957a)
    // Cuerpo del monstruo.
    for (const [x, y, r, k] of [[2.1, .95, .5, 1], [2.9, .85, .55, 1.08], [3.7, .95, .55, 1], [4.4, 1.6, .6, 1.05], [6, 1.6, .6, 1.05], [6.7, 1, .5, 1], [7, 1.6, .35, 1.08]]) ring(x, y, .02 + .002 * x, 0, 0, r, tinte(rojo, k), 14)
    panel(5.15, 1.7, .036, 1.7, 3.1, rojo); panel(5.15, 1.6, .042, 1.15, 2.5, 0x2a2224)
    for (const x of [3.9, 6.7]) { ring(x, 3.35, .034, 0, 0, .42, 0xf0e8e2, 16); ring(x, 3.35, .038, 0, 0, .16, 0x26211f, 12); quad([x - .5, 2.7, .035], [x + .45, 2.6, .035], [x + .3, 3, .035], [x - .35, 3.02, .035], 0x6fae6a) }
  } else {
    for (let a = 0; a < W; a += .26) box(a, 4.42, .48, .16, .1, .1, tinte(0xb8957a, .85 + .35 * azar(a)))
    for (const y of [.42, 2.86]) for (let k = 0; k < 6; k++) { const x = 4.62 + k * .21, s = y > 1 ? -1 : 1; quad([x - .09, y, .05], [x + .09, y, .05], [x, y + s * .26, .05], [x, y + s * .26, .05], 0xf2ead2) }
    for (let k = 0; k < 7; k++) { const x = 1.9 + k * .32; quad([x, .72, .045], [x + .26, .72, .045], [x + .13, .98, .045], [x + .13, .98, .045], 0xf4efe2) }
    // Jinete: sombrero claro, pañuelo y chaqueta roja.
    ring(2.9, 3.08, .05, .36, .07, .08, 0xe4d8b8, 18); panel(2.9, 3.28, .052, .36, .3, 0xe4d8b8); ring(2.9, 2.86, .048, 0, 0, .19, 0xb98a68, 14); panel(2.9, 2.2, .046, .62, .9, 0xc4393a); panel(2.9, 2.25, .05, .18, .85, 0xf0ece2); line(2.55, 2.5, 2.1, 1.8, .052, .14, 0xc4393a); line(3.25, 2.5, 3.6, 1.7, .052, .14, 0xc4393a); line(2.1, 2.6, 1.8, 3.05, .05, .12, 0xc08a45)
    for (const x of [4.75, 4.95, 5.15, 5.35, 5.55]) panel(x, 1.6, .06, .03, 2.4, 0x54433c); for (const y of [.6, 1.5, 2.5]) panel(5.15, y, .06, 1.1, .035, 0x54433c)
    for (const x of [3.9, 6.7]) for (let k = 0; k < 6; k++) line(x + .18 * Math.cos(k), 3.35 + .18 * Math.sin(k), x + .4 * Math.cos(k), 3.35 + .4 * Math.sin(k), .04, .02, 0xc4393a)
    garabato(g, 1.8, 2.6, 3.6, 0xdfe8ea, .05)
  }
  hoja(g, detalle, .25, 1.15, 2.5, 0x4a2a24)
}

// Edificio blanco de renta: cuatro alturas de carpintería negra, con el
// cuerpo de la derecha volado sobre la persiana.
function rentaMge(g, detalle) {
  const { W, H, box } = g, negro = 0x2c2a2a, gris = 0xb9b4aa
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, blanco); volumen(g, 4.5, W, .7, 0, 5.55, H, blanco); volumen(g, 4.4, W + .05, .75, 0, 5.42, 5.58, 0x57524e)
    pano(g, 0, W, .05, .95, 0xb0a48e, .012, 'piedra'); box(4.4, H / 2, .08, .14, H, .12, 0x57524e); volumen(g, -.05, W + .05, .3, -9.1, H, H + .14, gris)
    for (const [a0, a1] of [[1.9, 2.55], [5.75, 6.35]]) pano(g, a0, a1, .95, 5.4, gris, .01); pano(g, 1.9, 2.55, 5.4, H, gris, .01)
  } else garabato(g, .5, 2.9, .7, 0x3f7fa3, .03)
  const o = { tile: 'cortina', hojas: 3 }
  for (const y of [1.35, 3.75, 6.25, 8.7]) if (y + 1.1 < H) ventanas(g, detalle, [[.15, 1.85, y, y + 1.05], [2.6, 4.25, y, y + 1.05]], negro, y < 2 ? { ...o, reja: negro } : o)
  ventanas(g, detalle, [[4.7, 5.7, 3.95, 5.05], [6.4, 8.35, 3.95, 5.05]], negro, o); ventanas(g, detalle, [[5.3, 8.6, 6.95, 8.35]], negro, { ...o, d: .73, hojas: 6 })
  hoja(g, detalle, 4.8, 5.85, 2.4, negro, { paneles: 0x45413f }); if (!detalle) g.panel(7.4, 1.35, .02, 1.7, 2.6, 0x8d8f90, 'cortinaMetal')
}

// Bloque de ladrillo a la vista con pisos volados y dos portones de chapa.
function ladrilloMge(g, detalle) {
  const { W, H, mosaico, panel } = g
  if (!detalle) {
    volumen(g, 0, W, 0, -12, 0, H, 0xa5705c); mosaico(W / 2, 1.45, .012, W, 2.7, 0xcfd2cc, 'ladrillo', 2.3, 2.1); volumen(g, 0, W, .75, 0, 2.95, H, 0xa5705c); mosaico(W / 2, (H + 3.2) / 2, .765, W, H - 3.3, 0xcfd2cc, 'ladrillo', 2.3, 2.1)
    for (const y of [2.95, 5.75, H - .2]) caja(g, 0, W, y, y + .2, 0, .8, 0xb0a99c)
    for (const x of [.1, W - .1]) caja(g, x - .1, x + .1, 0, 2.95, 0, .1, 0xb0a99c)
  } else for (let y = .4; y < H; y += .9) panel(.02, y, .77, .02, .5, 0x8f5f4c)
  ventanas(g, detalle, [[.4, 1.6, 3.95, 5.1], [2.2, 3.6, 3.95, 5.1], [.4, 1.6, 6.8, 8], [2.2, 3.6, 6.8, 8]], 0x2f2d2d, { d: .78, tile: 'cristal' })
  hoja(g, detalle, .4, 1.75, 2.6, 0x262526, { marco: 0x151515 }); hoja(g, detalle, 2.1, W - .3, 2.5, 0x262526, { marco: 0x151515 })
}

// Muro pintado: un pulpo verde y una firma de letras enlazadas.
function pulpoMge(g, detalle) {
  const { W, ring, line, panel, quad } = g, verde = 0x2f8a55
  if (!detalle) {
    volumen(g, 0, W, 0, -.25, 0, 2.95, 0x8a938f); pano(g, 0, W, .05, 2.9, 0x4f7270, .01); suelo(g, 0, W, -.25, -9, .05, 0xa79f92); volumen(g, 0, W, -9, -9.3, 0, 4.4, 0xa5705c)
    ring(1.35, 1.95, .02, 0, 0, .62, verde, 18); ring(1.35, 1.6, .024, 0, 0, .34, 0xd9a59c, 14)
    for (const [x, y, r] of [[.6, 1.2, .3], [2, 1.2, .3], [.8, .6, .3], [1.8, .6, .32], [1.3, .85, .36]]) ring(x, y, .018, 0, 0, r, tinte(verde, .85), 14)
  } else {
    for (let k = 0; k < 8; k++) { let x = 1.35 + .4 * Math.cos(k * .8), y = 1.5; for (let i = 0; i < 6; i++) { const X = x + .26 * Math.cos(k * .8 + i * .5), Y = Math.max(.15, y - .2 + .12 * Math.sin(k + i)); line(x, y, X, Y, .03 + .001 * k, .17 - .02 * i, k % 2 ? 0x246b45 : 0x55b078); x = Math.min(2.5, Math.max(.1, X)); y = Y } }
    for (const x of [1.18, 1.52]) ring(x, 1.95, .035, 0, 0, .1, 0xf0ece0, 10)
    for (let k = 0; k < 11; k++) { const x = 2.55 + (k % 4) * .5, y = .5 + Math.floor(k / 4) * .8, t = azar(k) * .4; quad([x, y, .02 + k * .001], [x + .42 + t, y + .12, .02 + k * .001], [x + .34 + t, y + .72, .02 + k * .001], [x - .12, y + .58, .02 + k * .001], k % 2 ? 0x2f7a52 : 0x8fbf5a); line(x, y, x + .42 + t, y + .12, .034, .03, 0xe3dc6a); line(x - .12, y + .58, x + .34 + t, y + .72, .034, .03, 0x1f2b26) }
    panel(.3, 2.5, .03, .4, .22, 0xdfe6e2)
  }
}

// Cochera de espiga y el costado de la casa durazno, con sus ventanas.
function espigaMge(g, detalle) {
  const { W } = g, durazno = 0xe9b184
  if (!detalle) {
    volumen(g, 0, W, .08, -.4, 3, 3.3, 0xd9d4c8); volumen(g, 0, .14, .06, -.35, 0, 3, 0xd9d4c8); volumen(g, W - .3, W, .06, -.35, 0, 3, 0xd9d4c8); suelo(g, 0, W, -.4, -10, .05, 0xa79f92)
    volumen(g, W - .5, W + .1, -1.5, -11, 0, 5.3, durazno); g.quad([W - 1, 5.2, -1.2], [W + .1, 6, -1.2], [W + .1, 6, -11.2], [W - 1, 5.2, -11.2], 0x9a7a68); volumen(g, 0, W - .5, -10, -10.4, 0, 4, 0xa5705c)
    for (const d of [-3, -5.4, -7.8]) volumen(g, W - .54, W - .5, d - 1.6, d, 3.4, 4.6, 0xdfe6e2)
  }
  espiga(g, detalle, .14, W - .3, 2.95, 0x96562f)
}

// Casa durazno de hastial: machón de piedra, balcón entre dos pilares y
// ventanas de carpintería verde agua.
function duraznoMge(g, detalle) {
  const { W, quad, railing, panel } = g, durazno = 0xefbd92, m = 4.6, pie = 6.2, cima = 8.5
  if (!detalle) {
    volumen(g, 0, 4.4, 0, -9, 0, pie, durazno); volumen(g, 4.4, 7, -1.5, -9, 0, pie, durazno); volumen(g, 7, W, 0, -9, 0, pie, durazno); volumen(g, 4.4, 7, 0, -1.5, 5.15, pie, durazno); volumen(g, 4.4, W, .15, -1.5, 2.75, 2.95, blanco)
    quad([0, pie, 0], [W, pie, 0], [m, cima, 0], [m, cima, 0], durazno); for (const [p, q] of [[[-.5, pie - .2], [m, cima + .1]], [[m, cima + .1], [W + .5, pie + .2]]]) { quad([p[0], p[1], .6], [q[0], q[1], .6], [q[0], q[1], -9.2], [p[0], p[1], -9.2], 0xc3b6a6); g.line(p[0], p[1] - .08, q[0], q[1] - .08, .61, .2, blanco) }
    pano(g, 0, 1, .05, 5.2, 0x9c917f, .03, 'piedra'); caja(g, 0, W, 5.1, 5.24, 0, .06, 0xd9a57a)
  } else { railing(5.7, 2.95, .1, 2.5, .95, 0x4a4240); garabato(g, 3.8, 4.4, 1.9, 0x3a3b3e); garabato(g, 3.5, 4.3, 1.2, 0x8d7466); for (let x = 4.5; x < 7; x += .16) panel(x, 1.3, .02, .03, 2.5, 0x4a4240); for (const y of [.4, 1.2, 2.3]) panel(5.7, y, .022, 2.5, .04, 0x4a4240) }
  ventanas(g, detalle, [[1.25, 3.6, 3.8, 4.95], [1.35, 3.6, 1.05, 2.2]], 0xc9ddd2, { tile: 'cortina', hojas: 4 }); if (detalle) for (let k = 0; k < 14; k++) panel(1.42 + k * .165, 1.62, .16, .02, 1.12, 0xc9ddd2)
  hoja(g, detalle, 5, 6.5, 4.75, 0xf2efe6, { y0: 3, d: -1.47, marco: 0xdcd6c8, hojas: 4 }); hoja(g, detalle, 5.2, 6.3, 2.4, 0xe9e6dc, { d: -1.47, marco: 0xcfc9ba })
}

// Ala retirada de la misma casa tras un seto alto y un murete de piedra.
function setoMge(g, detalle) {
  const { W, panel } = g, f = -2.6, durazno = 0xefb27c
  if (!detalle) {
    suelo(g, 0, W, -.2, f, .1, 0x7f8a55); cespedVivo(g, 0, W, -.3, f, .1, 0x7f8a55); volumen(g, 0, W - 1.2, f, -9, 0, 5.4, durazno); g.quad([-.1, 5.4, f + .6], [W - .6, 5.4, f + .6], [W - .6, 6.3, -9.2], [-.1, 6.3, -9.2], 0xb07d66); g.line(-.1, 5.36, W - .6, 5.36, f + .61, .16, blanco)
    volumen(g, 0, W, .05, -.3, 0, 1, 0xb0a48e); pano(g, 0, W, .05, .98, 0xbfb49e, .062, 'piedra'); for (const x of [2.4, 4.6, W - .15]) volumen(g, x - .2, x + .2, .12, -.36, 0, 2.1, blanco)
    for (let k = 0; k < 9; k++) { const x = (k + .5) * W / 9; volumen(g, x - W / 18 - .02, x + W / 18 + .02, -.35, -1.15, .9, 3.2 + .35 * azar(k), tinte(0x7d6c4c, .9 + .2 * azar(k + 3))) }
  } else {
    for (let x = .1; x < W - 1.2; x += .5) panel(x, 4.4, f + .01, .03, 1.9, 0xc98a58)
    for (let k = 0; k < 220; k++) { const x = azar(k) * W, y = 1 + 2.5 * azar(k + 7), q = .05 + .06 * azar(k + 2), d = -.33 + .06 * azar(k + 4); g.quad([x - q, y - q, d], [x + q, y - q * .5, d + .04], [x + q * .7, y + q, d + .02], [x - q * .8, y + q * .7, d + .05], tinte(0x84734f, .8 + .4 * azar(k + 11))) }
  }
  cierro(g, detalle, .1, W - .3, 1, 1.9, 0, 0x4a4240, { paso: .2 }); ventanas(g, detalle, [[.4, 2.2, 3.7, 4.7], [3.4, 5.1, 3.7, 4.7]], 0xe4e2d8, { d: f + .04, tile: 'cortina', hojas: 3 })
}

// Tablas horizontales: sombra y filo de cada solape.
const tablas = ({ panel }, a0, a1, y0, y1, d, c, corte = () => [a0, a1]) => { for (let y = y0; y < y1; y += .3) { const [p, q] = corte(y); if (q - p > .1) { panel((p + q) / 2, y, d, q - p, .03, tinte(c, .68)); panel((p + q) / 2, y + .035, d, q - p, .03, tinte(c, 1.1)) } } }

// Casona de tablas amarillas: hastial con óculo, cercos blancos y el farol
// de hierro junto a la puerta.
function tablasMge(g, detalle) {
  const { W, quad, ring, line, panel } = g, amarillo = 0xd9bd78, m = 4.7, pie = 6.4, cima = 8.8, techo = 0x9a5f50
  if (!detalle) {
    volumen(g, 0, W, 0, -10, 0, pie, amarillo); quad([0, pie, 0], [W, pie, 0], [m, cima, 0], [m, cima, 0], amarillo)
    for (const [p, q] of [[[-.7, pie - .25], [m, cima + .12]], [[m, cima + .12], [W + .5, pie]]]) { quad([p[0], p[1], .55], [q[0], q[1], .55], [q[0], q[1], -10.2], [p[0], p[1], -10.2], techo); line(p[0], p[1] - .1, q[0], q[1] - .1, .56, .22, blanco) }
    pano(g, 0, W, .05, .35, 0xb5a78e, .012, 'piedra'); caja(g, 0, .12, 0, pie, 0, .06, blanco); ring(m, 7.6, .05, .36, .36, .1, blanco, 20); ring(m, 7.6, .02, 0, 0, .32, 0x4b4038, 18)
    // Farol de hierro y su placa redonda.
    volumen(g, .45, 1, .35, 0, 2.9, 3.45, 0x26282a); volumen(g, .55, .9, .3, .05, 2.3, 2.9, 0x26282a); ring(.72, 2, .12, 0, 0, .4, 0x2c2f31, 18)
  } else { tablas(g, .12, W, .55, cima - .3, .014, amarillo, (y) => y < pie ? [.12, W] : [m * (y - pie) / (cima - pie) + .1, W - (W - m) * (y - pie) / (cima - pie) - .1]); garabato(g, 3.3, 5.1, 1.5, 0x3a3b3e, .03); garabato(g, 3.9, 4.6, .95, 0x3a3b3e, .03); ring(.72, 2, .125, .2, .2, .04, 0x8d8f90, 14) }
  for (const [a0, a1, y0, y1] of [[.8, 3.5, 4.05, 5.65], [5.7, 8.3, 4.2, 5.7], [5.7, 8.3, 1.2, 2.7]]) { if (!detalle) { caja(g, a0 - .18, a1 + .18, y0 - .18, y0, 0, .1, blanco); caja(g, a0 - .18, a1 + .18, y1, y1 + .18, 0, .1, blanco); for (const x of [a0 - .09, a1 + .09]) caja(g, x - .09, x + .09, y0, y1, 0, .1, blanco) } vano(g, detalle, a0, a1, y0, y1, 0x5d4334, { tile: 'cristal', hojas: 4, reja: 0x4b3a30 }) }
  if (!detalle) { caja(g, 1.35, 1.55, 0, 2.75, 0, .1, blanco); caja(g, 2.85, 3.05, 0, 2.75, 0, .1, blanco); caja(g, 1.35, 3.05, 2.55, 2.75, 0, .1, blanco) } hoja(g, detalle, 1.55, 2.85, 2.52, 0x5a3a30, { montante: .4 })
  if (detalle) panel(2.2, 2.3, .06, 1.2, .03, 0x33211b)
}

// Ala de la casona con el porche de piedra, la marquesina de calamina y el
// antejardín de murete.
function porcheMge(g, detalle) {
  const { W, box, panel, line, label } = g, amarillo = 0xd9bd78, f = -2.7, techo = 0xb0654e, piedra = 0xb5a78e
  if (!detalle) {
    suelo(g, 0, W, 0, f, .1, 0x9a9a72); volumen(g, 0, 7.3, f, -5.4, 0, 5.4, amarillo); g.quad([-.1, 5.35, f + .5], [7.7, 5.35, f + .5], [7.7, 6.5, -6], [-.1, 6.5, -6], techo); g.line(-.1, 5.3, 7.7, 5.3, f + .51, .14, blanco); volumen(g, 2.6, 6.2, -5, -9, 5.4, 7.2, 0xe0925a); g.quad([2.4, 7.2, -4.7], [6.4, 7.2, -4.7], [6.4, 8, -9.2], [2.4, 8, -9.2], techo)
    // Porche.
    for (const x of [.35, 4.75]) { volumen(g, x - .35, x + .35, .05, -.6, 0, 2.6, piedra); pano(g, x - .35, x + .35, .05, 2.55, 0xc4b8a2, .06, 'piedra') } volumen(g, 0, 5.1, .05, -.6, 2.3, 2.85, piedra); g.quad([-.1, 3.2, .7], [5.3, 3.35, .7], [5.3, 3.6, f], [-.1, 3.45, f], 0xd9dadb); g.quad([5.3, 3.3, .7], [-.1, 3.15, .7], [-.1, 3.4, f], [5.3, 3.55, f], 0xa9acae)
    panel(2.6, 1.2, f + .03, 3.9, 2.3, 0x3f2d28); panel(1.1, 1.2, -.4, .5, .7, 0xefeee8)
    volumen(g, 5.1, W, .05, -.25, 0, .95, piedra); pano(g, 5.1, W, .05, .92, 0xc4b8a2, .062, 'piedra'); for (const x of [8.5, W - .2]) volumen(g, x - .22, x + .22, .1, -.32, 0, 1.95, blanco)
  } else {
    tablas(g, 0, 7.3, 2.9, 5.3, f + .014, amarillo); tablas(g, 5.1, 7.3, .5, 2.9, f + .014, amarillo); for (const x of [1.9, 2.7, 3.5]) { panel(x, 1.2, f + .05, .09, 2.2, 0x6b4a3c); for (const y of [.8, 1.3, 1.8]) panel(x + .4, y, f + .05, .7, .05, 0x6b4a3c) }
    for (let k = 0; k < 9; k++) { box(5, .15 + k * .33, .02, .04, .33, .04, hierro); line(4.9, .15 + k * .33, 5.1, .45 + k * .33, .03, .03, hierro) }
    juntas(g, 5.1, W, .05, .92, .07, .45, .29, 0xe4ddcc)
  }
  cierro(g, detalle, 5.2, W - .3, .95, 1.85, -.05, hierro, { paso: .2 })
  // Mirador de madera de la esquina, con el nombre del restaurante.
  const M = [[5.4, f], [5.7, f + .8], [7.5, f + .8], [8.2, f + .1], [8.2, f - 1.7], [7.3, f - 2]], c = [6.6, f - .6], madera = 0x5d4038
  if (!detalle) {
    prisma(g, M, 2.95, 5.75, madera); for (let k = 1; k < M.length; k++) { const p = M[k - 1], q = M[k], e = ([a, d]) => [c[0] + (a - c[0]) * 1.22, 5.75, c[1] + (d - c[1]) * 1.22]; g.quad(e(p), e(q), [c[0], 6.75, c[1]], [c[0], 6.75, c[1]], techo) }
  } else label('LAS RETAMAS', 6.6, 3.55, f + .83, 1.5, .28, 0xd98a4a)
  vidriera(g, detalle, M.map(([a, d]) => [c[0] + (a - c[0]) * 1.02, c[1] + (d - c[1]) * 1.02]), 4.1, 5.55, madera, { paso: .5, tela: 0xb59f84, vidrio: 0x8f8478 })
  for (const [a0, a1, y0, y1] of [[1.2, 2.2, 3.95, 5], [2.9, 3.9, 3.95, 5], [4.1, 5, 3.95, 5], [3.4, 4.6, 1.4, 2.5], [6, 7.4, 1.1, 2.6]]) { if (!detalle) { caja(g, a0 - .14, a1 + .14, y0 - .14, y0, f, f + .1, blanco); caja(g, a0 - .14, a1 + .14, y1, y1 + .14, f, f + .1, blanco); for (const x of [a0 - .07, a1 + .07]) caja(g, x - .07, x + .07, y0, y1, f, f + .1, blanco) } vano(g, detalle, a0, a1, y0, y1, 0x5d4334, { d: f + .04, tile: 'cristal', reja: 0x4b3a30 }) }
  mata(g, detalle, 6.1, .2, -1.4, .7, 2.6, 0x8a8f55); mata(g, detalle, 9.2, 1, -1.5, .8, 3.6, 0xb79a94)
}

// Acera sur ───────────────────────────────────────────────────────────

// Casa rosa entre árboles recortados, tras una verja rojiza.
function rosaJardinMge(g, detalle) {
  const { W, quad, round, box } = g, rosa = 0xdb8088, f = -5.4, verja = 0xa8625c
  if (!detalle) {
    quad([0, .25, -.2], [W, .25, -.2], [W, .25, f], [1, .25, f], 0x7f8a55); cespedVivo(g, 0, W, -.26, f, .25, 0x7f8a55, .25, -1); volumen(g, 0, W, .05, -.25, 0, .55, 0xd9d3c4)
    volumen(g, 3.4, 9.5, f - 1, -13, 0, 5.4, rosa); volumen(g, 9.5, 13.2, f, -13, 0, 5, rosa); volumen(g, 13.2, 17.4, f + .6, -13, 0, 5.5, rosa)
    quad([13.2, 5.5, f + .6], [17.4, 5.5, f + .6], [17.4, 7, f + .6], [13.2, 5.9, f + .6], rosa); quad([13, 5.9, f + .9], [17.7, 7.1, f + .9], [17.7, 7.1, -13.2], [13, 5.9, -13.2], 0xb9a596)
    for (const [a0, a1, d, y] of [[3.2, 9.7, f - 1, 5.4], [9.4, 13.2, f, 5]]) { const m = (a0 + a1) / 2; quad([a0, y, d], [a1, y, d], [m, y + .9, d], [m, y + .9, d], rosa); quad([a0 - .2, y - .05, d + .35], [m, y + .98, d + .35], [m, y + .98, -13.2], [a0 - .2, y - .05, -13.2], 0xd9cfc4); quad([m, y + .98, d + .35], [a1 + .2, y - .05, d + .35], [a1 + .2, y - .05, -13.2], [m, y + .98, -13.2], 0xd9cfc4) }
    for (const x of [6.4, W - .2]) box(x, 1.1, 0, .2, 2.2, .2, 0xd9d3c4)
    for (const [x, h] of [[16.6, 3.6], [17, 3.1], [9.3, 2.6]]) g.planta('cactus', [[x, .3, -1.2]], h - .3, { brazos: 1 })
  }
  if (detalle) for (const [m, y, d] of [[6.45, 5.75, f - .97], [11.3, 5.35, f + .03]]) g.panel(m, y, d, .4, .5, 0x4a3c38)
  cierro(g, detalle, .1, W - .3, .55, 1.95, -.05, verja, { paso: .16 })
  ventanas(g, detalle, [[4.4, 5.6, 3.6, 4.8], [7.4, 8.6, 3.6, 4.8]], 0xeceae4, { d: f - .96, tile: 'cristal', hojas: 3 }); ventanas(g, detalle, [[13.7, 15, 3.8, 5.2], [15.7, 17, 3.8, 5.2]], 0xeceae4, { d: f + .64, tile: 'cristal', hojas: 3 })
  for (const [x, r, y, h, c] of [[.9, 1.1, .5, 4.4, 0x7d7a45], [2.6, 1.1, .5, 4.6, 0x7d7a45], [4.8, .7, .5, 3.4, 0x4f6a3a], [12.2, 1, .4, 2.8, 0x6f8458], [14.6, .95, .5, 3.6, 0x4f6a3a], [17.8, .6, .4, 3, 0x456238], [10.6, .8, .4, 3.6, 0x5d7343]]) mata(g, detalle, x, y, -1.3, r, h, c)
}

// Casa republicana de una planta con pretil de pedestales, retirada tras
// una verja verde y dos palmeras.
function palmerasMge(g, detalle) {
  const { W, panel, round, line, box, quad } = g, cal = 0xe9e6de, f = -3.6, verde = 0x3f6a58
  if (!detalle) {
    suelo(g, 0, W, -.2, f, .2, 0x8a8a60); cespedVivo(g, 0, W, -.2, f, .2, 0x8a8a60); volumen(g, 1, W, f, -12, 0, 4, cal); volumen(g, .9, W + .05, f + .25, f, 3.55, 3.75, 0xf4f1e9); volumen(g, 1, W, f + .05, f - .3, 4, 4.65, cal); volumen(g, .9, W, f + .2, f - .4, 4.65, 4.78, 0xf4f1e9)
    for (let x = 1.4; x < W; x += 3) volumen(g, x - .22, x + .22, f + .24, f - .44, 4, 4.98, 0xf4f1e9)
    volumen(g, 0, W, .05, -.28, 0, .62, 0xa89c88); for (const x of [.25, 2.7, 5.2, 6.7, 9.2, 11.8, 14, W - .25]) { volumen(g, x - .25, x + .25, .12, -.38, 0, 1.85, 0xb5a892); volumen(g, x - .3, x + .3, .17, -.43, 1.85, 1.97, 0xc9beaa) }
    for (const x of [1.7, 5.1]) round(x, .2, 2.6, -1.7, .2, 0x8a735a, .16, 8)
  } else {
    for (let y = .5; y < 3.5; y += .42) panel((1 + W) / 2, y, f + .01, W - 1, .03, 0xc9c4b8)
    for (const x of [1.7, 5.1]) for (let k = 0; k < 26; k++) { const t = k * 2.4, l = 1.05 + .3 * azar(k), e = .9 - 1.5 * (k / 26), X = x + Math.cos(t) * l * Math.cos(e), Y = 2.7 + Math.sin(e) * l, D = -1.7 + Math.sin(t) * l * .8 * Math.cos(e); for (const s of [-.16, 0, .16]) quad([x, 2.65, -1.7], [x + .03, 2.7, -1.68], [X + s, Y + .05, D], [X + s * 1.1, Y - .06, D + .04], tinte(k > 16 ? 0x8f8455 : 0x6f7d45, .8 + .4 * azar(k + s))) }
    for (const x of [6, 13]) line(x, .3, x + .02, 1.2, -1.5, .05, 0x6d5a48)
  }
  for (const [a0, a1] of [[.5, 2.45], [2.95, 4.95], [6.95, 8.95], [9.45, 11.55], [12.05, 13.75], [14.25, W - .5]]) { if (!detalle) { caja(g, a0, a1, .75, .85, -.14, -.06, verde); caja(g, a0, a1, 1.45, 1.55, -.14, -.06, verde) } else for (let x = a0 + .1; x < a1; x += .19) panel(x, 1.18, -.05, .1, 1.1, verde) }
  cierro(g, detalle, 5.45, 6.45, .1, 1.9, -.05, verde, { paso: .15 })
  for (const x of [2.7, 7.4, 13]) { if (!detalle) caja(g, x - .75, x + .75, 3.08, 3.22, f, f + .15, 0xf4f1e9); hoja(g, detalle, x - .6, x + .6, 2.95, 0xe4e2da, { d: f + .03, marco: 0xcfcabc, montante: .4 }) } ventanas(g, detalle, [[3.8, 4.9, .75, 3], [8.6, 9.7, .75, 3], [10.3, 11.4, .75, 3], [14.3, 15.4, .75, 3]], 0xe4e2da, { d: f + .04, tile: 'cristal' })
}

// Edificio verde de franja blanca de ventanas y bajos de comercio.
function verdeMge(g, detalle) {
  const { W, H, panel } = g, verde = 0x4a9c88
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, verde); volumen(g, 0, W, .3, 0, 2.5, H, verde); pano(g, 0, W, 3.6, 5, blanco, .31); for (const y of [2.42, 2.7]) caja(g, 0, W, y, y + .08, .3, .36, tinte(verde, .75)); volumen(g, -.1, W + .1, .65, -9.2, H - .15, H + .05, 0xd9d3c4); pano(g, 0, W, .05, .3, 0x9a938a, .012)
    volumen(g, 5.7, 8, .1, 0, 1.55, 2.2, 0x33302e); panel(5, 1.1, .03, .9, 2.1, 0x2a2624)
  } else { g.ring(6.3, 1.88, .11, 0, 0, .2, 0xd98a3a, 14); for (const y of [1.78, 1.98]) panel(7.2, y, .11, 1.1, .08, 0xd9c08a); garabato(g, .3, .7, 1.4, 0xdfe6e2); garabato(g, 2.95, 3.9, 1.6, 0xdfe6e2); garabato(g, 5.9, 7.6, 1.1, 0x1f6a5a); for (const [a0, a1] of [[.1, .6], [2.2, 2.7], [4.4, 5.2], [7.8, 8.5]]) for (let y = 3.75; y < 4.95; y += .16) panel((a0 + a1) / 2, y, .325, a1 - a0, .02, 0xc9c5ba) }
  ventanas(g, detalle, [[.7, 2.1, 3.75, 4.85], [2.8, 4.2, 3.75, 4.85], [5.4, 7.6, 3.75, 4.85], [8.7, 11, 3.75, 4.85]], 0xe9e6de, { d: .34, tile: 'cortina', hojas: 3 })
  hoja(g, detalle, .7, 3, 2.3, 0xdfe6de, { marco: 0xb9c4ba, hojas: 4, montante: .35 }); hoja(g, detalle, 4.65, 5.35, 2.05, 0x5d4a40, { d: .04 }); vano(g, detalle, 9, 10.7, .9, 2.1, 0xe9e6de, { tile: 'cristal', reja: 0xe9e6de, hojas: 3 })
}

// Casa blanca moderna de tres crujías con antepechos volados y verja.
function crujiasMge(g, detalle) {
  const { W, H, railing } = g, n = 4, b = W / n, f = -.9
  if (!detalle) {
    volumen(g, 0, W, f, -9, 0, H, blanco); volumen(g, 0, W, .1, f, 2.75, 3.75, blanco); volumen(g, 0, W, .1, f, 4.95, 5.95, blanco); volumen(g, 0, W, .25, f, 7.2, H, blanco); volumen(g, -.05, W + .05, .3, -9.1, H, H + .1, 0xcfcabc)
    for (let k = 0; k <= n; k++) volumen(g, Math.max(0, k * b - .12), Math.min(W, k * b + .12), .2, f, 2.75, H, blanco); suelo(g, 0, W, 0, f, .06, 0xb5afa2)
    volumen(g, 2.2, 2.4, .05, -.12, 0, 2.2, blanco)
  } else railing(W / 2, H + .1, .1, W - .2, .3, 0xcfcabc)
  for (let k = 0; k < n; k++) for (const y of [3.75, 5.95]) vidriera(g, detalle, [[k * b + .14, k === 1 && y < 4 ? f + .03 : -.1], [(k + 1) * b - .14, k === 1 && y < 4 ? f + .03 : -.1]], y, y + 1.2, 0xdedad0, { paso: .55, tela: 0x8d7d6d })
  cierro(g, detalle, .1, 2.2, .1, 2.05, 0, 0xe9e7e0, { paso: .15 }); cierro(g, detalle, 2.4, W - .1, .1, 2.05, 0, 0xe9e7e0, { paso: .15 }); hoja(g, detalle, 1.5, 2.5, 2.3, 0x4a3a32, { d: f + .03 }); ventanas(g, detalle, [[3.6, 5.6, 1, 2.2], [6.6, 8.8, 1, 2.2]], 0xdedad0, { d: f + .04, tile: 'cristal', hojas: 3 })
  mata(g, detalle, 7.6, .2, -.45, .4, 2.6, 0x7a8a50)
}

// Edificio nuevo de paneles blancos y aletas granates. En 2015 estaba en
// obra, con la espuma aún a la vista: el revestimiento final es estimado.
function aletasMge(g, detalle) {
  const { W, panel, quad } = g, granate = 0x8f3a44, vidrio = 0x73868a, madera = 0x6d4634
  if (!detalle) {
    volumen(g, 0, W, 0, -12, 0, 10.8, blanco); volumen(g, 0, 4.4, .25, -12, 10.8, 12.2, blanco); volumen(g, -.1, 4.5, .5, -12.2, 12.2, 12.9, granate); volumen(g, 0, W, .55, 0, 2.85, 10.5, blanco); volumen(g, 4.4, W + .1, .8, -12.1, 10.5, 10.9, granate); volumen(g, W - .15, W + .02, .75, -12, 0, 10.8, granate)
    // Muro cortina central y bandas de vidrio.
    volumen(g, 4.6, 5.6, .85, .5, 2.85, 8.8, blanco); volumen(g, 7.6, 8.6, .85, .5, 2.85, 8.8, blanco); panel(6.6, 5.6, .57, 2, 5.5, vidrio, 'cristal'); panel(6.6, 9.6, .57, 4, 1.1, vidrio, 'cristal')
    for (const y of [3.95, 6.3, 8.6]) { panel(2.75, y + .6, .57, 2.7, 1.15, vidrio, 'cristal'); caja(g, 1.4, 4.1, y - .06, y, .55, .6, granate) } panel(2.4, 11.5, .27, 4, .8, vidrio, 'cristal')
    for (const y of [4, 6.4, 8.8]) { volumen(g, 9, 9.7, .85, .5, y - .4, y + 1.4, blanco); panel(11, y + .5, .57, 1.9, 1.1, vidrio, 'cristal'); panel(12.9, y + .5, .57, .5, 1.4, 0x3f3a3c) }
    volumen(g, .4, 1.2, .8, .5, 2.85, 10.5, blanco); for (const y of [4.2, 6.6, 9]) panel(.8, y + .4, .815, .35, 1.2, 0x3f3a3c)
    for (const x of [4.4, 9]) panel(x, 1.35, .012, .3, 2.7, 0xd9d3c8)
  } else for (const x of [1.4, 2.3, 3.2, 4.1, 5.95, 6.6, 7.25]) panel(x, x > 5 ? 5.6 : 6.4, .6, .05, x > 5 ? 5.5 : 5.8, 0xd3d6d4)
  for (const [a0, a1] of [[.3, 3.2], [3.4, 4.2], [5, 6.3], [7, 8.7], [9.6, 12]]) { hoja(g, detalle, a0, a1, 2.5, madera, { marco: 0x4a2f24, hojas: Math.max(1, Math.round((a1 - a0) / 1.3)), paneles: 0x7d5442 }); if (detalle) for (let y = .4; y < 2.5; y += .3) panel((a0 + a1) / 2, y, .05, a1 - a0, .025, 0x4a2f24) }
  hoja(g, detalle, 12.6, 13.6, 2.4, 0x5a5654)
}

// Portón de calamina gris bajo dintel blanco.
function calaminaMge(g, detalle) {
  const { W, panel } = g
  if (!detalle) { volumen(g, 0, W, .06, -.35, 2.35, 2.55, blanco); for (const x of [0, W - .16]) volumen(g, x, x + .16, .05, -.3, 0, 2.35, blanco); volumen(g, .16, W - .16, 0, -.06, .06, 2.3, 0x8f979b); suelo(g, 0, W, -.1, -11, .05, 0xa79f92); volumen(g, 0, W, -11, -11.3, 0, 3.6, 0xc9bda8) }
  else { for (let x = .26; x < W - .16; x += .14) panel(x, 1.2, .012, .04, 2.2, 0x737b7f); for (const x of [.2, W / 2, W - .2]) panel(x, 1.2, .016, .05, 2.2, 0xd9d6cc) }
}

// Edificio durazno de la esquina de Camacho: pretil escalonado, bandas
// corridas y el canto redondeado con la puerta del local.
function esquinaMge(g, detalle) {
  const { W, round, panel, label } = g, durazno = 0xe9ba94, R = 1.5
  if (!detalle) {
    volumen(g, 0, W - R, 0, -9, 0, 6.6, durazno); volumen(g, W - R, W, -R, -9, 0, 6.6, durazno); round(W - R, 0, 6.6, -R, R, durazno, R, 18)
    volumen(g, 0, 5.2, 0, -9, 6.6, 8.7, blanco); volumen(g, 5.2, 6, 0, -6, 6.6, 7.9, blanco); pano(g, 0, 5.2, 6.1, 6.7, blanco, .01)
    for (const [y, h, v] of [[2.75, .14, .1], [5.45, .14, .1], [6.55, .16, .12]]) { volumen(g, 0, W - R, v, 0, y, y + h, blanco); round(W - R, y, y + h, -R, R + v, blanco, R + v, 18) } volumen(g, -.05, 5.25, .12, -9.1, 8.7, 8.85, blanco)
    pano(g, 0, W - R, .05, .8, 0xa9a49a, .012, 'cemento'); round(W - R, .05, .8, -R, R + .012, 0xa9a49a, R + .012, 18)
    volumen(g, 3.4, W - R - .1, .14, .02, 3.05, 4.15, 0x3a2f2c); panel(3.9, 3.6, .15, .7, .8, 0xc98a72)
  } else { label('APRENDE A LEER', 6.2, 3.75, .16, 2.4, .26, 0xe3b23a); for (const y of [3.35, 3.52]) panel(6.1, y, .16, 1.9, .05, 0xd9d3c4); garabato(g, 3.4, 4.6, 1.25, 0x3a3b3e); garabato(g, 5.2, 7.4, 1.15, 0x3a3b3e); garabato(g, 1.8, 2.6, .5, 0x3a3b3e) }
  ventanas(g, detalle, [[1.3, 3.1, 6.95, 8.05], [1.2, 2.9, 4.1, 5.1], [6, 7.6, 4.2, 5.2]], 0xeceae4, { tile: 'cortina', hojas: 3 }); ventanas(g, detalle, [[1.2, 2.9, 1.4, 2.5], [5.8, 7.5, 1.4, 2.5]], 0xeceae4, { tile: 'cristal', reja: 0xeceae4, hojas: 3 })
  const t = .8, p = (s) => [W - R + (R + .03) * Math.sin(s), -R + (R + .03) * Math.cos(s)]; vidriera(g, detalle, [p(t - .28), p(t + .28)], 3.9, 5.1, 0xeceae4, { paso: .5, tela: 0xc9ccc6 }); vidriera(g, detalle, [p(t - .33), p(t + .33)], .1, 2.2, 0xe4e2da, { paso: .5, vidrio: 0xe4e2da, tela: null })
}

// Bocacalles ─────────────────────────────────────────────────────────

// Costado de Las Retamas sobre Washington: hastial de tablas con la gran
// chimenea de piedra y el murete enrejado de la esquina; sigue el pabellón
// verde claro del colegio.
function retamasWas(g, detalle) {
  const { W, panel, quad, line, ring } = g, amarillo = 0xd9bd78, piedra = 0xb5a78e, techo = 0x9a5f50, a0 = 5, a1 = 14.6, m = 7, pie = 5.4, cima = 8.6
  if (!detalle) {
    volumen(g, 0, a0, .05, -.25, 0, .95, piedra); pano(g, 0, a0, .05, .92, 0xc4b8a2, .062, 'piedra'); volumen(g, .05, .5, .1, -.32, 0, 1.95, piedra); suelo(g, 0, a0, 0, -8, .1, 0x9a9a72)
    volumen(g, a0, a1, 0, -7, 0, pie, amarillo); for (const d of [0, -7]) quad([a0, pie, d], [a1, pie, d], [m, cima, d], [m, cima, d], amarillo); quad([m, cima + .1, .45], [a1 + .4, pie - .1, .45], [a1 + .4, pie - .1, -7.2], [m, cima + .1, -7.2], techo); quad([a0 - .5, pie - .5, .45], [m, cima + .1, .45], [m, cima + .1, -7.2], [a0 - .5, pie - .5, -7.2], techo); line(m, cima, a1 + .4, pie - .2, .46, .18, blanco)
    volumen(g, 5.4, 7.6, .35, -.9, 0, 5.6, piedra); volumen(g, 5.8, 7.4, .3, -.9, 5.6, 9.6, piedra); pano(g, 5.4, 7.6, .05, 5.6, 0xc4b8a2, .36, 'piedra'); pano(g, 5.8, 7.4, 5.6, 9.55, 0xc4b8a2, .31, 'piedra')
    ring(5.2, 6.4, .03, .24, .24, .08, blanco, 16)
    volumen(g, a1 + .1, W, -.2, -9, 0, 6, 0xc3d9c2); pano(g, a1 + .1, W, 2.9, 3.3, 0x5fa58a, -.18); volumen(g, a1, W + .02, .1, -9.2, 6, 6.15, 0xd9d3c4); marquesina(g, a1 + .3, W - .4, 2.35, 2.75, 1.1, 0x3f7f73)
  } else { tablas(g, 7.7, a1, .5, cima - .4, .014, amarillo, (y) => y < pie ? [7.7, a1] : [7.7, a1 - (a1 - m) * (y - pie) / (cima - pie) - .1]); juntas(g, 0, a0, .05, .92, .07, .45, .29, 0xe4ddcc); for (let k = 0; k < 12; k++) panel(15.2 + k * .55, 1.2, .3, .4, .5, [0x7d4a5a, 0x4f6a8f, 0xc9a24a, 0x8f3f3a][k % 4]) }
  cierro(g, detalle, .5, a0, .95, 1.85, -.05, hierro, { paso: .2 }); mata(g, detalle, 2.4, .3, -1.4, 1, 4.2, 0x5d6b3f); mata(g, detalle, 4, .3, -1.2, .8, 3, 0x8f8455)
  for (const [x, y] of [[9.7, 3.7], [12.7, 3.6], [9.8, 1.4]]) { if (!detalle) { caja(g, x - .72, x + .72, y - .14, y + 1.36, 0, .05, blanco) } vano(g, detalle, x - .58, x + .58, y, y + 1.2, 0x5d4334, { tile: 'cristal', reja: 0x4b3a30, d: .07 }) } hoja(g, detalle, 13.4, 14.3, 2.3, 0x5a3a30)
  ventanas(g, detalle, [[15.4, 17.6, 3.7, 5], [18.6, 20.9, 3.7, 5]], 0x5f8f80, { d: -.16, tile: 'cristal', hojas: 4 })
}

// Jardín de la casa rosa sobre Washington y el restaurante rojo contiguo,
// de galería acristalada entre columnas.
function rojoWas(g, detalle) {
  const { W, panel, round, railing } = g, rosa = 0xdb8088, rojo = 0xb23c42, f = -2.4, j = W - 11, verja = 0xa8625c
  if (!detalle) {
    suelo(g, 0, W - 1.2, -.2, -9, .15, 0x7f8a55); cespedVivo(g, j, W, -.26, -6.4, .15, 0x7f8a55, .15, 1); volumen(g, j, W, .05, -.25, 0, .55, 0xd9d3c4); volumen(g, j + 1, W - 3.4, -6.4, -13, 0, 4.7, rosa); volumen(g, j + .6, W - 3, -6, -13.2, 4.7, 4.9, 0xd9cfc4)
    volumen(g, 0, j, .05, -.2, 0, .4, 0xb0a48e); volumen(g, 0, j, f - 1, -10, 0, 3.6, rojo); volumen(g, 0, j, f, f - 1, 3.3, 3.75, blanco); volumen(g, 1, j - 1, f - 2, -9, 3.75, 6.6, rojo); volumen(g, .8, j - .8, f - 1.8, -9.2, 6.6, 6.8, blanco); volumen(g, 0, j, f + .05, f - .1, 0, .9, rojo)
    for (let k = 0; k <= 4; k++) round(.2 + k * (j - .4) / 4, 0, 3.3, f - .1, .17, blanco, .17, 10); panel(j / 2, 2.05, f - .98, j - .3, 2.3, 0x4a3a34, 'cristal')
  } else { railing(j / 2, 3.75, f - .05, j - .3, .85, 0xe4e2da); for (const [k, c] of [0xc22f2c, 0xe3bd2e, 0x2f7d42].entries()) for (let i = 0; i < 6; i++) { const b = j / 6, y = 4.75 - .16 * k, z = .14 * Math.sin(Math.PI * (i % 2)); g.quad([i * b, y - z, f], [(i + 1) * b, y - .1, f], [(i + 1) * b, y + .06, f], [i * b, y + .16 - z, f], c) } for (let x = .5; x < j; x += .7) panel(x, 2.05, f - .95, .06, 2.3, 0x3a2a26) }
  cierro(g, detalle, .1, j, .4, 1.9, -.05, rojo, { paso: .16 }); cierro(g, detalle, j, W - .2, .55, 1.95, -.05, verja, { paso: .16 })
  for (const [x, r, h] of [[j + 1.4, .9, 3], [j + 4, 1, 3.8], [j + 6.8, 1, 4.4], [W - 1.6, 1.1, 4.6]]) mata(g, detalle, x, .4, -1.4, r, h, x > j + 6 ? 0x7d7a45 : 0x4f6a3a); ventanas(g, detalle, [[j + 2, j + 3.4, 3, 4], [j + 5, j + 6.4, 3, 4]], 0xeceae4, { d: -6.36, tile: 'cristal' })
}

// Casa de hastial gris, con la escalera exterior, tras una verja forjada.
function grisWas(g, detalle) {
  const { W, quad, line } = g, gris = 0xb5a995, f = -3, techo = 0x8f4a40, m = W - 4.2
  if (!detalle) {
    suelo(g, 0, W, -.2, f, .1, 0x7f8a55); cespedVivo(g, 0, W, -.2, f, .1, 0x7f8a55); volumen(g, 0, W, .05, -.2, 0, .35, 0xb0a48e); volumen(g, 2.6, W, f, -11, 0, 4, gris); quad([2.6, 4, f], [W, 4, f], [m, 6.6, f], [m, 6.6, f], gris)
    quad([2.2, 3.8, f + .5], [m, 6.75, f + .5], [m, 6.75, -11.2], [2.2, 3.8, -11.2], techo); quad([m, 6.75, f + .5], [W + .4, 3.8, f + .5], [W + .4, 3.8, -11.2], [m, 6.75, -11.2], techo); volumen(g, 0, 2.6, f - 3, f - 3.3, 0, 2.6, gris); for (const x of [.6, 1.7]) g.panel(x, 1.15, f - 2.98, .8, 2.1, 0x4a2f28)
    for (let k = 0; k < 8; k++) volumen(g, 3 + k * .42, 3.45 + k * .42, f + .9, f + .1, k * .4 + .3, k * .4 + .4, 0x4a4643)
  } else { line(3, 1.2, 6.4, 4.2, f + .9, .05, 0x3a3735); line(3, .3, 6.4, 3.3, f + .92, .08, 0x3a3735) }
  cierro(g, detalle, .1, W - .1, .35, 2, 0, hierro, { paso: .15 }); vano(g, detalle, m - .8, m + .8, 4.4, 5.5, 0x4a3a34, { d: f + .04, tile: 'cristal', reja: 0x4a3a34 }); hoja(g, detalle, 7, 8, 2.6, 0x6d3f38, { d: f + .03, montante: .4 }); mata(g, detalle, W - 2, .3, -1.3, 1, 3.4, 0x8d8270)
}

// Costado de Camacho del edificio durazno, que arranca donde termina la
// curva de la esquina.
function flancoEsquinaMge(g, detalle) {
  const { W } = g, durazno = 0xe9ba94, a0 = 1.5
  if (!detalle) { volumen(g, a0, W, 0, -7.6, 0, 6.6, durazno); for (const [y, v] of [[2.75, .1], [5.45, .1], [6.55, .12]]) volumen(g, a0, W, v, 0, y, y + .14, blanco); pano(g, a0, W, .05, .8, 0xa9a49a, .012, 'cemento') }
  ventanas(g, detalle, [[2.2, 3.7, 4.1, 5.2], [6, 7.5, 4.1, 5.2]], 0xeceae4, { tile: 'cortina', hojas: 3 }); ventanas(g, detalle, [[6, 7.5, 1.3, 2.4]], 0xeceae4, { tile: 'cristal', reja: 0xeceae4, hojas: 3 }); hoja(g, detalle, 2.6, 3.6, 2.3, 0xe4e2da)
}

export const fachadasMurguiaEste = {
  muralMge, rentaMge, ladrilloMge, pulpoMge, espigaMge, duraznoMge, setoMge, tablasMge, porcheMge,
  rosaJardinMge, palmerasMge, verdeMge, crujiasMge, aletasMge, calaminaMge, esquinaMge,
  flancoEsquinaMge, retamasWas, rojoWas, grisWas,
}
