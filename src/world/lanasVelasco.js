import { desconches } from './desconche'
import { isPhone } from './gpuMemory'
import { HIERRO, MADERA, MOLDURA, REVOQUE_VIEJO, TELA } from './materia'

// Esquina de Velasco Galvarro y Sucre, según las panorámicas de 2016 del visor:
// la ferretería Ferbo en la ochava, «Industrial Agencies (Bolivia)» borrado en
// el muro, el anuncio de Duralit y, delante, los puestos de madejas de lana.
const { hypot, max, min, sin, cos, abs, PI, floor } = Math
const fino = !isPhone(), verde = 0x24584a, zocalo = 0x9a917f, alto = 0xa89a85, mancha = 0x857d70
const tono = (c, k) => [16, 8, 0].reduce((q, s) => q | min(255, floor(((c >> s) & 255) * k)) << s, 0)

// Trazo de brocha con las esquinas a inglete.
function trazo({ quad }, pts, w, d, c) {
  const borde = pts.map((p, i) => {
    const a = pts[max(0, i - 1)], b = pts[min(pts.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / l * w / 2, y = (b[0] - a[0]) / l * w / 2
    return [[p[0] - x, p[1] + y, d], [p[0] + x, p[1] - y, d]]
  })
  for (let i = 1; i < pts.length; i++) quad(borde[i - 1][1], borde[i][1], borde[i][0], borde[i - 1][0], c)
}
const aro = [[.52, .72], [.4, .95], [.2, 1], [.04, .8], [0, .5], [.05, .2], [.2, .02], [.4, .06], [.52, .3]]
const minusculas = {
  D: [1.12, [[0, 0], [0, 1.6]], [[0, 1.55], [.42, 1.52], [.74, 1.24], [.82, .78], [.74, .32], [.42, .04], [0, .02]]],
  P: [.86, [[0, 0], [0, 1.55]], [[0, 1.5], [.38, 1.5], [.6, 1.32], [.6, 1], [.38, .8], [0, .8]]],
  u: [.84, [[0, 1], [0, .3], [.14, .04], [.36, .04], [.52, .28]], [[.52, 1], [.52, 0]]], r: [.52, [[0, 0], [0, 1]], [[0, .66], [.14, .94], [.36, 1]]],
  a: [.82, [[.04, .82], [.2, 1], [.42, .96], [.52, .74], [.52, 0]], [[.52, .58], [.18, .54], [0, .3], [.1, .04], [.34, .05], [.52, .26]]],
  l: [.34, [[0, 0], [0, 1.6]]], i: [.34, [[0, 0], [0, 1]], [[0, 1.28], [0, 1.52]]], t: [.62, [[.16, 1.42], [.16, .2], [.28, .02], [.42, .04]], [[0, 1], [.42, 1]]],
  o: [.84, [...aro, aro[0]]], d: [.84, aro, [[.52, 1.6], [.52, 0]]], v: [.78, [[0, 1], [.26, 0], [.52, 1]]], ' ': [.42],
}
function pintado(g, txt, x, y, k, d, c, w = .26) {
  for (const l of txt) { const [paso, ...t] = minusculas[l]; for (const p of t) trazo(g, p.map(([a, b]) => [x + a * k, y + b * k]), w * k, d, c); x += paso * k }
}

// Contraventana hundida: mocheta clara al sol, dintel en sombra y hojas de
// tablero verde; con `reja`, los barrotes que dan a la Sucre.
function hoja(g, detalle, a, y0, y1, b, { hojas = 4, reja, c = verde } = {}) {
  const { panel, box, quad } = g, h = y1 - y0, y = (y0 + y1) / 2
  if (!detalle) {
    panel(a, y, .02, b + .34, h + .18, REVOQUE_VIEJO | 0xb0a590)
    panel(a, y, .028, b + .1, h + .04, 0x38372f)
    panel(a, y - .03, .036, b, h - .06, MADERA | c)
    if (y0 > .4) box(a, y0 - .06, .07, b + .36, .1, .14, REVOQUE_VIEJO | 0x9d9482)
    return
  }
  for (const s of [-1, 1]) quad([a + s * (b / 2 + .15), y0, .05], [a + s * (b / 2 + .04), y0, .031], [a + s * (b / 2 + .04), y1, .031], [a + s * (b / 2 + .15), y1 + .06, .05], REVOQUE_VIEJO | (s < 0 ? 0xc3b9a5 : 0x6d665a))
  panel(a, y1 + .015, .044, b + .1, .09, 0x4a453b)
  const u = b / hojas, filas = h > 2.6 ? 4 : 3
  for (let i = 0; i < hojas; i++) {
    const x = a - b / 2 + u * (i + .5)
    if (i) panel(x - u / 2, y - .03, .042, .022, h - .06, 0x10251f)
    for (let j = 0; j < filas; j++) {
      const f = (h - .16) / filas, v = y0 + .05 + f * (j + .5)
      panel(x, v, .042, u * .64, f * .78, MADERA | tono(c, .74)); panel(x, v - .012, .048, u * .54, f * .68, MADERA | tono(c, 1.02)); panel(x, v - f * .39, .053, u * .64, .014, tono(c, 1.75))
    }
  }
  if (reja) {
    const n = max(5, floor(b / .16))
    for (let i = 0; i <= n; i++) box(a - b / 2 + b * i / n, y, .1, .022, h - .04, .022, HIERRO | 0x3a4743)
    for (const t of [.05, .36, .67, .96]) box(a, y0 + h * t, .112, b + .08, .034, .016, HIERRO | 0x46534e)
  } else if (y0 > .4) box(a, y0 + h * .27, .13, b + .34, .035, .035, HIERRO | 0x5b5f5c)
}

// Muro de dos revoques: áspero y gris abajo, más liso y claro sobre los vanos.
function muro(g, detalle, corte = 3.2) {
  const { W, H, panel, band, line } = g
  if (!detalle) {
    panel(W / 2, (corte + H - .3) / 2, .01, W, H - .3 - corte, REVOQUE_VIEJO | alto)
    band(.47, .94, .03, REVOQUE_VIEJO | zocalo)
    band(H - .24, .13, .2, MOLDURA | 0xb3a68e); band(H - .13, .1, .3, MOLDURA | 0x9c907b)
    return
  }
  line(0, .955, W, .955, .034, .02, 0x6e675a)
  for (let x = .55 + g.r() * .5; x < W - .3; x += .95 + g.r() * .35) line(x, .04, x, .93, .036, .012, 0x7b7364)
  line(0, .5, W, .5, .036, .01, 0x7f7768)
  desconches(g, .2, W - .2, corte + .1, H - .5, W * 3.4, mancha, .016)
  desconches(g, .2, W - .2, 1, corte - .1, W * 2, 0x75695b, .018)
}

function ochava(g, detalle) {
  const { W, box, panel, arch, label } = g, x = W / 2, b = min(1.9, W * .62), v = 2.78, L = min(W - .16, b + .72), r = b / 2
  if (!detalle) {
    panel(x, 3.72, .022, L, 1.86, 0x2b2724); panel(x, 3.72, .03, L - .1, 1.76, 0xcdc6b7)
    panel(x, v / 2, .036, b + .1, v, MADERA | 0x193f35)
    arch(x, v, .05, r, .72, .07, MADERA | verde, 0xd4cec0, 16, 0)
    return
  }
  panel(x, v, .06, b + .16, .1, MADERA | tono(verde, 1.15)); panel(x, v / 2, .056, .03, v, 0x0e201b)
  for (const s of [-1, 1]) {
    for (const [y, h, w] of [[.46, .62, .74], [1.16, .5, .74], [2.02, .94, .74]]) { const a = x + s * b * .25, q = b * .5 * w; panel(a, y, .046, q, h, MADERA | 0x12352c); panel(a, y - .01, .052, q - .1, h - .1, MADERA | tono(verde, 1.18)); panel(a, y - h / 2, .058, q, .016, tono(verde, 1.8)) }
    box(x + s * .09, 1.42, .08, .035, .16, .05, HIERRO | 0xa99a72)
  }
  // Las letras crecen hacia los lados para seguir el arco.
  const T = 'FERRETERIA', a0 = x - L / 2 + .11, u = (L - .22) / T.length
  for (let i = 0; i < T.length; i++) {
    const a = a0 + u * (i + .5), t = min(1, abs(a - x) / (r + .08)), pie = v + .84 * (1 - t * t) ** .5 + .05, h = 4.54 - max(pie, 3.24), y = 4.54 - h / 2
    label(T[i], a + .012, y - .012, .036, u * 1.06, h + .03, 0x35211d); label(T[i], a, y, .042, u * .92, h, 0xa83a30)
  }
  label('VON BORRIES', x, v + .53, .06, r * .82, .1, 0xa8443a); label('FERBO', x + .01, v + .33, .06, r * 1.24, .22, 0x35211d); label('FERBO', x, v + .34, .066, r * 1.2, .21, 0xa02f2a)
  label('IMPORTACIONES REPRESENTACIONES', x, v + .125, .06, b * .88, .085, 0x2d2a28)
  desconches({ quad: g.quad, r: g.r }, x - L / 2 + .06, x - L / 2 + .5, 2.86, 3.6, 10, 0x9d9482, .048)
}

export function ferbo(g, detalle) {
  const { W, panel, label, line } = g
  if (g.p.ochava) { muro(g, false); if (detalle) return ochava(g, true); return ochava(g, false) }
  muro(g, detalle)
  if (!g.p.bandera) {
    for (const t of [.13, .38, .63, .85]) hoja(g, detalle, W * t, .98, 3.1, 1.26, { hojas: 2, reja: true, c: 0x3d5c5b })
    if (detalle) { panel(W * .74, 2.35, .026, .5, .32, 0xc3a03a); for (let i = 0; i < 4; i++) panel(W * .74, 2.45 - i * .068, .032, .4 - .05 * (i % 2), .03, 0x4a4027); return }
    return
  }
  if (!detalle) panel(W * .59, 3.9, .018, W * .78, .92, REVOQUE_VIEJO | 0xb7aa94)
  for (const t of [.27, .76]) hoja(g, detalle, W * t, 1.16, 3.12, 2.02)
  if (!detalle) return
  label('INDUSTRIAL', W * .39, 3.96, .024, W * .33, .5, 0x8d6354); label('AGENCIES', W * .8, 3.96, .024, W * .29, .5, 0x84503f)
  line(W * .2, 3.5, W, 3.5, .024, .045, 0x8d5b4d)
  desconches(g, W * .22, W * .97, 3.3, 3.78, 26, 0x8d8577, .031)
}

// Una madeja: media elipse hacia la calle; con varios tonos, uno por gajo.
const gajos = fino ? 4 : 3, anillos = fino ? 3 : 2
function madeja({ quad }, x, y, d, w, h, c, grueso = .1) {
  const p = (i, j) => { const u = PI * i / gajos, v = PI * (j / anillos - .5) * .92; return [x - w / 2 * cos(u) * cos(v) ** .6, y + h / 2 * sin(v), d + grueso * (.15 + sin(u)) * cos(v)] }
  for (let i = 0; i < gajos; i++) for (let j = 0; j < anillos; j++) quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), TELA | tono(Array.isArray(c) ? c[(i + j) % c.length] : c, (j ? 1 : .74) + .05 * (i % 2)))
}
const vivas = [0xe2356f, 0xf0542f, 0xf5b52a, 0xf2e64a, 0x7fdc3c, 0x1f9d4d, 0x1d2430, 0x2347b8, 0x35a3dc, 0xc9b2ec, 0xf39ac0, 0xd4203a, 0x6a1f2e, 0xefe9df, 0x7a4b2b]
const pastel = [0xd9a3ad, 0x9fb4cf, 0xd8c79f, 0xb58fae, 0x8fb7a6, 0xc98876, 0x8d8fb5, 0xd7d2c6]

function puesto(g, detalle, x, n) {
  const { box, quad, panel, r } = g, azul = 0x2c4f86, tubo = HIERRO | 0x2f62a8
  if (!detalle) {
    for (const s of [-.86, .86]) box(x + s, 1.42, .36, .04, 2.66, .04, tubo)
    box(x, 2.66, .36, 1.76, .035, .035, tubo); box(x, .33, .5, 1.66, .42, .7, TELA | azul)
    panel(x, 1.58, .4, 1.62, 2.1, 0x4c4552)
    return
  }
  // Paño azul de la mesa, con sus pliegues.
  for (let i = 0; i < 10; i++) { const a = (k) => [x - .85 + k * .17, .87 + .03 * (k % 2) + .015 * sin(k * 2.3)], [p, d] = a(i), [q, e] = a(i + 1); quad([p, .13 + .03 * (i % 3), d + .03], [q, .13 + .03 * ((i + 1) % 3), e + .03], [q, .56, e - .01], [p, .56, d - .01], TELA | tono(azul, i % 2 ? 1.12 : .84)) }
  // Media percha de colores lisos, en tandas; la otra media, de ovillos jaspeados en bolsa.
  const filas = 15, paso = .134
  for (let i = 0; i < 4; i++) {
    let c = floor(r() * vivas.length), quedan = 0
    for (let j = 0; j < filas; j++) {
      if (!quedan--) { c = (c + 1 + floor(r() * 4)) % vivas.length; quedan = 1 + floor(r() * 3) }
      madeja(g, x - .72 + i * .205 + .05 * (r() - .5), 2.5 - j * paso + .02 * (r() - .5), .42 + .03 * r(), .25 + .03 * r(), .2, tono(vivas[c], .74 + .14 * r()), .14)
    }
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < filas - 2; j++) {
    const mezcla = [0, 1, 2].map(() => tono(pastel[floor(r() * 8)], .66 + .24 * r()))
    madeja(g, x + .13 + i * .2 + .03 * (r() - .5), 2.5 - j * .15 - .035 * ((i + n) % 2), .4 + .03 * r(), .235, .19, mezcla, .12)
  }
  // Las oscuras cuelgan del travesaño y tapan el remate; un montón, al pie.
  for (let i = 0; i < 6; i++) madeja(g, x - .7 + i * .2, 2.66 - .03 * (i % 2), .4, .29, .24, [0x22201f, 0x4a2f22, 0x1d2430, 0x8a6a45, 0x54222c, 0x2d2b2a][(i + n) % 6], .13)
  for (let i = 0; i < 9; i++) madeja(g, x + .3 + (i % 3) * .23 - .1 * (i > 5), .23 + floor(i / 3) * .13, .92 - .03 * floor(i / 3), .25, .16, i % 4 ? pastel[(i * 3 + n) % 8] : vivas[(i + n * 4) % 15], .11)
}

export function lanas(g, detalle) {
  const { W, H, box, panel, label, quad, line } = g, k = W / 14.1, X = (a) => a * k, corte = X(6.02)
  muro(g, detalle)
  for (const a of [1.12, 4.95]) hoja(g, detalle, X(a), 1.16, 3.12, X(a < 2 ? 1.7 : 1.55))
  hoja(g, detalle, X(12), .16, 3.06, X(1.3), { hojas: 2 })
  const y0 = 3.2, y1 = H - .34, onda = (a) => y1 - .36 - .36 * abs(sin(PI * (a - corte) / .98)) ** .8
  if (!detalle) {
    panel((corte + W) / 2, (y0 + y1) / 2, .018, W - corte, y1 - y0, 0xc4bdae)
    const n = 48
    for (let i = 0; i < n; i++) { const a = corte + (W - corte) * i / n, b = corte + (W - corte) * (i + 1) / n; quad([a, onda(a), .026], [b, onda(b), .026], [b, y1, .026], [a, y1, .026], 0xa9573f) }
    panel((X(1.9) + corte) / 2, 3.9, .018, corte - X(1.9), .92, REVOQUE_VIEJO | 0xb7aa94)
  } else {
    label('(BOLIVIA)', X(3.7), 3.96, .024, X(3.5), .5, 0x86604f); line(0, 3.5, corte, 3.5, .024, .045, 0x8d5b4d)
    desconches(g, X(1.6), X(2.4), 3.45, 4.3, 8, 0x8a8478, .031); desconches(g, X(3.3), X(4.7), 3.42, 3.8, 8, 0x8a8478, .031)
    // Duralit: letra gruesa descolorida bajo un arco de brocha.
    const rojo = 0xa06a5a, x = X(6.85)
    pintado(g, 'Duralit', x, 3.64, .42, .026, rojo, .27)
    trazo(g, Array.from({ length: 11 }, (_, i) => { const t = 2.95 - i * .26; return [x + .16 + .46 * cos(t), 3.94 + .42 * sin(t)] }), .055, .033, 0x96584a)
    pintado(g, 'Para toda la vida', x - .02, 3.34, .155, .026, 0xa9826f)
    label('DISTRIBUIDOR', X(10.95), 3.98, .026, X(2.1), .24, 0xb08b78); label('AUTORIZADO', X(11), 3.69, .026, X(1.86), .24, 0xb08b78); label('RIVÓ', X(11.3), 3.38, .026, .98, .25, 0x4b4845)
    desconches(g, X(9.3), W - .2, 3.75, 4.4, 14, 0xb0a28e, .04); desconches(g, corte + .1, X(6.8), 3.25, 3.6, 8, 0xb0a28e, .04)
    desconches(g, X(12.7), W - .1, 1.1, 2.6, 20, 0x8a7f6f, .02)
    // Medidor de luz y su tubo.
    box(X(13.2), 1.98, .06, .3, .46, .1, 0x8d8b84); panel(X(13.2), 2.03, .115, .2, .26, 0x23282a); line(X(13.2), 2.2, X(13.2), 4.1, .05, .045, 0xb9b3a4)
  }
  for (let i = 0; i < 3; i++) puesto(g, detalle, W * (.216 + .253 * i), i)
}
