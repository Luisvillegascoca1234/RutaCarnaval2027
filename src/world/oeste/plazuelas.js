// Plazuela y canchas de la zona oeste, leídas en la imagen de satélite de 2026.
// Las piezas siguen el terreno: y se mide desde el suelo de cada punto.
import { jardineraPanamericana } from './jardineraPanamericana'

const { sin, cos, PI, hypot, atan2, max, round } = Math
const cal = 0xdcd5c6, hormigon = 0xb6afa2

// Útiles con el origen en (X, Z) y coordenadas de mapa.
const situar = (X, Z, { paño, caja, tubo, verde }) => {
  const p = ([x, z], y) => [x - X, y, z - Z]
  const suelo = (a, b, c, d, col, y = .15, n = 4) => {
    // La malla del suelo se parte para no despegarse de la cuesta.
    const en = (s, t) => [0, 1].map((k) => (a[k] * (1 - s) + b[k] * s) * (1 - t) + (d[k] * (1 - s) + c[k] * s) * t)
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) paño(p(en(i / n, j / n), y), p(en(i / n, (j + 1) / n), y), p(en((i + 1) / n, (j + 1) / n), y), p(en((i + 1) / n, j / n), y), col)
  }
  const murete = (a, b, alto, grueso, col, base = 0) => {
    const l = hypot(b[0] - a[0], b[1] - a[1]), n = max(1, round(l / 2.5)), giro = -atan2(b[1] - a[1], b[0] - a[0])
    for (let k = 0; k < n; k++) { const f = (k + .5) / n; caja(a[0] + (b[0] - a[0]) * f - X, base + alto / 2, a[1] + (b[1] - a[1]) * f - Z, l / n + .04, alto, grueso, col, giro) }
  }
  const disco = ([x, z], r, y, col, desde = 0, hasta = 2 * PI, n = 14) => {
    for (let k = 0; k < n; k++) { const q = (i) => { const t = desde + (hasta - desde) * i / n; return [x + r * cos(t), z + r * sin(t)] }; paño(p([x, z], y), p(q(k + 1), y), p(q(k), y), p([x, z], y), col) }
  }
  const aro = ([x, z], r, alto, col, desde = 0, hasta = 2 * PI, n = 12) => {
    for (let k = 0; k < n; k++) { const q = (i) => { const t = desde + (hasta - desde) * i / n; return [x + r * cos(t), z + r * sin(t)] }; murete(q(k), q(k + 1), alto, .22, col) }
  }
  return { suelo, murete, disco, aro, mata: ([x, z], r, y, seco) => seco ? verde.mata(x - X, .13, z - Z, r * 1.3, { paja: true }) : verde.vaso(x - X, y - r * .7, z - Z, r * 1.6, { ancho: r * 1.9 }), lecho: (pts, y, op) => verde.parche(pts.map((q) => p(q, y)), op), ronda: ([x, z], r, y, op, n = 14) => verde.parche(Array.from({ length: n }, (_, k) => p([x + r * cos(k * 2 * PI / n), z + r * sin(k * 2 * PI / n)], y)), op), poste: ([x, z], y, r, h, col) => tubo(x - X, y, z - Z, r, h, col) }
}

// Plazuela de Baptista: muretes claros, jardineras y juegos entre dos calles.
function plazuelaBaptista(conjunto) {
  const X = -1688, Z = 1421
  conjunto(X, Z, 0, (obstaculo, plantar) => {
    plantar(-1683.5 - X, 1426 - Z, 5.5, 'pine'); plantar(-1691.3 - X, 1422.4 - Z, 4, 'copa'); plantar(-1699 - X, 1431.6 - Z, 3, 'copa')
    return (lienzo) => {
      const { suelo, murete, disco, aro, mata, poste, lecho, ronda } = situar(X, Z, lienzo)
      // La cuña del norte es monte bajo; el pavimento empieza tras el muro.
      lecho([[-1678.6, 1405.8], [-1686, 1407.4], [-1690, 1412.2], [-1677.8, 1412.6]], .16, { desgaste: .74, seco: .9, maleza: .1, secano: true })
      for (const [x, z, r] of [[-1681, 1408, .6], [-1684, 1409.6, .75], [-1686.6, 1411.2, .55], [-1680, 1410.8, .8], [-1682.5, 1411.6, .45], [-1678.9, 1407.4, .5]]) mata([x, z], r, .35 + r * .3, x < -1682)
      for (const [a, b, h] of [[[-1690.1, 1412.4], [-1677.6, 1412.7], .9], [[-1677.6, 1412.7], [-1674.8, 1430.6], 1.1], [[-1690.1, 1412.4], [-1703.1, 1428.2], .55], [[-1703.1, 1428.2], [-1703.2, 1430.8], .55], [[-1703.2, 1430.8], [-1701.4, 1433.3], .55], [[-1689.9, 1416.4], [-1687.9, 1422.6], .5], [[-1687.7, 1415.6], [-1685.6, 1423], .5], [[-1684.6, 1419.7], [-1683.5, 1422.4], .45], [[-1683.6, 1423.2], [-1679, 1423.2], .45], [[-1678.6, 1422.2], [-1676.7, 1421.6], .45]]) murete(a, b, h, .24, cal)
      murete([-1699.2, 1432.8], [-1675.2, 1430.6], .4, .3, cal)
      // Jardinera de tierra roja, jardinera redonda y la de seis lados.
      suelo([-1687.2, 1414.6], [-1683.4, 1414.7], [-1683.6, 1415.1], [-1687, 1417.2], 0x7d4a38, .2, 2)
      aro([-1680.9, 1418.5], 1.75, .6, hormigon); ronda([-1680.9, 1418.5], 1.68, .51, { desgaste: .6, seco: .7 }); mata([-1680.7, 1418.7], .8, 1.05); mata([-1681.7, 1417.8], .5, .84)
      aro([-1687.7, 1426.2], 1.9, .5, cal, 0, 2 * PI, 6); ronda([-1687.7, 1426.2], 1.76, .43, { desgaste: .6, seco: .75 }, 6); mata([-1688, 1425.9], .95, 1.08); mata([-1686.9, 1426.9], .6, .84)
      // Banco en media luna con el juego en medio.
      aro([-1692.2, 1429.6], 2.1, .45, hormigon, -.1, PI + .1, 9); disco([-1692.2, 1429.6], 1.95, .17, 0xc7b083, 0, PI)
      poste([-1692.2, 1430], .9, .05, 1.8, 0xb4483a); murete([-1693.2, 1430], [-1691.2, 1430], .08, .1, 0xd2a233, 1.75)
      for (const [x, z] of [[-1680.4, 1427.5], [-1677, 1427.2]]) { murete([x - .75, z - .7], [x + .75, z - .7], .42, .3, cal); murete([x - .75, z + .7], [x + .75, z + .7], .42, .3, cal); murete([x - .45, z], [x + .45, z], .7, .6, hormigon) }
      // Juntas del pavimento.
      for (const z of [1424.8, 1428.4]) murete([-1699 + (1428.4 - z), z], [-1676, z], .02, .05, 0x8f887c, .13)
    }
  })
}

// Cancha techada bajo la Panamericana: en 2015 estaba descubierta.
function naveTechada(conjunto, altitude) {
  const X = -1340.6, Z = 1586.7, giro = atan2(22.98, 10.5), B = 9.4, L = 13.6
  conjunto(X, Z, giro, () => ({ paño, caja }) => {
    const T = (s, d) => altitude(X + s * cos(giro) - d * sin(giro), Z + s * sin(giro) + d * cos(giro))
    const piso = T(0, 0) + 1.2, H = piso + 5.4, C = H + 2.7, chapa = 0xc77b3c, luz = 0xe0d2bd
    for (const [s, d, S, D] of [[-L, -B, L, -B], [L, -B, L, B], [L, B, -L, B], [-L, B, -L, -B]]) {
      const n = s === S ? 4 : 6
      for (let k = 0; k < n; k++) {
        const e = (f) => [s + (S - s) * f, d + (D - d) * f], a = e(k / n), b = e((k + 1) / n), lo = [T(...a) - .6, T(...b) - .6], alza = Math.max(piso + 2, lo[0] + 1.4, lo[1] + 1.4)
        paño([a[0], lo[0], a[1]], [b[0], lo[1], b[1]], [b[0], alza, b[1]], [a[0], alza, a[1]], 0xa99a88)
        if (alza < H) paño([a[0], alza, a[1]], [b[0], alza, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 0x7f8884)
        caja(a[0], (lo[0] + H) / 2, a[1], .3, H - lo[0], .3, 0x5f7f66)
      }
    }
    // Dos aguas a lo largo, con cuatro lucernarios por faldón.
    const f = (s, q) => [s, H - .15 + (C - H + .15) * (1 - Math.abs(q)), q * (B + .7)]
    for (const q of [-1, 1]) for (let k = 0; k < 13; k++) {
      const s = -L - .5 + (2 * L + 1) * k / 13, S = -L - .5 + (2 * L + 1) * (k + 1) / 13, c = q < 0 ? 0xd39a68 : chapa
      const m = k % 3 === 2 && k < 12 ? luz : c
      paño(f(s, q), f(S, q), f(S, q * .8), f(s, q * .8), c); paño(f(s, q * .8), f(S, q * .8), f(S, q * .3), f(s, q * .3), m === luz ? c : c); paño(f(s, q * .3), f(S, q * .3), f(S, 0), f(s, 0), c)
      if (m === luz) { const g = (u, w) => { const v = f(u, w); return [v[0], v[1] + .04, v[2]] }; paño(g(s + .6, q * .75), g(S - .6, q * .75), g(S - .6, q * .25), g(s + .6, q * .25), luz) }
    }
    for (const s of [-L, L]) paño([s, H, -B], [s, H, B], [s, C - .1, 0], [s, C - .1, 0], 0xb0713d)
  }, { cotaAbsoluta: true })
}

// Patio de deportes del colegio de la Sucre: piso violeta y áreas amarillas.
function patioColegio(conjunto) {
  const A = [-1255.78, 1298.32], u = [.9528, .3037], v = [-.3013, .9535], L = 27.1, B = 16.95, X = -1245, Z = 1310
  const en = (s, t) => [A[0] + u[0] * s + v[0] * t, A[1] + u[1] * s + v[1] * t]
  conjunto(X, Z, 0, () => (lienzo) => {
    const { suelo, murete, disco, poste } = situar(X, Z, lienzo), crema = 0xd8d2a2, blanco = 0xeeeae0, g = atan2(u[1], u[0])
    const raya = (s, t, S, T) => murete(en(s, t), en(S, T), .02, .09, blanco, .165)
    suelo(en(.7, .6), en(L - .7, .6), en(L - .7, B - .6), en(.7, B - .6), 0x8c88b4, .14, 5)
    disco(en(.8, B / 2), 6.6, .155, crema, g - PI / 2, g + PI / 2); disco(en(L - .8, B / 2), 6.6, .155, crema, g + PI / 2, g + PI * 1.5)
    for (const r of [[.8, .7, L - .8, .7], [.8, B - .7, L - .8, B - .7], [.8, .7, .8, B - .7], [L - .8, .7, L - .8, B - .7], [L / 2, .7, L / 2, B - .7]]) raya(...r)
    for (const [s, q] of [[.4, 1], [L - .4, -1]]) {
      // Arco de fútbol sala y tablero en la misma pieza.
      for (const t of [B / 2 - 1.5, B / 2 + 1.5]) poste(en(s, t), 1.05, .05, 2.1, blanco)
      murete(en(s, B / 2 - 1.5), en(s, B / 2 + 1.5), .1, .1, blanco, 2.05); poste(en(s, B / 2), 1.9, .07, 3.8, 0x5d6b78)
      murete(en(s + q * .5, B / 2 - .9), en(s + q * .5, B / 2 + .9), 1.05, .05, blanco, 2.85); murete(en(s + q * .55, B / 2 - .22), en(s + q * .98, B / 2 - .22), .05, .05, 0xc4522e, 3.05); murete(en(s + q * .55, B / 2 + .22), en(s + q * .98, B / 2 + .22), .05, .05, 0xc4522e, 3.05)
    }
  })
}

// Muro azul que separa la Panamericana del camino de tierra bajo la roca, con
// la máscara de diablo en mosaico de su punta norte. Los lemas no se copian.
function muroPanamericana(conjunto, altitude) {
  const X = -1756, Z = 1370, P = [[-1750.5, 1349], [-1757, 1378], [-1761, 1390]], azul = 0x2f66a0, crudo = 0xa39a8c
  const tramos = P.slice(1).map(([x, z], k) => { const [a, b] = P[k], L = hypot(x - a, z - b); return { a, b, L, u: (x - a) / L, v: (z - b) / L } })
  // s metros desde la punta norte; e, hacia la calzada.
  const en = (s, e = 0) => { const t = s > tramos[0].L ? tramos[1] : tramos[0], q = t === tramos[0] ? s : s - tramos[0].L; return [t.a + t.u * q + t.v * e, t.b + t.v * q - t.u * e] }
  const L = tramos[0].L + tramos[1].L
  conjunto(X, Z, 0, () => ({ paño, tubo, verde }) => {
    const S = (s) => altitude(...en(s)), p = (s, y, e) => { const [x, z] = en(s, e); return [x - X, S(s) + y, z - Z] }
    const cara = (s, y, S1, Y, c, e = .16) => { for (let k = 0, n = max(1, round((S1 - s) / 2.4)); k < n; k++) { const a = s + (S1 - s) * k / n, b = s + (S1 - s) * (k + 1) / n; paño(p(a, y, e), p(b, y, e), p(b, Y, e), p(a, Y, e), c) } }
    cara(0, -.6, 1.2, 2.2, crudo, .15); cara(1.2, .55, 7.4, 2.2, 0xdcdad3, .15); cara(1.2, -.6, 7.4, .55, azul, .15); cara(7.4, -.6, 11.4, 2.2, crudo, .15); cara(11.4, -.6, L, 2.2, azul, .15)
    for (let k = 0; k < 12; k++) { const a = L * k / 12, b = L * (k + 1) / 12; paño(p(a, 2.2, .15), p(b, 2.2, .15), p(b, 2.2, -.15), p(a, 2.2, -.15), 0xb5ad9f); paño(p(b, -.6, -.15), p(a, -.6, -.15), p(a, 2.2, -.15), p(b, 2.2, -.15), crudo) }
    paño(p(0, -.6, -.15), p(0, -.6, .15), p(0, 2.2, .15), p(0, 2.2, -.15), crudo)
    for (const [a, b, c] of [[13, 15.5, 0x3a74ad], [19, 24, 0x29598e], [27, 27.4, 0xd9dad6], [31, 38, 0x3b76ae]]) cara(a, .1, b, 2, c, .165)
    // Máscara: cuernos, orejas, ojos, nariz y colmillos.
    const C = 9.4, forma = (q, c, e) => paño(...q.map(([s, y]) => p(C - s, y, e)), c), par = (q, c, e = .18) => { forma(q, c, e); forma([q[1], q[0], q[3], q[2]].map(([s, y]) => [-s, y]), c, e) }
    const ojo = (s, y, r, c, e) => { for (let k = 0; k < 10; k++) { const a = k * PI / 5, b = (k + 1) * PI / 5; forma([[s, y], [s, y], [s + r * cos(b), y + r * sin(b)], [s + r * cos(a), y + r * sin(a)]], c, e) } }
    par([[1.35, .5], [.35, .5], [.3, 1.35], [1.5, 1.55]], 0xb23a3a); par([[1.7, .35], [1.2, .3], [1.1, 1], [1.75, 1]], 0x3f8a57); par([[1.5, 1.45], [1.15, 1.4], [1.35, 2.1], [1.75, 2.15]], 0x41689c); par([[.75, 1.4], [.4, 1.4], [.5, 2.05], [.55, 2.05]], 0x4d9a4f)
    forma([[.3, 1.35], [-.3, 1.35], [-.12, 2.15], [.12, 2.15]], 0xc23b35, .18); forma([[.65, .55], [-.65, .55], [-.22, 1.35], [.22, 1.35]], 0xc9b13d, .19)
    for (const s of [-.78, .78]) { ojo(s, 1.1, .46, 0xe4e2da, .2); ojo(s * .92, 1.1, .16, 0x2f3b52, .21) }
    par([[.85, .28], [.1, .28], [.1, .55], [1, .55]], 0x7d2c2f); for (const s of [-.6, -.2, .2, .6]) forma([[s + .1, .5], [s - .1, .5], [s, .2], [s, .2]].reverse(), 0xe9e6db, .2)
    // Relleno de tierra entre el muro y el pie de la roca, con su frente de peña.
    const pie = [[-1758.2, 1347], [-1763.4, 1374.9], [-1767.9, 1385.6], [-1768.1, 1394]], alza = (s) => 1.9 * Math.min(1, (L - s) / 14)
    const fondo = (s) => { const z = 1347 + 47 * s / L, k = z < pie[1][1] ? 0 : z < pie[2][1] ? 1 : 2, f = (z - pie[k][1]) / (pie[k + 1][1] - pie[k][1]); return [pie[k][0] + (pie[k + 1][0] - pie[k][0]) * f, z] }
    const entre = (s, f) => { const [a, b] = en(s, -.15), [x, z] = fondo(s), X1 = a + (x - a) * f, Z1 = b + (z - b) * f; return [X1 - X, (S(s) + alza(s)) * (1 - f) + (altitude(x, z) + .22) * f + .25 * sin(PI * f), Z1 - Z] }
    for (let k = 0; k < 14; k++) for (let j = 0; j < 3; j++) { const a = L * k / 14, b = L * (k + 1) / 14; paño(entre(a, j / 3), entre(b, j / 3), entre(b, (j + 1) / 3), entre(a, (j + 1) / 3), 0x9f8865) }
    // El frente comparte vértices entre planos: tres hiladas de peña en pendiente.
    const n = 8, pena = Array.from({ length: n + 1 }, (_, j) => { const [x, y, z] = entre(0, j / n), b = altitude(x + X, z + Z - 1.4) - .5; return [0, .35, .7, 1].map((h, i) => [x + (i && i < 3 ? .35 * sin(j * 2.3 + i * 4) : 0), b + (y - b) * h, z - 1.5 * (1 - h) - (i && i < 3 ? .35 + .3 * sin(j * 3.7 + i * 2) : 0)]) })
    for (let j = 0; j < n; j++) for (let i = 0; i < 3; i++) paño(pena[j + 1][i], pena[j][i], pena[j][i + 1], pena[j + 1][i + 1], [0x96785c, 0x7d624b, 0xad8e6d, 0x8c7360][(j * 2 + i * 3) % 4])
    const [ba, , , ta] = pena[0], pt = [ta[0], ba[1], ta[2]]
    for (const i of [0, 1, 2]) { paño(pena[0][i], pena[0][i + 1], pt, pt, 0x7d624b); paño(pena[0][i + 1], pena[0][i], pt, pt, 0x7d624b) }
    for (const [s, f, r] of [[3, .35, .5], [6, .7, .7], [11, .3, .45], [16, .6, .6], [21, .25, .5], [.8, .6, .55]]) { const [x, y, z] = entre(s, f); round(s) % 2 ? verde.mata(x, y, z, r * 1.2, { paja: true }) : verde.vaso(x, y - .02, z, r * 1.7, { especie: 'tola', ralo: .2 }) }
    // Pilares de una obra parada, con sus esperas, al borde del barranco.
    for (const [x, z] of [[-1747.6, 1383], [-1748.9, 1389.5], [-1750.8, 1396]]) { const y = altitude(x, z); tubo(x - X, y + 1.2, z - Z, .17, 2.6, 0xaaa59a); for (const [e, f] of [[-.09, -.09], [.09, -.09], [.09, .09], [-.09, .09]]) tubo(x - X + e, y + 3.1, z - Z + f, .014, 1.3, 0x7a4736) }
  }, { cotaAbsoluta: true })
}

// Rendijas entre una manzana del paseo y la del borde, tapadas por la casa de la
// esquina: la de Washington con la Panorámica y la de Presidente Montes.
function rendijas(conjunto) {
  for (const [x, z, r] of [[-980.05, 653.3, 1.2], [-1221.1, 1673.7, 1.3]]) conjunto(x, z, 0, (obstaculo) => { obstaculo(0, 0, r); return () => {} })
}

export function plazuelasOeste(conjunto, altitude) {
  rendijas(conjunto)
  muroPanamericana(conjunto, altitude)
  jardineraPanamericana(conjunto)
  plazuelaBaptista(conjunto)
  naveTechada(conjunto, altitude)
  patioColegio(conjunto)
}
