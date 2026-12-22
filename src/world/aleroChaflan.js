import { tinte } from './piezasAyacuchoMercado'

// Casas de esquina con chaflán: las dos alas y el paño oblicuo comparten
// cota, vuelo y pendiente, de modo que los faldones se encuentran en las
// limatesas y las molduras doblan en inglete. Los niveles de moldura se dan
// respecto de H (rel) o de la acera: [y0, y1, vuelo, color, bajo, opciones].

// Casona de Junín y Presidente Montes (SE). Medida sobre la panorámica
// v0NwS2 (agosto de 2015) y la planta del satélite.
export const aleroJunin = {
  corte: 2.1, interior: 86.85, vuelo: 1.1, cumbrera: 4.2, patio: 8.6, sube: 1.85, teja: 0xa9643f, lima: 0xbb7a54, hastial: 0xe6e3dc,
  canecillo: 0x4a3a34, asiento: .1,
  molduras: [
    [-.08, .2, 1.1, 0x5d4a42, 0x4a3a34, { rel: true }], [-.66, -.3, .1, 0xeeece6, null, { rel: true }], [-.96, -.66, .2, 0x55403a, null, { rel: true }],
    // La acera de Junín ya declara esta imposta en sus bandas.
    [4.9, 5.2, .16, 0x5d4842, null, { excepto: 'derecha' }], [5.2, 5.28, .24, 0x7a625a, null, { excepto: 'derecha' }],
  ],
}
// Casona ocre de Presidente Montes y Cochabamba (SE).
export const aleroOcre = {
  corte: 2.1, interior: 90.5, vuelo: .95, cumbrera: 3.9, patio: 7.8, sube: 1.5, teja: 0xa56a52, lima: 0xb98468, hastial: 0xb99a66, asiento: .06,
  molduras: [
    [-.18, .06, .95, 0xc78c3f, 0xb07a3a, { rel: true }], [-.31, -.14, .5, 0xe9e0cb, null, { rel: true }], [-.48, -.31, .333, 0xddd5c1, null, { rel: true }], [-.65, -.48, .167, 0xd2cab7, null, { rel: true }],
    [-.95, -.82, .1, 0xe9e0cb, null, { rel: true }], [4.12, 4.4, .3, 0xe6e1d5],
  ],
}

// cara: 'derecha' o 'izquierda' es el extremo del lote que da al chaflán;
// 'chaflan', el propio paño oblicuo, con quiebro en ambos extremos.
export function aleroChaflan(g, detalle, cara, o = aleroJunin) {
  const { W, H, quad, box } = g, { corte, vuelo, cumbrera, patio, sube, teja } = o
  // Ángulo interior de la esquina y quiebro de cada fachada con el chaflán.
  const interior = o.interior * Math.PI / 180, medio = Math.tan(interior / 2), quiebro = Math.tan((Math.PI - interior) / 4)
  const y0 = H + o.asiento, y1 = y0 + sube
  const q0 = cara === 'derecha' ? 0 : 1, q1 = cara === 'izquierda' ? 0 : 1
  const X = (a) => cara === 'izquierda' ? W - a : a
  // Moldura corrida en inglete: frente y tabla inferior.
  const banda = (a, b, d, c, bajo) => {
    const l = -q0 * d * quiebro, r = W + q1 * d * quiebro
    quad([l, a, d], [r, a, d], [r, b, d], [l, b, d], c)
    quad([0, a, 0], [W, a, 0], [r, a, d], [l, a, d], bajo ?? tinte(c, .8))
    quad([l, b, d], [r, b, d], [W, b, 0], [0, b, 0], tinte(c, 1.05))
  }
  if (!detalle) {
    for (const [a, b, d, c, bajo, { rel, excepto } = {}] of o.molduras) if (excepto !== cara) banda(a + (rel ? H : 0), b + (rel ? H : 0), d, c, bajo)
    const alto = [cara === 'chaflan' ? W / 2 : W + corte - cumbrera / medio, y1, 0]
    if (cara === 'chaflan') {
      alto[2] = corte * Math.cos(interior / 2) - cumbrera / Math.sin(interior / 2)
      const l = -vuelo * quiebro, r = W + vuelo * quiebro
      quad([l, y0, vuelo], [r, y0, vuelo], alto, alto, tinte(teja, .97))
      for (const e of [l, r]) quad([e - .11, y0 + .03, vuelo - .02], [e + .11, y0 + .03, vuelo - .02], [alto[0] + .11, y1 + .05, alto[2]], [alto[0] - .11, y1 + .05, alto[2]], o.lima)
      return
    }
    alto[2] = -cumbrera
    const p = (a, y, d) => [X(a), y, d], cima = p(...alto), fin = p(W + corte - patio / medio, y0, -patio)
    quad(p(0, y0, vuelo), p(W + vuelo * quiebro, y0, vuelo), cima, p(0, y1, -cumbrera), teja)
    quad(p(0, y1, -cumbrera), cima, fin, p(0, y0, -patio), tinte(teja, .92))
    quad(p(0, y0, vuelo * .2), p(0, y0, -patio), p(0, y1 - .04, -cumbrera), p(0, y1 - .04, -cumbrera), o.hastial)
    box(X(alto[0] / 2), y1 + .03, -cumbrera, alto[0], .1, .26, o.lima)
    return
  }
  if (o.canecillo) { const n = Math.max(2, Math.round(W / .55)); for (let i = 0; i < n; i++) box(W * (i + .5) / n, H - .19, vuelo / 2, .13, .2, vuelo - .08, tinte(o.canecillo, .8)) }
  // Canales de la cubierta, cortadas por la limatesa.
  const l = -q0 * vuelo * quiebro, r = W + q1 * vuelo * quiebro, linea = tinte(teja, .74)
  const fondo = cara === 'chaflan' ? cumbrera / Math.sin(interior / 2) - corte * Math.cos(interior / 2) : cumbrera
  const cimaX = W + corte - cumbrera / medio, borde = W + vuelo * quiebro
  for (let a = l + .2; a < r - .1; a += .3) {
    const s = X(a), u = cara === 'chaflan' ? Math.min(1, (W / 2 - Math.abs(a - W / 2) - l) / (W / 2 - l)) : Math.min(1, (borde - s) / (borde - cimaX))
    if (u < .05) continue
    const y = y0 + sube * u + .025, d = vuelo - (vuelo + fondo) * u
    quad([a - .05, y0 + .025, vuelo + .01], [a + .05, y0 + .025, vuelo + .01], [a + .05, y, d], [a - .05, y, d], linea)
  }
}
