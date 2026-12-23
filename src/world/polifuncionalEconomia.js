import { cal, hierro, lados } from './potosiNorteCasas'
import { MADERA, PULIDO, REVOQUE } from './materia'

// Polifuncional de Economía, de Street View (2015). Cuatro cuerpos salientes de
// costados ciegos y achaflanados entre bajantes. Los dos anchos llevan paños
// rosados y los dos angostos, ventanas en octógono entre recuadros de revoque.
const crema = PULIDO | 0xecdcaa, revoque = 0xe9e4d8, hormigon = REVOQUE | 0xe0d4b8, ribete = 0xd8a27f, rosado = 0xcfb0a6
const teja = 0xbf6547, madera = MADERA | 0x8f5f38, rojo = 0x8a352b, bajante = 0x75858f
const PISO = 3.6, VUELO = 1.15, SESGO = 1.3
const FILAS = [[5.2, 2.05], [8.55, 2.05], [11.9, 1.7]]

// Paño de ventana con sus travesaños y, si toca, las esquinas matadas.
function vidriera(v, detalle, x, y, b, h, n, corte, arriba) {
  const { panel, quad } = v
  if (!detalle) {
    for (let i = 0; i < 2; i++) panel(x + (i - .5) * b / 2, y + h / 2, .02, b / 2, h, [0xa07f98, 0xd6deec][i], i ? 'cristal' : 'visillo')
    for (const s of lados) {
      const e = x + s * b / 2, i = e - s * corte
      const q = (A, B, C) => (s > 0 ? quad(A, B, C, C, revoque) : quad(B, A, C, C, revoque))
      q([i, y, .05], [e, y, .05], [e, y + corte, .05])
      if (arriba) q([e, y + h, .05], [i, y + h, .05], [e, y + h - corte, .05])
    }
    return
  }
  for (let i = 0; i <= n; i++) {
    const t = Math.min(i, n - i) * b / n, k = Math.max(0, corte - t)
    panel(x + (i / n - .5) * b, y + (h + k - (arriba ? k : 0)) / 2, .06, .07, h - k - (arriba ? k : 0), madera)
  }
  panel(x, y + h * .56, .064, b, .07, madera)
  for (const [Y, f] of [[y + .03, 1], [y + h - .03, arriba]]) panel(x, Y, .066, b - (f ? 2 * corte : 0), .07, madera)
}
const recuadro = (v, detalle, x, y, b, h) => {
  if (!detalle) v.panel(x, y, .03, b, h, revoque)
  else v.frame(x, y, .07, b - .12, h - .12, ribete, .12, .07)
}

function cuerpo(g, detalle, a, b, ancho) {
  const { H, box, quad, panel } = g, l = a + SESGO, r = b - SESGO, fin = H - 1.05
  if (!detalle) {
    for (const [p, q] of [[[a, .02], [l, VUELO]], [[r, VUELO], [b, .02]]]) {
      const c = g.plano(...p, ...q)
      c.panel(c.W / 2, (PISO + fin) / 2, 0, c.W, fin - PISO, hormigon)
    }
    quad([a, PISO, .02], [b, PISO, .02], [r, PISO, VUELO], [l, PISO, VUELO], 0xcbbf9f)
    // Visera de remate, que vuela sobre la última fila.
    const z = VUELO + .5
    quad([l - .1, fin - .25, VUELO], [r + .1, fin - .25, VUELO], [r + .1, fin, z], [l - .1, fin, z], 0xcdb79a)
    box((a + b) / 2, H - .5, z / 2, b - a - .1, 1.1, z, 0xdcbfa2)
    for (const s of lados) box((l + r) / 2 + s * ((r - l) / 2 - .12), fin - .32, VUELO + .2, .3, .66, .5, 0xdac9ac)
  } else {
    panel((a + b) / 2, H - .98, VUELO + .512, b - a - .1, .1, ribete)
    box(b + .068, (H + PISO) / 2, .12, .14, H - PISO, .14, bajante)
    box(b + .068, PISO / 2, .08, .1, PISO, .1, 0xd0b27e)
  }
  const v = g.plano(l, VUELO, r, VUELO), W = v.W
  if (!detalle) v.panel(W / 2, (PISO + fin) / 2, 0, W, fin - PISO, ancho ? rosado : revoque)
  recuadro(v, detalle, W / 2, PISO + .72, W * (ancho ? .86 : .8), 1.36)
  if (!detalle && ancho) for (const s of lados) v.panel(W / 2 + s * W * .465, PISO + .8, .012, W * .07, 1.6, revoque)
  FILAS.forEach(([y, h], i) => {
    vidriera(v, detalle, W / 2, y, W - .04, h, ancho ? 8 : 5, i && ancho ? 0 : .5, !ancho)
    if (!i) return
    const y0 = FILAS[i - 1][0] + FILAS[i - 1][1], c = y0 + (y - y0) / 2
    if (!ancho) recuadro(v, detalle, W / 2, c, W * .72, y - y0 - .08)
    else if (detalle) {
      for (let k = 1; k < 7; k++) v.panel(W * k / 7, c, .012, .025, y - y0, 0x9a7068)
      v.panel(W / 2, y - .06, .05, W, .12, ribete); v.panel(W / 2, y0 + .05, .05, W, .08, ribete)
    }
  })
}

// Vano de la planta baja con los rincones de abajo cortados a 45 grados.
function recorte(g, detalle, x, b, y, puerta) {
  const { panel, quad } = g, alto = 3.2, k = .52, h = alto - y
  if (!detalle) {
    panel(x, y + h / 2, .03, b, h, puerta ? 0x4a4642 : 0xa28d7c, puerta ? 'espejo' : 'cortina')
    panel(x, .35 + (y - .35) / 2, .03, b - 2 * k, y - .35, teja)
    for (const s of lados) {
      const e = x + s * b / 2, i = e - s * k, A = [i, y, .05], B = [e, y, .05], C = [e, y + k, .05]
      if (s > 0) quad(A, B, C, C, crema)
      else quad(B, A, C, C, crema)
    }
    if (puerta) panel(x, 1.2, .06, 1.15, 2.3, 0x1c1a19)
    return
  }
  const paso = puerta ? .16 : .2, n = Math.ceil(b / paso)
  for (let i = 0; i <= n; i++) {
    const c = (i / n - .5) * b, lo = puerta && Math.abs(c) < .56 ? 2.35 : y + Math.max(0, k - Math.min(i, n - i) * b / n)
    panel(x + c, (alto + lo) / 2, .1, puerta ? .045 : .03, alto - lo, hierro)
    if (!puerta && i % 3 === 0) panel(x + c, (alto + lo) / 2, .07, .08, alto - lo, madera)
  }
  for (const Y of [alto - .04, y + h * .55, y + .03]) panel(x, Y, .112, b - (Y < y + k ? 2 * k : 0), .05, hierro)
  if (puerta) { for (const s of lados) for (const Y of [2.5, 2.85]) g.line(x + s * .7, Y, x + s * b * .48, Y + .3, .118, .04, hierro) ; panel(x, 2.7, .13, .36, .26, cal) }
}

function polifuncionalEconomia(g, detalle) {
  const { W, H, panel, box, label } = g
  const cortes = [.004, .288, .591, .794, .996].map((f) => f * W), m = W * .498
  for (let i = 0; i < 4; i++) cuerpo(g, detalle, cortes[i], cortes[i + 1] - .136, i < 2)
  if (!detalle) {
    panel(W / 2, PISO / 2, .012, W, PISO, crema)
    panel(W / 2, .17, .022, W, .34, 0x7a4038)
    panel(W / 2, H - .3, .015, W, .6, 0xdcbfa2)
    // Portón rojo, con la celosía de tejas encima.
    panel(m, 1.18, .05, 4.6, 2.36, rojo, 'metal'); panel(m, 2.78, .05, 4.6, .84, 0x4d4238, 'malla')
    panel(m - .3, 1.06, .07, .95, 2.12, 0x1b1817)
    box(W * .436, 3.42, .14, 6.3, .34, .26, 0x6b5a45)
  } else {
    label('POLIFUNCIONAL DE ECONOMÍA', W * .436, 3.42, .29, 6, .25, 0xd2ab58)
    for (let x = -2.1; x < 2.2; x += .6) panel(m + x, 1.18, .064, .035, 2.36, 0x6b2820)
    g.frame(m, 1.6, .09, 4.6, 3.2, 0x5f2a22, .08, .08)
    panel(m + 1.15, 1.35, .08, .85, 1.2, 0xebe2cc, 'afiches'); panel(m + .4, 1.3, .08, .34, .6, cal)
    panel(m - 1.4, 1.65, .08, .4, .5, 0xc4552f)
    panel(W * .607, .98, .13, 1.05, 1.75, 0x24518c)
    label('EL MUNDO', W * .607, 1.36, .145, .85, .14, cal); label('DESCUBRE', W * .607, 1.13, .145, .85, .11, cal); label('SIN LÍMITES', W * .607, .9, .145, .85, .1, cal)
    panel(W * .668, .72, .14, 1.5, 1.05, 0x2f8a5f); label('LÍDERES', W * .668, 1, .155, 1.3, .24, cal)
  }
  recorte(g, detalle, W * .152, W * .165, .95, true)
  recorte(g, detalle, W * .342, 1.8, .9)
  recorte(g, detalle, W * .7, 3.5, .9)
  recorte(g, detalle, W * .892, 2.5, .9)
}

export const polifuncionalUTO = { polifuncionalEconomia }
