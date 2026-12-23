import { altitude, alzaHospital } from './grade'
import { caja } from './piezasBolivarEste'
import { cespedVivo } from './jardinFachada'

// Piezas del Hospital General San Juan de Dios (ver hospitalSur.js). El
// conjunto se escalona en la falda del cerro, así que todas sus alturas son
// cotas absolutas en metros: y=0 es alzaHospital y cada muro baja al terreno.
export const sillar = 0xc6baa6, blanco = 0xf2f1ec, ocre = 0xcfb184, menta = 0xb4d9cf, granate = 0x7a2f33, nogal = 0x5f3a2c, hormigon = 0xc4c1b9, chapaRoja = 0x9b4f42

// Cota del terreno bajo un punto del alzado.
export const terreno = (g, a, d = 0) => {
  const [x, , z] = g.pt(a, 0, d)
  return altitude(x, z) - alzaHospital
}

// Rebaja el alzado a coordenadas propias de un tramo: s0 es la abscisa del
// edificio en el borde izquierdo del predio y dentro() filtra lo que cae en él.
export const tramo = (g) => {
  const [s0, s1] = g.p.tramo
  return { s0, s1, S: (s) => s - s0, dentro: (s) => s >= s0 && s < s1, corta: (a, b) => [Math.max(a, s0) - s0, Math.min(b, s1) - s0] }
}

// Muro enfoscado desde bajo tierra hasta la cota y1.
export function lienzo(g, a0, a1, y1, c, { d = 0, tile = 'cemento', y0 } = {}) {
  if (a1 - a0 < .02) return
  const base = y0 ?? Math.min(terreno(g, a0, d), terreno(g, a1, d)) - .3
  const n = Math.max(1, Math.round((a1 - a0) / 6)), m = Math.max(1, Math.round((y1 - base) / 5)), b = (a1 - a0) / n, h = (y1 - base) / m
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g.panel(a0 + (i + .5) * b, base + (j + .5) * h, d, b, h, c, tile)
}

// Zócalo cuyo pie sigue la acera. techo es una cota fija o un alto sobre ella.
export function zocaloCuesta(g, a0, a1, c, { cota, alto = 0, d = .02 } = {}) {
  const n = Math.max(1, Math.ceil((a1 - a0) / 2))
  const y = (a) => Math.max(cota ?? -9, terreno(g, a, d) + alto)
  for (let i = 0; i < n; i++) {
    const p = a0 + (a1 - a0) * i / n, q = a0 + (a1 - a0) * (i + 1) / n
    g.quad([p, terreno(g, p, d) - .2, d], [q, terreno(g, q, d) - .2, d], [q, y(q), d], [p, y(p), d], c)
  }
}

// Sillería a la vista entre el terreno y la cota y1.
export function silleria(g, a0, a1, y1, { d = .015, c = sillar } = {}) {
  if (a1 - a0 < .05) return
  const y0 = Math.min(terreno(g, a0, d), terreno(g, a1, d)) - .25
  g.mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, 'piedra', 2.37, 1.21)
}

// Suelo de un patio que acompaña la ladera, en paños de unos tres metros.
export function solado(g, a0, a1, d0, d1, sube, c) {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 3)), m = Math.max(1, Math.ceil(Math.abs(d1 - d0) / 3))
  const p = (i, j) => { const a = a0 + (a1 - a0) * i / n, d = d0 + (d1 - d0) * j / m; return [a, terreno(g, a, d) + sube, d] }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g.quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), c)
}

// El mismo alzado con el origen de alturas en y0.
export function sobre(g, y0) {
  const q = ([a, y, d]) => [a, y + y0, d]
  return { ...g,
    box: (a, y, ...r) => g.box(a, y + y0, ...r), panel: (a, y, ...r) => g.panel(a, y + y0, ...r), quad: (a, b, c, d, col) => g.quad(q(a), q(b), q(c), q(d), col),
    line: (a, y, b, t, ...r) => g.line(a, y + y0, b, t + y0, ...r), round: (a, lo, hi, ...r) => g.round(a, lo + y0, hi + y0, ...r), ring: (a, y, ...r) => g.ring(a, y + y0, ...r),
    railing: (a, y, ...r) => g.railing(a, y + y0, ...r), label: (t, a, y, ...r) => g.label(t, a, y + y0, ...r), lamp: (a, y, d) => g.lamp(a, y + y0, d), frame: (a, y, ...r) => g.frame(a, y + y0, ...r) }
}

// Cuarto de cilindro de una esquina. trozo recibe cada faceta como lienzo.
export function esquinaCurva(g, radio, lado, trozo, n = 7) {
  const { W, plano } = g
  const p = (t) => lado < 0 ? [radio - radio * Math.sin(t), -radio + radio * Math.cos(t)] : [W - radio + radio * Math.sin(t), -radio + radio * Math.cos(t)]
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI / 2 * i / n, t1 = Math.PI / 2 * (i + 1) / n
    const [a, b] = lado < 0 ? [p(t1), p(t0)] : [p(t0), p(t1)]
    trozo(plano(...a, ...b), i)
  }
}

// Cerca de malla: postes grises y bastidores negros de altura alterna.
export function cercaMalla(g, detalle, a0, a1, d, { paso = 3.25, portones = [] } = {}) {
  const { box, line } = g, n = Math.max(1, Math.round((a1 - a0) / paso)), b = (a1 - a0) / n
  for (let i = 0; i <= n; i++) if (!detalle) {
    const a = a0 + b * i, y = terreno(g, a, d)
    box(a, y + .82, d, .1, 1.9, .1, 0xa9acad)
  }
  for (let i = 0; i < n; i++) {
    const a = a0 + b * i + .12, c = a0 + b * (i + 1) - .12, h = i % 3 === 1 ? 1.62 : 1.48, y0 = Math.max(terreno(g, a, d), terreno(g, c, d)) + .12, m = (a + c) / 2
    if (!detalle) {
      for (const y of [y0, y0 + h]) box(m, y, d, c - a, .05, .05, 0x26282a)
      for (const x of [a, m, c]) box(x, y0 + h / 2, d, .05, h, .05, 0x26282a)
      if (portones.some(([p, q]) => m > p && m < q)) { line(a, y0, m, y0 + h, d, .03, 0x26282a); line(c, y0, m, y0 + h, d, .03, 0x26282a) }
      continue
    }
    // Alambre en rombos, un trazo por hilo.
    for (let x = a - h; x < c; x += .2) for (const s of [1, -1]) {
      const p = Math.max(a, x), q = Math.min(c, x + h)
      if (q - p < .05) continue
      const u = p - x, v = q - x
      line(p, s > 0 ? y0 + u : y0 + h - u, q, s > 0 ? y0 + v : y0 + h - v, d, .014, 0x9b9e9f)
    }
  }
}

// Verjita de aros blancos entrelazados que rodea los parterres.
function aros(g, a0, a1, d, y, c = 0xf1f1ed) {
  const n = Math.max(1, Math.round((a1 - a0) / .26)), b = (a1 - a0) / n
  for (let i = 0; i < n; i++) {
    const p = a0 + b * i, q = p + b * 1.5
    g.line(p, y, p + .05, y + .42, d, .022, c); g.line(q, y, q - .05, y + .42, d, .022, c)
    g.line(p + .05, y + .42, (p + q) / 2, y + .53, d, .022, c); g.line(q - .05, y + .42, (p + q) / 2, y + .53, d, .022, c)
  }
}
export function jardinera(g, detalle, a0, a1, d0, d1, alto = .55, { verja = true, prado = 0x7a9150 } = {}) {
  const y = Math.max(terreno(g, a0, d0), terreno(g, a1, d0)) + alto
  if (!detalle) {
    const pie = y - alto - 1.4
    caja(g, a0, a1, pie, y, d0 - .26, d0, 0xdcdad2); caja(g, a0, a1, pie, y, d1, d1 + .22, 0xd0cdc4)
    for (const a of [a0, a1 - .24]) caja(g, a, a + .24, pie, y, d1, d0, 0xd6d3ca)
    g.quad([a0 + .2, y - .07, d0 - .2], [a1 - .2, y - .07, d0 - .2], [a1 - .2, y - .07, d1 + .2], [a0 + .2, y - .07, d1 + .2], prado)
    cespedVivo(g, a0 + .22, a1 - .22, d0 - .24, d1 + .2, y - .07, prado)
  } else if (verja) {
    aros(g, a0 + .3, a1 - .3, d0 - .34, y - .06); aros(g, a0 + .3, a1 - .3, d1 + .32, y - .06)
    for (const [a, s] of [[a0 + .32, 1], [a1 - .32, -1]]) { const l = g.plano(a, s > 0 ? d1 : d0, a, s > 0 ? d0 : d1); aros(l, .3, Math.abs(d0 - d1) - .3, 0, y - .06) }
  }
  return y
}

// Ciprés de copa redonda y baja: ramas abiertas desde el pie, un núcleo
// oscuro y mechones cortos que apuntan hacia fuera y hacia arriba.
export function cipresRedondo(g, x, d, h, r) {
  const { round, line, quad } = g, cy = h * .6, ry = h * .4, { cos, sin, PI, sqrt } = Math
  round(x, -.3, h * .16, d, .46, 0x6d5946, .34, 8)
  for (let k = 0; k < 7; k++) { const t = k * PI * 2 / 7; line(x, h * .08, x + cos(t) * r * .5, h * .36, d + sin(t) * r * .3, .2, k % 2 ? 0x6d5946 : 0x5c4a3b) }
  const capas = [[-.86, .5], [-.6, .84], [-.2, .97], [.25, .95], [.62, .76], [.88, .46], [1, .08]]
  capas.slice(1).forEach(([v, q], i) => round(x, cy + ry * capas[i][0] * .92, cy + ry * v * .92, d, r * capas[i][1] * .92, [0x36452c, 0x3c4d30, 0x435635][i % 3], r * q * .92, 12))
  for (let i = 0, n = Math.round(230 * r); i < n; i++) {
    // Reparto uniforme en espiral sobre el elipsoide.
    const v = -.8 + 1.78 * (i + .5) / n, t = i * 2.39996 + g.r() * .5, c = sqrt(Math.max(0, 1 - v * v)), e = .9 + .14 * g.r()
    const O = [x + cos(t) * c * r * e, cy + v * ry * e, d + sin(t) * c * r * e], l = .34 + .34 * g.r(), b = .13 + .12 * g.r(), giro = (g.r() - .5) * .9
    const u = [cos(t + giro) * (.35 + .65 * c), .32 + .5 * Math.max(0, v), sin(t + giro) * (.35 + .65 * c)], w = [-sin(t), .25 * (g.r() - .5), cos(t)]
    const P = (m, k) => O.map((o, j) => o + u[j] * l * m + w[j] * b * k)
    quad(P(-.45, 0), P(.1, -1), P(1, 0), P(.1, 1), (v > .35 ? [0x81904c, 0x74853f, 0x8d9a56] : v > -.25 ? [0x64763e, 0x586b38, 0x708146] : [0x475932, 0x50633a, 0x3f502d])[i % 3])
  }
}
