import { cal, hierro, tinte } from './piezasAyacuchoMercado'

// Piezas comunes de Camacho entre Junín y Caro. Reciben el estuche de
// medido(): abscisas en metros de izquierda a derecha mirando desde la calle.

// Tejadillo a un agua sobre una puerta, con tímpano a los lados.
export function tejadillo(e, a, b, y0, y1, vuelo, c, canto = cal) {
  e.cara([[a, y1, .02], [b, y1, .02], [b, y0, vuelo], [a, y0, vuelo]], c)
  e.cara([[a, y0 - .04, .02], [b, y0 - .04, .02], [b, y0 - .04, vuelo], [a, y0 - .04, vuelo]], tinte(canto, .85))
  for (const s of [a, b]) e.cara([[s, y0 - .04, .02], [s, y0 - .04, vuelo], [s, y0, vuelo], [s, y1, .02]], canto)
  e.caja(a, b, y0 - .14, y0, vuelo - .05, vuelo, canto)
  e.fino(() => { const n = Math.round((b - a) / .3); for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; e.cara([[s - .03, y1 + .015, .02], [s + .03, y1 + .015, .02], [s + .03, y0 + .015, vuelo], [s - .03, y0 + .015, vuelo]], tinte(c, .72)) } })
}

// Tejadillo a dos aguas con el piñón hacia la calle.
export function pinon(e, a, b, y0, y1, vuelo, c, frente = cal) {
  const m = (a + b) / 2
  for (const [p, q] of [[a, m], [b, m]]) e.cara([[p, y0, 0], [p, y0, vuelo], [q, y1, vuelo], [q, y1, 0]], c)
  e.cara([[a, y0 - .03, vuelo - .04], [b, y0 - .03, vuelo - .04], [m, y1 - .05, vuelo - .04], [m, y1 - .05, vuelo - .04]], frente)
}

// Muro bajo sobre la línea, con albardilla. d es la cara de calle.
export function tapia(e, a, b, h, c, { d = 0, grueso = .35, tapa = tinte(c, 1.08), canto = .07, teja } = {}) {
  e.caja(a, b, 0, h, d - grueso, d, c)
  if (teja != null) {
    e.cara([[a, h + .28, d - grueso / 2], [b, h + .28, d - grueso / 2], [b, h, d + .18], [a, h, d + .18]], teja)
    e.cara([[a, h + .28, d - grueso / 2], [b, h + .28, d - grueso / 2], [b, h, d - grueso - .18], [a, h, d - grueso - .18]], tinte(teja, .9))
    e.fino(() => { for (let s = a + .15; s < b; s += .28) e.caja(s - .06, s + .06, h - .02, h + .07, d + .02, d + .2, tinte(teja, 1.08)) })
  } else e.caja(a, b, h - .02, h + .1, d - grueso - canto, d + canto, tapa)
}

// Cubierta a un agua que cae hacia el fondo: la fachada es la parte alta.
// El motor extruye el cuerpo hasta e.H, que es la altura del alero trasero.
export function monoagua(e, a, b, fondo, alto, muro, lado, chapa) {
  const y = e.H
  e.pano(a, b, y - .02, alto, muro, .004)
  for (const s of [a, b]) e.cara([[s, y - .02, 0], [s, y - .02, -fondo], [s, y, -fondo], [s, alto, 0]], lado)
  e.cara([[a - .08, alto + .04, .14], [b + .08, alto + .04, .14], [b + .08, y + .05, -fondo - .15], [a - .08, y + .05, -fondo - .15]], chapa)
  e.caja(a - .08, b + .08, alto - .06, alto + .05, .04, .16, tinte(chapa, .8))
}

// Pie derecho de madera o hierro sobre una tapia.
export const poste = (e, s, y0, y1, d, c, g = .06) => e.caja(s - g, s + g, y0, y1, d - g, d + g, c)

// Plancha ondulada de cerco: nervios verticales sobre un paño de color.
export function plancha(e, a, b, h, c, d = 0) {
  e.caja(a, b, .04, h, d - .05, d, c)
  e.fino(() => { const n = Math.round((b - a) / .19); for (let i = 1; i < n; i++) e.pano(a + (b - a) * i / n - .035, a + (b - a) * i / n + .035, .06, h - .02, tinte(c, i % 2 ? .8 : 1.12), d + .012) })
}

// Mural circular de telefonía: aro blanco y palabra.
export function aroTigo(e, s, y, r, letra) {
  e.fino(() => { e.g.ring(e.X(s), y, .03, r, r * 1.05, .05, 0xf2f3f6, 26); e.texto('tigo', s - r * .8, s + r * .8, y, letra, 0xf4f5f8, .032); e.g.ring(e.X(s), y - r * .52, .03, r * .16, r * .09, .045, 0xf4f5f8, 10) })
}

// Ventana con recuadro pintado de una sola pieza.
export function ventanaMarco(e, a, b, y0, y1, marco, recerco, o = {}) {
  const t = o.t ?? .13
  if (recerco != null) e.pano(a - t, b + t, y0 - t, y1 + t, recerco, (o.d ?? .03) - .012)
  e.ventana(a, b, y0, y1, marco, o)
}

// Reja de barrotes horizontales.
export function rejaHorizontal(e, a, b, y0, y1, c = hierro, d = .14, paso = .17) {
  e.fino(() => { for (let y = y0 + .04; y < y1; y += paso) e.caja(a - .05, b + .05, y - .018, y + .018, d - .03, d, c); for (const s of [a, (a + b) / 2, b]) e.pano(s - .02, s + .02, y0, y1, c, d + .004) })
}
