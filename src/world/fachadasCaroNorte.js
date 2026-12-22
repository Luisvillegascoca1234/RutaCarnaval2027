import { tinte, vano } from './mierPetotPiezas'
import { caja, colgante } from './piezasBolivarEste'
import { casaJunM, eje } from './piezasJuninMercado'
import { volumen } from './colegiosPiezas'

// Caro, acera norte entre Washington y Presidente Montes, y la esquina de
// Washington. Panorámicas de agosto de 2015 rectificadas sobre el muro (ver
// fuentes-centro.md). S(s) pasa los metros medidos en la calle al alzado.
const tiza = 0xf4f1e8, rojo = 0xad3a30, turquesa = 0x7fb09c, roca = 0x8b7f70, humo = 0x23282c

const huecos = (g, detalle, lista) => { for (const [t, x, ...r] of lista) vano(g, detalle, [t, x / g.W, ...r]) }
// Gradas de piedra ante una puerta alzada sobre el plinto.
function gradas(g, x, b, alto, c = 0xa69d8c) {
  const n = Math.max(1, Math.round(alto / .28))
  for (let k = 0; k < n; k++) { const h = alto * (n - k) / n; g.box(x, h / 2, .14 + k * .16, b, h, .3, tinte(c, 1 - k * .04)) }
}

// Casas de plinto alto con sus gradas: el resto sale de los datos.
function plintoCarN(g, detalle) {
  casaJunM(g, detalle)
  if (!detalle) for (const [s, b, h] of g.p.gradas || []) gradas(g, eje(g)(s), b, h)
}

// Plinto de piedra irregular con el revoque comido.
function plintoRoca(g, a0, a1, h) {
  const { quad, r } = g
  g.panel((a0 + a1) / 2, h / 2, .02, a1 - a0, h, roca)
  for (let k = 0; k < (a1 - a0) * 5; k++) {
    const x = a0 + r() * (a1 - a0 - .5), y = .04 + r() * (h - .3), b = .22 + r() * .3, t = .13 + r() * .14
    quad([x, y, .026], [x + b, y + .03, .026], [x + b * .92, y + t, .026], [x + .05, y + t * .9, .026], tinte(roca, .78 + r() * .4))
  }
}

// Casa de adobe con los murales rojos de Bosch y portada blanca.
function boschCarN(g, detalle) {
  const { W, H, box, panel, label, frame, ring, quad, r } = g, S = eje(g), a = S(15), b = S(17.85), P = 1.0
  casaJunM(g, detalle)
  if (!detalle) {
    plintoRoca(g, 0, W, P)
    panel((a + .7) / 2, 3.2, .012, a - .7, 4.4, rojo); panel(.35, 3.2, .011, .7, 4.4, turquesa)
    panel((b + W) / 2, 3.2, .012, W - b, 4.4, 0xe8e6de); panel((b + .15 + W) / 2, 2.15, .016, W - b - .15, 2.5, rojo)
    // Portada con cornisa sobre la puerta de dos hojas.
    for (const x of [(a + S(15.5)) / 2, (S(17.15) + b) / 2]) box(x, (P + 4.4) / 2, .07, (b - a - (S(17.15) - S(15.5))) / 2, 4.4 - P, .14, 0xe9e6da)
    box((a + b) / 2, 4.75, .07, b - a, .72, .14, 0xe9e6da); box((a + b) / 2, 5.18, .14, b - a + .2, .2, .28, 0xefece2)
    gradas(g, S(16.32), 1.9, P)
    // Cocina pintada al pie del rótulo.
    panel(S(13.28), 2.12, .02, 1.32, 1.85, 0xe9eaea); panel(S(13.28), 1.9, .024, 1.1, 1.05, humo); panel(S(13.28), 1.95, .028, .62, .62, 0xd9dcdc)
  } else {
    label('BOSCH', S(10.4), 4.42, .03, S(13.3) - S(7.5), 1.25, tiza); label('Electrodomésticos', S(10.4), 3.28, .03, S(13.3) - S(7.5), .5, tiza)
    label('· COCINAS', S(7.9), 2.72, .03, 1.1, .16, tiza)
    label('BOSCH', S(19.0), 2.75, .03, 2.1, .85, tiza); label('Electrodomésticos', S(19.05), 1.95, .03, 2.1, .3, tiza); label('TECNOLOGÍA ALEMANA', S(19.0), 3.72, .03, 2.1, .2, 0x9a9c9a)
    for (let k = 0; k < 5; k++) ring(S(13.28) - .44 + k * .22, 2.88, .03, 0, 0, .045, 0x9a9da0, 10)
    frame(S(13.28), 1.9, .03, 1.1, 1.05, 0x6d7275, .03, .02); label('BOSCH', S(13.28), 1.97, .034, .5, .12, rojo)
    // Revoque turquesa que asoma bajo la pintura roja.
    for (let k = 0; k < 34; k++) { const x = r() * (W - .6), y = P + r() * r() * .5; quad([x, y, .02], [x + .4, y + .02, .02], [x + .34, y + .16, .02], [x + .04, y + .13, .02], tinte(turquesa, .95 + r() * .2)) }
  }
  huecos(g, detalle, [['puerta', S(16.32), 1.6, 3.2, 0x56362e, P + .05, { vidrio: .55, mont: .4, cuart: 4 }]])
}

// Casa salmón de banda parda quebrada, portal de abanico bajo tejadillo a
// dos aguas y garaje de tablero.
function quebradaCarN(g, detalle) {
  const { W, H, box, quad, panel, line, r } = g, S = eje(g), pardo = 0x4f3f38, m = S(48.65)
  casaJunM(g, detalle)
  if (!detalle) {
    // Banda: alta en los extremos, baja en diagonal hacia el portal.
    const tira = (P) => { for (let k = 1; k < P.length; k++) { const [u, a0, a1] = P[k - 1], [v, b0, b1] = P[k]; quad([u, a0, .014], [v, b0, .014], [v, b1, .014], [u, a1, .014], pardo) } }
    tira([[0, 4.4, 6.05], [S(43.9), 4.4, 6.05], [S(44.5), 4.15, 5.75], [S(46.1), 2.72, 4.3], [S(47.85), 2.72, 4.3]])
    tira([[S(49.75), 2.72, 4.3], [S(51.0), 2.72, 4.3], [S(52.3), 4.7, 6.65], [W, 4.7, 6.65]])
    // Portal retranqueado con jambas y tejadillo sobre pares.
    panel(m, 2.5, .016, 1.35, 3.6, 0x2a2320); for (const s of [-1, 1]) box(m + s * .74, 2.45, .05, .14, 3.7, .1, 0xc99a7e)
    for (const s of [-1, 1]) {
      const x = m + s * 1.75, y0 = 4.35, y1 = 5.75
      quad(...(s > 0 ? [[m, y1, .95], [x, y0, .95], [x, y0, .02], [m, y1, .02]] : [[x, y0, .95], [m, y1, .95], [m, y1, .02], [x, y0, .02]]), 0x9a6a50)
      quad(...(s < 0 ? [[m, y1 - .1, .95], [x, y0 - .1, .95], [x, y0 - .1, .02], [m, y1 - .1, .02]] : [[x, y0 - .1, .95], [m, y1 - .1, .95], [m, y1 - .1, .02], [x, y0 - .1, .02]]), 0x5a4238)
      quad([Math.min(m, x), s > 0 ? y1 - .14 : y0 - .14, .97], [Math.max(m, x), s > 0 ? y0 - .14 : y1 - .14, .97], [Math.max(m, x), s > 0 ? y0 + .04 : y1 + .04, .97], [Math.min(m, x), s > 0 ? y1 + .04 : y0 + .04, .97], 0x6a4a3a)
    }
    panel(S(46.9), 1.05, .03, .95, 1.0, 0x5a4a44); box(W / 2, H + .04, -.1, W + .06, .12, .5, 0x6a5a52)
  } else {
    // Abanico de rejería y hojas de cuarterones, una abierta.
    for (let k = 0; k <= 8; k++) { const t = Math.PI * k / 8; line(m, 3.35, m + Math.cos(t) * .62, 3.35 + Math.sin(t) * .8, .03, .03, 0x7a6a5c) }
    for (const [x, b] of [[m - .3, .22], [m + .28, .66]]) { panel(x, 1.95, .03, b, 2.6, 0x4a2a26); for (const y of [1.0, 1.75, 2.6]) panel(x, y, .036, b * .7, .5, 0x5f3a34) }
    box(m, 3.32, .05, 1.35, .08, .08, 0x5a3a30); line(m, 5.6, m, 5.15, .6, .03, 0x2d2b2a); g.lamp(m, 5.05, .6)
    for (const q of [[45.2, 48.2, 1.72], [46, 48, 1.32]]) { let x = S(q[0]) - 1; for (let k = 0; k < 9; k++) line(x, q[2] + (k % 2) * .28, x += .22, q[2] + ((k + 1) % 2) * .28, .03, .045, 0xb03a3a) }
    line(S(47.6), 6.0, S(48.4), 6.6, .06, .03, 0x2d2b2a)
  }
  // «Complejo Copacabana Belen»: cartel de cuatro metros sobre la calzada,
  // colgado de un perfil que sale del muro (triangulado desde vqzpko).
  const q = S(42.7), oro = 0xe3b95a
  if (!detalle) { box(q, 5.88, 3.1, .08, .1, 6.2, 0xb9bcb8); box(q, 4.8, 4.05, .15, .28, 4.0, 0xb8432a) }
  else for (const s of [-1, 1]) { box(q + s * .085, 5.12, 5.5, .012, .46, .56, 0xe8b64c) }
  colgante(g, detalle, q, 4.92, 5.8, 2.05, 6.05, 0x2a211f, [['COMPLEJO COPACABANA', .24, oro, .22], ['"Belen"', .4, oro, -.14]], { marco: 0xb9bcb8 })
}

// Casa blanca de Philips Coimco: zócalo de azulejo azul, tienda abierta y
// alero de calamina.
function philipsCarN(g, detalle) {
  const { W, box, panel, label, r } = g, S = eje(g), azul = 0x2f5f8c
  casaJunM(g, detalle)
  if (!detalle) {
    panel(W / 2, 1.0, .012, W, 1.9, azul); for (const s of [57.3, 59.5]) panel(S(s), 2.55, .014, .5, 3.4, azul)
    for (const s of [53.7, 55.65]) { box(S(s), 3.2, .05, .34, 2.6, .1, 0xeeece4); box(S(s), 4.55, .07, .46, .14, .14, 0xeeece4) }
    box(S(54.7), 4.72, .06, 2.3, .2, .12, 0xeeece4)
    panel(S(58.4), 2.55, .02, 1.7, 3.1, humo); panel(S(58.4), 2.4, .026, 1.5, 2.6, 0xffffff, 'repuestos'); box(S(58.4), 4.2, .1, 1.7, .3, .2, 0xd6d9da)
    gradas(g, S(54.7), 1.5, .95); gradas(g, S(58.4), 1.8, .9, 0x7f97ab)
    caja(g, S(56.3), S(61.2), 4.72, 6.15, .1, .3, 0xf0f2f2); panel(S(57.0), 5.44, .31, 1.35, 1.35, 0x2f8f9a); panel(S(59.2), 4.86, .31, 3.7, .2, 0x2f7fb8); panel(S(60.75), 5.44, .312, .8, 1.35, 0x3f9fa8)
  } else {
    for (let y = .3; y < 1.9; y += .33) panel(W / 2, y, .016, W, .014, 0x8fb0c8)
    for (let a = .33; a < W; a += .33) panel(a, 1.0, .016, .014, 1.9, 0x8fb0c8)
    label('PHILIPS', S(59.1), 5.62, .325, 2.4, .62, 0x1f7fbf); label('COIMCO', S(58.7), 5.12, .325, 1.4, .3, 0x2a4a6a); label('S.R.L.', S(59.95), 5.1, .325, .55, .16, 0x2a4a6a)
    for (const [s, y, b, h, c] of [[56.7, 5.75, .35, .2, 0x7a2f3a], [57.2, 5.8, .18, .4, 0xe6e8e8], [57.15, 5.3, .5, .32, 0x23282c], [56.65, 5.15, .25, .35, 0xe6e8e8], [60.6, 5.7, .2, .3, 0xe6e0d0], [60.9, 5.3, .24, .3, 0xb5503c]]) panel(S(s), y, .322, b, h, c)
    label('840', S(54.3), 5.05, .03, .26, .17, 0x3a3634); label('844', S(55.1), 5.02, .03, .26, .17, 0x3a3634)
    for (let k = 0; k < 7; k++) panel(S(57.62), 1.35 + k * .33, .05, .26, .28, tinte(0xe6e4de, .9 + r() * .12))
    // Banderolas de AOC en el alero.
    for (const s of [59.9, 62.0]) { g.quad([S(s) - .1, 6.7, .5], [S(s) + .12, 6.75, .5], [S(s) + .3, 7.7, .5], [S(s) + .16, 7.95, .5], 0xf0f1ef); label('AOC', S(s) + .1, 7.35, .515, .3, .12, 0x3a3f46) }
  }
}

// Casa angosta de pilastras verdes: bajo hundido de azulejo verde tras una
// verja roja y galería en la última planta.
function pilastrasVerdesCarN(g, detalle) {
  const { W, H, box, panel } = g, S = eje(g), verde = 0x3f6f58, hueso = 0xeae5d8, a = S(75.7), rojizo = 0x9a3a42
  if (!detalle) {
    volumen(g, 0, W, -1.1, -9, 0, 3.1, 0x5c8a6c); volumen(g, 0, W, 0, -9, 3.05, 7.3, hueso); volumen(g, 0, W, -1.5, -9, 7.3, H, 0xd9d2c2)
    box(W / 2, 3.08, .02, W, .14, .1, 0xcfc9bb); box(W / 2, 7.35, .1, W, .14, .5, verde); box(W / 2, H + .08, -4.2, W + .1, .16, 9.6, 0xbcb7ab); box(W / 2, H - .1, -.6, W, .2, 1.7, hueso)
    caja(g, a + .15, W - .25, 3.3, 7.3, 0, .35, 0xf0ece0)
    for (const x of [a, W - .1]) box(x, (3.1 + H) / 2, .22, .2, H - 3.1, .46, verde)
    for (const x of [.1, W - .1]) box(x, 1.55, -.1, .2, 3.1, .2, 0x4f7a60)
    box(a - .3, 5.2, .1, .13, 4.4, .13, 0xc3c6c4)
  } else {
    const q = g.plano(0, -1.08, W, -1.08); for (let y = .3; y < 3; y += .3) q.panel(W / 2, y, .01, W, .012, 0x9fc0a8)
    // Verja del retiro, con lonas azules acopiadas detrás.
    for (let x = .05; x < W; x += .14) panel(x, 1.1, .02, .035, 2.1, rojizo)
    for (const y of [.12, 1.15, 2.1]) box(W / 2, y, .02, W, .05, .05, rojizo)
    for (const [x, b, h] of [[.55, .9, .9], [2.0, 1.6, .7], [3.6, .9, .55]]) box(x, .1 + h / 2, -.55, b, h, .5, x > 3 ? 0xa83a44 : 0x2f4fa8)
    for (let x = .2; x < W - .2; x += .5) panel(x, 7.9, .06, .04, 1.0, 0x6a4a3a); box(W / 2, 8.4, .06, W - .3, .06, .06, 0x6a4a3a)
  }
  huecos(g, detalle, [['ventana', S(74.6), 1.2, 1.8, 0x6a4a34, 4.75, { hojas: 2, cuadros: 2, tile: 'cortina' }]])
  const q = g.plano(0, -1.08, W, -1.08)
  for (const [f, b, h, y, t] of [[.18, .85, 2.3, .1, 'puerta'], [.55, 1.5, 1.9, .5, 'reja'], [.88, .8, 2.3, .1, 'puerta']]) vano(q, detalle, [t, f, b, h, 0x7a2f3a, y, t === 'reja' ? { reja: 0xe0dcd2, tile: 'cortina' } : {}])
  vano(g.plano(0, -1.48, W, -1.48), detalle, ['ventana', .5, W * .7, 1.4, 0x6a4a34, 7.75, { hojas: 4, cuadros: 2, tile: 'cortina' }])
}

// Casa turquesa de la esquina de Washington. cara 'ochava': la tienda bajo el
// letrero de Samsung; si no, el costado de la cuesta con su toldo.
function turquesaCarN(g, detalle) {
  const { W, H, p, box, panel, quad, r, label } = g, ochava = p.cara === 'ochava', m = W / 2
  if (!ochava) casaJunM(g, detalle)
  if (!detalle) {
    plintoRoca(g, 0, W, ochava ? .5 : .85)
    for (let k = 0; k < W * 4; k++) { const x = r() * (W - .6), y = .6 + r() * 3.6; quad([x, y, .014], [x + .2 + r() * .4, y + .04, .014], [x + .3, y + .24 + r() * .2, .014], [x + .04, y + .2, .014], tinte(k % 4 ? turquesa : 0xa08a72, .9 + r() * .2)) }
  }
  if (ochava) {
    if (!detalle) {
      panel(m + .15, 1.55, .02, 2.1, 2.7, humo); panel(m + .15, 1.5, .026, 1.9, 2.4, 0xffffff, 'repuestos')
      caja(g, .12, W - .12, 3.0, 3.75, .06, .22, 0x2183bf); panel(m + W * .22, 3.375, .232, W * .3, .7, 0xe2e6e6)
      quad([-.2, H + .02, .7], [W + .2, H + .02, .7], [W + .2, H + .5, -.6], [-.2, H + .5, -.6], 0x9a6a52)
      for (let a = .1; a < W; a += .6) box(a, H - .06, .3, .1, .13, .75, 0x6a5140)
    } else label('SAMSUNG', m - W * .17, 3.37, .236, W * .42, .32, tiza)
    return
  }
  if (!detalle) {
    // Toldo blanco sobre la persiana de la esquina, al sur.
    const u = W - 2.9, v = W - .5
    quad([u, 3.15, 1.1], [v, 3.15, 1.1], [v, 3.75, .02], [u, 3.75, .02], 0xdedfda); quad([v, 3.13, 1.1], [u, 3.13, 1.1], [u, 3.73, .02], [v, 3.73, .02], 0xa9aaa6)
    // Letrero de Consul sobre un puntal en el tejado.
    box(W - 3.4, H + 1.4, -.6, .07, 2.8, .07, 0x5a5450); box(W - 4.2, H + 2.8, -.6, 2.6, .06, .06, 0x5a5450)
    box(W - 4.2, H + 2.0, -.6, 1.5, 1.45, .12, 0xe9ebec); panel(W - 4.55, H + 2.0, -.53, .75, 1.45, 0x26356b)
  } else {
    label('CONSUL', W - 4.55, H + 2.15, -.52, .62, .2, tiza); label('WHIRLPOOL', W - 3.85, H + 2.2, -.52, .56, .12, 0x3f4c66)
    label('CONSUL', W - 4.0, H + 2.15, -.672, .8, .24, 0x26356b, Math.PI)
  }
}

export const fachadasCaroNorte = { plintoCarN, boschCarN, quebradaCarN, philipsCarN, pilastrasVerdesCarN, turquesaCarN }
