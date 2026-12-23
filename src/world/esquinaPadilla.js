import { ventana } from './carpinteria'
import { cortinaRelieve, hojaRelieve } from './carpinteriasSur'
import { desconches } from './desconche'
import { CARTEL, CHAPA, HIERRO, MADERA, MOLDURA, PERSIANA, PIEDRA, REVOQUE, VIDRIO } from './materia'
import { sobreMuro, perchero } from './surtidoTiendas'
import { random } from './path'

// Mier con La Plata: la casa baja salmón, con recercados de cal y el zócalo
// pelado, y la de la esquina, de paños blancos entre pilastras. La tienda verde
// ocupa sólo el extremo de la plazuela. x = 0 es el lado de la plazuela.
const lados = [-1, 1]
const blanco = REVOQUE | 0xe4dfd3, cal = MOLDURA | 0xe7e2d6, tabla = MADERA | 0xd9d5c9, marco = CHAPA | 0xe3dfd4
const pardo = MOLDURA | 0x6d4d3e, sombra = 0x2a2624, lima = 0x86b531, limon = 0xf3ec7a, oro = 0xe3bd3c, gris = 0xa6a59b

const alta = (g, detalle, x) => {
  ventana(g, detalle, x, 6.02, 1.56, 1.72, 0xe3dfd4, 'visillo', .06, 3)
  if (!detalle) g.box(x, 5.085, .17, 1.9, .13, .24, pardo)
}

// Puerta de dos hojas encaladas, con su montante de vidrio.
function puertaVieja(g, detalle, x, b, h) {
  const { panel, box } = g, y0 = .16, hoja = h - .5
  if (!detalle) {
    panel(x, y0 + h / 2, .02, b + .1, h + .06, sombra)
    panel(x, y0 + hoja / 2, .04, b, hoja, tabla)
    panel(x, y0 + h - .23, .04, b - .1, .34, VIDRIO | 0x20282a)
    box(x, .1, .17, b + .3, .12, .34, PIEDRA | 0x8f887c)
    return
  }
  for (const s of lados) box(x + s * (b / 2 + .04), y0 + h / 2, .07, .09, h, .13, marco)
  box(x, y0 + h + .04, .07, b + .17, .09, .13, marco)
  box(x, y0 + hoja + .03, .07, b, .08, .1, marco)
  for (const s of [-.17, .17]) panel(x + s * b, y0 + h - .23, .056, .05, .34, marco)
}

// La clave encalada de los dinteles viejos.
const clave = ({ quad }, x, y) => quad([x - .12, y, .05], [x + .12, y, .05], [x + .2, y + .44, .05], [x - .2, y + .44, .05], cal)

// Quiosco de revistas: luna con letras doradas entre dos postigos abiertos.
function revistas(g, detalle, x) {
  const { panel, box, label } = g
  if (!detalle) {
    panel(x, 1.92, .02, 2.04, 2.46, sombra)
    panel(x, 1.38, .04, 1.9, 1.3, 0xd9d6cc, 'libros')
    panel(x, 2.55, .04, 1.9, 1.06, VIDRIO | 0x1d2a2e)
    for (const s of lados) box(x + s * 1.38, 1.9, .1, .7, 2.44, .05, tabla)
    box(x, .66, .13, 2.1, .1, .26, cal)
    return
  }
  for (const s of [-.95, -.32, .32, .95]) box(x + s, 1.92, .08, .05, 2.4, .06, marco)
  for (const y of [.74, 2.02, 3.1]) box(x, y, .08, 1.94, .05, .06, marco)
  for (const s of lados) {
    for (const y of [1.02, 1.9, 2.8]) box(x + s * 1.38, y, .137, .64, .11, .025, tabla)
    for (const k of [-.12, .12]) panel(x + s * 1.38 + k, 1.9, .129, .012, 2.4, 0x8f8b80)
  }
  label('LOTERÍA NACIONAL', x, 2.83, .09, 1.78, .16, oro)
  label('fotocopias', x, 2.36, .09, 1.3, .2, oro)
}

// Postigos cerrados de tablas: el local que no abre.
function cerrado(g, detalle, x, b, h) {
  const { panel, box } = g
  if (!detalle) {
    panel(x, .5 + h / 2, .02, b + .12, h + .08, sombra)
    panel(x, .5 + h / 2, .04, b, h, tabla)
    return
  }
  for (const y of [.9, 1.8, 2.75]) box(x, y, .06, b - .04, .12, .03, tabla)
  for (let i = 1; i < 6; i++) panel(x - b / 2 + b * i / 6, .5 + h / 2, .047, i === 3 ? .03 : .012, h, i === 3 ? sombra : 0x9b978b)
  for (const s of lados) box(x + s * (b / 2 + .04), .5 + h / 2, .06, .08, h + .1, .11, cal)
}

const enrollable = (g, detalle, x, b, h) => {
  if (!detalle) {
    g.panel(x, .42 + h / 2, .02, b + .12, h + .08, sombra)
    return g.panel(x, .42 + h / 2, .04, b, h, PERSIANA | 0xc4c1b6)
  }
  for (const s of lados) g.box(x + s * (b / 2 + .04), .42 + h / 2, .07, .08, h + .1, .12, cal)
}

function tiendaVerde(g, detalle, a, b, paños) {
  const { panel, box, label } = g, x = (a + b) / 2, L = b - a, q = (L - .5) / paños
  if (!detalle) {
    box(x, 1.98, .06, L, 3.9, .12, REVOQUE | lima)
    box(x, 3.42, .16, L - .1, .74, .1, CARTEL | 0x8fbf34)
    for (let i = 0; i < paños; i++) {
      const s = a + .25 + q * (i + .5), puerta = i === Math.floor(paños / 2)
      panel(s, puerta ? 1.55 : 1.8, .126, q - .16, puerta ? 2.8 : 2.2, sombra)
      panel(s, puerta ? 1.55 : 1.8, .132, q - .24, puerta ? 2.72 : 2.12, 0xf0ece2, puerta ? 'cristal' : i % 2 ? 'zapatos' : 'ropa')
      if (!puerta) box(s, .66, .17, q - .1, .08, .16, marco)
    }
    return
  }
  for (let i = 0; i < paños; i++) {
    const s = a + .25 + q * (i + .5), puerta = i === Math.floor(paños / 2), h = puerta ? 2.72 : 2.12, y = puerta ? 1.55 : 1.8
    g.frame(s, y, .2, q - .24, h, marco, .05, .07)
    panel(s, y + h * .28, .15, q - .24, .045, marco)
    if (puerta) panel(s, y - h * .11, .15, .05, h * .78, marco)
  }
  label('SEGA SPORT', x, 3.42, .225, Math.min(5.2, L * .88), .4, limon)
}

export function segaPadilla(g, detalle) {
  const { W, H, p, box, panel } = g, salmon = p.color
  if (p.parque) return casaBaja(g, detalle, 0, W, 3, true)
  const b = W / 6, medio = 3 * b
  casaBaja(g, detalle, 0, medio, 3, false)
  for (const i of [3, 4, 5]) alta(g, detalle, b * (i + .5))
  if (!detalle) {
    for (const i of [3, 4, 5]) {
      const x = b * (i + .5)
      panel(x, 5.72, .035, b - .36, 3.06, blanco)
      panel(x, 3.52, .035, b - .36, .6, blanco)
      panel(x, H - .42, .035, b - .36, .82, blanco)
    }
    for (const i of [3, 4, 5, 6]) {
      const x = Math.min(W - .2, i * b)
      box(x, H / 2 + .1, .08, .4, H + .2, .16, salmon)
      box(x, H + .24, .06, .3, .1, .2, salmon)
    }
    const c = (medio + W) / 2, L = W - medio
    box(c, 4.03, .1, L, .34, .2, salmon)
    box(c, 4.23, .13, L, .06, .28, cal)
    box(c, 7.4, .16, L, .26, .32, salmon)
    box(c, H + .02, .05, L, .1, .2, salmon)
    panel(c, .33, .03, L, .58, REVOQUE | 0x79826f)
  } else {
    desconches(g, medio + .2, W - .2, .12, .74, 20, 0xb1a48f, .04)
  }
  revistas(g, detalle, medio + b * .5)
  cerrado(g, detalle, medio + b * 1.5, 1.86, 2.6)
  enrollable(g, detalle, medio + b * 2.5, 2.3, 2.7)
}

// La casa baja que da a la plazuela: revoque salmón comido hasta la cintura.
function casaBaja(g, detalle, a0, a1, n, parque) {
  const { H, box, panel } = g, b = (a1 - a0) / n, x = (a0 + a1) / 2, L = a1 - a0
  for (let i = 0; i < n; i++) {
    const s = a0 + b * (i + .5)
    if (!detalle) panel(s, 6.05, .03, 2.06, 2.16, blanco)
    alta(g, detalle, s)
    clave(g, s, 6.98)
  }
  if (!detalle) {
    box(x, 3.98, .1, L, .15, .22, cal)
    box(x, 7.62, .1, L, .12, .22, cal)
    box(x, H - .02, .07, L, .12, .18, cal)
  }
  if (parque) return tiendaVerde(g, detalle, a0 + .1, a1 - .1, 5)
  tiendaVerde(g, detalle, a0, a0 + b, 2)
  if (detalle) {
    desconches(g, a0 + b + .1, a0 + 2 * b - .9, .12, 1.7, 26, gris, .014)
    desconches(g, a0 + 2 * b - .3, a1 - 2.4, .12, 1.5, 12, gris, .014)
  }
  puertaVieja(g, detalle, a0 + 1.72 * b, 1.3, 2.9)
  puertaVieja(g, detalle, a0 + 2.52 * b, 1.9, 2.95)
  if (!detalle) for (const s of [1.72, 2.52]) clave(g, a0 + s * b, 3.22)
}

// A menos de sesenta metros: tableros, lamas y género de la tienda.
segaPadilla.menudo = (g) => {
  const { W, p } = g, b = W / 6, r = random(41)
  if (p.parque) return
  hojaRelieve(g, 1.72 * b, .16, 1.3, 2.4, 0xd9d5c9, .045, 2, 6)
  hojaRelieve(g, 2.52 * b, .16, 1.9, 2.45, 0xd4d0c4, .045, 2, 12)
  cortinaRelieve(g, 5.5 * b, .42, 2.3, 2.7, 0xc4c1b6, .045, 7)
  g.box(3.5 * b, .62, .24, 1.9, .05, .2, HIERRO | 0x3a3c3c)
  perchero(sobreMuro(g, b * .3, 0, .16), r, -.6, .6, 2.5, .05, .6)
}
