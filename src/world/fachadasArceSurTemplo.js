import { eje } from './piezasJuninMercado'
import { tinte } from './mierPetotPiezas'
import { caja } from './piezasBolivarEste'
import { REVOQUE, REVOQUE_VIEJO } from './materia'
import { terreno } from './piezasHospital'
import { baranda, cantoPintado, casaArcS, copa, mata } from './fachadasArceSur'

// Manzana de la iglesia de la Virgen del Carmen: la terraza de Arce sobre su
// muro de contención, el templo de torre rosada y el paseo de gradas de
// Tarija. Todo se nivela por cotas absolutas (ver arceSur.js).
const { cos, sin, PI, hypot, min, max, floor } = Math, lados = [-1, 1]
const blanco = 0xf3f1ea, crema = 0xe8dcc0, magenta = 0xa9566a, junta = 0xe9dfdc, ambar = 0xd3a040, amarillo = 0xdcc04a
const solado = REVOQUE_VIEJO | 0x9d968a, sillar = [0x82817f, 0x797876, 0x8b8985, 0x7e7b77]

const lerp = (a, b, t) => a + (b - a) * t
// Cota de la terraza en el alzado: va de p.terraza[0] a p.terraza[1].
const rasante = ({ p, W }) => (a) => lerp(p.terraza[0], p.terraza[1], a / W) - p.nivelar.cota

// Muro bajo la iglesia: piedra tosca en hiladas flojas, casi toda tapada por
// una lechada gris que se perdió en parte, con mechinales y el pie húmedo
// (Street View, Arce con Tarija).
function sillarejo(g, detalle, a0, a1, y0, ycima, d) {
  const { quad, r } = g, j = (k) => (r() - .5) * k
  if (!detalle) return quad([a0, y0, d], [a1, y0, d], [a1, ycima(a1), d], [a0, ycima(a0), d], REVOQUE_VIEJO | 0x7a7977)
  // Las piedras llenan todo el paño: cada una comparte las esquinas movidas con
  // sus vecinas y se distingue por la sombra de abajo más que por el color.
  const techo = max(ycima(a0), ycima(a1))
  for (let y = y0, h, f = 0; y < techo - .06; y += h, f++) {
    h = .15 + r() * .12
    for (let a = a0 - (f % 2) * .12, b; a < a1 - .05; a += b) {
      b = .16 + r() * r() * .5
      const u = max(a0, a) + .012, v = min(a1, a + b) - .012, m = (u + v) / 2, z = min(y + h, ycima(m) - .02), t = (m - a0) / (a1 - a0)
      if (v - u < .07 || z - y < .07) continue
      if (r() < .012 && y > y0 + .5) { quad([m - .055, y + .02, d + .009], [m + .05, y + .03, d + .009], [m + .04, z - .01, d + .009], [m - .05, z, d + .009], 0x1b1917); continue }
      // Donde la lechada aguanta, la piedra apenas abulta y no echa sombra.
      const tapada = r() < .6 - .55 * t, e = min(.032, (v - u) * .14), s = (tapada ? .006 : .012) + r() * .014
      const c = REVOQUE | tinte(tapada ? 0x807f7d : y < y0 + .25 ? 0x6d6963 : sillar[floor(r() * 4)], .95 + .1 * r()), q = d + (tapada ? .009 : .018)
      const pts = [[u, y + h * (.35 + .3 * r())], [u + e * (.4 + r()), y + s + r() * .02], [v - e * (.4 + r()), y + s + r() * .02], [v, y + h * (.35 + .3 * r())], [v - e * (.4 + r()), z - r() * .022], [u + e * (.4 + r()), z - r() * .022]].map(([g, k]) => [g, min(k, z), q])
      if (!tapada) quad([u + .01, y - .012 + j(.01), d + .009], [v - .01, y - .012 + j(.01), d + .009], [v, y + h * .5, d + .009], [u, y + h * .5, d + .009], 0x4f4c48)
      quad(pts[0], pts[1], pts[2], pts[3], c); quad(pts[0], pts[3], pts[4], pts[5], c)
    }
  }
}

// Terraza elevada: muro, solado, bordillo, postes y barandilla. Con
// `oeste` lleva la imposta y el antepecho blanco en talud de la iglesia.
const vuelo = 2, fondo = -2.5
function tramoTerraza(g, detalle, a0, a1, { oeste = false, cierra = false } = {}) {
  const { box, quad, panel } = g, Y = rasante(g), L = a1 - a0
  if (L < .1) return
  if (!detalle) quad([a0, Y(a0), vuelo], [a1, Y(a1), vuelo], [a1, Y(a1), 0], [a0, Y(a0), 0], solado)
  if (!oeste) {
    cantoPintado(g, detalle, a0, a1, fondo, (a) => Y(a) - .02, vuelo)
    const n = Math.max(1, Math.round(L / .92)), b = L / n
    if (!detalle) for (let i = 0; i < n; i++) box(a0 + (i + .5) * b, Y(a0 + (i + .5) * b) + .09, vuelo - .13, b - .02, .24, .3, i % 2 ? crema : blanco)
    const k = Math.max(1, Math.round(L / 2.7))
    for (let i = 0; i < k + cierra; i++) {
      const a = a0 + .16 + i * (L - .32) / k, y = Y(a)
      if (!detalle) { box(a, y + .5, vuelo - .14, .26, .8, .22, i % 2 ? crema : blanco); box(a, y + .93, vuelo - .15, .2, .08, .17, blanco) } else panel(a, y + .5, vuelo - .02, .06, .76, 0x6f9a7a)
    }
    if (detalle) baranda(g, a0, a1, (a) => Y(a) + .2, vuelo - .14, { c: ambar, alto: .86 })
    return
  }
  sillarejo(g, detalle, a0, a1, fondo, (a) => Y(a) - .2, vuelo)
  const n = Math.max(1, Math.round(L / 2.6)), b = L / n
  if (!detalle) {
    quad([a0, Y(a0) - .22, vuelo + .05], [a1, Y(a1) - .22, vuelo + .05], [a1, Y(a1) + .03, vuelo + .05], [a0, Y(a0) + .03, vuelo + .05], blanco)
    quad([a0, Y(a0) + .03, vuelo + .05], [a1, Y(a1) + .03, vuelo + .05], [a1, Y(a1) + .03, vuelo - .3], [a0, Y(a0) + .03, vuelo - .3], blanco)
    const perfil = [[.06, 0], [.2, .06], [.52, -.24], [.52, -.36], [0, -.36]]
    for (let i = 1; i < perfil.length; i++) { const [y, d] = perfil[i - 1], [z, e] = perfil[i]; quad([a0, Y(a0) + y, vuelo + d], [a1, Y(a1) + y, vuelo + d], [a1, Y(a1) + z, vuelo + e], [a0, Y(a0) + z, vuelo + e], i === 2 ? 0xf7f5ef : tinte(blanco, .95)) }
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - .17, a0 + .17 + i * b), y = Y(a), e = .17
      quad([a - e, y + .05, vuelo + .1], [a + e, y + .05, vuelo + .1], [a + e, y + .92, vuelo - .3], [a - e, y + .92, vuelo - .3], crema)
      for (const s of lados) quad([a + s * e, y + .05, vuelo + .1], [a + s * e, y + .05, vuelo - .42], [a + s * e, y + .92, vuelo - .42], [a + s * e, y + .92, vuelo - .3], tinte(crema, .92))
      quad([a - e, y + .92, vuelo - .3], [a + e, y + .92, vuelo - .3], [a + e, y + .92, vuelo - .42], [a - e, y + .92, vuelo - .42], blanco)
    }
  } else {
    baranda(g, a0, a1, (a) => Y(a) + .5, vuelo - .3, { c: amarillo, alto: .62, paso: 1.3 })
    for (let i = 0; i < n; i++) panel(a0 + (i + .5) * b, Y(a0 + (i + .5) * b) + .14, vuelo + .07, .02, .14, 0xb8b4a8)
  }
}

// Escalera de la calle a la terraza, metida en el grueso del muro.
function escalera(g, detalle, e0, e1) {
  const { box, quad, line, panel } = g, Y = rasante(g), n = 12, L = e1 - e0, y0 = Y(e0) - 2.05, y1 = Y(e1), b = L / n, ds = .95
  const pie = (a) => lerp(y0, y1, (a - e0) / L)
  cantoPintado(g, detalle, e0, e1, fondo, (a) => Math.max(fondo + .1, pie(a) - .05), vuelo)
  if (!detalle) {
    quad([e0, Y(e0), ds], [e1, Y(e1), ds], [e1, Y(e1), 0], [e0, Y(e0), 0], solado)
    quad([e0, y0 - .4, ds], [e1, y0 - .4, ds], [e1, Y(e1), ds], [e0, Y(e0), ds], 0x8f887b)
    quad([e0, fondo, vuelo], [e0, fondo, ds], [e0, Y(e0), ds], [e0, Y(e0), vuelo], 0x857e72)
    for (let i = 0; i < n; i++) { const y = lerp(y0, y1, (i + 1) / n); box(e0 + (i + .5) * b, y - .2, (ds + vuelo) / 2, b + .02, .4, vuelo - ds, i % 2 ? 0xa9a295 : 0xb5ae9f) }
    return
  }
  for (const [d, base, alto] of [[vuelo - .06, pie, .92], [ds - .05, Y, .95]]) {
    line(e0, base(e0) + alto, e1, base(e1) + alto, d, .06, ambar)
    line(e0, base(e0) + alto * .5, e1, base(e1) + alto * .5, d, .04, ambar)
    for (let i = 0; i <= 3; i++) { const a = e0 + i * L / 3; panel(a, base(a) + alto / 2, d, .05, alto, ambar) }
  }
}

// Casa de la terraza. p.grada mete la escalera entre dos posiciones.
function terrazaArcS(g, detalle) {
  const { p, W, box, panel, quad } = g, S = eje(g)
  casaArcS(g, detalle)
  if (p.grada) {
    const [e0, e1] = p.grada.map(S)
    tramoTerraza(g, detalle, 0, e0, { cierra: true }); escalera(g, detalle, e0, e1); tramoTerraza(g, detalle, e1, W)
  } else tramoTerraza(g, detalle, 0, W)
  // Costado del muro que dobla hacia Potosí.
  if (p.esquina && !detalle) { const Y = rasante(g); quad([0, fondo, 0], [0, fondo, vuelo], [0, Y(0), vuelo], [0, Y(0), 0], 0xa39c8f) }
  // Revoque caído: manchas de adobe de contorno roto y sus hiladas.
  for (const [s, y, b, h, c = 0xa48c6d] of p.adobe || []) {
    const n = 16, x = S(s), k = Array.from({ length: n }, () => .72 + .5 * g.r()), pt = (i, f = 1) => [x + cos(2 * PI * i / n) * b / 2 * k[i % n] * f, y + sin(2 * PI * i / n) * h / 2 * k[i % n] * f, .009]
    if (!detalle) for (let i = 0; i < n; i += 2) quad([x, y, .009], pt(i), pt(i + 1), pt(i + 2), c)
    else for (let v = -h * .32, j = 0; v < h * .34; v += .15, j++) for (let u = -b * .32 + (j % 2) * .2; u < b * .3; u += .4) if (hypot(u / b, v / h) < .34) panel(x + u, y + v, .014, .36, .12, tinte(c, .86 + .26 * g.r()))
  }
  // Ático de ventanucos bajo la cornisa lisa.
  for (const s of p.atico || []) if (!detalle) { box(S(s), 3.62, .02, .62, .5, .08, 0xd9d3c2); panel(S(s), 3.62, .066, .42, .36, 0x2c2826) }
}

// Ladrillo fingido de la torre: hiladas y llagas blancas sobre magenta.
function hiladas(q, a0, a1, y0, y1, d = .012, h = .205, b = .43) {
  for (let y = y0, j = 0; y < y1 - .03; y += h, j++) {
    q.panel((a0 + a1) / 2, y, d, a1 - a0, .024, junta)
    for (let a = a0 + (j % 2 ? b / 2 : b); a < a1 - .04; a += b) q.panel(a, Math.min(y + h / 2, y1 - h / 2), d, .024, h, junta)
  }
}

// Iglesia: casa parroquial blanca, nave, torre y portada en el chaflán.
function temploArcS(g, detalle) {
  const { W, box, panel, mosaico, quad, arch, round, ring, line, plano } = g, S = eje(g), revoque = 0xbbae97, piedra = 0xb3a895
  const n0 = 2, t0 = S(46.4), t1 = S(48.9), H = 6.5, chapa = 0x8d857b
  tramoTerraza(g, detalle, 0, W - 4.4); tramoTerraza(g, detalle, W - 4.4, W + 10.1, { oeste: true, cierra: true })
  const frente = plano(t1, -.1, W, -2.7), torreD = plano(t1, .35, t1, -2.2), torreI = plano(t0, -2.2, t0, .35), P = frente.W, m = P / 2
  if (!detalle) {
    // Casa blanca de la entrada con su lucernario amarillo.
    caja(g, 0, n0, -.6, 6.3, -7, .12, 0xeceae3); caja(g, -.05, n0 + .05, 6.3, 6.42, -7, .3, 0xd4cfc2)
    caja(g, .3, 1.75, 6.42, 7.3, -1.7, -.2, 0xcfae4c); caja(g, .24, 1.81, 7.3, 7.38, -1.8, -.1, 0xb9b5aa)
    panel(1, 1.05, .13, .95, 2.1, 0x33211d); arch(1, 2.1, .14, .475, .42, .1, 0xd8d3c6, 0x2a1d1a, 14, .02)
    panel(1, 4.55, .13, 1.3, 1.15, 0x4a3a33); panel(1, 4.55, .136, 1.16, 1, 0x6b7478, 'cristal'); box(1, 3.92, .2, 1.45, .1, .2, 0xdedacd)
    // Nave.
    caja(g, n0, W - 2.6, -1, H, -9, 0, revoque); caja(g, t1, W, -1, H - .2, -9, -2.7, revoque)
    mosaico((n0 + t0) / 2, .6, .02, t0 - n0, 1.25, piedra, 'piedra', 2.2, 1.1); box((n0 + t0) / 2, 1.25, .03, t0 - n0, .06, .08, 0xc6bca8)
    for (const s of [39.3, 45.5]) {
      const x = S(s), w = 1.25
      panel(x, 3.05, .02, w + .26, 3.75, 0xe7e2d6); panel(x, 3.05, .03, w, 3.5, 0x2c2a2e); box(x, 1.24, .1, w + .4, .12, .22, 0xcfc8b8)
    }
    // Cubierta de calamina con el quiebro del chaflán.
    const P1 = [n0, H, .4], P2 = [t1 + .3, H, .4], P3 = [W + .4, H, -2.6], P4 = [W + .4, H, -9.3], P5 = [n0, H, -9.3], R1 = [n0, H + 1.7, -4.5], R2 = [W - 4.6, H + 1.7, -4.5]
    quad(P1, P2, R2, R1, chapa); quad(P2, P3, R2, R2, tinte(chapa, .94)); quad(P3, P4, R2, R2, tinte(chapa, .88)); quad(P4, P5, R1, R2, tinte(chapa, .9)); quad(P5, P1, R1, R1, revoque)
    line(P1[0], H - .06, P2[0], H - .06, .4, .14, 0x6f665c)
    // Muro del chaflán.
    frente.panel(m, 3, 0, P, 6.8, 0xc4b8a1); quad([t1, H - .3, -.1], [W, H - .3, -2.7], [W, H - .3, -4], [t1, H - .3, -4], revoque)
    frente.mosaico(m, .32, .012, P, .75, piedra, 'piedra', 2.2, 1.1); frente.box(P - .1, 3.1, .03, .2, 6.4, .12, 0xe9e4d6); frente.box(m, H - .16, .2, P + .3, .1, .5, 0x8d857b)
    // Torre de tres cuerpos.
    const centro = (t0 + t1) / 2, bt = t1 - t0
    caja(g, t0 + .05, t1 - .05, -1, .85, -2.15, .3, 0x9d9382)
    caja(g, t0, t1, .8, 6.7, -2.2, .35, magenta)
    for (const [y, v] of [[.84, .06], [4.05, .09], [6.72, .14]]) caja(g, t0 - v, t1 + v, y - .08, y + .1, -2.2 - v, .35 + v, blanco)
    caja(g, t0 + .08, t1 - .08, 6.8, 8.1, -2.1, .27, tinte(magenta, 1.03)); caja(g, t0 - .12, t1 + .12, 8.08, 8.26, -2.3, .47, blanco)
    caja(g, t0 + .42, t1 - .42, 8.26, 9.3, -1.76, -.07, tinte(magenta, 1.03)); caja(g, t0 + .28, t1 - .28, 9.3, 9.46, -1.9, .07, blanco)
    box(centro, 9.9, -.9, .07, .9, .07, 0xe9e6dc); box(centro, 10.05, -.9, .46, .07, .07, 0xe9e6dc)
    // Vanos del campanario en las tres caras vistas.
    for (const [q, w, dd] of [[plano(t0, .27, t1, .27), bt, .012], [plano(t1 - .08, .27, t1 - .08, -2.1), 2.37, .012], [plano(t0 + .08, -2.1, t0 + .08, .27), 2.37, .012]]) for (const s of lados) {
      const x = w / 2 + s * .5
      q.panel(x, 7.18, dd, .66, .72, 0x3f3a42); q.arch(x, 7.5, dd + .03, .33, .33, .1, blanco, 0x3f3a42, 12, .02)
      q.round(x, 7.12, 7.42, .08, .19, 0x7a6236, .1, 10); q.round(x, 7.42, 7.5, .08, .1, 0x7a6236, .03, 8)
    }
    for (const [q, w] of [[plano(t0 + .42, -.07, t1 - .42, -.07), bt - .84], [plano(t1 - .42, -.07, t1 - .42, -1.76), 1.69]]) { q.panel(w / 2, 8.55, .012, .6, .5, 0x3f3a42); q.arch(w / 2, 8.78, .03, .3, .3, .09, blanco, 0x3f3a42, 12, .02) }
    // Portada en herradura de ladrillo pintado con filete blanco.
    const r0 = .78, r1 = 1.2, yc = 2.05
    for (const s of lados) { frente.panel(m + s * (r0 + r1) / 2, yc / 2 + .05, .02, r1 - r0, yc, magenta); frente.box(m + s * (r1 + .09), yc / 2, .05, .16, yc, .12, blanco) }
    frente.arch(m, yc, .024, r0, r0, r1 - r0, magenta, null, 22, 0); frente.arch(m, yc, .11, r1, r1, .17, blanco, null, 26, .1)
    frente.panel(m, yc / 2, .016, 2 * r0, yc, 0x9c4038); frente.arch(m, yc, .016, r0, r0, .01, magenta, 0x35302f, 20, 0)
    // Cruz de vidrio azul y su repisa.
    for (const [w, h, y] of [[.52, 1.9, 5.0], [1.3, .52, 5.32]]) frente.panel(m, y, .02, w, h, 0xf1efe8)
    for (const [w, h, y] of [[.36, 1.74, 5.0], [1.14, .36, 5.32]]) frente.panel(m, y, .028, w, h, 0x26386e)
    frente.box(m, 3.93, .1, .95, .14, .24, 0xb9b09c); frente.box(m, 3.8, .06, .78, .1, .16, 0xa89f8c)
    frente.panel(.42, 1.75, .03, .42, .34, 0x7fa3bd)
    return
  }
  // Casa blanca: cuarterones y manchas de humedad.
  for (const x of [.78, 1.22]) panel(x, 1.05, .14, .03, 2.1, 0x4f342d)
  for (const x of [.62, 1, 1.38]) panel(x, 4.55, .145, .05, 1, 0x4a342b); panel(1, 4.75, .145, 1.16, .05, 0x4a342b)
  // Celosías blancas de la nave.
  for (const s of [39.3, 45.5]) {
    const x = S(s)
    for (let y = 1.42; y < 4.8; y += .17) panel(x, y, .06, 1.24, .045, 0xeeebe3)
    for (const u of [-.6, -.3, 0, .3, .6]) panel(x + u, 3.05, .066, .045, 3.5, 0xeeebe3); panel(x, 3.1, .07, 1.24, .12, 0xeeebe3)
  }
  for (let a = n0; a < t1; a += .22) quad([a, H + .03, .39], [a + .09, H + .03, .39], [a + .09, H + 1.7, -4.4], [a, H + 1.7, -4.4], tinte(chapa, .82))
  const tq = plano(t0, .35, t1, .35)
  for (const [q, w] of [[tq, t1 - t0], [torreD, torreD.W], [torreI, torreI.W]]) { hiladas(q, 0, w, .96, 3.95); hiladas(q, 0, w, 4.18, 6.6) }
  for (const [q, w] of [[plano(t0 + .08, .27, t1 - .08, .27), t1 - t0 - .16], [plano(t1 - .08, .27, t1 - .08, -2.1), 2.37]]) for (const [a0, a1] of [[0, w / 2 - .95], [w / 2 + .95, w]]) if (a1 - a0 > .1) hiladas(q, a0, a1, 6.9, 8.05)
  // Dovelas y despiece de la portada.
  const r0 = .78, r1 = 1.2, yc = 2.05
  for (let k = 0; k <= 22; k++) { const t = PI * k / 22; frente.line(m + r0 * cos(t), yc + r0 * sin(t), m + r1 * cos(t), yc + r1 * sin(t), .03, .022, junta) }
  for (const s of lados) for (let y = .2, j = 0; y < yc; y += .2, j++) { frente.panel(m + s * (r0 + r1) / 2, y, .03, r1 - r0, .022, junta); frente.panel(m + s * (r0 + .14 + (j % 2) * .14), y + .1, .03, .022, .2, junta) }
  frente.panel(m, yc / 2, .026, .035, yc, 0x6d2a25); frente.panel(m, yc, .03, 1.56, .07, 0x9c4038)
  for (let k = 1; k < 8; k++) { const t = PI * k / 8; frente.line(m + .2 * cos(t), yc + .2 * sin(t), m + .76 * cos(t), yc + .76 * sin(t), .03, .035, 0x9c4038) }
  frente.ring(m, yc, .032, 0, 0, .2, 0x9c4038, 14)
  for (const s of lados) for (const y of [.5, 1.05, 1.6]) frente.frame(m + s * .39, y, .03, .56, .4, 0x7d302a, .03, .012)
  frente.box(m + .1, 1.1, .05, .05, .2, .05, 0xc9a94a)
  const texto = 'VIRGEN DEL CARMEN', R = 1.62
  ;[...texto].forEach((c, i) => { const t = PI * (.86 - .72 * i / (texto.length - 1)); if (c !== ' ') frente.label(c, m + R * cos(t), yc + R * sin(t), .05, .15, .2, 0xe9e5da, 0, t - PI / 2) })
  for (const y of [4.42, 5.0, 5.6]) frente.panel(m, y, .034, .34, .025, 0x101a38)
}

// ---------------------------------------------------------------------
// Paseo de Tarija entre la iglesia y el muro del hospital. Las alturas son
// cotas: a crece cuesta arriba y d desde la iglesia hacia el hospital.
// ---------------------------------------------------------------------
// En la foto la vía queda un metro largo sobre el rellano; la rasante del juego
// pasa más baja, y el pretil la sigue para que la acera de arriba llegue a ras.
const T1 = 12.2, T2 = 14.6, T3 = 15.72
function paseoArcS(g, detalle) {
  const { box, quad, round, ring, line, panel, plano } = g, gris = 0xb2ada2, piso = (a0, a1, d0, d1, y, c) => quad([a0, y, d1], [a1, y, d1], [a1, y, d0], [a0, y, d0], c)
  // Peldaños que suben con a entre d0 y d1.
  const gradas = (a0, a1, d0, d1, y0, y1, c) => { const n = Math.round((y1 - y0) / .16), b = (a1 - a0) / n; for (let i = 0; i < n; i++) box(a0 + (i + .5) * b, lerp(y0, y1, (i + 1) / n) - .35, (d0 + d1) / 2, b + .01, .7, d1 - d0, i % 2 ? c : tinte(c, .93)) }
  // Zanca o murete inclinado a lo largo de la cuesta.
  const zanca = (a0, a1, d, y0, y1, c, b = .2) => { for (const s of lados) quad([a0, y0 - 1.6, d + s * b / 2], [a1, y1 - 1.6, d + s * b / 2], [a1, y1, d + s * b / 2], [a0, y0, d + s * b / 2], c); quad([a0, y0, d - b / 2], [a1, y1, d - b / 2], [a1, y1, d + b / 2], [a0, y0, d + b / 2], tinte(c, 1.03)); quad([a0, y0 - 1.6, d - b / 2], [a0, y0 - 1.6, d + b / 2], [a0, y0, d + b / 2], [a0, y0, d - b / 2], c) }
  // Pasamanos en el plano de la cuesta.
  const pasamanos = (a0, a1, d, y0, y1, alto = .85, c = amarillo) => { const q = plano(a0, d, a1, d), L = q.W; for (const s of [.004, -.004]) { q.line(0, y0 + alto, L, y1 + alto, s, .06, c); q.line(0, y0 + alto * .5, L, y1 + alto * .5, s, .035, c) } for (let i = 0, n = Math.max(1, Math.round(L / 1.3)); i <= n; i++) box(a0 + (a1 - a0) * i / n, lerp(y0, y1, i / n) + alto / 2, d, .045, alto, .045, c) }
  // Baluarte de medio cubo con antepecho blanco.
  const baluarte = (a, d, R, y0, y1) => {
    const n = 14, pt = (t, r, y) => [a - r * cos(t), y, d + r * sin(t)]
    for (let i = 0; i < n; i++) {
      const u = -PI / 2 + PI * i / n, v = -PI / 2 + PI * (i + 1) / n
      if (!detalle) {
        quad(pt(u, R, y0), pt(v, R, y0), pt(v, R, y1), pt(u, R, y1), 0xb8b2a5); quad(pt(u, R + .08, y1), pt(v, R + .08, y1), pt(v, R - .12, y1 + .46), pt(u, R - .12, y1 + .46), blanco)
        quad(pt(u, R - .12, y1 + .46), pt(v, R - .12, y1 + .46), pt(v, R - .32, y1 + .46), pt(u, R - .32, y1 + .46), tinte(blanco, .96)); quad([a, y1, d], pt(u, R, y1), pt(v, R, y1), [a, y1, d], solado)
        if (i % 4 === 1) { const [x, , z] = pt(u, R, 0); box(x, y1 + .3, z, .2, .7, .2, crema) }
      } else {
        const A = pt(u, R + .012, 0), B = pt(v, R + .012, 0), q = plano(A[0], A[2], B[0], B[2])
        for (let y = y0 + .02; y < y1 - .1; y += .38) for (const k of [0, 1]) { const b = q.W / 2, c = [0x8b8274, 0x9a9080, 0x7d766b, 0xa3968a][Math.floor(g.r() * 4)], w = b * .4, h = .16, x = (k + .5) * b, j = () => (g.r() - .5) * .08; q.quad([x - w + j(), y + j() + .02, 0], [x + w + j(), y + j() + .02, 0], [x + w + j(), y + 2 * h + j(), 0], [x - w + j(), y + 2 * h + j(), 0], c) }
      }
    }
  }
  if (!detalle) {
    // Plataforma baja, con su solado, y la escalerilla junto al hospital.
    quad([-.5, T1, 10.35], [10, T1, 10.35], [10, T1, 0], [-1.85, T1, 0], solado); piso(2.6, 10, 10.35, 12.3, T1, solado)
    gradas(-2.4, 2.6, 10.5, 12.25, 10.15, T1, 0x8e8a83); caja(g, -1.4, 2.6, 9, T1, 10.2, 10.42, 0x77736c); caja(g, -1.4, 2.6, T1, T1 + .45, 10.2, 10.42, blanco)
    // Primer tramo: gradas blancas, césped en talud y gradas grises.
    gradas(10, 19.4, 2.5, 5.3, T1, T2, 0xe9e6de); gradas(10, 19.4, 8.8, 12.2, T1, T2, gris)
    quad([10.4, T1 + .15, 8.5], [19.4, T2 + .1, 8.5], [19.4, T2 + .1, 5.6], [10.4, T1 + .15, 5.6], 0x6c8748)
    zanca(10, 19.4, 5.45, T1 + .4, T2 + .4, 0xe6dfcd); zanca(10, 19.4, 8.65, T1 + .4, T2 + .4, 0xe6dfcd); zanca(10, 19.4, 2.4, T1 + .5, T2 + .5, 0xe9e2c4)
    box(10.2, T1 + .2, 7.05, .24, .5, 3.2, 0xb9826a)
    piso(19.4, 24, 2.2, 12.3, T2, solado)
    // Muro blanco curvo con la jardinera ahuecada.
    for (let i = 0; i < 8; i++) { const f = (k) => [22.1 + 1.1 * sin(PI * k / 8) * .6, 2.2 + 4.4 * k / 8], [a, d] = f(i), [e, h] = f(i + 1); quad([a, T2 - .4, d], [e, T2 - .4, h], [e, T3 + .55, h], [a, T3 + .55, d], blanco); quad([a, T3 + .55, d], [e, T3 + .55, h], [e + .28, T3 + .55, h], [a + .28, T3 + .55, d], tinte(blanco, .96)) }
    // Segundo tramo quebrado entre antepechos blancos.
    gradas(22, 26.2, 6.7, 8.5, T2, T3, gris); zanca(22, 26.2, 6.6, T2 + .75, T3 + .75, blanco, .26); zanca(22, 26.2, 8.6, T2 + .75, T3 + .75, blanco, .26)
    piso(22.6, 38, 1.8, 12.3, T3, solado); quad([22.9, T3 + .04, 6.2], [30, T3 + .3, 6.2], [30, T3 + .3, 2.4], [22.9, T3 + .04, 2.4], 0x687f45)
    // Estribo de piedra junto a la casa rosada, con su losa blanca.
    caja(g, 17.6, 21, 11.4, 14.3, 0, 2.2, 0x9b9078); caja(g, 17.6, 21, 14.3, 16.5, 0, 2.2, 0x8b8a86); caja(g, 17.5, 21.1, 16.5, 16.8, -.1, 2.3, blanco); caja(g, 20.9, 38, 12, 16.5, 0, 1.8, 0xa9a396)
    // Pedestal y placa de la figura alada.
    caja(g, 27.4, 28.6, T3, T3 + 1.35, 8.1, 9.3, blanco); caja(g, 27.2, 28.8, T3 + 1.35, T3 + 1.52, 7.9, 9.5, 0xe6e4da); caja(g, 27.25, 28.75, T3, T3 + .2, 7.95, 9.45, 0xe6e4da); quad([27.38, T3 + .4, 8.35], [27.38, T3 + .4, 9.05], [27.38, T3 + 1.2, 9.05], [27.38, T3 + 1.2, 8.35], 0x23282b)
    // Bancos de listones, jardineras redondas y parasol de la vendedora.
    for (const d of [2.6, 5.4, 8.2]) { for (let k = 0; k < 4; k++) box(-.55, T1 + .42 + k * .13, d, .05, .1, 2.2, 0x6f4630); for (let k = 0; k < 3; k++) box(-.32 + k * .15, T1 + .42, d, .12, .05, 2.2, 0x7d5236); for (const s of lados) box(-.2, T1 + .2, d + s * .9, .5, .4, .08, 0x4a4643) }
    for (const [a, d] of [[1.8, 9.2], [5.6, 6.9], [8.4, 9.8]]) { round(a, T1, T1 + .55, d, .62, 0xeeece4, .86, 16); for (let k = 0; k < 3; k++) round(a, T1 + .55 + k * .13, T1 + .68 + k * .13, d, .74 - k * .1, 0xdccfae, .8 - k * .1, 16) }
    round(3.6, T1, T1 + 2.1, 2, .03, 0xd9d9d4, .03, 6); round(3.6, T1 + 1.95, T1 + 2.45, 2, 1.35, 0xd9b04a, .06, 8); box(3.6, T1 + .4, 2.1, .9, .8, .6, 0xc9c3b4)
    // Farolas de globo.
    for (const [a, d, y, h] of [[4.4, 10, T1, 4.6], [9.6, 7.4, T1, 4.4], [20.2, 7.2, T2, 4.2], [24.6, 11, T3, 4], [33, 6.4, T3, 4]]) { round(a, y, y + h, d, .06, 0x5a5f62, .045, 7); round(a, y + h - .1, y + h + .05, d, .16, 0x4a4e50, .22, 10); round(a, y + h + .05, y + h + .28, d, .2, 0xe3e6e3, .27, 12); round(a, y + h + .28, y + h + .52, d, .27, 0xd3d8d6, .1, 12) }
  }
  baluarte(28.4, 8.6, 1.9, T2 - .6, T3); baluarte(28.4, 11.4, 1.5, T2 - .6, T3 - .1)
  // Muro curvo de la vía con su antepecho y la barandilla.
  const arco = Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [34.2 + 4.6 * (1 - cos(PI * .5 * t)) + .3 * t, 1.8 + 10.5 * sin(PI * .5 * t)] })
  arco.push([35, 12.9]) // remata contra el muro del hospital
  const via = ([a, d]) => Math.max(T3, terreno(g, a, d))
  for (let i = 1; i < arco.length; i++) {
    const [a, d] = arco[i - 1], [e, h] = arco[i], y = via(arco[i - 1]), z = via(arco[i])
    if (!detalle) {
      quad([a, T3 - .5, d], [e, T3 - .5, h], [e, z, h], [a, y, d], 0xb8b2a5)
      quad([a, y, d], [e, z, h], [e, z + .42, h], [a, y + .42, d], blanco); quad([a, y + .42, d], [e, z + .42, h], [e + .22, z + .42, h], [a + .22, y + .42, d], crema); quad([a + .22, y - .4, d], [e + .22, z - .4, h], [e + .22, z + .42, h], [a + .22, y + .42, d], blanco)
    } else {
      const q = plano(a, d, e, h), L = q.W
      for (const s of [.01, -.01]) { q.line(0, y + 1.3, L, z + 1.3, s, .06, amarillo); q.line(0, y + .88, L, z + .88, s, .035, amarillo) }
      q.panel(0, y + .86, .012, .05, .9, amarillo)
    }
  }
  figura(g, detalle, 28, 8.7, T3 + 1.52)
  if (detalle) {
    pasamanos(10, 19.4, 2.4, T1 + .5, T2 + .5); pasamanos(22, 26.2, 6.6, T2 + .75, T3 + .75, .6); pasamanos(22, 26.2, 8.6, T2 + .75, T3 + .75, .6); pasamanos(22.4, 34, 1.9, T3 + .4, T3 + .4, .8)
    for (const d of [5.45, 8.65]) for (let k = 0; k < 34; k++) { const t = k / 34, a = lerp(10, 19.4, t), y = lerp(T1, T2, t) + .4; line(a, y, a + .28, y + .55, d, .014, 0x4d7a50); line(a + .28, y, a, y + .55, d, .014, 0x4d7a50) }
  }
  for (const [a, d, r, h, y, f] of [[1.8, 9.2, .5, .7, T1 + .9], [5.6, 6.9, .5, .6, T1 + .9, 0xd98a96], [8.4, 9.8, .5, .7, T1 + .9], [21.2, 4.2, .9, .9, T2, 0xe2c04a], [24.5, 4.2, 1.1, 1.2, T3 - .1], [30.5, 4.4, 1, 1.1, T3], [32.4, 10.4, 1, 1, T3]]) mata(g, detalle, a, y, d, r, h, 0x55703a, f)
  // Arbolado joven que sólo aparece en el satélite reciente.
  for (const [a, d, h, r] of [[16.8, 7.4, 3, .85], [32, 5.6, 3.8, 1.1], [26, 3.6, 3.4, 1]]) copa(g, detalle, a, a < 20 ? lerp(T1, T2, .72) : T3, d, h, r)
}

// Figura alada de cemento pintado en verde claro sobre el pedestal.
function figura(g, detalle, a, d, y) {
  if (detalle) return
  const { round, quad } = g, c = 0xb9cdb0, s = (h0, h1, r0, r1, k = 1) => round(a, y + h0, y + h1, d, r0, tinte(c, k), r1, 9)
  s(0, .5, .2, .24, .9); s(.5, 1.05, .24, .19); s(1.05, 1.5, .19, .25, 1.03); s(1.5, 1.66, .25, .09, .96); s(1.66, 1.82, .08, .13); s(1.82, 1.98, .13, .04, 1.04)
  // Un ala tendida y la otra alzada, con sus plumas escalonadas. Se ven
  // desde Arce, es decir, en el plano de d.
  for (const [k, sube] of [[1, .25], [-1, 1]]) for (let i = 0; i < 5; i++) {
    const L = 1.05 - i * .13, t0 = .16 + i * .05, x = a + .1 + i * .015, h = y + 1.45 - i * .1
    quad([x, h, d + k * t0], [x, h - .15, d + k * t0], [x + .1, h - .12 + sube * L, d + k * (t0 + L)], [x + .1, h + .05 + sube * L, d + k * (t0 + L * .92)], tinte(c, i % 2 ? .9 : 1.05))
  }
  for (const k of lados) quad([a - .05, y + 1.44, d + k * .2], [a - .05, y + 1.3, d + k * .22], [a - .42, y + (k > 0 ? .92 : 1.72), d + k * .46], [a - .42, y + (k > 0 ? 1.02 : 1.82), d + k * .42], c)
}

export const fachadasArceSurTemplo = { terrazaArcS, temploArcS, paseoArcS }
