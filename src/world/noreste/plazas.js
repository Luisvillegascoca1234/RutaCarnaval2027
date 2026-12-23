// Plazas del Barrio Jardín y de la Av. Héroes del Chaco, tal como se ven en las
// panorámicas de 2015: la cancha techada, la de básquet, la plazuela de la fuente,
// el parque longitudinal, el triángulo de juegos y la pasarela sobre la vía.
import { mezclaDe } from '../jardineria'
import { moverEntero } from '../moverEntero'

const { sin, cos, PI, hypot, atan2 } = Math
const lados = [-1, 1]
const rojo = 0xb5403a, azul = 0x2b5f9f, naranja = 0xd2603a, ladrillo = 0xb8625a, claro = 0xe6dccb, hierro = 0x3f4447

// Punto del mundo a coordenadas de un conjunto sin giro nacido en (X, Z).
const local = (X, Z) => (x, z) => [x - X, z - Z]

function lampara({ tubo, globo }, s, d, color = 0x33393b) {
  tubo(s, .3, d, .11, .5, color); tubo(s, 2, d, .05, 3.6, color); globo(s, 3.98, d, .24, 0xeeece2, .2)
}
function banca({ caja }, s, d, giro) {
  const c = cos(giro), n = sin(giro)
  for (const [q, y, h] of [[0, .46, .06], [-.22, .72, .3]]) caja(s - q * n, y, d + q * c, 1.7, h, y > .6 ? .06 : .42, 0x8a5a3a, -giro)
  for (const k of lados) caja(s + k * .7 * c, .24, d + k * .7 * n, .08, .42, .4, hierro, -giro)
}
// Bordillo rojo y blanco a tramos alternos sobre una poligonal.
function cordon({ caja }, pts, h, paso = 1.6, grosor = .22, base = .13) {
  let k = 0
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b), n = Math.max(1, Math.round(L / paso)), giro = atan2(-(e - b), c - a)
    for (let j = 0; j < n; j++) caja(a + (c - a) * (j + .5) / n, base + h / 2, b + (e - b) * (j + .5) / n, L / n, h, grosor, k++ % 2 ? claro : ladrillo, giro)
  }
}
const arco = (x, z, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => [x + r * cos(a + (b - a) * i / n), z + r * sin(a + (b - a) * i / n)])
// Lecho plantado sobre el contorno de un macizo.
const sembrar = (g, pts, y, op) => g.verde.parche(pts.map(([a, b]) => [a, y, b]), op)
const abanico = (g, pts, y, color) => { for (let i = 1; i + 1 < pts.length; i++) g.paño([pts[0][0], y, pts[0][1]], [pts[i + 1][0], y, pts[i + 1][1]], [pts[i][0], y, pts[i][1]], [pts[0][0], y, pts[0][1]], color) }
const cerco = (bloqueo, pts, r = .6) => {
  for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, e] = pts[i + 1], n = Math.max(1, Math.ceil(hypot(c - a, e - b) / (r * 1.7))); for (let j = 0; j <= n; j++) bloqueo(a + (c - a) * j / n, b + (e - b) * j / n, r) }
}

function canchaTechada(conjunto) {
  const L = 17, W = 11.2, w = 9.7
  conjunto(...moverEntero(-13.15, -304.8, -1.334), (bloqueo) => {
    cerco(bloqueo, [[-L, -W], [L, -W], [L, W], [-L, W], [-L, -W]])
    return (g) => {
      const { caja, tubo, viga, paño } = g
      // Losa pintada, zócalo naranja y malla sobre postes azules.
      caja(0, .16, 0, 2 * L, .08, 2 * W, 0x6d6a78)
      for (const [r, c] of [[5.2, 0xd8c46a], [3.4, 0xb8574c]]) for (const k of lados) abanico(g, arco(k * (L - 1), 0, r, k > 0 ? PI / 2 : -PI / 2, k > 0 ? PI * 1.5 : PI / 2, 9), r > 4 ? .21 : .22, c)
      abanico(g, arco(0, 0, 2.6, 0, 2 * PI, 14), .21, 0xd8c46a)
      for (const k of lados) {
        caja(0, .5, k * W, 2 * L, .75, .25, naranja); caja(0, .9, k * W, 2 * L, .07, .3, 0xd8b860)
        caja(k * L, .5, 0, .25, .75, 2 * W, naranja)
        for (const y of [1.5, 2.1]) { viga([-L, y, k * W], [L, y, k * W], .025, 0x8b9296); viga([k * L, y, -W], [k * L, y, W], .025, 0x8b9296) }
        for (const s of [-L, L]) tubo(s, 2.9, k * W, .09, 5.4, azul)
        for (let j = 1; j < 6; j++) tubo(-L + j * 2 * L / 6, 1.55, k * W, .05, 2.6, azul)
        // Cubierta: faldón oeste gris y este blanco, con lucernas.
        paño([-L - .5, 5.55, k * (W + .4)], [L + .5, 5.55, k * (W + .4)], [L + .5, 8.1, 0], [-L - .5, 8.1, 0], k < 0 ? 0xb9bcc6 : 0xdcdcda)
        caja(0, 5.5, k * (W + .4), 2 * L + 1, .22, .1, azul)
        for (let j = 0; j < 6; j++) { const s = -L + (j + .5) * 2 * L / 6 + .9; paño([s, 6.02, k * 9.6], [s + .9, 6.02, k * 9.6], [s + .9, 7.96, k * .9], [s, 7.96, k * .9], 0xf4f4ee) }
      }
      // Siete pórticos de celosía roja.
      const alto = (d) => 8 - .228 * Math.abs(d), bajo = (d) => 7.25 - .26 * Math.abs(d) - .0065 * d * d
      for (let j = 0; j <= 6; j++) {
        const s = -L + .4 + j * (2 * L - .8) / 6, D = [0, 2.4, 4.9, 7.3, w]
        for (const k of lados) {
          viga([s, .9, k * w], [s, 5.7, k * w], .16, rojo); caja(s, .55, k * w, .5, .8, .5, naranja)
          viga([s, 3.2, k * w], [s, bajo(7.3), k * 7.3], .1, rojo)
          viga([s, alto(0), 0], [s, alto(W), k * W], .1, rojo)
          for (let i = 0; i < 4; i++) { viga([s, bajo(D[i]), k * D[i]], [s, bajo(D[i + 1]), k * D[i + 1]], .09, rojo); viga([s, alto(D[i]), k * D[i]], [s, bajo(D[i + 1]), k * D[i + 1]], .06, rojo) }
        }
      }
      for (const k of lados) for (const d of [3.5, 7]) viga([-L, alto(d) - .04, k * d], [L, alto(d) - .04, k * d], .07, 0x8d3a34)
    }
  }, { entero: true })
  // Arenero con columpios y la jardinera redonda, al este de la cancha.
  conjunto(8, -312, 0, (bloqueo, plantar) => {
    const p = local(8, -312), hilera = [[21.5, -334], [19.8, -327.6], [18.2, -321.4], [16.6, -315.2], [15, -309], [13.4, -303], [11.8, -297]]
    for (const [i, [x, z]] of hilera.entries()) plantar(...p(x, z), 5.6 + i % 3 * .7, 'bare')
    for (const [x, z, h] of [[-12, -334, 6.8], [-27.4, -300.4, 9.4], [-30.6, -289.5, 8]]) plantar(...p(x, z), h, x < -20 ? 'pine' : 'bare')
    bloqueo(...p(7, -322), 3.2)
    for (const a of [-2, 0, 2]) bloqueo(...p(8 + a * .24, -304 - a * .97), .4)
    return (g) => {
      const { caja, tubo, viga } = g, [a, b] = p(7, -322), [s, d] = p(8, -304)
      const aro = arco(a, b, 3, 0, 2 * PI, 16)
      cordon(g, aro, .6, 3, .24); sembrar(g, aro.slice(0, 16), .67, { desgaste: .34, seco: .5, maleza: .05 }); for (const [u, w, h] of [[-.9, .4, 1.1], [.8, -.6, 1.3], [.5, 1.1, .9]]) g.verde.vaso(a + u, .65, b + w, h)
      for (let i = 0; i < 16; i++) viga([aro[i][0], .75, aro[i][1]], [aro[i + 1][0], 1.25, aro[i + 1][1]], .025, 0xe6e4dc)
      for (const k of [-3, 0, 3]) for (const j of lados) viga([s + k * .24 + j * .9, .13, d - k * .97 + j * .22], [s + k * .24, 2.4, d - k * .97], .07, 0x5d6a72)
      viga([s - .72, 2.4, d + 2.9], [s + .72, 2.4, d - 2.9], .08, 0x5d6a72)
      for (const k of [-2, -1, 1, 2]) { caja(s + k * .24, .55, d - k * .97, .5, .05, .22, 0x2f3234, 1.3); tubo(s + k * .24, 1.48, d - k * .97, .015, 1.8, 0x8b9296) }
      banca(g, ...p(13, -315), 1.8); banca(g, ...p(9.4, -298), 1.8)
    }
  })
}

function canchaBasquet(conjunto) {
  // Losa cercada de Velasco Galvarro: murete, malla y tableros.
  const X = -80, Z = -307.5, p = local(X, Z), E = [[-97.4, -302.6], [-93.6, -316.6], [-66.4, -310.4], [-69.6, -297.2], [-90, -300], [-97.4, -302.6]].map((q) => p(...q))
  conjunto(X, Z, 0, (bloqueo) => {
    cerco(bloqueo, E)
    return (g) => {
      const { caja, tubo, viga } = g
      abanico(g, E.slice(0, 5), .17, 0xd3cfc4)
      abanico(g, arco(0, .5, 2, 0, 2 * PI, 12), .19, 0xc9897c)
      for (let i = 0; i + 1 < E.length; i++) {
        const [a, b] = E[i], [c, e] = E[i + 1], L = hypot(c - a, e - b), n = Math.max(1, Math.round(L / 3)), giro = atan2(-(e - b), c - a)
        caja((a + c) / 2, .38, (b + e) / 2, L, .5, .2, i === 1 ? 0xdfe2d8 : 0xb3aa9b, giro)
        if (i === 1) for (let j = 0; j < 5; j++) caja(a + (c - a) * (j * 2 + 1) / 10, .39, b + (e - b) * (j * 2 + 1) / 10, L / 10, .53, .23, 0x3f7a52, giro)
        for (let j = 0; j < n; j++) tubo(a + (c - a) * j / n, 1.5, b + (e - b) * j / n, .045, 2.6, 0x9d9a90)
        for (const y of [1.1, 1.9, 2.7]) viga([a, y, b], [c, y, e], .018, 0x9ba09c)
      }
      for (const [x, z, k] of [[-93, -306.6, 1], [-69, -303.4, -1]]) { const [s, d] = p(x, z); tubo(s, 1.6, d, .08, 3, 0x3f7a52); viga([s, 2.9, d], [s + k * 1.1, 3.2, d], .07, 0x3f7a52); caja(s + k * 1.1, 3.4, d, .06, 1, 1.7, 0xe9e7e0) }
    }
  })
}

// Curva suave cerrada por sus puntos de control.
function suave(pts, n = 4) {
  const r = [], N = pts.length
  for (let i = 0; i < N; i++) {
    const [p, a, b, q] = [-1, 0, 1, 2].map((k) => pts[(i + k + N) % N])
    for (let j = 0; j < n; j++) {
      const t = j / n, m = (k) => .5 * (2 * a[k] + (b[k] - p[k]) * t + (2 * p[k] - 5 * a[k] + 4 * b[k] - q[k]) * t * t + (3 * a[k] - p[k] - 3 * b[k] + q[k]) * t * t * t)
      r.push([m(0), m(1)])
    }
  }
  return r
}
// Parterre de la fuente: bordillo rosado con remate claro, césped y reja baja de
// hierro forjado. El césped se teje entre los dos costados del contorno.
function parterre(g, pts) {
  const { caja, viga } = g, N = pts.length, forja = 0x5b4a38
  for (let i = 0; i < N; i++) {
    const [a, b] = pts[i], [c, e] = pts[(i + 1) % N], L = hypot(c - a, e - b), giro = atan2(-(e - b), c - a), m = [(a + c) / 2, (b + e) / 2]
    caja(m[0], .32, m[1], L + .06, .4, .24, 0xc4847c, giro); caja(m[0], .54, m[1], L + .06, .07, .3, 0xe3cdc4, giro)
    for (const y of [.72, 1.12]) viga([a, y, b], [c, y, e], .028, forja)
    viga([a, .56, b], [a, 1.22, b], .035, forja); viga([a, .72, b], [c, 1.12, e], .02, forja); viga([a, 1.12, b], [c, .72, e], .02, forja)
  }
  sembrar(g, pts, .47, { desgaste: .18 + pts[0][0] % 1 * .12, seco: .4 })
}

// Losas de hormigón con sus juntas, sobre el suelo del parque.
function losas(g, pts, y, color, junta) {
  abanico(g, pts, y, color)
  for (const [a, b] of junta) g.viga([a[0], y, a[1]], [b[0], y, b[1]], .05, 0xa39d92)
}

function plazuela(conjunto) {
  // Fuente bajo un pabellón cuadrado con dos aves blancas, entre parterres curvos.
  // Contornos del satélite; alzados de las panorámicas.
  const X = 53, Z = -351, p = local(X, Z)
  const media = [[46, -354.6], [45.2, -351], [45.7, -347], [47.6, -343.4], [50.4, -341.2], [53.2, -340.6], [53.4, -344.2], [50.6, -345], [48.3, -347.2], [47.2, -350], [47.4, -352.6], [47.6, -354.4]]
  const ese = [[52.4, -359], [54.6, -359.6], [57.6, -357.6], [60.4, -354.8], [61.8, -351], [61.4, -347.2], [59.2, -344], [57.2, -344.4], [58.4, -347.4], [58.9, -350.8], [57.8, -353.6], [55.4, -355.6], [53, -356.6]]
  const estrella = [[63.4, -356.6], [66.6, -355.4], [69.9, -356.6], [69, -352.2], [69.9, -347.6], [66.4, -349], [63.6, -349.2], [64.6, -352.6]]
  const bosque = [[64.4, -346.4], [67.4, -345.6], [70, -344.6], [70, -340.6], [69.4, -336.8], [65.8, -338], [61.8, -339.2], [63.4, -342.6]]
  const prado = [[42.6, -345.8], [40.6, -345.2], [36.4, -346.8], [35.8, -349.6], [37, -354], [38.2, -357.6], [41.6, -357.4], [42.8, -353.8], [42.4, -349.6]]
  const norte = [[39.8, -364], [43.6, -363], [49.2, -361.7], [49.8, -360.4], [47, -358.4], [42.8, -358.8], [39.6, -360.2], [39, -362.4]]
  const camas = [media, ese, estrella, bosque, prado, norte]
  conjunto(X, Z, 0, (bloqueo, plantar) => {
    for (let i = 0; i < 12; i++) bloqueo(3.6 * cos(i * PI / 6), 3.6 * sin(i * PI / 6), 1.5)
    for (const c of camas) { const f = c.map((q) => p(...q)); cerco(bloqueo, [...f, f[0]], .55) }
    for (const [x, z, h, f] of [[44.6, -361, 6.8, 'bare'], [38.8, -351, 7, 'bare'], [66.6, -341.4, 6.4, 'bare'], [66.4, -352.4, 2.6, 'pruned'], [60.4, -338, 3.8, 'pruned'], [55, -339.4, 3.6, 'pruned'], [71, -350, 3.8, 'pruned'], [71, -343, 4, 'pruned'], [70.8, -357.6, 4, 'pruned'], [48, -338.6, 5.2, 'thin'], [41.4, -341.6, 5.4, 'bare']]) plantar(...p(x, z), h, f)
    return (g) => {
      const { caja, tubo, globo, viga } = g
      const suelo = [[36.4, -365.8], [70.2, -357.4], [71.6, -356], [71.8, -336.2], [68.3, -333.8], [34.2, -343], [33.2, -344.3]].map((q) => p(...q))
      losas(g, suelo, .15, 0xcfcbc1, [[[62.6, -359.4], [62.4, -346]], [[62.4, -346], [55, -338.4]], [[62.4, -346], [71, -344.8]], [[56.4, -340.4], [54.6, -345]], [[44, -363.8], [50, -360]], [[43.8, -357], [45, -340.6]], [[34, -349], [36, -349]], [[62.5, -354], [59, -357]], [[35.6, -359.6], [38, -360]]].map((j) => j.map((q) => p(...q))))
      const pila = arco(0, 0, 4.9, 0, 2 * PI, 20)
      for (let i = 0; i < 20; i++) { const [a, b] = pila[i], [c, e] = pila[i + 1], giro = atan2(-(e - b), c - a); caja((a + c) / 2, .34, (b + e) / 2, 1.6, .42, .26, 0xc4847c, giro); viga([a, .96, b], [c, .96, e], .03, 0x5b4a38); viga([a, .5, b], [a, 1, b], .035, 0x5b4a38) }
      abanico(g, pila, .42, 0x4f9f93)
      for (const s of lados) for (const d of lados) caja(s * 2.5, 1.75, d * 2.5, .8, 3.2, .8, 0x57554d, .4)
      caja(0, 3.55, 0, 6.6, .5, 6.6, 0xd6cfbf, .4); caja(0, 3.3, 0, 6.9, .14, 6.9, 0x9d978a, .4); caja(0, 3.84, 0, 5.6, .1, 5.6, 0xb9b2a4, .4)
      caja(0, .6, 0, 1.3, .7, 1.3, 0x8b8579); globo(0, 1.2, 0, .5, 0xe6e4dc, .7)
      for (const k of lados) {
        globo(k * .9, 4.35, 0, .46, 0xf0eee8, .32)
        viga([k * 1.2, 4.45, 0], [k * 1.75, 5.1, .1], .13, 0xf0eee8); viga([k * 1.75, 5.1, .1], [k * 1.45, 5.45, .1], .11, 0xf0eee8); viga([k * .6, 4.5, 0], [k * .1, 5.2, -.2], .14, 0xf0eee8)
      }
      for (const c of camas) parterre(g, suave(c.map((q) => p(...q)), 3))
      // Placita trebolada dentro del parterre del ángulo.
      const [u, v] = p(66.4, -341.6)
      for (const [s, d] of [[-1, -.6], [1, -.5], [.1, .9]]) abanico(g, arco(u + s, v + d, 1.35, 0, 2 * PI, 10), .49, 0xd9d5cb)
      for (const [x, z] of [[44, -344.6], [62.4, -341.6], [62.6, -357.8], [44.4, -358], [51.6, -337.6], [37.4, -359]]) lampara(g, ...p(x, z))
      for (const [x, z, a] of [[43.9, -349, PI / 2], [44.4, -353, PI / 2], [62.6, -349.8, -PI / 2], [56, -361.6, PI], [58, -340.4, 0]]) banca(g, ...p(x, z), a)
      const [s, d] = p(60.2, -341); caja(s, .9, d, .6, 1.5, .6, 0x33322f); globo(s, 1.95, d, .26, 0x2b2a28, .34)
    }
  })
}

function parqueLongitudinal(conjunto) {
  // Eje norte-sur entre las manzanas 557 y 561; s crece hacia el norte.
  conjunto(-19.5, -416, -1.262, (bloqueo, plantar) => {
    for (const s of [-19, -12.5, -6, .5, 7, 13.5, 20]) for (const k of lados) if (k > 0 || s !== .5) plantar(s, k * 7.4, 5.4 + (s * s % 3) * .7, 'bare')
    for (const k of lados) cerco(bloqueo, [[-15, k * 4.7], [15, k * 4.7]], .8)
    cerco(bloqueo, [[-20, -3.6], [-20, -2.4]], .7)
    return (g) => {
      const { caja } = g
      for (const k of lados) {
        const o = [[-16, k * 5.7], [16, k * 5.7], [16, k * 3.9], [10, k * 3.4], [2, k * 4], [-6, k * 3.4], [-16, k * 3.9], [-16, k * 5.7]]
        cordon(g, o, .55, 2, .26)
        sembrar(g, o.slice(0, 7), .61, { desgaste: .4, seco: .6, maleza: .05 })
        for (let s = -14.5, i = 0; s < 15; s += 2.7 + .9 * sin(i * 2.3 + k), i++) {
          if (i % 4 === 1) g.verde.mata(s, .61, k * 4.6, .5, { paja: 'verde' })
          else if (i % 3) g.verde.vaso(s, .59, k * (4.6 + .3 * sin(i * 3)), .75 + .4 * Math.abs(sin(i * 1.7 + k)))
          else g.verde.recortado(s, .59, k * 4.7, [.5, .8, .48], { especie: 'ligustro' })
        }
        for (let s = -16; s < 15.5; s += 2) g.viga([s, .95, k * 5.7], [s + 2, .95, k * 5.7], .03, 0xd6cfc0)
      }
      // Gradas del extremo sur.
      for (let j = 0; j < 4; j++) caja(-17 - j * .42, .52 - j * .11, 0, .42, .16, 6.6 - j * .2, j % 2 ? 0xcfc4b8 : ladrillo)
      caja(0, .16, 0, 33, .07, 7.4, 0xd0cabd)
      for (const s of [-15, -5, 5, 15]) lampara(g, s, s % 10 ? 3 : -3, 0xb5605a)
      for (const [s, d] of [[-10, 2.6], [0, -2.6], [10, 2.6], [20, 5]]) banca(g, s, d, d > 0 ? PI : 0)
    }
  })
  // Rotonda con árboles al norte del parque y parterres de la mediana sur.
  conjunto(-9.8, -443, 0, (bloqueo, plantar) => {
    bloqueo(0, 0, 4.4)
    plantar(-4.2, -3.6, 4.6, 'pine'); plantar(-4.5, 4, 6.6, 'bare'); plantar(1.8, 5.8, 7.2, 'bare'); plantar(5.2, -2.6, 6, 'bare')
    return (g) => {
      const r = arco(0, 0, 4.25, 0, 2 * PI, 20)
      cordon(g, r, .42, 2.6, .26); sembrar(g, r.slice(0, 20), .47, { desgaste: .26, seco: .45, troncos: [[-4.2, -3.6, 1.2], [-1.6, .4, .8]] }); for (const [s, d, h] of [[1.6, 1.2, .9], [-.4, -2.4, .75], [2.4, -1, 1.05]]) g.verde.vaso(s, .45, d, h)
      // Cerquillo de alambre blanco en arcos y farol de globo.
      const v = arco(0, 0, 4, 0, 2 * PI, 40)
      for (let i = 0; i < 40; i++) { const [a, b] = v[i], [c, d] = v[i + 1], m = [(a + c) / 2, 1.02, (b + d) / 2]; g.viga([a, .5, b], m, .026, 0xe4e2da); g.viga(m, [c, .5, d], .026, 0xe4e2da) }
      lampara(g, -1.6, .4, 0x9aa09f)
    }
  })
  // Isleta de la calle que sale al norte: cerquillo de alambre, higuerillas, un poste
  // junto a la punta y el árbol pelado del lado de la rotonda.
  conjunto(-15.05, -463.8, 0, (bloqueo, plantar) => {
    const P = (s, d) => [-.254 * s + .967 * d, .967 * s + .254 * d], borde = (r, a = 5) => [...arco(0, a, r, 0, PI, 8), ...arco(0, -a, r, PI, 2 * PI, 8), [r, a]].map(([d, s]) => P(s, d))
    for (let s = -5; s <= 5; s += .8) bloqueo(...P(s, 0), 1.1)
    plantar(...P(3.6, 0), 6.4, 'bare')
    return (g) => {
      const r = borde(1.1), v = borde(.95, 4.95)
      cordon(g, r, .36, 1.9, .2); sembrar(g, r.slice(0, -1), .41, { desgaste: .7, seco: .85, maleza: .05 })
      for (let i = 0; i + 1 < v.length; i++) {
        const [a, b] = v[i], [c, e] = v[i + 1], n = Math.max(1, Math.round(hypot(c - a, e - b) / .55))
        for (let k = 0; k < n; k++) { const q = (t) => [a + (c - a) * t, b + (e - b) * t], [x, z] = q(k / n), [m, w] = q((k + .5) / n), [u, y] = q((k + 1) / n); g.viga([x, .42, z], [m, .95, w], .024, 0xe4e2da); g.viga([m, .95, w], [u, .42, y], .024, 0xe4e2da) }
      }
      for (const [s, d, t, h, c] of [[-4.4, .1, .75, 1.3, 0x6f8a4a], [-3.4, -.2, .85, 1.7, 0x5f7a3e], [-2.2, .2, .8, 1.35, 0x7a8f50], [-.9, 0, .6, 1, 0x6b7f45], [.6, .1, .45, .8, 0x8a7a48]]) { const [x, z] = P(s, d); g.verde.vaso(x, .38, z, (h + t * .9 - .4) * .95, { ancho: t * 1.75, ralo: c === 0x8a7a48 ? .35 : 0 }) }
      const [x, z] = P(-3.9, .35), [m, w] = P(-3.2, -1.7)
      g.tubo(x, 4.2, z, .13, 7.7, 0xb5b0a4); g.viga([x, 7.7, z], [m, 8.1, w], .05, 0x8b9296); g.caja(m, 8.08, w, .5, .12, .24, 0xd8d8d2)
    }
  })
  conjunto(7.6, -352.2, .285, (bloqueo, plantar) => {
    for (const s of [-16, -9.6, -3, 3.4, 9.8, 16]) plantar(s, 0, 5.6 + (s * s % 4) * .5, 'bare')
    return (g) => { for (const [a, b] of [[-18, -7.4], [-5.2, 6], [8.2, 18]]) { const o = [[a, 0], [a + 1.4, -2.4], [b - 1.4, -2.4], [b, 0], [b - 1.4, 2.4], [a + 1.4, 2.4], [a, 0]]; cordon(g, o, .3, 1.7, .22, .13); sembrar(g, o.slice(0, 6), .37, { desgaste: .2 + (a + 18) * .008, seco: .3 + (a + 18) * .012, troncos: [-16, -9.6, -3, 3.4, 9.8, 16].map((s) => [s, 0, 1.3]) }) } }
  })
}

function trianguloDeJuegos(conjunto) {
  const X = 143, Z = -270, p = local(X, Z), borde = [[138, -288], [153.4, -254.2], [132.4, -258.9], [138, -288]].map((q) => p(...q))
  conjunto(X, Z, 0, (bloqueo, plantar) => {
    cerco(bloqueo, borde.slice(0, 3), .45); cerco(bloqueo, borde.slice(2), .45)
    for (const [x, z] of [[136.4, -262], [136.8, -271]]) plantar(...p(x, z), 5.4, 'bare')
    return (g) => {
      const { caja, tubo, viga } = g
      cordon(g, borde, .5, 1.5, .3)
      // Pila seca de piedra en el vértice, columpios, torres techadas y tobogán.
      const [a, b] = p(139, -283.4)
      cordon(g, arco(a, b, 1.8, 0, 2 * PI, 12), .75, 1, .3); caja(a, .8, b, 1.6, .9, 1.4, 0x8d867a, .5); caja(a, 1.4, b, .8, .6, .8, 0xa39c8e, .9)
      const colores = [0xb8453c, 0x4a8f9f, 0xd2a43a, 0x4f8f5a]
      for (const [k, [x, z]] of [[139.4, -262.6], [141.2, -266.4]].entries()) {
        const [s, d] = p(x, z)
        for (const i of lados) for (const j of lados) viga([s + i * .75, .13, d + j * .75], [s + i * .75, 2.9, d + j * .75], .08, colores[k])
        caja(s, 1.35, d, 1.6, .08, 1.6, 0xb5a58c)
        for (const i of lados) { g.paño([s + i * 1, 2.85, d - 1], [s + i * 1, 2.85, d + 1], [s, 3.6, d], [s, 3.6, d], colores[(k + 1) % 4]); g.paño([s - 1, 2.85, d + i], [s + 1, 2.85, d + i], [s, 3.6, d], [s, 3.6, d], 0xd2a43a) }
      }
      const [s, d] = p(145, -263)
      viga([s - 1.4, 2.3, d - .3], [s + 2.4, .35, d + .4], .5, 0xd2a43a); viga([s - 1.4, 2.42, d - .6], [s + 2.4, .47, d + .1], .1, 0xb8453c); viga([s - 1.4, 2.42, d], [s + 2.4, .47, d + .7], .1, 0xb8453c)
      for (const j of [-.55, 0]) viga([s - 2.2, .13, d + j - .1], [s - 1.4, 2.4, d + j - .05], .07, 0x4a8f9f)
      for (let j = 0; j < 5; j++) viga([s - 2.1 + j * .16, .45 + j * .42, d - .65], [s - 2.1 + j * .16, .45 + j * .42, d - .1], .05, 0x4a8f9f)
      const [u, v] = p(142, -275)
      for (const k of lados) for (const j of lados) viga([u + k * 1.8, .13, v + j * .8], [u + k * 1.8, 2.3, v], .07, colores[1])
      viga([u - 1.8, 2.3, v], [u + 1.8, 2.3, v], .08, colores[1])
      for (const k of [-.9, .9]) { tubo(u + k, 1.45, v, .015, 1.7, hierro); caja(u + k, .58, v, .46, .05, .22, 0x2f3234) }
      lampara(g, ...p(139.6, -274), 0xd2a43a)
    }
  })
  // Terreno de la futura plaza: tierra y arbolitos con tutores de madera.
  conjunto(106, -330, 0, (bloqueo, plantar) => {
    const p = local(106, -330), A = [[98, -352], [101, -345], [95, -340], [104, -337], [111, -343], [94.4, -331], [99, -329], [108, -329], [116, -334], [96, -320], [105, -319], [114, -321], [122, -325], [121, -315]]
    for (const [i, [x, z]] of A.entries()) plantar(...p(x, z), 2.6 + i % 3 * .5, 'thin')
    return (g) => {
      for (const [x, z] of A) { const [s, d] = p(x, z); for (const [i, j] of [[-.4, -.4], [.4, -.4], [.4, .4], [-.4, .4]]) g.tubo(s + i, .8, d + j, .035, 1.35, 0x9d8a68); for (const y of [.7, 1.3]) for (const k of lados) { g.caja(s, y, d + k * .4, .86, .05, .03, 0x9d8a68); g.caja(s + k * .4, y, d, .03, .05, .86, 0x9d8a68) } }
      for (const [x, z, r] of [[118, -311, 1.3], [112, -313, 1], [120, -313.6, .9], [93.6, -322, .8]]) { const [s, d] = p(x, z); g.globo(s, .1, d, r, 0x9d8d76, r * .45); g.caja(s + r, .3, d + .3, .7, .4, .5, 0xb58a72, r) }
    }
  })
}

// Farola roja de dos brazos, la de toda la avenida Sargento Flores.
function farolaRoja({ caja, tubo, viga }, s, d, giro = 0) {
  const u = cos(giro), v = sin(giro)
  tubo(s, 4.5, d, .088, 8.85, 0xa6322c); tubo(s, .72, d, .132, 1.27, 0x8d2d2e)
  for (const k of lados) { viga([s, 8.75, d], [s + k * .62 * u, 9.03, d + k * .62 * v], .08, 0x9b4835); caja(s + k * .74 * u, 9, d + k * .74 * v, .58, .15, .34, 0xb7b4a4, giro) }
}
// Macizo entre muretes: pared, remate claro y tierra con pasto. pts convexo.
function macizo(g, pts, h, muro, tierra) {
  const o = [...pts, pts[0]]
  for (let i = 0; i < pts.length; i++) {
    const [a, b] = o[i], [c, e] = o[i + 1], L = hypot(c - a, e - b), giro = atan2(-(e - b), c - a)
    g.caja((a + c) / 2, .13 + h / 2, (b + e) / 2, L + .12, h, .26, muro, giro); g.caja((a + c) / 2, .13 + h, (b + e) / 2, L + .12, .06, .3, 0xd9d2c4, giro)
  }
  sembrar(g, pts, .12 + h, { ...mezclaDe(tierra), maleza: .04 })
}
const ovalo = (x, z, a, b, giro, n = 16) => arco(0, 0, 1, 0, 2 * PI, n).slice(0, n).map(([u, v]) => [x + a * u * cos(giro) - b * v * sin(giro), z + a * u * sin(giro) + b * v * cos(giro)])

// Encuentro de Sargento Flores con La Paz: el islote redondo del cruce y la plaza
// alargada que separa las dos calzadas frente al Hospital Obrero. Contornos del
// satélite; muretes, estatua, mástiles y arbolado, de las panorámicas de 2024.
function plazaFlores(conjunto) {
  // Aquí las fachadas, ajustadas a las panorámicas, quedan 2,8 m al norte del satélite.
  const norte = 2.8
  const losa = 0xc9c3b6, piedra = 0xc2bcae, teja = 0xa8402f, cesped = 0x77803f, seco = 0x8c7a4c
  // [contorno de la losa, número de aristas con bordillo] y lo que lleva encima.
  const trozo = (X, Z, borde, filos, setos, arboles, dibujo) => conjunto(X, Z - norte, 0, (bloqueo, plantar) => {
    const p = local(X, Z), q = borde.map((v) => p(...v)), m = setos.map((v) => ({ ...v, pts: v.pts.map((w) => p(...w)) }))
    for (const { pts } of m) cerco(bloqueo, [...pts, pts[0]], .45)
    for (const [x, z, h, forma] of arboles) plantar(...p(x, z), h, forma)
    const extra = dibujo?.(p, bloqueo)
    return (g) => {
      const area = q.reduce((t, [a, b], i) => t + a * q[(i + 1) % q.length][1] - b * q[(i + 1) % q.length][0], 0)
      abanico(g, area > 0 ? q : [...q].reverse(), .13, losa)
      for (const i of filos) { const [a, b] = q[i], [c, e] = q[(i + 1) % q.length]; g.caja((a + c) / 2, .07, (b + e) / 2, hypot(c - a, e - b) + .1, .15, .24, 0xb9b0a1, atan2(-(e - b), c - a)) }
      for (const v of m) {
        macizo(g, v.pts, v.h, v.muro, v.tierra)
        const [u, w] = v.pts.reduce(([a, b], [c, e]) => [a + c / v.pts.length, b + e / v.pts.length], [0, 0])
        v.pts.forEach(([a, b], i) => { if (i % 5 === 1) g.verde.vaso(u + (a - u) * .6, .1 + v.h, w + (b - w) * .6, .7 + .2 * (i % 3)) })
      }
      extra?.(g)
    }
  })
  trozo(-782, -223, [[-806, -231.2], [-780, -230.6], [-764, -230], [-760.8, -227], [-760.2, -216], [-762.6, -213.1], [-782.5, -216.2], [-806, -220.4]], [0, 1, 2, 3, 4, 5, 6], [
    { pts: ovalo(-799.4, -225.4, 6.4, 4.4, .12), h: .8, muro: teja, tierra: seco },
    { pts: [[-779.6, -229.6], [-764.6, -228.8], [-763, -226.8], [-771, -226.4], [-779, -227]], h: .22, muro: piedra, tierra: cesped },
    { pts: [[-778.8, -217.6], [-764.4, -215.6], [-763.6, -214.2], [-778.8, -216.3]], h: .22, muro: piedra, tierra: cesped },
  ], [[-764.8, -224.6, 9.4, 'pine'], [-769.6, -227.8, 7.6, 'pine'], [-776, -228.2, 5.2, 'copa'], [-770, -215.9, 6.6, 'bare'], [-781.4, -218.4, 4.6, 'copa']], (p, bloqueo) => {
    const [a, b] = p(-787.4, -222.6), pared = arco(a, b, 4.9, PI * .5, PI * 1.5, 12)
    cerco(bloqueo, pared, .4); bloqueo(a, b, .7)
    return (g) => {
      const { caja, tubo, globo } = g
      for (let i = 0; i < 12; i++) { const [c, d] = pared[i], [e, f] = pared[i + 1], y = .13 + 1.25 - Math.abs(i - 5.5) * .07; caja((c + e) / 2, y / 2 + .06, (d + f) / 2, hypot(e - c, f - d) + .1, y, .34, teja, atan2(-(f - d), e - c)); caja((c + e) / 2, y + .08, (d + f) / 2, hypot(e - c, f - d) + .1, .08, .4, 0xd9d2c4, atan2(-(f - d), e - c)) }
      // Mástiles sin bandera detrás del murete y la estatua blanca en su pedestal.
      for (let i = 1; i < 12; i += 1.5) { const t = PI * (.5 + i / 12); tubo(a + 5.7 * cos(t), 4.6, b + 5.7 * sin(t), .045, 9, 0xc3c6c8) }
      caja(a, .85, b, 1.05, 1.5, 1.05, 0xd6d3ca); caja(a, 1.66, b, 1.2, .12, 1.2, 0xc4c0b5)
      for (const k of lados) { tubo(a + k * .13, 2.15, b, .1, .95, 0xdedbd2); tubo(a + k * .31, 2.95, b, .07, .75, 0xdedbd2) }
      caja(a, 2.95, b, .5, .8, .3, 0xdedbd2); globo(a, 3.56, b, .18, 0xdedbd2, .22)
      farolaRoja(g, ...p(-774.2, -221.6), PI / 2)
      for (const [x, z, t] of [[-772, -218.2, .13], [-772, -225.6, .1], [-781.6, -225, -PI / 2]]) banca(g, ...p(x, z), t)
    }
  })
  trozo(-822, -227, [[-838, -233.8], [-806, -231.2], [-806, -220.4], [-838, -223.6]], [0, 2], [
    { pts: ovalo(-830.4, -227.8, 6, 3.4, .1), h: .5, muro: teja, tierra: cesped },
    { pts: ovalo(-816, -226, 6, 3.4, .1), h: .5, muro: teja, tierra: seco },
  ], [[-826.4, -227.6, 7.4, 'pine'], [-819, -226.4, 6.4, 'copa'], [-813, -225.4, 7, 'pine'], [-834, -232.4, 4.2, 'thin'], [-822, -231.4, 4.4, 'thin'], [-809.4, -230.4, 4.2, 'thin']],
  (p) => (g) => farolaRoja(g, ...p(-823.2, -223.2), PI / 2))
  trozo(-855, -231, [[-872, -238.2], [-838, -233.8], [-838, -223.6], [-872, -226.8]], [0, 2, 3], [
    { pts: ovalo(-848.4, -229.8, 7.4, 3.5, .11), h: .5, muro: teja, tierra: cesped },
    { pts: ovalo(-864.6, -231.8, 6, 3.5, .11), h: .5, muro: teja, tierra: seco },
  ], [[-845.4, -229.8, 8, 'pine'], [-851.6, -230, 6.6, 'copa'], [-862.4, -231.6, 7.4, 'pine'], [-841, -233.2, 4.2, 'thin'], [-856.4, -234.8, 4.4, 'thin']],
  (p) => (g) => farolaRoja(g, ...p(-856.6, -226.4), PI / 2))
  // Islote del cruce, con su plano inclinado de mosaico.
  conjunto(-745.6, -216.4 - norte, .12, (bloqueo) => {
    bloqueo(0, 0, 2.6)
    return (g) => {
      const n = 14, r = arco(0, 0, 2.9, 0, 2 * PI, n), t = arco(0, 0, 2.3, 0, 2 * PI, n), tonos = [0x9d8f5a, 0x4f7f72, 0xb7a988, 0x6a8f8a, 0xa8694a]
      abanico(g, r.slice(0, n), .15, 0xb9b3a7)
      const alto = (s) => .75 + s * .16
      for (let i = 0; i < n; i++) {
        const [a, b] = t[i], [c, d] = t[i + 1], [e, f] = r[i], [k, l] = r[i + 1]
        g.caja((e + k) / 2, .08, (f + l) / 2, hypot(k - e, l - f) + .06, .16, .2, 0xaaa296, atan2(-(l - f), k - e))
        g.paño([c, .13, d], [a, .13, b], [a, alto(a), b], [c, alto(c), d], 0xb98f80)
        g.paño([0, alto(0), 0], [c, alto(c), d], [a, alto(a), b], [0, alto(0), 0], tonos[i % 5])
      }
      farolaRoja(g, .2, 0, PI / 2)
    }
  })
}

// Mediana de la entrada sur del Barrio Jardín: césped, tres pinos y cerquillo blanco.
function medianaJardin(conjunto) {
  // De un cuerpo estrecho en la bocacalle a otro de cuatro metros al este.
  conjunto(-47.2, -179.6, 0, (bloqueo, plantar) => {
    for (let k = 0; k <= 22; k++) bloqueo(-10.2 + k * .87, -2.9 + k * .235, .95 + k * .045)
    for (const [s, d, h] of [[-8.7, -1.9, 3.6], [-3.2, -.7, 4.6], [1.1, .3, 5], [5.9, 1.9, 4.2]]) plantar(s, d, h, 'pine')
    return (g) => {
      const q = [[-10.8, -4], [-11.1, -2.2], [8.9, 4.3], [10.9, 2.4], [11.1, .7]], v = [...q, q[0]]
      sembrar(g, q, .21, { desgaste: .14, seco: .26, troncos: [[-8.7, -1.9, 1.1], [-3.2, -.7, 1.1], [1.1, .3, 1.1], [5.9, 1.9, 1.1]] })
      for (let i = 0; i < 5; i++) {
        const [a, b] = v[i], [c, d] = v[i + 1], L = hypot(c - a, d - b), giro = atan2(-(d - b), c - a), n = Math.ceil(L / .45)
        g.caja((a + c) / 2, .14, (b + d) / 2, L + .1, .2, .14, 0xcfc8ba, giro); g.caja((a + c) / 2, .52, (b + d) / 2, L, .035, .03, 0xe9e7df, giro)
        for (let k = 0; k < n; k++) g.caja(a + (c - a) * k / n, .42, b + (d - b) * k / n, .035, .4, .03, k % 6 ? 0xe9e7df : 0xd9803a, giro)
      }
      g.verde.mata(8.7, .2, 2.6, .85, { paja: 'verde' }); g.verde.vaso(-6.2, .18, -1.5, .9)
    }
  })
}

// Plazuela 5 Esquinas: rotonda del monumento al cuarto centenario. Situada por
// cruce de seis panorámicas; las alturas salen de las mismas vistas.
function cincoEsquinas(conjunto) {
  const S = 3.15, grana = 0xb4463a, teja = 0xc0564a, cal = 0xe9e6dc, oro = 0xa38c52, verde = 0x63c46a
  conjunto(-417.5, -485.4, -.461, (bloqueo) => {
    bloqueo(0, 0, 5.4)
    return (g) => {
      const { caja, tubo, globo, viga } = g, n = 32
      const aro = (r) => arco(0, 0, r, 0, 2 * PI, n)
      const borde = (r, h, y, ancho, color) => { const q = aro(r); for (let i = 0; i < n; i++) { const [a, b] = q[i], [c, d] = q[i + 1]; caja((a + c) / 2, y + h / 2, (b + d) / 2, hypot(c - a, d - b) + .06, h, ancho, color, atan2(-(d - b), c - a)) } }
      const disco = (r, y, color) => abanico(g, aro(r).slice(0, n), y, color)
      // Vereda con bordillo, arriate exterior, paso y arriate interior.
      disco(7.5, .15, 0xc6beb0); borde(7.4, .16, 0, .22, 0xcdbd8c)
      sembrar(g, aro(5.2).slice(0, n), .31, { desgaste: .16, seco: .3 }); borde(5.3, .34, 0, .24, grana)
      disco(3.95, .5, 0xc8c2b5); borde(3.95, .52, 0, .2, grana)
      sembrar(g, aro(3.35).slice(0, n), .54, { desgaste: .22, seco: .35 }); borde(3.4, .56, 0, .14, 0xd6d1c5)
      // Cerquillo de arcos verdes.
      const v = arco(0, 0, 5.02, 0, 2 * PI, 60)
      for (let i = 0; i < 60; i++) {
        const [a, b] = v[i], [c, d] = v[i + 1], m = [(a + c) / 2, .98, (b + d) / 2]
        viga([a, .3, b], [a, .74, b], .03, verde); viga([a, .74, b], m, .03, verde); viga(m, [c, .74, d], .03, verde)
        viga([a, .6, b], [c, .6, d], .022, verde)
      }
      // Muro con relieves, escalonado hacia el noreste, y sus cuatro columnas.
      caja(-1.5, 1.32, 0, 3.4, 1.6, .62, grana); caja(1.6, 1.12, 0, 3.4, 1.2, .62, cal)
      caja(-1.5, 2.18, 0, 3.6, .16, .82, cal); caja(1.7, 1.76, 0, 3.5, .14, .82, cal)
      for (const k of lados) for (let i = 0; i < 9; i++) caja(-2.9 + i * .35, 1.05 + (i * .37 % .7), k * .33, .2 + i % 3 * .07, .16 + i % 2 * .16, .06, 0xa23c32, i * .7 % .5)
      for (const [x, y] of [[-1.2, 2.26], [.2, 2.26], [1.65, 1.83], [3.15, 1.83]]) {
        const alto = x < 1 ? 5.3 : 5.85
        caja(x, y + .14, 0, .56, .28, .56, grana); tubo(x, (y + .28 + alto) / 2, 0, .17, alto - y - .28, cal); caja(x, alto - .05, 0, .5, .1, .5, 0xd8bb55)
      }
      caja(-.55, 5.68, 0, 2.7, .76, .5, teja); caja(2.4, 6.23, 0, 2.7, .76, .5, teja)
      // Pedestal del extremo, con la placa, el escudo y el sol de piedra.
      caja(-S - .1, 1.25, 0, 1.15, 1.9, 1.2, cal); caja(-S - .1, 2.28, 0, 1.5, .16, 1.5, cal); caja(-S - .1, 3.06, 0, 1.1, 1.4, 1, cal)
      caja(-S - .1, 3.06, .52, .82, 1, .06, 0x3a322c); caja(-S - .1, 3.1, -.52, .74, .95, .08, oro); caja(-S - .68, 3.1, 0, .08, .95, .7, oro)
      globo(-S - .1, 4.18, 0, .46, 0xb5604c, .46); globo(-S - .1, 4.18, .2, .3, 0x5a4a40, .3)
      // Retamas.
      for (const [x, z, r] of [[-1.9, 1.7, .55], [-.9, 1.9, .5], [2.1, 1.9, .5], [1.2, -2, .62]]) { g.verde.vaso(x, .52, z, r * 2.5, { ancho: r * 2.2 }) }
    }
  }, { inscripciones(escribir) {
    const lado = (texto, x, y, w, k) => escribir(texto, w, .46, 0x2b2422, (u, v) => [x + k * u, y + v, k * .27])
    for (const [k, a, b] of [[1, 'IV CENTENARIO', '1606 2006'], [-1, '1606 2006', 'IV CENTENARIO']]) { lado(a, -.55, 5.68, 2.4, k); lado(b, 2.4, 6.23, 2.4, k) }
  } })
}

function pasarela(conjunto) {
  // Paso elevado de hormigón con barandas y discos rojos sobre la vía. En cada
  // torre, un tramo corto baja del tablero al descanso norte y otro largo vuelve
  // hacia el sur por fuera del pilar, con una meseta a su altura. Cotas deducidas
  // de seis panorámicas de alrededor.
  const [X, Z] = [82.6, -368], [u, v] = [18.2, 1.4], L = hypot(u, v), H = 7.4, alto = 5.6, medio = 3.3
  const crema = 0xd9d0bd, grana = 0xb3262c, barra = 0xa8323a
  conjunto(X, Z, atan2(v, u), (bloqueo) => {
    for (const [s, o] of [[0, -1], [L, 1]]) { bloqueo(s, 0, 1); cerco(bloqueo, [[s + o * 1.7, 1.2], [s + o * 1.7, 6.2]], .8); cerco(bloqueo, [[s - o * .3, 2], [s - o * .3, 7.6]], .4) }
    return ({ caja, viga, paño }) => {
      const dos = (a, b, c, d, col) => { paño(a, b, c, d, col); paño(d, c, b, a, col) }
      // Disco de chapa de canto al paso: s, y de los pies, d, giro.
      const disco = (s, y, d, giro) => {
        for (const k of lados) {
          const a = Array.from({ length: 11 }, (_, i) => [s + .3 * cos(i * PI / 5) * cos(giro) + k * .025 * sin(giro), y + .72 + .66 * sin(i * PI / 5), d - .3 * cos(i * PI / 5) * sin(giro) + k * .025 * cos(giro)])
          for (let i = 1; i < 9; i++) paño(a[0], a[k > 0 ? i : i + 1], a[k > 0 ? i + 1 : i], a[0], grana)
        }
      }
      const baranda = (a, b) => {
        for (const h of [.28, .52, .76, 1, 1.2]) viga([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], h > 1.1 ? .055 : .032, barra)
        const n = Math.max(1, Math.round(hypot(b[0] - a[0], b[2] - a[2]) / 1.5))
        for (let j = 0; j <= n; j++) { const q = (k) => a[k] + (b[k] - a[k]) * j / n; viga([q(0), q(1), q(2)], [q(0), q(1) + 1.2, q(2)], .045, barra) }
      }
      const tramo = (x, y0, d0, y1, d1) => {
        const n = Math.round((y0 - y1) / .19), w = .68, g = .34
        for (let j = 0; j < n; j++) caja(x, y0 - (j + .5) * (y0 - y1) / n - .07, d0 + (j + .5) * (d1 - d0) / n, 2 * w, .16, Math.abs(d1 - d0) / n + .04, 0xc4bcae)
        dos([x - w, y0 - .1 - g, d0], [x + w, y0 - .1 - g, d0], [x + w, y1 - .1 - g, d1], [x - w, y1 - .1 - g, d1], 0xc9c0ae)
        for (const k of lados) { dos([x + k * w, y0, d0], [x + k * w, y1, d1], [x + k * w, y1 - .1 - g, d1], [x + k * w, y0 - .1 - g, d0], crema); baranda([x + k * w, y0, d0], [x + k * w, y1, d1]) }
      }
      caja(L / 2, H - .5, 0, L + 1.6, 1, .3, crema); caja(L / 2, H - .08, 0, L + 1.6, .16, 1.75, crema)
      for (const k of lados) { caja(L / 2, H - .55, k * .72, L + 1.6, 1.1, .2, crema); baranda([-.8 + (k < 0 ? 1.5 : 0), H, k * .82], [L + .8 - (k < 0 ? 1.5 : 0), H, k * .82]) }
      for (let j = 0; j <= 9; j++) disco(j * L / 9, H, .82, PI / 2)
      for (const [s, o] of [[0, -1], [L, 1]]) {
        const x = s + o * 1.7, dN = -4
        caja(s, (H - 1) / 2, 0, 1.15, H - 1, 1.7, 0x9d9a92); caja(s, H - 1.5, 0, 1.17, 1, 1.72, 0xc9c1b0)
        baranda([s + o * .8, H, -.82], [s + o * .8, H, .82]); disco(s + o * .8, H, .82, 0); disco(s + o * .8, H, -.82, 0)
        tramo(s, H, -.82, alto, dN); tramo(x, alto, dN, medio, -.8); tramo(x, medio, .8, .15, 6.2)
        // Descanso norte y meseta del pilar.
        caja((s + x) / 2, alto - .14, dN - .7, 1.7 + 1.4, .28, 1.4, crema); caja(x, medio - .14, 0, 1.4, .28, 1.62, crema)
        baranda([s - o * .68, alto, dN - 1.4], [x + o * .68, alto, dN - 1.4]); for (const q of [s - o * .68, x + o * .68]) baranda([q, alto, dN], [q, alto, dN - 1.4])
        baranda([x + o * .68, medio, -.8], [x + o * .68, medio, .8])
        for (const [q, y, d] of [[s - o * .68, alto, dN - 1.4], [x + o * .68, alto, dN - 1.4], [x + o * .68, alto, dN], [x + o * .68, medio, -.8], [x + o * .68, medio, .8], [x - o * .68, medio, .9], [x + o * .68, .15, 6.2], [x - o * .68, .15, 6.2]]) disco(q, y, d, 0)
        caja(x, .85, 3.4, .3, 1.5, .3, 0xcac1ae)
        // Zapata y murete que separa la escalera de la vía.
        caja(s + o * .9, .18, 3, 3.6, .1, 8.4, 0xcbc6ba); caja(s - o * .3, .62, 4.8, .2, .95, 6, 0xe2dfd6)
      }
    }
  }, { apoyos: [[0, 0], [L, 0]] })
}

export function plazasNoreste(conjunto) {
  for (const f of [canchaTechada, canchaBasquet, plazuela, parqueLongitudinal, trianguloDeJuegos, plazaFlores, medianaJardin, cincoEsquinas, pasarela]) f(conjunto)
}
