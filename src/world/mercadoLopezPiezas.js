import { caja, tablero, tinte } from './piezasBolivarEste'

// Piezas del Mercado Fermín López: las tres fachadas municipales comparten
// el enlucido crema con pilastras ocres, la cornisa blanca, los dados del
// pretil y la carpintería granate. Medidas en metros sobre los alzados
// rectificados de las panorámicas de julio y agosto de 2015.
export const lados = [-1, 1]
export const crema = 0xf5e9cb, ocre = 0xecca96, naranja = 0xe8b978, blanco = 0xf5f2e8
export const granito = 0xa6a49c, granate = 0x4b2b29, sombra = 0x1d1716, pardo = 0x9c8270
const barrote = 0x3a2226
const { sin, cos, PI, max, min, round } = Math

// Tramos del frente que dejan libres los vanos que arrancan del suelo.
export function macizos(L, vanos, hasta) {
  const libres = []
  let a = 0
  for (const [, a0, a1, y0 = 0] of [...vanos].sort((p, q) => p[1] - q[1])) {
    if (y0 >= hasta) continue
    if (a0 > a + .02) libres.push([a, a0])
    a = max(a, a1)
  }
  if (a < L - .02) libres.push([a, L])
  return libres
}

// Reja plegable de tijera: de cerca se dibujan los barrotes y dos hiladas de
// rombos. De lejos queda el paño granate, más oscuro que la carpintería.
export function rejaPlegable(g, detalle, a0, a1, y0, y1, d, c = granate) {
  const { panel, line } = g, b = a1 - a0, h = y1 - y0
  if (!detalle) { panel((a0 + a1) / 2, (y0 + y1) / 2, d, b, h, tinte(c, .72)); return }
  const n = max(4, round(b / .15)), q = b / n
  for (let i = 0; i <= n; i++) panel(a0 + i * q, y0 + h / 2, d + .03, .038, h, c)
  for (const f of [.18, .5, .82]) for (let i = 0; i < n; i += 2) {
    const a = a0 + i * q, y = y0 + h * f, e = min(a1, a + 2 * q)
    line(a, y - .13, e, y + .13, d + .034, .022, c)
    line(a, y + .13, e, y - .13, d + .034, .022, c)
  }
  for (const y of [y0 + .04, y1 - .04]) panel((a0 + a1) / 2, y, d + .036, b, .06, c)
}

// Vano del mercado: [tipo, a0, a1, y0, y1, opciones]. Los que llegan al
// suelo llevan un montante enrejado bajo el dintel.
export function vanoMercado(g, detalle, [tipo, a0, a1, y0 = .06, y1 = 3.3, o = {}]) {
  const { panel, box, quad, label } = g
  const x = (a0 + a1) / 2, b = a1 - a0, h = y1 - y0, c = o.c ?? granate
  const mont = o.mont ?? .72, techo = y1 - mont
  const montante = () => {
    if (!mont) return
    if (!detalle) { panel(x, y1 - mont / 2, .03, b, mont, o.lona ?? 0x57423c); box(x, techo, .05, b, .09, .1, c); return }
    if (o.lona) return
    for (let k = 1, n = round(b / .17); k < n; k++) panel(a0 + b * k / n, y1 - mont / 2, .045, .03, mont, barrote)
  }
  if (!detalle && tipo !== 'nicho') panel(x, (y0 + y1) / 2, .012, b + .1, h + .05, sombra)
  if (tipo === 'reja') {
    rejaPlegable(g, detalle, a0, a1, y0, techo, .03, c)
    montante()
  } else if (tipo === 'puerta') {
    if (!detalle) tablero(g, a0, a1, y0, techo, c, .032, { hojas: 2, paneles: tinte(c, .74) })
    else panel(x, (y0 + techo) / 2, .05, .05, techo - y0, tinte(c, .5))
    montante()
  } else if (tipo === 'cortina') {
    if (!detalle) { panel(x, (y0 + y1) / 2, .03, b, h, c, 'cortinaMetal'); box(x, y1 - .1, .07, b, .22, .12, tinte(c, .7)) }
  } else if (tipo === 'chapa') {
    if (!detalle) panel(x, (y0 + y1) / 2, .03, b, h, c, 'metal')
  } else if (tipo === 'alta') {
    if (!detalle) { panel(x, (y0 + y1) / 2, .026, b, h, 0x8d9290, 'cristal'); box(x, y0 - .05, .07, b + .16, .1, .16, blanco) }
    else for (let k = 0, n = round(b / .2); k <= n; k++) panel(a0 + b * k / n, (y0 + y1) / 2, .05, .035, h, barrote)
  } else if (tipo === 'nicho') {
    // Hornacina ciega: queda el fondo ocre con la sombra del dintel.
    if (!detalle) { panel(x, (y0 + y1) / 2, .02, b, h, 0xe6c98f); panel(x, y1 - .07, .024, b, .14, 0xa98a5a); panel(a0 + .05, (y0 + y1) / 2, .023, .1, h, 0xbf9f6c) }
  } else if (tipo === 'tienda') {
    // Tienda abierta: mercadería al fondo y las hojas plegadas en las jambas.
    if (!detalle) {
      panel(x, (y0 + techo) / 2 + .1, .022, b - .3, techo - y0 - .25, 0xffffff, o.tile ?? 'abarrotes')
      for (const s of lados) box(x + s * (b / 2 - .1), (y0 + techo) / 2, .1, .2, techo - y0, .2, tinte(c, .85))
    }
    montante()
  }
  if (o.toldo != null) {
    const v = o.vuelo ?? 1.15, y = o.yt ?? techo + .25, A = a0 - .25, B = a1 + .25
    if (!detalle) {
      const n = o.rayas ? max(4, round((B - A) / .32)) : 1
      for (let i = 0; i < n; i++) {
        const p = A + (B - A) * i / n, q = A + (B - A) * (i + 1) / n, t = i % 2 ? o.rayas : o.toldo
        quad([p, y - .42, v], [q, y - .42, v], [q, y, .04], [p, y, .04], t)
        quad([p, y - .6, v], [q, y - .6, v], [q, y - .42, v], [p, y - .42, v], tinte(t, .88))
      }
    } else for (const a of [A + .05, B - .05]) box(a, y - .28, v / 2, .035, .035, v, 0x8c8a86)
  }
  if (o.rotulo) {
    const [texto, fondo, tinta, y = y1 + .02, alto = .42] = o.rotulo
    if (!detalle) box(x, y, .1, b + .2, alto + .16, .08, fondo)
    else label(texto, x, y, .15, b * .96, alto * .62, tinta)
  }
}

// Medallón cuadrado entre dos ménsulas acanaladas que parten el friso.
export function medallon(g, detalle, a, y, h, { col = ocre, d = .07 } = {}) {
  const { box, panel, frame } = g
  if (!detalle) {
    box(a, y, d + .03, h * .86, h * .86, .06, blanco)
    panel(a, y, d + .064, h * .56, h * .56, col)
    for (const s of lados) box(a + s * h * .86, y, d + .08, h * .34, h * 1.08, .2, blanco)
    return
  }
  frame(a, y, d + .085, h * .26, h * .26, blanco, .035, .02)
  for (const s of lados) for (const k of [-1, 0, 1]) panel(a + s * h * .86 + k * h * .1, y, d + .184, .025, h * .9, 0xc9c5b8)
}

// Cubierta de calamina que baja del pretil hacia el patio interior.
export function calaminaTrasera(g, y, fondo, col = pardo, a0 = 0, a1 = g.W) {
  const n = max(1, round((a1 - a0) / 5))
  for (let i = 0; i < n; i++) {
    const p = a0 + (a1 - a0) * i / n, q = a0 + (a1 - a0) * (i + 1) / n
    g.quad([p, y, -.28], [q, y, -.28], [q, y - .5, -fondo], [p, y - .5, -fondo], tinte(col, .9 + .06 * (i % 4)))
  }
}

// Ala comercial del mercado. o: L (ancho real), alturas y, vanos, pilas
// (pilastras coronadas por un dado: [a0, a1, alto?]) y medallones.
export function ala(g, detalle, o) {
  const { W, H, box, panel } = g, k = W / o.L, { y } = o
  // Molduras corridas en piezas de seis metros, para seguir la rasante.
  const band = (y, alto, fondo, col, d = 0) => { for (let i = 0, n = Math.ceil(W / 6); i < n; i++) caja(g, W * i / n, W * (i + 1) / n, y - alto / 2, y + alto / 2, d, d + fondo, col) }
  const esc = ([t, a0, a1, ...r]) => [t, a0 * k, a1 * k, ...r]
  const vanos = o.vanos.map(esc), tono = o.tono ?? ocre
  if (!detalle) {
    calaminaTrasera(g, H - .42, 8, o.techo)
    for (const [a0, a1] of macizos(W, vanos, y.zoc)) {
      const n = max(1, round((a1 - a0) / 2.4))
      for (let i = 0; i < n; i++) panel(a0 + (a1 - a0) * (i + .5) / n, y.zoc / 2 + .03, .03, (a1 - a0) / n, y.zoc, granito, 'piedra')
      caja(g, a0, a1, y.zoc, y.zoc + .1, 0, .07, tinte(granito, .9))
    }
    if (o.friso) { band((y.fr0 + y.fr1) / 2, y.fr1 - y.fr0, .05, tono); band((y.arq + y.fr0) / 2, y.fr0 - y.arq, .13, blanco) }
    band(y.cor0 + (y.cor1 - y.cor0) * .22, (y.cor1 - y.cor0) * .44, .2, blanco)
    band(y.cor0 + (y.cor1 - y.cor0) * .72, (y.cor1 - y.cor0) * .56, .36, blanco)
    band(H - .05, .1, .06, blanco, -.03)
    // Pilastras hasta el arquitrabe y dado con remate blanco sobre el pretil.
    for (const [a0, a1, alto = y.dado] of o.pilas) {
      for (const [p, q] of macizos(W, [...vanos, ['', 0, a0 * k], ['', a1 * k, W]], y.zoc + .2))
        caja(g, p, q, y.zoc, o.friso ? y.arq : y.cor0, 0, .075, tono)
      caja(g, a0 * k, a1 * k, y.cor1, alto - .14, -.42, .1, tono)
      caja(g, a0 * k - .09, a1 * k + .09, alto - .14, alto, -.52, .2, blanco)
    }
    for (const a of o.lisas ?? []) caja(g, a * k - .13, a * k + .13, y.zoc, o.friso ? y.arq : y.cor0, 0, .1, blanco)
  } else if (o.friso) {
    // Dentículos menudos bajo la corona, uno cada 32 cm.
    for (let i = 0, n = round(W / .42); i < n; i++) box((i + .5) * W / n, y.cor0 - .05, .1, .16, .09, .16, blanco)
  }
  if (o.friso) for (const a of o.medallones ?? []) medallon(g, detalle, a * k, (y.fr0 + y.fr1) / 2, y.fr1 - y.fr0, { col: tono })
  for (const v of vanos) vanoMercado(g, detalle, v)
}

// Rosca de arco de ancho t y profundidad propia, sin rellenar el vano.
export function rosca(g, a, y, d, r, ry, t, c, fondo = .1) { g.arch(a, y, d, r, ry, t, c, null, 20, fondo) }

// Enjutas: paño de muro entre el intradós de un arco y una línea recta.
export function enjutas(g, a, y, r, ry, a0, a1, y1, d, c) {
  const n = 18, p = i => [a + cos(PI * i / n) * r, y + sin(PI * i / n) * ry]
  for (let i = 0; i < n; i++) {
    const [x0, h0] = p(i), [x1, h1] = p(i + 1)
    g.quad([x1, h1, d], [x0, h0, d], [x0, y1, d], [x1, y1, d], c)
  }
  for (const [p, q] of [[a0, a - r], [a + r, a1]]) if (q > p) g.quad([p, 0, d], [q, 0, d], [q, y1, d], [p, y1, d], c)
}

// Portada con dos pilones de fajas verticales y un arco de medio punto por
// el que se entra a la nave. El paso es hondo: se ven los puestos del zaguán.
export function portada(g, detalle, o) {
  const { W, box, panel, quad, line, label, band } = g, k = W / o.L, { y } = o
  const tono = o.tono ?? ocre, [v0, v1] = o.vano.map(a => a * k), x = (v0 + v1) / 2, r = (v1 - v0) / 2, ry = y.clave - y.imp
  const [[p0, p1], [q0, q1]] = o.pilones.map(p => p.map(a => a * k)), F = 9
  if (!detalle) {
    // Muro del arco, dos macizos laterales y la bóveda en sombra.
    enjutas(g, x, y.imp, r, ry, 0, W, y.par, 0, crema)
    caja(g, 0, v0, .02, y.par, -F, -.02, crema)
    caja(g, v1, W, .02, y.par, -F, -.02, crema)
    caja(g, 0, W, y.clave + .12, y.par, -F, -.02, crema)
    for (const [a, s] of [[v0, 1], [v1, -1]]) quad([a + s * .015, .1, 0], [a + s * .015, .1, -F], [a + s * .015, y.clave, -F], [a + s * .015, y.clave, -.4], 0x9c8360)
    quad([v0, y.clave + .1, -.35], [v1, y.clave + .1, -.35], [v1, y.clave + .1, -F], [v0, y.clave + .1, -F], 0x5d4a3a)
    quad([v0, .17, .02], [v1, .17, .02], [v1, .17, -F - 6], [v0, .17, -F - 6], 0x857b70)
    // Nave al fondo: luz de las calaminas claras y puestos con mercadería.
    panel(x, 2.6, -F - 6, 9, 5.6, 0x3d332e)
    panel(x, 1.5, -F - 5.9, 7.2, 2.4, 0xc9c0b4, o.fondo ?? 'telas')
    for (const [a, h] of [[-.7, .5], [.55, .7]]) panel(x + a * r, y.clave - .25, -F - 5.8, r * .8, h, 0xe9eef0)
    for (const [i, t] of (o.zaguan ?? ['ropa', 'abarrotes', 'telas', 'ferreteria']).entries()) {
      const s = i % 2 ? 1 : -1, d = -2.2 - Math.floor(i / 2) * 3.3, a = s < 0 ? v0 + .34 : v1 - .34
      box(a, .6, d, .6, 1.05, 2.7, [0x7a5a3e, 0x3f6d52, 0x5b4a40, 0x36597c][i % 4])
      const e = a - s * .02 + (s < 0 ? -.2 : .2)
      const L = g.plano(e, s < 0 ? d - 1.35 : d + 1.35, e, s < 0 ? d + 1.35 : d - 1.35)
      L.panel(L.W / 2, 2.05, 0, L.W, 1.75, 0xffffff, t)
    }
    // Pilones: basamento de granito, tres fajas y cornisas que los rodean.
    for (const [a0, a1] of [[p0, p1], [q0, q1]]) {
      const b = a1 - a0, h = y.pil
      caja(g, a0, a1, .02, h, -.6, .22, tono)
      for (const f of [.17, .5, .83]) caja(g, a0 + b * f - b * .1, a0 + b * f + b * .1, y.zoc, y.cor0 - .1, .2, .3, f === .5 ? tono : tinte(crema, .99))
      caja(g, a0 - .05, a1 + .05, .02, y.zoc, .1, .3, granito)
      caja(g, a0 - .1, a1 + .1, h - .16, h, -.7, .34, blanco)
      caja(g, a0 - .08, a1 + .08, y.cor1 - .34, y.cor1, -.2, .42, blanco)
      caja(g, a0 - .04, a1 + .04, y.cor0, y.cor0 + .2, -.1, .34, blanco)
    }
    caja(g, p1, q0, y.cor1 - .32, y.cor1, 0, .4, blanco)
    caja(g, p1, q0, y.cor0, y.cor0 + .16, 0, .2, blanco)
    caja(g, p1, q0, y.par - .12, y.par, -.3, .12, blanco)
    // Arquivolta blanca con dos molduras, clave e impostas.
    rosca(g, x, y.imp, .16, r, ry, .26, blanco, .3)
    rosca(g, x, y.imp, .22, r + .26, ry + .2, .13, blanco, .1)
    for (const [a, s] of [[v0, -1], [v1, 1]]) {
      caja(g, min(a, a + s * .38), max(a, a + s * .38), y.imp - .28, y.imp, -.35, .28, blanco)
      caja(g, min(a, a + s * .3), max(a, a + s * .3), .1, y.imp - .28, -.35, .13, crema)
    }
    // Azotea del portal, con la misma calamina parda de las alas.
    quad([.1, y.par + .02, -.35], [W - .1, y.par + .02, -.35], [W - .1, y.par + .02, -F], [.1, y.par + .02, -F], pardo)
    // Reja alta y hojas abiertas contra las jambas.
    box(x, y.imp + .05, -.45, r * 2, .1, .1, barrote)
    if (o.lona != null) panel(x, y.imp + .42, -.47, r * 1.96, .62, o.lona)
    for (const [a, s] of [[v0, 1], [v1, -1]]) box(a + s * .22, 1.45, -.6, .36, 2.6, .1, granate)
    if (y.dent) for (let i = 0, n = round((q0 - p1) / .55); i < n; i++) box(p1 + (i + .5) * (q0 - p1) / n, (y.dent + y.cor1 - .32) / 2, .12, .2, y.cor1 - .32 - y.dent, .24, blanco)
    if (o.interior) {
      // Segundo arco del zaguán, donde está pintado el nombre del mercado.
      enjutas(g, x, y.imp - .3, r * .9, ry * .72, v0 + .02, v1 - .02, y.clave + .1, -3.2, 0xb9a27c)
    }
    if (o.lonaColgada) {
      const { y0, y1, c } = o.lonaColgada
      caja(g, x - r * .92, x + r * .92, y0, y1, .3, .34, c)
    }
  } else {
    for (let i = 1, n = round(r * 2 / .17); i < n; i++) {
      const a = v0 + 2 * r * i / n, h = Math.sqrt(max(0, 1 - ((a - x) / r) ** 2)) * ry
      if (h > .2) panel(a, y.imp + h * .28, -.44, .026, h * .56, barrote)
    }
    for (const [a0, a1] of [[p0, p1], [q0, q1]]) for (const f of [.335, .665]) panel(a0 + (a1 - a0) * f, (y.zoc + y.cor0) / 2, .226, .05, y.cor0 - y.zoc - .2, tinte(tono, .82))
    if (o.interior) for (const [i, t] of o.interior.entries()) label(t, x, y.clave - .28 - i * .42, -3.17, r * (1.25 + i * .28), .3, 0x4a3a34)
    if (o.lonaColgada) for (const [t, h, c, dy] of o.lonaColgada.textos) label(t, x, (o.lonaColgada.y0 + o.lonaColgada.y1) / 2 + dy, .355, r * 1.66, h, c)
    // Rollo de cable colgado del pilón, visible en todas las portadas.
    const cx = (o.rollo ?? 0) * k
    if (o.rollo) for (const q of [.42, .46, .5]) g.ring(cx, y.imp + 1.1, .33 + q * .02, q, q, .024, 0x1c1b1d, 18)
    if (o.lampara) { line(x, y.clave + .1, x, y.clave - .7, -.3, .03, 0x2a2523); box(x, y.clave - .8, -.3, .3, .22, .3, 0xe8e4d6) }
  }
}

// ---------------------------------------------------------------------
// Volumen de planta poligonal: puntos [a, d] en orden de izquierda a
// derecha mirando desde la calle. Devuelve un lienzo por cada cara.
// ---------------------------------------------------------------------
export function volumenPoligonal(g, detalle, pts, y0, y1, col, techo) {
  const caras = []
  for (let i = 1; i < pts.length; i++) {
    const [a, d] = pts[i - 1], [b, f] = pts[i]
    if (!detalle) g.quad([a, y0, d], [b, y0, f], [b, y1, f], [a, y1, d], Array.isArray(col) ? col[i - 1] : col)
    caras.push(g.plano(a, d, b, f))
  }
  if (!detalle && techo != null) for (let i = 1; i < pts.length - 1; i++) {
    const [p, q, r] = [pts[0], pts[i], pts[i + 1]].map(([a, d]) => [a, y1, d])
    g.quad(p, q, r, r, techo)
  }
  return caras
}

// Ventana de perfiles metálicos con cuadrícula, propia de las casas de los
// años cincuenta que cierran la manzana por el este.
export function ventanaPerfil(g, detalle, a0, a1, y0, y1, c, { filas = 2, paso = .55, alf, tile = 'visillo', reja } = {}) {
  const { panel, box } = g, x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  if (!detalle) {
    panel(x, y, .012, b + .08, h + .08, 0x3a3230)
    panel(x, y, .024, b, h, 0xffffff, tile)
    if (alf != null) box(x, y0 - .06, .09, b + .24, .11, .2, alf)
    return
  }
  const n = max(1, round(b / paso))
  for (let i = 0; i <= n; i++) panel(a0 + b * i / n, y, .05, i % n ? .045 : .07, h, c)
  for (let i = 0; i <= filas; i++) panel(x, y0 + h * i / filas, .052, b, i % filas ? .045 : .07, c)
  if (reja != null) for (let i = 0, m = round(b / .16); i <= m; i++) panel(a0 + b * i / m, y, .12, .025, h + .1, reja)
}

// Arco ojival relleno, con su rosca de sillería.
export function ojiva(g, x, y, w, h, rim, d, c, fill, n = 8) {
  const R = (w * w + h * h) / (2 * w), tope = Math.asin(min(1, h / R))
  for (const s of lados) {
    const p = (i, t) => [x + s * ((R + t) * cos(tope * i / n) - (R - w)), y + (R + t) * sin(tope * i / n), d]
    for (let i = 0; i < n; i++) {
      const orden = s > 0 ? [i, i + 1] : [i + 1, i]
      g.quad([x, y, d - .08], ...orden.map(k => { const q = p(k, 0); return [q[0], q[1], d - .08] }), [x, y, d - .08], fill)
      g.quad(p(orden[0], 0), p(orden[0], rim), p(orden[1], rim), p(orden[1], 0), c)
    }
  }
}

// Pintada ilegible: sólo trazos, sin letras inventadas.
export function trazos(g, x, y, b, h, d, c, semilla) {
  let s = semilla
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 9; i++) {
    const a = x + (i / 8 - .5) * b
    g.line(a, y + (r() - .5) * h, a + b * (.05 + r() * .1), y + (r() - .5) * h, d, .035, c)
  }
}

// Arco de planta: cilindro de radio R tangente a la fachada, que dobla la
// esquina izquierda. t en grados: 0 en la fachada, 90 en la otra calle.
export function esquinaCurva(g, R) {
  const p = (t, y, e) => [R - (R + e) * sin(t * PI / 180), y, -R + (R + e) * cos(t * PI / 180)]
  const pasos = (t0, t1) => max(1, round((t1 - t0) / 7.5))
  return {
    p,
    pared(t0, t1, y0, y1, e, c) {
      for (let i = 0, n = pasos(t0, t1); i < n; i++) {
        const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n
        g.quad(p(b, y0, e), p(a, y0, e), p(a, y1, e), p(b, y1, e), c)
      }
    },
    anillo(t0, t1, y0, y1, e0, e1, c) {
      this.pared(t0, t1, y0, y1, e1, c)
      for (let i = 0, n = pasos(t0, t1); i < n; i++) {
        const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n
        for (const y of [y0, y1]) g.quad(p(b, y, e0), p(a, y, e0), p(a, y, e1), p(b, y, e1), c)
      }
      for (const t of [t0, t1]) g.quad(p(t, y0, e0), p(t, y0, e1), p(t, y1, e1), p(t, y1, e0), c)
    },
    // Lienzo plano sobre la cuerda entre dos ángulos, de izquierda a derecha.
    cuerda(t0, t1, e = 0) {
      const [a, , d] = p(t1, 0, e), [b, , f] = p(t0, 0, e)
      return g.plano(a, d, b, f)
    },
  }
}
