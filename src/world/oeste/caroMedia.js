import { ventana } from '../carpinteria'
import { random } from '../path'
import { tigo } from '../octubreNortePiezas'
import { tinte } from '../piezasBolivarEste'
import { remiendo } from '../fachadasMurguiaColegios'
import { cantos, caja, elige, pano, planta, porton, puerta, terreno } from './casas'

// Acera norte de la Caro entre La Plata y la casa Puña, medida sobre la
// ortofoto de los panoramas de julio de 2015. Las alturas de cada casa parten del
// terreno bajo su puerta; s pasa los metros de la foto al ancho del lote.
const { min, max } = Math
const sombra = 0x2b2623, adobe = 0x9c7f66, cinc = 0x9ea3a1, ladrillo = 0xb58a6e, coco = 0xddd5c3
const granate = 0x6e3530

// Volumen con la cubierta entre las alturas H0 (izquierda) y H1 (derecha).
function volumen(g, a0, a1, H0, H1, D, muro, lateral, techo, vuelo = 0) {
  const T = terreno(g), y0 = min(T(a0), T(a1), T(a0, -D), T(a1, -D)) - .5, { quad } = g
  quad([a0, y0, 0], [a1, y0, 0], [a1, H1, 0], [a0, H0, 0], muro)
  quad([a1, y0, 0], [a1, y0, -D], [a1, H1, -D], [a1, H1, 0], lateral)
  quad([a1, y0, -D], [a0, y0, -D], [a0, H0, -D], [a1, H1, -D], lateral)
  quad([a0, y0, -D], [a0, y0, 0], [a0, H0, 0], [a0, H0, -D], lateral)
  if (techo !== undefined) quad([a0 - vuelo, H0 + .04, vuelo], [a1 + vuelo, H1 + .04, vuelo], [a1 + vuelo, H1 + .04, -D], [a0 - vuelo, H0 + .04, -D], techo)
}
// Manchas de revoque caído entre dos alturas.
function manchas(g, r, a0, a1, y0, y1, n, tonos) {
  for (let k = 0; k < n; k++) remiendo(g, a0 + .3 + (a1 - a0 - .6) * r(), y0 + (y1 - y0) * r(), .5 + 1.3 * r(), .3 + .7 * r(), elige(r, tonos), .02 + .001 * (k % 5), k * 7)
}
function reja(g, x, y, b, h, c, filas = 7) {
  for (let k = 0; k < filas; k++) g.panel(x, y - h / 2 + h * (k + .5) / filas, .17, b + .1, .035, c)
  for (const f of [-.5, -.17, .17, .5]) g.panel(x + f * b, y, .165, .035, h, c)
}

// Muro bajo de piedra y casa de adobe rajada con la chapa a una sola agua.
function ruinaCaroOe(g, detalle) {
  const { W, quad } = g, s = W / 8.1, T = terreno(g), r = random(71), B = T(3.4 * s), D = 8, corte = 2.7 * s
  if (!detalle) {
    volumen(g, 0, corte, B + 3.8, B + 3.8, .5, 0x9b8a72, 0x94806a)
    volumen(g, corte, W, B + 6, B + 6.9, D, 0x9d907c, adobe, cinc, .28)
    // Remate de ladrillo al aire bajo la chapa.
    quad([W - 2.7 * s, B + 6.2, .02], [W, B + 6.2, .02], [W, B + 6.86, .02], [W - 2.7 * s, B + 6.5, .02], ladrillo)
    // Estribo que se despega de la medianera.
    quad([W - 1.1 * s, T(W) - .4, .34], [W, T(W) - .4, .34], [W, B + 5.6, .03], [W - .5 * s, B + 5.6, .03], 0x93876f)
    puerta(g, false, 3.4 * s, B + .08, .82, 2.55, 0xa8703f)
    g.panel(3.4 * s, B + 2.78, .08, .7, .17, coco)
    return
  }
  puerta(g, true, 3.4 * s, B + .08, .82, 2.55, 0xa8703f)
  cantos(g, r, 0, corte, T(0) - .1, B + 1.5, .012)
  for (const [a, A] of [[3.95 * s, 5.4 * s], [5.4 * s, 6.9 * s]]) cantos(g, r, a, A, min(T(a), T(A)) - .1, B + .75 - .12 * a, .012)
  // Gran desconchado con la mampostería a la vista.
  remiendo(g, 5.6 * s, B + 5.2, 3.4, 1.5, 0x7d6650, .022, 3); remiendo(g, 6.5 * s, B + 4.6, 1.8, .7, 0xa9835f, .024, 9)
  manchas(g, r, corte, W, B + 2.4, B + 5.6, 7, [0x8f8377, 0xaa9f92, 0x877868])
  g.line(5.9 * s, B + 4.3, W - .4, B + 1.1, .03, .035, sombra); g.line(W - .75 * s, B + 5.8, W - .1, B + .4, .345, .05, sombra)
}

// Dos plantas grises con cintas blancas rotas, ventanas rojas y un ojo de buey.
function grisCaroOe(g, detalle) {
  const { W, panel } = g, s = W / 11, T = terreno(g), r = random(83), L = T(W / 2) + 3.15, H = L + 3.95, rojo = 0x8e4336
  if (!detalle) {
    volumen(g, 0, W, H, H, 8.5, 0xa5987f, adobe, 0x9b958a)
    pano(g, 0, W, T(W) - .3, L, 0x8d8472, .015)
    g.mosaico((6.4 * s + W) / 2, (T(W) + L - 2.15) / 2, .02, W - 6.4 * s, L - 1.55 - T(W), 0xb5a28a, 'piedra', 2.4, 1.9)
    caja(g, 0, W, H - .02, H + .14, -.3, .12, coco)
    for (const y of [L, L + 2.95]) caja(g, 0, W, y - .09, y + .09, 0, .1, 0xc9c2b5)
    g.panel(4.75 * s, L + 1.55, .05, .74, .74, 0x4b4a48); g.ring(4.75 * s, L + 1.55, .06, .37, .37, .09, 0x877c70, 16)
  } else {
    manchas(g, r, 0, W, L + 1.9, L + 2.8, 9, [0x8c8073, 0xb6ab9d, 0x93826f])
    manchas(g, r, 0, W, L + .2, L + .8, 5, [0x93877a, 0xb2a698])
    manchas(g, r, 6.5 * s, W, L - 1.7, L - .3, 5, [0x7f776e, 0x9a9186])
    // Donde la cinta perdió el encalado.
    for (let k = 0; k < 7; k++) { const a = .4 + (W - 1.6) * r(); panel(a, k % 2 ? L : L + 2.95, .104, .5 + r(), .19, 0x9b9084) }
    panel(4.05 * s, L + 1.5, .07, .07, 3.7, 0x6b625a)
    cantos(g, r, 6.5 * s, W - .1, T(W) + .05, T(W) + 1.1, .022)
  }
  for (const [a, b, h] of [[1.05, 1.3, 1.05], [2.95, 1.25, 1.05], [7.3, .95, .95], [9.4, 1.05, .95]]) ventana(g, detalle, a * s, L + 1.4, b, h, rojo, 'visillo', .05, b > 1.2 ? 3 : 2)
  for (const [a, b, c] of [[1.45, 1.1, 0x9a4238], [5.3, .85, 0x8e3f36], [8, 1.25, 0x7c5446]]) { const t = T(a * s) + .12; puerta(g, detalle, a * s, t, b, min(2.15, L - .35 - t), c) }
  for (const [a, b] of [[3.1, 1.25], [9.95, 1.2]]) { ventana(g, detalle, a * s, L - 1.15, b, .95, rojo, 'cortina', .05, 3); if (detalle) reja(g, a * s, L - 1.15, b, 1, 0xd9d8d2) }
}

// Casa crema con balcón rehundido, zócalo ocre de sillar y un paso estrecho al lado.
function cremaCaroOe(g, detalle) {
  const { W, quad } = g, s = W / 7, T = terreno(g), r = random(97), B = T(1.5 * s) + .08, H = B + 6.75, crema = 0xdac69c, ocre = 0xc3984f, paso = 6.05 * s, hondo = .85
  const x0 = .25 * s, x1 = 2.25 * s, marco = 0x5c302b
  if (!detalle) {
    const y0 = T(W) - .6, D = 8.5
    // El frente, con sus dos huecos a la izquierda.
    pano(g, 0, x0, y0, H, crema, 0); pano(g, x1, paso, y0, H, crema, 0); pano(g, x0, x1, B + 5.35, H, crema, 0); pano(g, x0, x1, B + 2.6, B + 2.95, crema, 0)
    quad([x1, B + 2.6, 0], [x1, B + 2.6, -hondo], [x1, B + 5.35, -hondo], [x1, B + 5.35, 0], tinte(crema, .9))
    quad([x0, B + 2.6, -hondo], [x0, B + 2.6, 0], [x0, B + 5.35, 0], [x0, B + 5.35, -hondo], tinte(crema, .82))
    quad([x1, y0, 0], [x1, y0, -hondo], [x1, B + 2.6, -hondo], [x1, B + 2.6, 0], tinte(crema, .9)); quad([x0, y0, -hondo], [x0, y0, 0], [x0, B + 2.6, 0], [x0, B + 2.6, -hondo], tinte(crema, .82))
    pano(g, x0, x1, y0, H, crema, -hondo); caja(g, x0, x1, B + 2.5, B + 2.66, -hondo, 0, tinte(crema, .86)); caja(g, x0, x1, B + 5.3, B + 5.4, -hondo, 0, tinte(crema, .75)); caja(g, x0, x1, y0, B - .02, -hondo, .1, 0x9d978c)
    // Antepecho macizo del balcón.
    caja(g, x0 - .05, x1 + .35, B + 2.62, B + 3.3, 0, .32, tinte(crema, .97)); caja(g, x1 - .55, x1 + .35, B + 3.3, B + 3.55, 0, .32, tinte(crema, .97))
    quad([paso, y0, 0], [paso, y0, -D], [paso, H, -D], [paso, H, 0], crema); quad([0, y0, -D], [0, y0, 0], [0, H, 0], [0, H, -D], adobe)
    quad([paso, y0, -D], [0, y0, -D], [0, H, -D], [paso, H, -D], adobe); quad([0, H, 0], [paso, H, 0], [paso, H, -D], [0, H, -D], 0xb3aca0)
    // Paño retirado del paso.
    caja(g, paso, W, y0, H - .5, -D, -hondo, tinte(crema, .8))
    g.mosaico((x1 + .3 + paso) / 2, (y0 + B + .72) / 2, .02, paso - x1 - .3, B + .72 - y0, 0xd0ab70, 'piedra', 2.4, 1.9); caja(g, x1 + .3, paso, B + .7, B + .8, 0, .09, ocre)
    caja(g, x1 + .15, paso, B + 3.68, B + 3.84, 0, .13, tinte(crema, 1.05)); caja(g, 0, paso, H, H + .1, -.25, .05, coco)
    for (const [x, y, b, h] of [[1.25 * s, B + 3.92, .74, 2.05], [1.35 * s, B + 1.03, 1.05, 2.1]]) g.panel(x, y + .04, -hondo + .03, b + .26, h + .16, ocre)
    for (const y of [B + 1.27, B + 4.42]) g.panel(4 * s, y, .02, 2, 1.12, ocre)
  } else {
    manchas(g, r, x1, paso, B + 4.9, H - .3, 3, [tinte(crema, .9)]); manchas(g, r, 0, paso, B + 2, B + 3.4, 3, [tinte(crema, .88), 0xc7b48d])
    for (let k = 0; k < 8; k++) { g.box(x0 + .08 + .19 * k, B + 3.55, .3, .03, .5, .03, granate) }
    g.box(x0 + .75, B + 3.8, .3, 1.5, .04, .04, granate)
    g.panel(1.35 * s, B + 2.32, -hondo + .05, .34, .24, 0x51504c)
  }
  const h = { ...g, panel: (a, y, d, ...o) => g.panel(a, y, d - hondo, ...o), box: (a, y, d, ...o) => g.box(a, y, d - hondo, ...o) }
  ventana(h, detalle, 1.25 * s, B + 3.92, .7, 2, marco, 'cristal', .05, 3)
  puerta(h, detalle, 1.35 * s, B, 1, 2.05, 0x4e2c28)
  puerta(h, detalle, (paso + W) / 2, T(W - .4) + .1, .62, 2.1, 0x4a3a30); ventana(h, detalle, (paso + W) / 2, T(W - .4) + 2.9, .55, .7, marco, 'cristal', .05, 1)
  ventana(g, detalle, 4 * s, B + 1.27, 1.75, .9, marco, 'visillo', .05, 4); ventana(g, detalle, 4 * s, B + 4.42, 1.75, .9, marco, 'visillo', .05, 4)
  if (detalle) reja(g, 4 * s, B + 1.27, 1.75, .95, 0x7a4a3c, 6)
}

// Adobe a la vista con alero de teja y dos puertas entre jambas de ladrillo.
function adobeVentaOe(g, detalle) {
  const { W, quad, panel } = g, s = W / 9, T = terreno(g), r = random(101), B = T(4.3 * s) + .8, H = B + 5.45, D = 7, e = .62, teja = 0x7d5240, jamba = 0xa9775a
  const vanos = [[3.45, 1.5, B + 1.15, B + 4.1, 0x5f7a66], [7.55, 1.1, T(7.55 * s) + .3, B + 2.55, 0x84694f]]
  if (!detalle) {
    volumen(g, 0, W, H, H, D, 0x9a8268, adobe); g.mosaico(W / 2, (T(W) - .3 + H) / 2, .012, W, H - T(W) + .3, 0xb59d80, 'estuco', 2.6, 2.1)
    // Cubierta de teja a dos aguas con el alero de rollizos.
    const Y = H + 1.3
    quad([-.1, H - .18, e], [W + .15, H - .18, e], [W + .15, Y, -D / 2], [-.1, Y, -D / 2], teja); quad([W + .15, H - .18, -D - .4], [-.1, H - .18, -D - .4], [-.1, Y, -D / 2], [W + .15, Y, -D / 2], tinte(teja, .9))
    quad([-.1, H - .3, e], [W + .15, H - .3, e], [W + .15, H - .05, 0], [-.1, H - .05, 0], 0x4a382c); caja(g, -.1, W + .15, H - .31, H - .14, e - .04, e, tinte(teja, .75))
    for (const a of [0, W]) quad([a, H, 0], [a, H, -D], [a, Y - .05, -D / 2], [a, Y - .05, -D / 2], adobe)
    for (const [y, d] of [[H - .42, .1], [H - .22, .2]]) caja(g, 0, W, y - .1, y + .1, 0, d, 0xb4906f)
    for (const [a, b, lo, hi] of vanos) {
      for (const q of [-1, 1]) caja(g, a * s + q * (b / 2 + .2) - .2, a * s + q * (b / 2 + .2) + .2, lo - .1, B + 4.15, 0, .05, jamba)
      caja(g, a * s - b / 2 - .5, a * s + b / 2 + .5, B + 4.12, B + 4.6, 0, .09, tinte(jamba, 1.12)); caja(g, a * s - b / 2 - .4, a * s + b / 2 + .4, B + 4.1, B + 4.24, 0, .13, 0x5d4636)
    }
    // Umbral de piedra que quedó en alto y montante de la puerta estrecha.
    caja(g, 2.6 * s, 4.3 * s, B + .78, B + 1.12, 0, .22, 0xa89a88)
    panel(7.55 * s, B + 3.35, .06, 1.1, 1.45, sombra); panel(7.55 * s, B + 3.35, .075, .98, .06, 0x6d5642)
  } else {
    manchas(g, r, 0, W, T(W) + .4, B + 3.9, 26, [0x8c6f57, 0xb09478, 0x957a62, 0x7f6550])
    manchas(g, r, .2, W, H - 1.6, H - .7, 7, [0xc0a182, 0xb1906f])
    for (let k = 0; k * .34 < W; k++) { const a = .1 + k * .34; quad([a - .06, H - .13, e + .02], [a + .06, H - .13, e + .02], [a + .06, H + 1.36, -D / 2], [a - .06, H + 1.36, -D / 2], tinte(teja, .72 + .3 * r())); if (k % 3 === 0) g.box(a, H - .3, .3, .09, .09, .62, 0x4e3b2e) }
    panel(6.6 * s, T(6.6 * s) + .95, .05, .42, .72, 0xb9bbb7); panel(6.75 * s, B + 2.7, .05, .16, 5.2, 0xb3aba0)
    // Junta de las tablas y restos de pintura verde.
    for (let k = 1; k < 5; k++) panel(3.45 * s - .75 + .3 * k, B + 2.62, .085, .02, 2.8, 0x4a3b30)
    panel(3.45 * s, B + 2.1, .082, 1.42, 1.7, 0x80604c)
  }
  for (const [a, b, lo, hi, c] of vanos) porton(g, detalle, a * s, lo, b, hi - lo, c)
}

// Tapia y casa azules de la telefonía, con el edificio gris que asoma detrás.
function tigoCaroOe(g, detalle) {
  const { W, quad, panel, box } = g, s = W / 14.4, T = terreno(g), r = random(113), azul = 0x2b4aa8
  const A = T(4 * s) + 1.1, C = T(10.5 * s) - .2, m = 1.7 * s, n = 7.1 * s, D = 8
  if (!detalle) {
    volumen(g, 0, m, A + 4.72, A + 4.68, .35, azul, azul)
    volumen(g, m, n, A + 4.15, A + 3.85, .35, azul, azul)
    quad([m, A + 4.13, .12], [n, A + 3.83, .12], [n, A + 3.98, -.45], [m, A + 4.28, -.45], 0xb0603f); quad([0, A + 4.7, .1], [m, A + 4.66, .1], [m, A + 4.8, -.45], [0, A + 4.84, -.45], 0xb0603f)
    const H = min(A + 3.45, C + 5.3), y0 = T(W) - .5
    pano(g, n, W, y0, H, azul, 0); quad([W, y0, 0], [W, y0, -D], [W, H + 1.2, -D], [W, H, 0], adobe); quad([n, y0, -D], [n, y0, 0], [n, H, 0], [n, H + 1.2, -D], adobe); quad([W, y0, -D], [n, y0, -D], [n, H + 1.2, -D], [W, H + 1.2, -D], adobe)
    quad([n - .1, H + .05, .3], [W, H + .05, .3], [W, H + 1.25, -D], [n - .1, H + 1.25, -D], 0xc79a90); caja(g, n - .1, W, H - .16, H + .06, .22, .36, 0xb9bab4)
    g.round(W - .35, T(W) + .1, H - .1, .14, .07, 0xa9adab)
    // Edificio gris del interior, con sus ventanas pequeñas.
    const z = -5, x0 = 4.8 * s, x1 = min(W, 13.4 * s), y1 = A + 10.6
    caja(g, x0, x1, A - 1, y1, z - 5, z, 0xa99a92); caja(g, x0 - .1, x1 + .1, y1, y1 + .15, z - 5.1, z + .1, 0x8f857d); caja(g, x0 - 2, x0, A - 1, y1 - 1.6, z - 4, z - .4, 0xb58f7c)
    for (const y of [A + 8.4, A + 5.6]) for (const f of [.3, .7]) { panel(x0 + (x1 - x0) * f, y, z + .03, 1.6, .95, sombra); panel(x0 + (x1 - x0) * f, y, z + .05, 1.45, .8, 0xffffff, 'visillo') }
    // Cerco de revoque blanco alrededor de la puerta granate.
    panel(4.35 * s, T(4.35 * s) + 1.15, .012, 1.7, 2.35, 0xc9ccd2)
  } else {
    for (const [x, y, q] of [[2.4, A + 2.25, 1.25], [9, C + 2.05, 1], [13.05, T(13 * s) + 2.75, 1.02]]) { tigo(g, x * s, y, .056, q); g.ring(x * s, y, .076, q, q, .05, coco, 26) }
    for (const k of [0, 1, 2, 3]) { box((5.2 + .52 * k) * s, A + 1.5, .09, k === 3 ? .5 : .4, k === 3 ? .55 : .48, .16, 0x8f9596); panel((5.2 + .52 * k) * s, A + 1.55, .18, .2, .16, 0xd5d8d6) }
    g.line(6.75 * s, A + 1.8, 6.6 * s, A + 2.75, .06, .025, 0xd0d2d0); g.line(6.6 * s, A + 2.75, 5.5 * s, A + 2.8, .06, .025, 0xd0d2d0)
    manchas(g, r, 0, W, T(W) + .1, T(W) + .8, 6, [0x7f8fb5, 0xa9aba6, 0x24409a]); manchas(g, r, m, W, A + 2.6, A + 3.4, 4, [0x26439d])
    panel(2.6 * s, T(2.6 * s) + .9, .05, .5, .6, 0xb9bfc6)
  }
  puerta(g, detalle, 4.35 * s, T(4.35 * s) + .1, 1.05, 2, granate)
  { const x = 11.35 * s, t = T(x) + .1; puerta(g, detalle, x, t, 1.45, 2.25, 0x7d4a3a); if (!detalle) panel(x, t + 2.5, .07, 1.45, .32, sombra); else for (let k = 0; k < 6; k++) panel(x - .6 + .24 * k, t + 2.5, .085, .04, .32, 0x8d5a48) }
}

export const caroMedia = { ruinaCaroOe, grisCaroOe, cremaCaroOe, adobeVentaOe, tigoCaroOe }
