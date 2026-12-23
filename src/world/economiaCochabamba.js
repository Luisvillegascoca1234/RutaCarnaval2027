import { MOLDURA, PULIDO } from './materia'
import { ventana } from './carpinteria'
import { antena } from './edificiosUniversidad'

// Cara antigua de Economía en la Cochabamba 422, de Street View (2019): zócalo
// de losas de mármol gris, el friso con el nombre en letras doradas de bulto y
// tres muros corridos de ventana metálica con cortina rosada.
const marmol = 0x989da0, claro = 0xb8b6ae, friso = 0xb4afa2, labio = 0xb9a898, jamba = PULIDO | 0xaaa89f
const perfil = 0xdcdcd6, forja = 0x7d4542, sombra = 0x26211f
const lados = [-1, 1], FILAS = [[6.43, 2.35], [9.82, 2.35], [13.2, 1.9]]

// Losas con su junta y una veta oscura al sesgo en algunas.
function losas(g, x0, x1, y0, y1, ancho, alto, d) {
  const n = Math.round((x1 - x0) / ancho), m = Math.round((y1 - y0) / alto), b = (x1 - x0) / n, h = (y1 - y0) / m
  for (let i = 1; i < n; i++) g.panel(x0 + i * b, (y0 + y1) / 2, d, .018, y1 - y0, 0x74777a)
  for (let j = 1; j < m; j++) g.panel((x0 + x1) / 2, y0 + j * h, d, x1 - x0, .018, 0x74777a)
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i * 7 + j * 5) % 3 === 0) {
    const x = x0 + (i + .5) * b, y = y0 + (j + .5) * h, k = ((i * 3 + j) % 5 - 2) * .06
    g.line(x - b * .36, y - h * (.3 + k), x + b * .3, y + h * (.24 - k), d + .004, .03, (i + j) % 2 ? 0x868b8f : 0xb0b4b5)
  }
}

function reja(g, x, y, b, h) {
  const { panel, line, ring } = g, d = .16
  for (let i = 0; i <= 5; i++) panel(x + (i / 5 - .5) * b, y, d, .025, h, forja)
  for (const t of [-.48, -.2, .02, .48]) panel(x, y + t * h, d + .005, b, .03, forja)
  for (const s of lados) {
    ring(x + s * b * .25, y - h * .34, d + .012, h * .13, h * .13, .03, forja, 12)
    line(x - s * b * .2, y + h * .02, x + s * b * .2, y - h * .2, d + .012, .03, forja)
  }
  ring(x, y + h * .06, d + .018, b * .3, h * .22, .03, forja, 14)
}

function fcefa(g, detalle) {
  const { W, H, band, box, panel, frame, ring, label } = g
  const b = W * .299, ala = W - b, eje = b + 2.336
  if (!detalle) {
    panel(b / 2, 2, .035, b, 4, 0xd3d8d4, 'cemento')
    panel(b + ala / 2, .78, .04, ala, 1.56, marmol, 'cemento'); panel(b + ala / 2, 2.75, .035, ala, 2.4, claro, 'cemento')
    // Friso del rótulo, entre dos labios que vuelan.
    box(b + ala / 2, 4.5, .24, ala, 1.12, .54, friso)
    box(b + ala / 2, 3.89, .25, ala, .13, .62, labio)
    for (const y of [5.13, 8.5, 11.9, H - .154]) box(b + ala / 2, y, .31, ala, .16, .74, labio)
    for (const y of [8.05, 11.4]) box(b + ala / 2, y, .26, ala, .76, .5, friso)
    // Zaguán abierto, con las jambas de mármol.
    panel(eje, 1.6, .05, 2.3, 3.1, 0x15120f); panel(eje - .55, 1.5, .06, .9, 2.9, 0x4c3324, 'madera')
    for (const s of lados) box(eje + s * 1.26, 1.62, .12, .22, 3.24, .24, jamba)
    box(eje, 3.3, .12, 2.74, .2, .24, jamba)
    for (let i = 0; i < 2; i++) box(eje, .08 + i * .15, .4 - i * .12, 2.6, .15, .7 - i * .24, jamba)
  } else {
    losas(g, eje + 1.4, W, 0, 1.56, 1.02, .52, .048)
    for (let x = eje + 2; x < W; x += 1.16) panel(x, 3.58, .043, .018, .62, 0x8b8a84)
    for (const [t, x, w] of [['FACULTAD DE CIENCIAS', .19, .27], ['ECONOMICAS FINANCIERAS Y ADMINISTRATIVAS', .665, .6]]) {
      label(t, b + ala * x + .035, 4.45, .518, ala * w, .46, 0x4f4a3a); label(t, b + ala * x, 4.49, .55, ala * w, .46, MOLDURA | 0x9f9368)
    }
    ring(eje - .1, 3.6, .1, .17, .2, .1, 0x8c4a48, 14); ring(eje - .1, 3.6, .11, .03, .04, .09, 0xc9b36a, 8)
    label('444', eje + 1.62, 3.42, .07, .5, .24, 0x4b5450)
  }
  antena(g, detalle, b * .398, H)
  // Cuerpo alto del este, de machones claros y ventanas en columna.
  for (let i = 0; i < 4; i++) {
    const x = b * (i + .5) / 4
    if (!detalle) {
      box(x, H - .158, .297, b / 4, .196, .554, 0xdcd6c6)
      box(x, 9.477, .128, b / 4 - .251, 10.668, .239, 0xdfe2d8)
      for (let k = 0; k < 3; k++) frame(x, 4.948 + 3.229 * k, .378, b / 4 - .841, .785, 0xeef0ea, .122, .146)
    }
    for (let j = 0; j < 3; j++) ventana(g, detalle, x, 6.552 + j * 3.218, b / 4 - .605, 2.211, 0x645248, 'cortina', .26, 2)
    ventanaBaja(g, detalle, x, b / 4 * .62)
  }
  const n = Math.round(ala / .896)
  for (const [j, [y, h]] of FILAS.entries()) {
    for (let i = 0; i < n; i++) {
      const x = b + (i + .5) * ala / n
      if (!detalle) panel(x, y, .336, ala / n, h, i > n * .68 ? 0xdcdcd4 : [0xc99389, 0xbd857c, 0xd3a196][(i * 5 + j) % 3], i % 5 === 3 ? 'cristal' : 'visillo')
      else {
        panel(x - ala / (2 * n), y, .383, i % 6 ? .045 : .13, h, perfil)
        if (i % 3 !== 1) panel(x, y - h * .24, .389, ala / n, .045, perfil)
      }
    }
    if (detalle) { for (const t of [-.04, .16, .33]) panel(b + ala / 2, y + t * h, .386, ala, .022, 0xb9b9b4); for (const t of [-.485, .485]) panel(b + ala / 2, y + t * h, .4, ala, .07, perfil) }
  }
  for (let i = 0; i < 9; i++) ventanaBaja(g, detalle, b + 4.475 + (i + .5) * (ala - 4.475) / 9, (ala - 4.475) / 9 * .68)
}

// Ventana de la planta baja, hundida entre cantos de mármol y con forja vino.
function ventanaBaja(g, detalle, x, b) {
  const { panel, box } = g, y = 2.45, h = 1.7
  if (detalle) return reja(g, x, y, b, h)
  panel(x, y, .05, b, h, 0x72808e, 'visillo'); panel(x, y + h * .44, .058, b, h * .12, sombra); panel(x, y - h * .13, .066, b, .09, 0x4d2b27)
  for (const s of lados) { box(x + s * (b / 2 + .035), y, .07, .07, h + .1, .14, jamba); panel(x + s * b * .47, y, .074, b * .06, h, 0x4d2b27) }
  box(x, y - h / 2 - .04, .1, b + .16, .08, .2, jamba)
}

export const economiaCochabamba = { fcefa }
