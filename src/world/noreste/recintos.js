import { ShapeUtils, Vector2 } from 'three'
import { moverEntero } from '../moverEntero'

// Lo que asoma detrás de los límites del noreste: el parque de Sargento Flores,
// el regimiento con su coliseo y su pórtico, la gasolinera y la rotonda de la
// plazuela 5 Esquinas y la plazuela del avión. Plantas del satélite y alzados de
// las panorámicas de julio y agosto de 2015. Se ven desde el paseo, pero no se pisan.
const { sin, cos, PI, hypot, atan2, max, min, round, abs } = Math
const lados = [-1, 1]
const rojo = 0xa3473a, tapa = 0xc99184, claro = 0xe8e2d6, pasto = 0x6f8a48, losa = 0xcdc3b8, acero = 0x9a9d9c
const blanco = 0xe9e7e0, ocre = 0xa8763c, oscuro = 0x35271f, pardo = 0x6b432a, crema = 0xd2b27c

const arco = (x, z, r, a = 0, b = 2 * PI, n = 18, q = r) => Array.from({ length: n + 1 }, (_, i) => [x + r * cos(a + (b - a) * i / n), z + q * sin(a + (b - a) * i / n)])
const cerrar = (p) => [...p, p[0]]
// Superficie horizontal sobre un contorno cualquiera.
function suelo({ paño }, pts, y, color) {
  const v = pts.map(([a, b]) => new Vector2(a, b))
  for (const t of ShapeUtils.triangulateShape(v, [])) {
    const [a, b, c] = t.map((i) => v[i]), q = (p) => [p.x, y, p.y]
    const giro = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)
    paño(...(giro < 0 ? [q(a), q(b), q(c), q(c)] : [q(a), q(c), q(b), q(b)]), color)
  }
}
const tramos = (pts, hacer) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b); if (L > .05) hacer((a + c) / 2, (b + e) / 2, L, atan2(-(e - b), c - a), [a, b], [c, e]) } }
const muro = ({ caja }, pts, y0, y1, grosor, color) => tramos(pts, (x, z, L, giro) => caja(x, (y0 + y1) / 2, z, L + grosor * .5, y1 - y0, grosor, color, giro))
// Murete rojo de los parterres, con su tapa clara y las juntas blancas.
function murete(g, pts, h = .5, paso = 2) {
  tramos(pts, (x, z, L, giro, [a, b], [c, e]) => {
    g.caja(x, h / 2, z, L + .12, h, .3, rojo, giro); g.caja(x, h + .02, z, L + .14, .05, .36, tapa, giro)
    const n = max(1, round(L / paso))
    for (let j = 0; j < n; j++) g.caja(a + (c - a) * j / n, (h + .06) / 2, b + (e - b) * j / n, .1, h + .06, .38, claro, giro)
  })
}
const parterre = (g, pts, h = .5) => { murete(g, cerrar(pts), h); suelo(g, pts, h - .08, pasto) }
function disco(g, s, y, d, r, giro, color, n = 10) {
  // Rueda o escudo en un plano vertical.
  const p = (i) => { const a = i * 2 * PI / n; return [s + r * cos(a) * cos(giro), y + r * sin(a), d - r * cos(a) * sin(giro)] }
  for (let i = 1; i < n - 1; i++) g.paño(p(0), p(i), p(i + 1), p(i + 1), color)
}
// Camuflaje de cuatro tintas sobre la cara vertical que va de a a b.
function camuflaje({ paño }, a, b, y0, y1, semilla = 0) {
  const L = hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]]
  const punto = (s, y, k) => [a[0] + u[0] * s + n[0] * k, y, a[1] + u[1] * s + n[1] * k]
  for (let y = y0 + .25, j = 0; y < y1; y += .55, j++) for (let q = .2 + j * .43 % .8, i = 0; q < L; q += .85, i++) {
    const e = (m) => abs(sin(i * 12.9 + j * 78.2 + m * 37.7 + semilla) * 437.5) % 1, t = e(0)
    if (t > .66) continue
    const c = t < .28 ? oscuro : t < .42 ? pardo : crema, P = (v, w) => punto(min(L, max(0, q + v)), min(y1, max(y0, y + w)), .012 + (t < .28 ? .004 : 0))
    const izq = P(-.4 - .4 * e(1), .1), der = P(.4 + .4 * e(2), -.08), m0 = P(-.2, -.2 - .25 * e(3)), m1 = P(.25, -.18 - .3 * e(4)), n0 = P(-.24, .2 + .28 * e(5)), n1 = P(.2, .18 + .3 * e(6))
    paño(izq, m0, m1, der, c); paño(izq, der, n1, n0, c)
  }
}
// Las cuatro caras de una garita o de una torre, vistas desde fuera.
function garita(g, s, d, l, f, y1, semilla) {
  g.caja(s, y1 / 2, d, l, y1, f, ocre)
  const a = s - l / 2, b = s + l / 2, c = d - f / 2, e = d + f / 2
  ;[[[b, c], [a, c]], [[a, e], [b, e]], [[b, e], [b, c]], [[a, c], [a, e]]].forEach(([p, q], i) => camuflaje(g, p, q, 0, y1, semilla + i * 3))
}
function esfera({ paño }, s, y, d, r, color, n = 10, m = 6) {
  const p = (i, j) => { const a = i * 2 * PI / n, b = j * PI / m - PI / 2; return [s + r * cos(b) * cos(a), y + r * sin(b), d + r * cos(b) * sin(a)] }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) paño(p(i, j), p(i, j + 1), p(i + 1, j + 1), p(i + 1, j), color)
}
function pabellon({ caja, paño }, L, W, h, color, techo, sube = W * .19) {
  const y = h + sube
  caja(0, h / 2, 0, L, h, W, color)
  for (const k of lados) {
    paño([-L / 2 - .4, h - .1, k * (W / 2 + .5)], [L / 2 + .4, h - .1, k * (W / 2 + .5)], [L / 2 + .4, y, 0], [-L / 2 - .4, y, 0], techo)
    paño([k * L / 2, h, -W / 2], [k * L / 2, h, W / 2], [k * L / 2, y - .1, 0], [k * L / 2, y - .1, 0], color)
    for (let j = 0, n = round(L / 4.4); j < n; j++) caja(-L / 2 + (j + .5) * L / n, h * .56, k * (W / 2 + .02), 1.5, 1.1, .05, 0x4d4a48)
  }
}
// Luminaria alta de la avenida, roja hasta media altura.
function mastil({ caja, tubo, viga }, s, d, giro = 0, alto = 9) {
  tubo(s, alto * .24, d, .1, alto * .48, 0xb3242c); tubo(s, alto * .72, d, .07, alto * .52, acero)
  for (const k of lados) { const a = k * 1.5 * cos(giro), b = k * 1.5 * sin(giro); viga([s, alto - .15, d], [s + a, alto + .1, d + b], .06, acero); caja(s + a * 1.2, alto + .1, d + b * 1.2, .8, .12, .3, 0xd9dad6, -giro) }
}
function globos({ tubo, viga, globo }, s, d) {
  tubo(s, 2.2, d, .07, 4.4, 0xb9b69a)
  for (const [a, b] of [[.7, 0], [-.7, 0], [0, .7], [0, -.7]]) { viga([s, 4.1, d], [s + a, 4.2, d + b], .06, 0xb9b69a); globo(s + a, 4.5, d + b, .34, 0xdcdfe0) }
}
function banco({ caja }, s, d, giro) {
  caja(s, .45, d, 1.7, .07, .45, 0x6a3f36, -giro); caja(s + .24 * sin(giro), .75, d - .24 * cos(giro), 1.7, .32, .06, 0x6a3f36, -giro); caja(s, .22, d, 1.3, .44, .3, 0x3f4447, -giro)
}
const arbolar = (conjunto, lista) => { for (const [x, z, h, forma = 'copa'] of lista) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, forma); return () => {} }) }
// Conjunto dibujado en coordenadas del mundo, alrededor de (X, Z).
const enMundo = (conjunto, X, Z, dibujar, extra) => conjunto(X, Z, 0, (bloqueo, plantar) => {
  const p = (x, z) => [x - X, z - Z], P = (pts) => pts.map((q) => p(...q))
  return dibujar({ p, P, bloqueo, plantar })
}, extra)

function parqueFlores(conjunto) {
  const borde = [[-971, -245.6], [-930, -241.1], [-889, -235.8], [-868, -229.4], [-868, -236.4], [-884, -249], [-893, -252.4], [-935, -260], [-979, -267.4]]
  const corte = (x0, x1) => { // franja del parque entre dos abscisas
    const cortar = (pts, x, k) => pts.flatMap((a, i) => { const b = pts[(i + 1) % pts.length], da = (a[0] - x) * k, db = (b[0] - x) * k, t = da / (da - db), c = [x, a[1] + (b[1] - a[1]) * t]; return da >= 0 ? (db < 0 ? [a, c] : [a]) : db >= 0 ? [c] : [] })
    return cortar(cortar(borde, x0, 1), x1, -1)
  }
  for (const [x0, x1, color] of [[-895, -868, losa], [-926, -895, losa], [-952, -926, 0xc9a99c], [-979, -952, 0xc9a99c]]) {
    const X = (x0 + x1) / 2
    enMundo(conjunto, X, -248, ({ P }) => (g) => {
      const c = P(corte(x0, x1)); suelo(g, c, .15, color)
      tramos(cerrar(c), (x, z, L, giro, [a], [b]) => { if (abs(a - b) > .3) g.caja(x, .08, z, L, .17, .22, 0xbdb6aa, giro) })
    })
  }
  // Césped del extremo oriental, dentro de la mediana.
  enMundo(conjunto, -857, -231.4, ({ P, bloqueo, plantar }) => {
    for (const x of [-8, -4, 0, 4, 8]) bloqueo(x, 0, 2.6)
    for (const [s, d, h] of [[-3, .6, 5.6], [4, -1.4, 4.6], [7, 1.6, 4.2]]) plantar(s, d, h, 'bare')
    return (g) => { parterre(g, P([[-865, -228.4], [-856, -227.5], [-848, -227], [-846.6, -230.6], [-848, -234.2], [-857, -234.9], [-865, -235.2], [-866.6, -232]])); mastil(g, -.6, 1.8, .12); for (const [s, d] of [[-6, -2], [1.4, -2.2], [5.6, 0]]) { g.globo(s, .7, d, .42, 0x5f7a3c, .5); g.tubo(s, .9, d, .3, .8, 0xb59a6a) } }
  })
  // Arenero de juegos dentro de un pretil oval.
  enMundo(conjunto, -882.4, -242.8, ({ plantar }) => {
    plantar(.6, -4.2, 12, 'pine')
    return (g) => {
      const { caja, viga, tubo } = g, o = arco(0, 0, 10.4, 0, 2 * PI, 26, 6)
      suelo(g, arco(0, 0, 10.3, 0, 2 * PI, 26, 5.9).slice(0, -1), .2, 0xbfa88c)
      tramos(o, (x, z, L, giro, a) => { const r = hypot(x, z); caja(x, .5, z, L + .1, .95, .2, rojo, giro); caja(x - x / r * .12, .5, z - z / r * .12, L, .93, .06, claro, giro); caja(x, .99, z, L + .1, .07, .3, claro, giro); caja(a[0], .52, a[1], .14, 1.06, .32, claro, giro) })
      // Columpios de dos plazas, resbalín, balancines y trepadora.
      for (const [k, c] of [[-1, 0x3f9a4a], [1, 0x3f9a4a]]) for (const j of lados) viga([-5 + k * 1.7 + j * .2, .2, 1.4 + j * 1.2], [-5 + k * 1.7, 2.7, 1.4], .1, j > 0 ? 0xc8382c : 0xc87a34)
      viga([-6.7, 2.7, 1.4], [-3.3, 2.7, 1.4], .1, 0x3f9a4a)
      for (const s of [-5.8, -4.2]) { for (const j of lados) viga([s + j * .22, 2.65, 1.4], [s + j * .22, .8, 1.4], .025, 0x8a8f92); caja(s, .78, 1.4, .55, .07, .3, 0xd8a02c) }
      viga([5.6, .5, 1.6], [3, 2.5, .6], .1, 0x2f5f9a); g.paño([5.4, .5, 1.95], [2.8, 2.5, .95], [3.1, 2.5, .3], [5.7, .5, 1.3], 0x3a68a8)
      for (const j of lados) viga([2.2, .2, .6 + j * .3], [2.9, 3, .6 + j * .3], .07, 0xd8b030)
      for (const [s, c] of [[-1.6, 0x3f9a4a], [-.2, 0xc8382c], [1.2, 0x2f5f9a]]) { viga([s - .2, .5, -2.2], [s + .3, 1.3, 1], .1, c); caja(s, .55, -.6, .3, .7, .2, 0xd8a02c) }
      for (const s of [-8, -7.2]) for (const d of [-1.6, .2]) tubo(s, 1.2, d, .05, 2, s < -7.5 ? 0x2f5f9a : 0xd8a02c)
      for (const d of [-1.6, .2]) viga([-8, 2.2, d], [-7.2, 2.2, d], .06, 0xd8a02c)
    }
  })
  // Jardines con setos recortados, pérgolas blancas y plazoleta de bancos.
  enMundo(conjunto, -909, -246, ({ P, plantar }) => {
    plantar(10.6, 7, 8, 'bare'); plantar(-13, -6, 8.4, 'pine')
    for (const [s, d, h] of [[-17, 0, 7.6], [-20.4, -6, 8.2], [-15.6, -9, 7], [7, -6, 6.8]]) plantar(s, d, h, 'copa')
    return (g) => {
      const { caja, globo } = g
      parterre(g, P([[-919, -240.6], [-897, -237.8], [-895.4, -240.4], [-900, -241.8], [-906, -240.9], [-912, -242], [-918.4, -243.4]])); parterre(g, P([[-913, -249.4], [-899, -248], [-895.4, -251.8], [-913.6, -254.8]]))
      parterre(g, arco(4.6, 1.2, 2, 0, 2 * PI, 14).slice(0, -1), .55)
      for (const s of [3.7, 5.6]) { globo(s, 1.35, 1.2, .8, 0x4a6530, .7); caja(s, .7, 1.2, .14, .6, .14, 0x6a5038) }
      mastil(g, 4.6, 1.2, .1); suelo(g, arco(4.6, 1.2, 4.6, 0, 2 * PI, 16).slice(0, -1), .17, 0xc79a90)
      for (const [s, d, giro] of [[-9.6, 1, .1], [-7.4, -5, .1], [-15.6, -3.4, .1]]) {
        const q = (a, b) => [s + a * cos(giro) - b * sin(giro), d + a * sin(giro) + b * cos(giro)]
        for (const a of [-2, 2]) for (const b of [-1.4, 1.4]) { const [u, v] = q(a, b); caja(u, 1.4, v, .3, 2.7, .3, blanco, -giro) }
        for (const b of [-1.4, 1.4]) { const [u, v] = q(0, b); caja(u, 2.8, v, 4.6, .24, .26, blanco, -giro) }
        for (const a of [-2, 0, 2]) { const [u, v] = q(a, 0); caja(u, 2.94, v, .2, .16, 3.3, blanco, -giro) }
      }
      caja(-11.4, .9, 4, 1.2, 1.7, 1.1, 0x8d8578); caja(-11.4, 1.85, 4, 1.5, .25, 1.4, 0x7a7266)
    }
  })
  // Fuente redonda con gradas; la pila ya estaba a medias entre agua y pasto.
  enMundo(conjunto, -945, -250.4, ({ P, plantar }) => {
    for (const [x, z, h] of [[-941, -258, 7.6], [-937, -256.4, 6.6]]) plantar(...P([[x, z]])[0], h, 'copa')
    for (const [x, z] of [[-950.6, -259.6], [-956.4, -260.6]]) plantar(...P([[x, z]])[0], 6, 'bare')
    return (g) => {
      for (const [r, h] of [[6.2, .3], [5.2, .55]]) { suelo(g, arco(0, 0, r).slice(0, -1), h, 0xb9a9a0); muro(g, arco(0, 0, r), .1, h, .16, rojo) }
      const p = arco(0, 0, 4, 0, 2 * PI, 22); muro(g, p, .5, 1.2, .34, rojo); muro(g, p, 1.2, 1.27, .42, claro)
      tramos(p, (x, z, L, giro, a) => g.caja(a[0], .88, a[1], .1, .8, .4, claro, giro))
      suelo(g, p.slice(0, -1), .74, 0x6f9fb4); suelo(g, arco(0, 0, 3.7, PI * .1, PI * 1.15, 12), .8, pasto)
      for (const a of [0, .8, 1.6, 2.4]) { const c = cos(a * 1.96), n = sin(a * 1.96); g.viga([c * 6.4, .17, n * 6.4], [c * 12, .17, n * 8], .07, 0xd8c49a) }
      parterre(g, P([[-962, -262.8], [-946, -260], [-946, -257.6], [-960, -259.8]]), .45); mastil(g, 9, 6.6, .1)
    }
  })
  enMundo(conjunto, -963, -250, ({ P, plantar }) => {
    plantar(6, 2.4, 9, 'bare'); plantar(1.4, 1.8, 6.4, 'bare')
    return (g) => {
      parterre(g, P([[-953, -244.8], [-951.4, -246.8], [-956, -250.8], [-962, -251], [-968.6, -248.4], [-968.4, -246.6]]))
      parterre(g, arco(-4, -5, 2.6, 0, 2 * PI, 14).slice(0, -1))
      for (const s of [-5.3, -2.7]) g.caja(s, 1.15, -5, 2, 1.2, 1.7, 0x46602e, .2)
      for (const [s, d] of [[-10, -1.6], [-11.6, -5.4]]) parterre(g, [[s - 1.5, d - .7], [s + 1.5, d - .9], [s + 1.5, d + .7], [s - 1.5, d + .8]], .45)
      mastil(g, -10, -1.6, .1)
    }
  })
  // Isletas del cruce siguiente.
  enMundo(conjunto, -995, -254, ({ P, plantar }) => {
    plantar(-8.6, 3.6, 7, 'bare')
    return (g) => { parterre(g, arco(5, -6.4, 2.3, 0, 2 * PI, 14).slice(0, -1), .4); parterre(g, P([[-998, -257], [-996, -249.4], [-1011, -249.4]]), .45); mastil(g, -7, 3, .1) }
  })
}

// Pabellones, patios y arboleda del regimiento al norte de Sargento Flores.
function regimiento(conjunto) {
  const pab = (x, z, giro, ...a) => conjunto(x, z, giro, () => (g) => pabellon(g, ...a))
  pab(-928, -296, .14, 38, 13, 3.6, 0xd8cfb8, 0x49536e); pab(-935, -293, PI / 2 + .14, 20, 10, 3.6, 0xd8cfb8, 0x4f5a76); pab(-915, -290, PI / 2 + .14, 20, 10, 3.6, 0xd8cfb8, 0x4f5a76)
  arbolar(conjunto, [[-957, -284, 9, 'pine'], [-951, -282, 8], [-945, -281.6, 9, 'pine'], [-939, -280, 8.4], [-930, -279, 7.6], [-921, -277, 9, 'pine'], [-912, -276, 8], [-905, -275, 7.4], [-901, -283, 9, 'pine'], [-900, -292, 8.6], [-961, -293, 8.6], [-967, -286, 7.4], [-881, -271, 7.4, 'pine'], [-887, -274, 6.6]])
  // Coliseo cerrado: base de ladrillo con marcos ocres, alero y testero de calamina.
  conjunto(-1008.2, -287.9, .214, () => (g) => {
    const { caja, paño, viga, tubo, globo } = g, f = -8, b = -48, perfil = [[-17, 6.3], [-10.6, 10.2], [0, 12.2], [10.6, 10.2], [17, 6.3]]
    caja(0, 3.15, (f + b) / 2, 34, 6.3, f - b, 0xa8623e)
    for (let i = 0; i < 4; i++) {
      const [s0, y0] = perfil[i], [s1, y1] = perfil[i + 1]
      paño([s0, y0, f + .5], [s1, y1, f + .5], [s1, y1, b], [s0, y0, b], i < 2 ? 0xa9b2b6 : 0x7d8f9c)
      paño([s0, 6.2, f + .1], [s1, 6.2, f + .1], [s1, y1, f + .1], [s0, y0, f + .1], 0xb7bcc0)
      paño([s0, 6.2, b], [s1, 6.2, b], [s1, y1, b], [s0, y0, b], 0xb7bcc0)
    }
    for (let s = -16; s < 17; s += 1.6) { const k = abs(s) < 10.6 ? 12.2 - abs(s) * .189 : 10.2 - (abs(s) - 10.6) * .61; caja(s, (6.3 + k) / 2, f + .13, .05, k - 6.3, .04, 0x99a0a4) }
    for (const s of [-16.8, -8.4, 0, 8.4, 16.8]) caja(s, 3.15, f + .06, .5, 6.3, .2, 0xc48a34)
    for (const y of [4.9, 6.2]) caja(0, y, f + .07, 34, .26, .2, 0xc48a34)
    for (const s of [-12.6, -4.2, 4.2, 12.6]) { caja(s - 1.4, 5.55, f + .06, 2.8, .7, .1, 0x3a4248); caja(s, 1.7, f + .08, 7.6, 2.2, .1, abs(s) > 5 ? 0x5cab6c : 0xdfe3da); caja(s + 1.6, 1.9, f + .12, 2.6, 1, .1, 0xe6e8e2) }
    for (const s of [-6.4, 5]) { caja(s, 1.5, f + .16, 3, 2.9, .1, 0x2f2a28); caja(s, 1.5, f + .2, .1, 2.9, .1, 0x8a6a3a) }
    paño([-17, 3.5, f + 3], [17, 3.5, f + 3], [17, 4.3, f], [-17, 4.3, f], 0x8f9aa2)
    for (let s = -16; s <= 16; s += 8) tubo(s, 1.75, f + 2.8, .06, 3.5, 0xc48a34)
    caja(-2.4, 7.5, f + .2, 4.6, .9, .1, 0x2c3350)
    // Basquetbolista dorado sobre su pedestal y puesto de la entrada.
    caja(2, .55, .6, .9, 1.1, .9, 0x9a5a40); for (const k of lados) { viga([2 + k * .16, 1.1, .6], [2 + k * .12, 2, .6], .16, 0xc2a03c); viga([2 + k * .2, 2.7, .6], [2 + k * .42, 3.4, .6], .11, 0xc2a03c) }
    caja(2, 2.35, .6, .46, .75, .28, 0xc2a03c); globo(2, 3, .6, .17, 0xc2a03c); globo(2, 3.6, .6, .2, 0xb06a34)
    for (const k of lados) for (const j of lados) tubo(-4.6 + k * 1.6, 1.1, 1.6 + j, .03, 2.2, acero)
    paño([-6.6, 2.1, 2.9], [-2.6, 2.1, 2.9], [-2.8, 2.5, .3], [-6.4, 2.5, .3], 0xb8323c); caja(-4.6, .6, 1.5, 2.8, 1, 1.2, 0x8a4a40)
  }, { inscripciones: (escribir) => escribir('COLISEO CERRADO', 4.2, .5, 0xe8e6e0, (u, v) => [-2.4 + u, 7.5 + v, -7.72]) })
}

// Av. La Paz: pórtico, edificio de comando y jardín arbolado tras la verja.
const enVerja = (s, d) => [-777.1 - .1044 * s - .9945 * d, -395.13 - .9945 * s + .1044 * d]
const alNorte = (s, d) => [-788.17 - .1058 * s - .9944 * d, -500.41 - .9944 * s + .1058 * d]
function cuartelLaPaz(conjunto) {
  // Vista desde la avenida: s crece hacia el sur y d hacia el fondo.
  // El pórtico avanza de una pieza con el muro norte, que toca su primera torre.
  conjunto(...moverEntero(-786.6, -495.9, PI / 2, -4.5), () => (g) => {
    const { caja, tubo, viga } = g
    for (const k of lados) {
      garita(g, k * 4.5, 0, 2, 2.2, 6.4, k)
      for (const a of [-.75, 0, .75]) for (const b of [-.85, .85]) caja(k * 4.5 + a, 6.65, b, .45, .5, .45, a ? ocre : pardo)
      // Garita con su cañón.
      garita(g, k * 4.6, -2.4, 2.1, 1.8, 2.5, k + 7)
      caja(k * 4.6, 1.6, -3.33, .9, 1, .04, 0xc9c4b4); caja(k * 4.6, 2.55, -2.4, 2.3, .12, 2, 0x4a3a2c)
      for (const j of lados) { disco(g, k * 4.6 + j * .75, 3.3, -2.4, .62, PI / 2, 0x26231f); disco(g, k * 4.6 + j * .76, 3.3, -2.4, .3, PI / 2, crema) }
      viga([k * 4.6, 3.3, -1.7], [k * 4.6, 4.1, -4.4], .2, ocre); caja(k * 4.6, 3.4, -2.2, 1.3, .5, .8, pardo)
      caja(k * 3.2, 1.3, .2, .12, 2.6, 2, 0x26231f)
    }
    caja(0, 5.55, 0, 7.2, 1.5, .5, 0xc0502e); caja(0, 5.55, -.28, 7, 1.3, .03, 0xcc5a34)
    for (const k of lados) disco(g, k * 2.9, 5.55, -.32, .46, 0, 0x2a2422, 14)
    caja(0, .1, 16, 6.6, .06, 31, 0xa7a39a); for (const k of lados) { caja(k * 3.5, .4, 16, .3, .8, 30, 0xc9c0a8); for (let d = 3; d < 30; d += 4) { caja(k * 3.5, .75, d, .55, 1.5, .55, ocre); caja(k * 3.5, 1.55, d, .7, .1, .7, 0xd9cdb4) } }
    tubo(-1.4, .8, 4, .04, 1.4, 0xc0502e)
  }, { entero: true, inscripciones: (escribir) => { escribir('RA-1', 1.4, .5, 0x1f1a18, (u, v) => [-u, 5.85 + v, -.34]); escribir('ELIODORO CAMACHO', 4.6, .44, 0x1f1a18, (u, v) => [-u, 5.25 + v, -.34]) } })
  // Comando: dos plantas camufladas, almenas y torre sobre el acceso.
  conjunto(...moverEntero(-815.4, -497, 1.4), () => (g) => {
    const { caja, paño } = g, L = 58, W = 8.6, h = 6.4, e = -W / 2
    caja(0, h / 2, 0, L, h, W, ocre); camuflaje(g, [L / 2, e], [-L / 2, e], 0, h, 2)
    for (const k of lados) paño([-L / 2 - .3, h, k * (W / 2 + .4)], [L / 2 + .3, h, k * (W / 2 + .4)], [L / 2 - 4, h + 1.9, 0], [-L / 2 + 4, h + 1.9, 0], 0xb8443a)
    for (const k of lados) paño([k * (L / 2 + .3), h, -W / 2 - .4], [k * (L / 2 + .3), h, W / 2 + .4], [k * (L / 2 - 4), h + 1.9, 0], [k * (L / 2 - 4), h + 1.9, 0], 0xb8443a)
    for (const y of [1.7, 4.7]) for (let s = -26; s <= 26; s += 3.6) if (abs(s) > 5) { caja(s, y, e - .04, 1.3, 1.5, .08, 0xb9bcb4); caja(s, y, e - .07, 1.1, 1.3, .08, 0x3f4448) }
    for (const s of [-24, 0, 24]) {
      const a = s ? 5 : 8.4, b = s ? 7.6 : 8.4
      caja(s, b / 2, e - .6, a, b, 1.6, ocre); camuflaje(g, [s + a / 2, e - 1.4], [s - a / 2, e - 1.4], 0, b - 1.3, s + 5)
      caja(s, b - .5, e - .6, a + .3, 1, 1.9, 0xb9bcb2)
      for (let q = -a / 2 + .3; q < a / 2; q += .9) caja(s + q, b + .25, e - 1.35, .5, .5, .4, 0xb9bcb2)
    }
    caja(0, 1.5, e - 1.42, 2.4, 3, .1, 0x2a2624); caja(0, 3.3, e - 1.44, 2.8, .5, .1, 0xa03a30); caja(0, 5, e - 1.44, 2.2, 1.6, .1, 0x4a5058)
  }, { entero: true })
  const pab = (x, z, giro, ...a) => conjunto(x, z, giro, () => (g) => pabellon(g, ...a))
  pab(-807, -444, 1.47, 44, 5.4, 3.2, 0xcbb894, 0x6f3a36); pab(-838, -420, -.12, 56, 6, 3.2, 0xcbb894, 0x6f3a36); pab(...alNorte(31, 34), 1.465, 44, 8, 3.8, ocre, 0xb7a48c); pab(...alNorte(80, 26), 1.465, 30, 9, 3.6, 0xc9bfa6, 0xb4b2ac)
  // Suelo del jardín, senderos, fuente y busto.
  conjunto(...enVerja(58, 0), 0, () => (g) => {
    const X = enVerja(58, 0), q = (s, d) => { const [x, z] = enVerja(s, d); return [x - X[0], z - X[1]] }
    suelo(g, [q(27, .6), q(93, .6), q(93, 21), q(27, 22)], .12, 0xb3a68a)
    for (const [a, b, c, d] of [[34, 6, 58, 3], [58, 3, 86, 7], [36, 15, 60, 11], [60, 11, 88, 15], [46, 3, 48, 18], [70, 3, 72, 18]]) { const [x0, z0] = q(a, b), [x1, z1] = q(c, d); tramos([[x0, z0], [x1, z1]], (x, z, L, giro) => { g.caja(x, .15, z, L, .04, 1.7, 0xd2cabc, giro); g.caja(x, .2, z, L, .12, 1.95, 0xb0563c, giro); g.caja(x, .21, z, L, .13, 1.7, 0xd2cabc, giro) }) }
    const [a, b] = q(44, 15); muro(g, arco(a, b, 1.8), .1, .7, .25, 0xc9c0a8); g.caja(a, .9, b, .7, 1.6, .7, 0xd8d2c0)
    const [c, d] = q(77, 11); g.caja(c, 1, d, 1, 2, 1, 0x7d7c74); g.globo(c, 2.3, d, .3, 0x4a453c, .4)
  })
  const pinos = [[34, 3.2, 10], [39, -1.2, 9], [44, 6, 11], [50, 2.8, 12], [53, 8, 10], [59.6, -1, 10], [63, 5.6, 11], [68, 2.6, 12], [72, 9, 10], [79, 4, 9], [83.6, 3, 12.5], [88, 8, 9.6], [40, 11, 9], [58, 15, 10], [66, 16, 11], [30, 9, 10], [27, 16, 11], [81, 16, 10]]
  arbolar(conjunto, pinos.map(([s, d, h], i) => [...enVerja(s, d), h, i % 5 === 4 ? 'copa' : 'pine']))
  arbolar(conjunto, [[8.2, 10, 'pine'], [15, 6, 'bare'], [22.4, 7.4, 'pruned'], [29.6, 11, 'pine'], [38, 10, 'pine'], [46.4, 7, 'pruned'], [54, 11, 'pine'], [62, 6.4, 'bare'], [69, 10.5, 'pine'], [75, 8, 'pruned'], [83, 11.5, 'pine']].map(([s, h, f]) => [...enVerja(s, -1.8), h, f]))
  arbolar(conjunto, [[8, 9, 'pine'], [15, 6, 'bare'], [22, 7, 'pruned'], [30, 6, 'bare'], [38, 9.5, 'pine'], [48, 6, 'bare']].map(([s, h, f]) => [...alNorte(s, -1.8), h, f]))
  arbolar(conjunto, [[4, 3, 11], [10, 5, 9], [14, 2.6, 8], [22, 3, 8], [40, 4, 10], [46, 3, 9], [52, 5, 11], [58, 3, 10], [65, 6, 9], [74, 4, 11], [86, 5, 10], [98, 4, 11], [112, 6, 9], [126, 4, 10], [30, 24, 11], [18, 25, 10], [44, 25, 9]].map(([s, d, h], i) => [...alNorte(s, d), h, i % 3 ? 'copa' : 'pine']))
  conjunto(...alNorte(24, 9), 1.465, () => ({ caja, tubo, viga }) => { caja(0, .12, 0, 28, .1, 15, 0xa9705e); for (const k of lados) { tubo(k * 13, 1.6, 0, .09, 3.2, 0x8d9296); caja(k * 12.2, 3.2, 0, .08, 1.1, 1.8, 0xe6e4dc); viga([k * 13, 3.1, 0], [k * 12.2, 3.2, 0], .07, 0x8d9296) } })
}

// Mediana de la Av. La Paz, cortada frente a la Sotomayor y frente al pórtico.
function medianaLaPaz(conjunto) {
  for (const [a, b, plantas, luces] of [
    [[-758.5, -397], [-761, -425.5], [[5, 9, 'pine'], [21, 8.4, 'pine'], [26, 4, 'bare']], [13]],
    [[-761.3, -436], [-765, -487], [[5, 7, 'bare'], [11, 9.6, 'pine'], [16, 5, 'bare'], [25.6, 6, 'bare'], [31, 5.4, 'bare'], [39, 3, 'bare'], [44, 9, 'bare']], [19, 48]],
    [[-767, -505], [-769, -528], [[6, 5, 'bare'], [15.6, 12, 'pine']], [21]],
  ]) {
    const L = hypot(b[0] - a[0], b[1] - a[1])
    conjunto(...a, atan2(b[1] - a[1], b[0] - a[0]), (bloqueo, plantar) => {
      for (const [s, h, f] of plantas) plantar(s, 0, h, f)
      return (g) => {
        const p = [[0, -.55], [.5, -.95], [L - .5, -.95], [L, -.55], [L, .55], [L - .5, .95], [.5, .95], [0, .55]]
        muro(g, cerrar(p), 0, .6, .2, 0xb0685f); muro(g, cerrar(p), .6, .65, .26, 0xc99184); suelo(g, p, .54, pasto)
        for (const s of luces) mastil(g, s, 0, PI / 2, 9.4)
      }
    })
  }
  conjunto(-768.7, -531.6, PI / 2, () => (g) => { garita(g, 0, 0, 1.7, 1.7, 2.3, 4); g.caja(0, 2.36, 0, 1.9, .14, 1.9, 0x4a3a2c); g.caja(.2, 2.8, 0, 1.3, .7, .1, 0xc8b030); for (const s of [-.3, .7]) g.tubo(s, 1.4, 0, .04, 2.8, acero) })
}

// Frontón de adobe y ladrillo en la esquina poniente del regimiento, con su
// torreón almenado, y la pared lateral que baja hacia el norte.
function fronton(conjunto) {
  conjunto(-1044.2, -295.4, .137, () => (g) => {
    const { paño, caja, viga, tubo } = g, adobe = 0x9f8769, ladrillo = 0xa8643f
    const w = (y) => 6.7 - y * .07, f = (y) => -y * .05, b = -2.8
    const cara = (y0, y1, c) => { paño([-w(y0), y0, f(y0)], [w(y0), y0, f(y0)], [w(y1), y1, f(y1)], [-w(y1), y1, f(y1)], c); for (const k of lados) paño([k * w(y0), y0, k > 0 ? f(y0) : b], [k * w(y0), y0, k > 0 ? b : f(y0)], [k * w(y1), y1, k > 0 ? b : f(y1)], [k * w(y1), y1, k > 0 ? f(y1) : b], c); paño([w(y0), y0, b], [-w(y0), y0, b], [-w(y1), y1, b], [w(y1), y1, b], c) }
    cara(0, 6.2, 0x94805f); cara(6.2, 9.2, adobe); cara(9.2, 13, ladrillo); caja(0, 13.02, -1.7, 12, .16, 2.6, 0x8a7a68)
    for (let y = 1.2; y < 9; y += 1.05) for (let s = -5.6 + y % .8; s < 6; s += 1.9) caja(s, y, f(y) + .02, .9, .3, .1, y > 6 ? 0x8d7658 : 0x7d6a50)
    for (const s of [-5.2, 0, 4.6]) { tubo(s, 14, -1.6, .04, 2, 0x5a5550); if (s < 4) viga([s, 14.7, -1.6], [s + 5, 14.7, -1.6], .02, 0x6a655f) }
    caja(-5, 2.6, .5, 1, 5.2, 1, 0x9a8563)
    for (const [d0, d1, h] of [[-2.8, -9, 8.6], [-9, -18, 7], [-18, -30, 5.4]]) caja(-6.2, h / 2, (d0 + d1) / 2, .9, h, d0 - d1, adobe)
    // Torreón de la esquina.
    const T = [-8.4, 1.6], n = 10
    tubo(...[T[0], 1.3, T[1]], 1.25, 2.6, 0x9c8c7a); tubo(T[0], 3.05, T[1], 1.5, 1.1, 0x9c8c7a)
    for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; caja(T[0] + 1.35 * cos(a), 3.85, T[1] + 1.35 * sin(a), .5, .5, .4, i % 2 ? 0x2f8a7c : 0x9c8c7a, -a) }
    for (let i = 0; i < 26; i++) { const a = i * 2.4, y = .3 + i % 7 * .5, r = y > 2.4 ? 1.53 : 1.28, c = cos(a), e = sin(a), k = .3; paño([T[0] + r * c + e * k, y, T[1] + r * e - c * k], [T[0] + r * c + e * k * .3, y - .22, T[1] + r * e - c * k * .3], [T[0] + r * c - e * k, y + .04, T[1] + r * e + c * k], [T[0] + r * c, y + .3, T[1] + r * e], [0x2f8a7c, 0x35271f, 0x6d6a5c][i % 3]) }
  })
}

// Hastial naranja y calamina de la casa celeste de la Soria Galvarro.
function hastialSoria(conjunto) {
  conjunto(-788.5, 219.4, 1.9, () => ({ paño, caja }) => {
    // s crece hacia el sur y d hacia el fondo.
    const naranja = 0xcf8a45, chapa = 0xaab2b6, y = [[.2, 4.3], [6.4, 7.6], [9.6, 6]]
    for (let i = 0; i < 2; i++) { const [a, h] = y[i], [b, k] = y[i + 1]; paño([.12, 0, b], [.12, 0, a], [.12, h, a], [.12, k, b], naranja); paño([.4, h + .06, a - .3 * !i], [-9.4, h + .06, a - .3 * !i], [-9.4, k + .06, b], [.4, k + .06, b], chapa) }
    caja(-2.4, 2.8, 12.4, 5, 5.6, 5.4, naranja)
  })
}

// Mural de la esquina de Santa Cruz y Germán Busch.
function mural(conjunto) {
  conjunto(-559.82, -506.27, .1145, () => ({ paño }) => {
    const d = .035, P = (s, y, k = 0) => [s, y, d + k * .006], morado = 0x73478a, verde = 0x2f7d69, agua = 0x56a08c
    paño(P(107.4, .62), P(121.7, .62), P(121.7, 3.75), P(107.4, 3.75), morado)
    const mancha = (s, y, a, b, c, k = 1) => { const n = 8, q = (i) => { const t = i * 2 * PI / n, r = .82 + .3 * abs(sin(i * 5.3 + s)); return P(max(107.45, min(121.65, s + a * r * cos(t))), max(.66, min(3.7, y + b * r * sin(t))), k) }; for (let i = 1; i < n - 1; i += 2) paño(q(0), q(i), q(i + 1), q((i + 2) % n), c) }
    for (const [s, y, a, b] of [[108.6, .9, 1.4, .6], [110.8, 1, 1.5, .7], [113.4, .8, 1.8, .45], [116.2, .95, 1.7, .55], [119, .9, 1.9, .5], [121, 1.2, .9, .8], [109.4, 3.3, 1, .4], [111.8, 3.4, 1.2, .35], [116.4, 3.4, 1.6, .4], [119.6, 3.5, 1.4, .3]]) mancha(s, y, a, b, verde)
    for (const [s, y, a, b] of [[108.4, 1.7, .5, .7], [110.6, 2.2, .7, .5], [112.2, 1.7, .35, .8], [115.4, 1.9, .5, .7], [116.6, 2.7, .7, .35]]) mancha(s, y, a, b, agua, 2)
    mancha(119, 1.9, 2, .42, 0xd39a4c, 3); mancha(120.4, 2.7, .9, .3, 0x5a7fa0, 3); mancha(117.6, 2.5, .5, .3, 0xd9b27a, 3)
    for (const [s, y] of [[108.9, 3.1], [109.9, 2.7], [111.4, 3], [112.6, 3.3], [115.6, 3.2], [116.9, 3.3], [118.2, 3.4], [110.4, 1.5], [115.2, 1.4]]) { mancha(s, y, .17, .17, 0xe6e4dc, 4); mancha(s + .03, y, .07, .07, 0x2a2a2e, 5) }
  })
}

function plazuelaEsquinas(conjunto) {
  // Rotonda del IV Centenario: dos pares de columnas sobre una grada roja.
  conjunto(-417, -487.5, -.6, (bloqueo) => {
    bloqueo(0, 0, 6)
    return (g) => {
      const { caja, tubo, globo, viga } = g, acera = arco(0, 0, 7.6, 0, 2 * PI, 26), pie = arco(0, 0, 5.6, 0, 2 * PI, 24)
      suelo(g, acera.slice(0, -1), .16, 0xc8bfb0); muro(g, acera, 0, .2, .24, 0xc2ac5e); muro(g, pie, .1, .5, .26, rojo); suelo(g, pie.slice(0, -1), .42, pasto)
      for (let i = 0; i < 48; i++) { const a = i * PI / 24, b = a + PI / 24, c = (a + b) / 2, r = 5.5; viga([r * cos(a), .5, r * sin(a)], [r * cos(c), .95, r * sin(c)], .025, 0x4f9a5c); viga([r * cos(c), .95, r * sin(c)], [r * cos(b), .5, r * sin(b)], .025, 0x4f9a5c) }
      muro(g, arco(0, 0, 3.9, 0, 2 * PI, 20), .3, .8, .22, 0xc4877a)
      // Grada que baja hacia el noreste y el bloque del escudo en el otro extremo.
      for (const [s, l, h] of [[-3.2, 1.7, 2.5], [-1.5, 1.8, 2.1], [.2, 1.8, 1.7], [1.8, 1.6, 1.3], [3.3, 1.6, .95]]) { caja(s, h / 2, 0, l, h, 1.1, 0x9f4438); caja(s, h, 0, l + .1, .16, 1.24, blanco) }
      caja(-4.4, 1.4, 0, 1.4, 2.8, 1.5, blanco); caja(-4.4, 3.6, 0, 1.1, 1.7, 1.2, blanco); globo(-4.4, 4.9, 0, .62, 0x8f5a48, .6)
      for (const k of lados) disco(g, -4.4, 3.55, k * .63, .5, 0, 0x9a8a5a, 7)
      for (const [s, y0, y1] of [[-1.9, 2.2, 4.9], [-.4, 1.8, 4.9], [1.5, 1.4, 5.8], [3.3, 1.05, 5.8]]) { tubo(s, (y0 + y1) / 2, 0, .22, y1 - y0, blanco); caja(s, y0 + .1, 0, .62, .24, .62, rojo); caja(s, y1 - .06, 0, .56, .16, .56, blanco) }
      caja(-1.15, 5.2, 0, 3, .62, .7, 0xb0503f); caja(2.4, 6.1, 0, 3, .62, .7, 0xb0503f)
      for (const [s, d] of [[-3.4, 2.4], [3, 2.2], [-3, -2.4]]) globo(s, 1.1, d, .7, 0x5c7038, .8)
      for (const [s, d] of [[-4.6, 4.8], [6.4, -1.4], [.8, 6.4]]) { tubo(s, 2.6, d, .06, 5, 0xb09a5a); caja(s, 5.2, d, .5, .22, .3, 0x55585a) }
      tubo(-.6, 1.6, 6.9, .1, 3, 0xb3242c); tubo(-.6, 5.6, 6.9, .08, 5, blanco)
    }
  }, { inscripciones: (escribir) => { for (const k of lados) { escribir('IV CENTENARIO', 2.7, .38, 0x2a2422, (u, v) => [-1.15 + k * u, 5.2 + v, k * .37]); escribir('1606  2006', 2.6, .4, 0x2a2422, (u, v) => [2.4 + k * u, 6.1 + v, k * .37]) } } })
  // Isleta del globo sobre tres patas blancas.
  enMundo(conjunto, -404, -498, ({ P, bloqueo }) => {
    bloqueo(0, 0, 1.8)
    return (g) => {
      const isla = P([[-408, -502], [-401.6, -501], [-402.4, -494.4]]); suelo(g, isla, .17, 0xcdc6b8); muro(g, cerrar(isla), 0, .2, .2, 0xbdb6aa)
      suelo(g, arco(0, 0, 1.7).slice(0, -1), .5, blanco); muro(g, arco(0, 0, 1.7), .1, .5, .2, blanco)
      for (const a of [.5, 2.6, 4.7]) { g.viga([1.6 * cos(a), .4, 1.6 * sin(a)], [.34 * cos(a), 5, .34 * sin(a)], .34, 0xdfe6ea) }
      g.caja(0, 5.1, 0, .8, .4, .8, 0xdfe6ea); esfera(g, 0, 6.1, 0, .82, 0x3f4a4c); esfera(g, 0, 1.9, 0, .74, 0x5f6c74); g.caja(0, 4.2, .5, .7, .6, .06, 0x3a3230)
    }
  })
  // Gasolinera de la punta: dos marquesinas, caseta y surtidores.
  const marquesina = (g, s, d, a, b, h = 4.4) => {
    const { caja, tubo } = g
    caja(s, h + .5, d, a, 1, b, 0xe9ebec)
    for (const [y, c] of [[h + .86, 0x2c3f74], [h + .5, 0xbe3440], [h + .1, 0x2c3f74]]) caja(s, y, d, a + .06, .2, b + .06, c)
    for (const k of lados) { const x = s + k * (a / 2 - 1.6); for (let j = 0; j < 7; j++) caja(x, .3 + j * .62, d, .42, .62, .42, j % 2 || j > 3 ? 0xe9ebec : 0xbe3440); caja(x + .1, .75, d + 1.2 * k, .8, 1.5, .55, 0x3a4048); caja(x + .1, 1.4, d + 1.2 * k, .84, .5, .58, 0xe4e6e6) }
    caja(s, .12, d, a * .8, .18, 1.6, 0xd9d6ce)
  }
  enMundo(conjunto, -411.4, -524, ({ P }) => (g) => {
    const { caja, viga, tubo, paño } = g
    suelo(g, P([[-407.4, -517.4], [-411.9, -516.6], [-424, -538.6], [-403.2, -544.6]]), .16, 0xb3aea4)
    let n = 0
    tramos(P([[-402.6, -544.6], [-406.6, -517], [-412.2, -516], [-424.8, -538.8]]), (x, z, L, giro, [a, b], [c, e]) => { const m = max(1, round(L / .8)); for (let j = 0; j < m; j++) caja(a + (c - a) * (j + .5) / m, .2, b + (e - b) * (j + .5) / m, L / m, .22, .3, n++ % 2 ? 0xe9e7e0 : 0xbe3440, giro) })
    marquesina(g, 1.4, 3, 7.4, 5.6); marquesina(g, 1.6, -15.4, 9.6, 5.4, 4.2)
    // Caseta blanca de cantos inclinados con franjas quebradas.
    caja(-1.4, 1.8, -8.4, 9, 3.6, 4.6, 0xe6e8ea); caja(-1.4, 3.5, -8.4, 9.2, .6, 4.8, 0x2c3f74)
    for (const k of lados) for (const [y, c] of [[2, 0x2c3f74], [1.6, 0xbe3440]]) { viga([-5.6, y - .7, -8.4 + k * 2.34], [-2.6, y, -8.4 + k * 2.34], .12, c); viga([-2.6, y, -8.4 + k * 2.34], [2.8, y, -8.4 + k * 2.34], .12, c) }
    for (const s of [.6, 2]) caja(s, 1.2, -6.06, 1, 2.2, .06, 0x3a4a5c)
    // Rótulo en rombo y banderolas.
    paño([-1.6, 5.9, 5.9], [1.4, 5.05, 5.9], [4.4, 5.9, 5.9], [1.4, 6.75, 5.9], 0xb83440); paño([-1, 5.9, 5.94], [1.4, 5.24, 5.94], [3.8, 5.9, 5.94], [1.4, 6.56, 5.94], 0xe6e2dc)
    for (const [s, d, c] of [[-5.4, 1, 0xc02a34], [-6.6, -3, 0x2c3f8a], [5.4, -4, 0x2c3f8a], [6, -9, 0xc02a34]]) { tubo(s, 2.1, d, .04, 4.2, acero); paño([s, .6, d], [s + .6, .8, d], [s + .5, 3.6, d], [s, 4.3, d], c) }
    caja(4.7, 3.4, 3, .1, .7, 2.2, 0x2f4038)
  }, { inscripciones: (escribir) => { escribir('YPFB', 2.4, .66, 0xb83440, (u, v) => [1.4 + u, 5.9 + v, 5.98]); escribir('DIESEL', 1.8, .4, 0xe8e6e0, (u, v) => [4.78, 3.4 + v, 3 - u]) } })
  arbolar(conjunto, [[-419, -556, 11, 'pine'], [-424, -561, 10, 'pine']])
  // Parterre arbolado de la Av. Germán Busch, con la estatua en la punta.
  const E = [-449.42, -513.84], u = [-.4855, -.8742], w = [.8742, -.4855], lugar = (s, d) => [E[0] + u[0] * s + w[0] * d, E[1] + u[1] * s + w[1] * d]
  for (const [a, b] of [[-19, 6], [6, 34], [34, 62], [62, 94]]) {
    const m = (a + b) / 2, X = lugar(m, 18), q = (s, d) => { const [x, z] = lugar(s, d); return [x - X[0], z - X[1]] }
    conjunto(...X, 0, (bloqueo, plantar) => {
      const punta = a < 0
      for (const [s, d, h, f] of punta ? [[-1, 15, 13, 'pine'], [4, 20.6, 12, 'pine'], [-9, 21.4, 5, 'bare'], [-11, 13.6, 5, 'bare']] : [[a + 3, 14, 7, 'pruned'], [a + 8, 22, 7.4, 'pruned'], [a + 13, 14, 7, 'bare'], [a + 19, 22, 8, a < 10 ? 'pine' : 'pruned'], [a + 25, 14.6, 7, 'pruned']]) plantar(...q(s, d), h, f)
      return (g) => {
        const base = punta ? [q(-19, 17), q(-15, 13.6), q(b, 11.6), q(b, 24.6), q(-13, 23)] : [q(a, 11.6), q(b, 11.6), q(b, 24.6), q(a, 24.6)]
        suelo(g, base, .16, 0xb9a898); for (const d of [11.6, 24.6]) if (!punta) muro(g, [q(a, d), q(b, d)], 0, .2, .2, 0xbdb6aa); else muro(g, cerrar(base), 0, .2, .2, 0xbdb6aa)
        for (const c of punta ? [[q(-14, 15.8), q(-6, 15), q(-5, 19), q(-13, 20.4)], [q(-3, 13.4), q(5, 13), q(5, 17), q(-2, 17)], [q(-3, 19), q(5, 18.8), q(5, 23), q(-3, 23)]] : [[q(a + 1, 12.6), q(m - 1.4, 12.6), q(m - 1.4, 16.4), q(a + 1, 16.4)], [q(m + 1.4, 12.6), q(b - 1, 12.6), q(b - 1, 16.4), q(m + 1.4, 16.4)], [q(a + 1, 20), q(b - 1, 20), q(b - 1, 23.6), q(a + 1, 23.6)]]) parterre(g, c, .5)
        for (const [s, d] of punta ? [[-16, 17], [1, 18]] : [[m, 18.2], [a + 2, 18.2]]) globos(g, ...q(s, d))
        for (const s of [a + 6, a + 16]) if (!punta) banco(g, ...q(s, 17.6), atan2(u[1], u[0]))
        if (punta) {
          const [s, d] = q(-10, 18), { caja, viga, globo } = g
          caja(s, .9, d, 2.1, 1.8, 2.1, 0xd9d7d0, .5); caja(s, 2.5, d, 1.7, 1.5, 1.7, 0xd9d7d0, .5); caja(s + .7, 2, d + .5, .5, 2.6, 1.3, 0x7a5444, .5); caja(s, 3.35, d, 1.5, .2, 1.5, 0x5a5044, .5)
          for (const k of lados) { viga([s + k * .18, 3.4, d], [s + k * .14, 4.6, d], .22, 0x6b5f46); viga([s + k * .36, 5.5, d], [s + k * .44, 4.5, d + .16], .15, 0x6b5f46) }
          caja(s, 5.1, d, .66, 1.1, .36, 0x6b5f46); globo(s, 5.92, d, .2, 0x6b5f46, .25)
        }
      }
    })
  }
}

// Mediana de la Av. Gran Chaco y, en la punta, el caza camuflado sobre su base.
function plazuelaAvion(conjunto) {
  const eje = [[-751, -569], [-735, -594], [-719.5, -618.6], [-703.6, -645.4], [-687.8, -672.4]]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [eje[i], eje[i + 1]], L = hypot(b[0] - a[0], b[1] - a[1]) / 2, ancho = i ? 4.6 : 3.8
    conjunto((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, atan2(b[1] - a[1], b[0] - a[0]), () => (g) => {
      parterre(g, [[-L + 1.2, -ancho], [L - 1.2, -ancho], [L - 1.2, ancho], [-L + 1.2, ancho]], .4)
      for (let s = -L + 3; s < L - 2; s += 5) for (const d of [-2.8, 2.8]) g.globo(s + d * .3, .75, d, .7, 0x4a6530, .55)
      mastil(g, 0, 0, PI / 2, 8.4)
    })
  }
  conjunto(-754.6, -557.4, -.95, () => (g) => {
    const { caja, viga, globo, paño, tubo } = g, o = arco(0, 0, 7.4, 0, 2 * PI, 22, 4.6), verde = 0x4c6a48, tierra = 0x7a6248, cobre = 0x2f4634
    muro(g, o, 0, .5, .3, 0xcfc9bc); suelo(g, o.slice(0, -1), .44, 0xa58e6c)
    for (let i = 0; i < 22; i++) { const [a, b] = o[i], [c, e] = o[i + 1]; for (const y of [.6, 1]) viga([a, y, b], [c, y, e], .03, 0x4f8a5a) }
    for (const [s, d] of [[-5.6, 1.4], [-4, -2.6], [-2.4, 3.2], [2, 3.4], [4.6, -2], [5.6, 1], [0, -3.4]]) globo(s, .9, d, .7, 0x4a6530, .6)
    for (const s of [-1.6, 1.8]) caja(s, 1.2, 0, .8, 1.7, 1.8, 0xd8d2c4); caja(0, 1.95, 0, 4.6, .3, 1.9, 0xd8d2c4)
    // Fuselaje en tramos, con morro, cabina, alas, deriva y estabilizadores.
    const T = [[-6, .34, 3.3], [-4.4, .56, 3.15], [-2, .72, 3.05], [.4, .78, 3], [2.8, .7, 3], [4.6, .46, 3], [5.6, .2, 2.98]], n = 10
    const p = ([s, r, y], i) => { const a = i * 2 * PI / n; return [s, y + r * sin(a) * 1.05, r * cos(a)] }
    for (let k = 0; k + 1 < T.length; k++) for (let i = 0; i < n; i++) paño(p(T[k], i), p(T[k + 1], i), p(T[k + 1], i + 1), p(T[k], i + 1), i > 5 ? 0x9aa6a4 : [verde, tierra, verde, cobre, tierra][(i + k * 2) % 5])
    globo(1.9, 3.75, 0, .62, 0xaebfc4, .42); disco(g, 5.62, 2.98, 0, .22, PI / 2, 0x2c2c2a); disco(g, -6.02, 3.3, 0, .34, PI / 2, 0x2c2c2a)
    for (const k of lados) {
      for (const [y, c] of [[2.92, verde], [2.84, 0x9aa6a4]]) paño([2, y, k * .6], [-1.4, y, k * .6], [-1.6, y + .12, k * 5.6], [-.4, y + .12, k * 5.6], c)
      paño([.6, 2.94, k * 2], [-1.4, 2.94, k * 2], [-1.5, 3, k * 3.6], [.2, 3, k * 3.6], tierra)
      paño([-4.4, 3.5, k * .3], [-5.8, 3.5, k * .3], [-6, 3.56, k * 2.1], [-5.3, 3.56, k * 2.1], verde)
      caja(-.9, 3.05, k * 5.7, 2.2, .3, .3, 0x9aa6a4); disco(g, -2.6, 3.2, k * .74, .24, 0, 0xc8b030, 12); disco(g, -2.6, 3.2, k * .76, .12, 0, 0xb8323c, 12)
      paño([-4, 3.6, k * .05], [-5.9, 3.5, k * .05], [-6.3, 5.7, k * .05], [-5.5, 5.7, k * .05], verde)
      paño([-5.1, 4.5, k * .07], [-6.05, 4.5, k * .07], [-6.15, 5, k * .07], [-5.3, 5, k * .07], 0xc8a42c)
    }
    tubo(-9.6, 4, 1, .1, 8, 0xb3242c)
  })
}

// Facultad Técnica: arboleda de Potosí y mediana ajardinada de la calle.
function facultad(conjunto) {
  arbolar(conjunto, [[-254, -556, 9, 'pine'], [-252, -563, 10], [-249, -570, 9, 'pine'], [-262, -515, 9], [-264, -508, 10, 'pine'], [-258, -527, 9], [-259, -500, 10], [-262, -494, 9, 'pine'], [-257, -487, 9], [-246, -478, 8], [-240, -470, 7, 'pine']])
  const u = [.2184, -.9759]
  for (const a of [10, 40, 70, 100]) {
    const X = [-281.2 + u[0] * (a + 13), -462 + u[1] * (a + 13)]
    conjunto(...X, atan2(u[1], u[0]), () => (g) => { parterre(g, [[-13, -.9], [13, -.9], [13, .9], [-13, .9]], .45); mastil(g, 0, 0, PI / 2, 8.6) })
  }
}

// Postes, luminarias y árboles de vereda de las primeras cuadras. Cada fila sigue
// una acera: [extremo izquierdo], [extremo derecho], abscisa inicial y final de la
// foto, y sus piezas como [clase, abscisa, separación del muro, alto].
const veredas = [
  [[-936.78, -134.76], [-850.54, -130.22], 4.6, 81.9, [['bare', 42.5, 2.6, 5], ['bare', 59.6, 2.6, 5.4], ['poste', 9.6, 2.6]]],
  [[-848.19, -119.17], [-932.77, -124.25], 5, 74.6, [['bare', 15.4, 2.4, 8], ['bare', 41.5, 2.6, 6.4], ['bare', 47, 2.4, 7], ['bare', 61.4, 2.6, 5.6], ['poste', 10.2, 2.6], ['poste', 52.6, 2.6]]],
  [[-861.95, -219.34], [-970.84, -233.83], .9, 102.8, [['pine', 4, 2, 2.6], ['pruned', 15, 2.6, 4.6], ['luz', 21.4, 3], ['luz', 63, 3], ['luz', 95.8, 3], ['poste', 51.4, 2.8], ['poste', 55.2, 2.8], ['poste', 98, 2.8]]],
  [[-877.47, 29.26], [-826.09, 17.53], 6.3, 52.7, [['poste', 36, 1.8], ['poste', 46.6, 1.8]]],
  [[-772.38, 266.58], [-789.33, 216.94], 0, 52.4, [['poste', 16.8, 1.8], ['poste', 44, 1.8]]],
  [[-789.33, 216.94], [-810.47, 173.27], .5, 48.8, [['luz', 19.6, 2], ['poste', 40, 1.8]]],
  [[-853.47, 271.66], [-795.96, 267.34], 3.6, 57.7, [['poste', 6.4, 1.6], ['poste', 51, 1.6]]],
  [[-437.23, -494.74], [-449.42, -513.84], 0, 22.7, [['pruned', 6.4, 2.8, 7], ['pruned', 12.4, 2.8, 7.2], ['luz', 1.2, 2.8]]],
  [[-449.42, -513.84], [-502.19, -608.85], 0, 108.7, [['pruned', 8, 2.8, 5.8], ['pruned', 14.6, 2.8, 6], ['pruned', 22.4, 2.8, 6.4], ['poste', 18.8, 2.8], ['poste', 29.2, 2.8], ['pruned', 48, 2.8, 6]]],
  [[-375.89, -605.58], [-397.58, -485.99], 0, 121.5, [['bare', 41, 3, 8], ['bare', 51.6, 3, 8.4], ['copa', 75, 3, 9], ['bare', 87, 3, 8], ['bare', 98.4, 3, 6.6], ['poste', 97.2, 3], ['poste', 55.4, 3], ['luz', 119, 3]]],
  [[-407.64, -517.27], [-391.45, -608.34], 0, 92.5, [['bare', 37.4, 3, 8], ['bare', 43.6, 3, 8], ['bare', 47.8, 3, 8.4], ['poste', 40.8, 3]]],
  [[-559.82, -506.27], [-438.73, -492.34], 0, 121.9, [['pruned', 52.4, 2.6, 5.4], ['pruned', 59, 2.6, 5.4], ['pruned', 65.4, 2.6, 6], ['pruned', 70.6, 2.6, 5.6], ['pruned', 77.6, 2.6, 5.4], ['pruned', 85.8, 2.6, 5.4], ['pruned', 109.4, 2.6, 5.4]]],
  [[-944.33, -124.39], [-1050.91, -124.82], 0, 106.6, [['bare', 32, 2.6, 6], ['poste', 2, 2.6], ['bare', 44, 2.6, 5.4], ['bare', 58, 2.6, 5.4]]],
]
function vereda(conjunto) {
  for (const [a, b, s0, s1, piezas] of veredas) {
    const L = hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], k = L / (s1 - s0)
    for (const [clase, s, d, h] of piezas) {
      const q = (s - s0) * k, x = a[0] + u[0] * q + n[0] * d, z = a[1] + u[1] * q + n[1] * d
      conjunto(x, z, atan2(u[1], u[0]), (bloqueo, plantar) => {
        if (clase !== 'poste' && clase !== 'luz') { plantar(0, 0, h, clase); return () => {} }
        bloqueo(0, 0, .2)
        return ({ caja, tubo, viga }) => {
          if (clase === 'poste') { tubo(0, 4, 0, .13, 8, 0xa9a59c); for (const y of [7.1, 7.6]) caja(0, y, 0, 1.5, .1, .1, 0x7a6a58); caja(.3, 6.6, 0, .3, .5, .3, 0x6d7072) }
          else { tubo(0, 2, 0, .1, 4, 0xb3242c); tubo(0, 6, 0, .07, 4.2, 0xb3242c); viga([0, 8, 0], [0, 8.9, 1.2], .07, 0xb3242c); caja(0, 8.95, 1.7, .3, .14, .9, 0xd9dad6) }
        }
      })
    }
  }
}

export function recintosNoreste(conjunto) {
  for (const f of [parqueFlores, regimiento, fronton, cuartelLaPaz, medianaLaPaz, hastialSoria, mural, plazuelaEsquinas, plazuelaAvion, facultad, vereda]) f(conjunto)
}

// Coches parados del límite: extensión 30000 en adelante.
export function aparcadosRecintos(aparcado) {
  let n = 30000
  for (const [x, z, giro, tipo, color] of [
    [-893, -129.79, -1.625, 'hatch', 0xb9bcbe], [-934, -236.2, .13, 'sedan', 0xe4e4e0], [-921, -262.6, .14, 'jeep', 0xc9ccd0], [-928, -263.8, .14, 'hatch', 0x8e2f34], [-938, -265.2, .14, 'jeep', 0xb4b8bc],
    [-398.6, -536, 1.39, 'jeep', 0x3a4048], [-394.4, -561, 1.39, 'wagon', 0xe4e4e0], [-390.4, -583, 1.39, 'hatch', 0xb9bcbe], [-446.6, -520, 1.06, 'sedan', 0xe4e4e0], [-457.6, -539, 1.06, 'hatch', 0xb0b43a],
    [-277.4, -478, 1.35, 'jeep', 0xa12c30], [-273.6, -494, 1.35, 'hatch', 0xdcdcd8],
  ]) aparcado(x, z, giro, tipo, color, color, n++)
}
