import { tinte } from './mierPetotPiezas'
import { casaJunM, eje } from './piezasJuninMercado'
import { caja } from './piezasBolivarEste'

// Caro, acera sur entre La Plata y Soria: lo que la descripción por datos no
// alcanza (ver caroSur.js y fuentes-centro.md).
const hueso = 0xeeece4, ladrillo = 0xa5654c

// Hiladas de ladrillo o adobe a la vista.
function hiladas(g, a0, a1, y0, y1, c, alto, largo, d = .03) {
  const { panel, r } = g
  let k = 0
  for (let y = y0; y + alto <= y1 + .01; y += alto + .02, k++)
    for (let a = a0 - (k % 2) * largo / 2; a < a1; a += largo + .02) {
      const i = Math.max(a0, a), f = Math.min(a1, a + largo)
      if (f - i > .05) panel((i + f) / 2, y + alto / 2, d, f - i, alto, tinte(c, .82 + r() * .34))
    }
}

// Ventana de portada blanca cuyo dintel ha perdido el revoque.
function turquesaCarS(g, detalle) {
  const { panel, box, ring } = g, S = eje(g), [s, b, y0, techo, entera] = g.p.ventanaRota, x = S(s), y = y0 + .9 + .17
  casaJunM(g, detalle)
  if (!detalle) {
    panel(x, (y + techo) / 2, .02, b + .34, techo - y, entera ? hueso : 0xc9b7a4)
    box(x, y0 - .08, .1, b + .5, .14, .2, hueso); box(x, techo + .05, .08, b + .5, .12, .16, hueso)
  } else {
    if (!entera) hiladas(g, x - b / 2 - .1, x + b / 2 + .1, y + .04, techo - .04, ladrillo, .07, .24)
    // Reja de círculos.
    for (const u of [-.42, 0, .42]) for (const v of [.24, .66]) ring(x + u, y0 + v, .14, .17, .17, .02, 0xe8e6de, 12)
  }
}

function adobeVistoCarS(g, detalle) {
  casaJunM(g, detalle)
  const [y0, y1] = g.p.adobes
  if (!detalle) g.panel(g.W / 2, (y0 + y1) / 2, .012, g.W, y1 - y0, 0x8b7458)
  else hiladas(g, 0, g.W, y0, y1, 0xa98f6c, .13, .42, .018)
}

// Cajón blanco volado bajo la losa de cubierta.
function cajonBlancoCarS(g, detalle) {
  const { W } = g, [y0, y1, d] = g.p.cajon
  casaJunM(g, detalle)
  if (!detalle) { caja(g, .12, W - .05, y0, y1, 0, d, 0xefeee9); caja(g, .12, W - .05, y0 - .06, y0, 0, d + .04, 0xc9c7bf) }
  else { g.panel(W / 2, (y0 + y1) / 2, d + .012, W - .5, y1 - y0 - .3, 0xf6f5f1); g.frame(W / 2, (y0 + y1) / 2, d + .02, W - .5, y1 - y0 - .3, 0xcfcdc5, .03, .02) }
}

function agrietadaCarS(g, detalle) {
  const { line, r } = g, S = eje(g)
  casaJunM(g, detalle)
  if (!detalle) return
  for (const [s0, y0, s1, y1] of g.p.grietas) {
    let x = S(s0), y = y0
    for (let k = 1; k <= 7; k++) {
      const u = S(s0) + (S(s1) - S(s0)) * k / 7 + (r() - .5) * .22, v = y0 + (y1 - y0) * k / 7
      line(x, y, u, v, .03, .035, 0x4a4038); x = u; y = v
    }
  }
}

// Poyos de piedra arrimados al muro: [s, ancho, alto, vuelo].
function poyosCarS(g, detalle) {
  const S = eje(g)
  casaJunM(g, detalle)
  if (!detalle) for (const [s, b, h, d] of g.p.cantos) { g.box(S(s), h / 2, d / 2, b, h, d, 0x9c9488); g.box(S(s), h, d / 2 + .02, b + .08, .07, d + .06, 0xb0a99c) }
}

// Balcones de losa con baranda de forja sobre ménsulas, y canecillos bajo el
// alero de teja.
function mensulasCarS(g, detalle) {
  const { box, railing, W, H } = g, S = eje(g)
  casaJunM(g, detalle)
  for (const s of g.p.balcones) {
    const x = S(s)
    if (detalle) { railing(x, 3.96, .62, 1.75, .95, 0x2f2c2a, true); continue }
    box(x, 3.88, .34, 1.85, .14, .68, 0xb1a985)
    for (const u of [-.65, .65]) { box(x + u, 3.68, .22, .14, .28, .44, 0xa39b76); box(x + u, 3.48, .1, .12, .16, .2, 0x97906c) }
  }
  if (!detalle) for (let a = .35; a < W; a += .62) box(a, H - .42, .14, .14, .26, .28, 0xa39b76)
}

export const fachadasCaroSur = { turquesaCarS, adobeVistoCarS, cajonBlancoCarS, agrietadaCarS, poyosCarS, mensulasCarS }
