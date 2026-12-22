// Gradas de Ballivián, árboles, postes y coches parados del límite de la ciudad.
// Las gradas, de las panorámicas de La Plata y del satélite de 2026; el resto,
// de las panorámicas de San Felipe y La Plata, y los coches de la Soria, del satélite.
import { altitude } from '../grade'
import { tinte } from '../piezasBolivarEste'

const { hypot, atan2, max, min, abs, round } = Math
const mezcla = (a, b, t) => a + (b - a) * t
// Punto a s metros del extremo izquierdo de una fachada y d metros hacia la calle.
const linea = (x0, z0, x1, z1) => {
  const L = hypot(x1 - x0, z1 - z0), u = (x1 - x0) / L, v = (z1 - z0) / L
  return Object.assign((s, d) => [x0 + u * s - v * d, z0 + v * s + u * d], { giro: atan2(u, v), L })
}

// Bordillos norte y sur de Ballivián entre La Plata y la Soria.
const norte = [[-1123.5, 1700], [-1061.4, 1719.4], [-1040, 1722.5]], sur = [[-1125.2, 1703.7], [-1092.9, 1713.1], [-1039.4, 1724.7]]
const sobre = (q, x) => { const i = x < q[1][0] ? 0 : 1, [a, b] = q[i], [c, d] = q[i + 1]; return [x, mezcla(b, d, (x - a) / (c - a))] }
// Sesgo del peldaño para que quede a escuadra con la calle.
const sesgo = (x) => x < -1094 ? 2.2 : x > -1062 ? .6 : mezcla(2.2, .6, (x + 1094) / 32)
const par = (x) => [sobre(norte, x), sobre(sur, x - sesgo(x))]
const cruce = ([[a, b], [c, d]], t) => [mezcla(a, c, t), mezcla(b, d, t)]

// Los peldaños siguen la rasante: su huella no se aparta de ella más de lo que
// sube uno, así que se camina sin cambiar el relieve.
function peldaños() {
  const alza = (x) => altitude(...cruce(par(x), .5)), o = []
  let x = -1123.2, y = alza(x)
  for (let q = x + .1; q < -1043.4; q += .1) if (abs(alza(q) - y) > .165 || q - x > 3.6) { o.push([x, q]); x = q; y = alza(q) }
  o.push([x, -1043.4])
  return o
}
const macizos = [[-1121.4, -1116.6], [-1116, -1111.2], [-1110.6, -1105.4], [-1104.8, -1099.8]]
const faroles = [[-1119.5, 1705.4], [-1105.5, 1709.7], [-1091.2, 1712.4], [-1078.6, 1720.4], [-1062.2, 1722.4]]

function gradasBallivian(conjunto) {
  const O = [-1096, 1712], P = ([x, z], y) => [x - O[0], y, z - O[1]]
  conjunto(...O, 0, (bloqueo, arbol) => {
    for (const [a, b] of macizos) for (const t of [.2, .5, .8]) { const [x, z] = cruce(par(mezcla(a, b, t)), .8); bloqueo(x - O[0], z - O[1], 1.05) }
    for (const [x, z] of faroles) bloqueo(x - O[0], z - O[1], .2)
    for (const [x, t, h, f] of [[-1118.8, .8, 7.4, 'bare'], [-1114.4, .84, 6.2, 'copa'], [-1108.6, .8, 8, 'bare'], [-1102, .82, 7, 'bare'], [-1084.6, .92, 4.2, 'copa']]) { const [a, b] = cruce(par(x), t); arbol(a - O[0], b - O[1], h, f) }
    return ({ paño, viga, tubo, globo }) => {
      const cara = (a, b, c, d, k) => { paño(a, b, c, d, k); paño(d, c, b, a, k) }
      let antes
      peldaños().forEach(([a, b], i) => {
        const A = par(a), B = par(b), y = max(...[0, .5, 1].flatMap((t) => [0, .25, .5, .75, 1].map((u) => altitude(...cruce(par(mezcla(a, b, t)), u))))) + .05, k = i % 2 ? 0xb3a99b : 0xaca192
        for (const [t, u] of [[0, .5], [.5, 1]]) paño(P(cruce(A, t), y), P(cruce(A, u), y), P(cruce(B, u), y), P(cruce(B, t), y), k)
        for (const j of [0, 1]) cara(P(A[j], y), P(B[j], y), P(B[j], altitude(...B[j]) - .1), P(A[j], altitude(...A[j]) - .1), 0x9b9184)
        // Contrahuella y canto claro del lado que baja.
        const sube = antes == null || y > antes, [E, y0] = sube ? [A, antes ?? y - .16] : [A, antes], alto = max(y, y0), bajo = min(y, y0)
        cara(P(E[0], bajo - .02), P(E[1], bajo - .02), P(E[1], alto), P(E[0], alto), 0x8b8175)
        const q = par(sube ? a + .06 : a - .06)
        paño(P(sube ? E[0] : q[0], alto + .005), P(sube ? E[1] : q[1], alto + .005), P(sube ? q[1] : E[1], alto + .005), P(sube ? q[0] : E[0], alto + .005), 0xd2c7b4)
        antes = y
      })
      const F = par(-1043.4); cara(P(F[0], antes), P(F[1], antes), P(F[1], altitude(...F[1]) - .1), P(F[0], altitude(...F[0]) - .1), 0x8b8175)
      // Arriates escalonados de borde rojo con interior encalado.
      for (const [a, b] of macizos) {
        const Q = [[a, .62], [b, .62], [b, .985], [a, .985]].map(([x, t]) => cruce(par(x), t)), y = max(...Q.map((p) => altitude(...p))) + .55
        const c = Q.reduce(([m, n], [x, z]) => [m + x / 4, n + z / 4], [0, 0]), D = Q.map(([x, z]) => [mezcla(x, c[0], .11), mezcla(z, c[1], .11)])
        paño(...Q.map((p) => P([mezcla(p[0], c[0], .1), mezcla(p[1], c[1], .1)], y - .12)), 0x8a7a58)
        Q.forEach((p, i) => {
          const j = (i + 1) % 4, q = Q[j], pie = (w) => altitude(...w) - .15
          cara(P(p, y), P(q, y), P(q, pie(q)), P(p, pie(p)), 0x9c4a3e)
          cara(P(D[i], y), P(D[j], y), P(D[j], y - .14), P(D[i], y - .14), 0xd9d2c4)
          paño(P(p, y), P(q, y), P(D[j], y), P(D[i], y), 0xb35a4a)
        })
      }
      // Barandas verdes a los dos lados del paso, cortadas en cada descanso.
      const verde = 0x3f8a5c
      for (const [a, b, t] of [[-1121.6, -1111, .56], [-1110.4, -1099.6, .56], [-1122.8, -1111, .03], [-1110.4, -1099, .03]]) {
        const n = round((b - a) / 1.8), p = (i, h) => { const w = cruce(par(mezcla(a, b, i / n)), t); return P(w, altitude(...w) + .12 + h) }
        for (let i = 0; i <= n; i++) viga(p(i, 0), p(i, .95), .05, verde)
        for (const h of [.35, .65, .95]) for (let i = 0; i < n; i++) viga(p(i, h), p(i + 1, h), h > .9 ? .055 : .035, verde)
      }
      for (const [x, z] of faroles) {
        const y = altitude(x, z), [s, , d] = P([x, z], 0)
        tubo(s, y + 2.6, d, .055, 5.2, 0xd9d9d2); tubo(s, y + .3, d, .1, .6, 0xa9a298); tubo(s, y + 5.25, d, .16, .1, 0x77736b); globo(s, y + 5.45, d, .22, 0xf2efe4)
      }
    }
  }, { cotaAbsoluta: true })
}

const calles = {
  sanFelipeSur: linea(-1060.6, 1780.1, -1146.1, 1766.2), sanFelipeNorte: linea(-1142, 1756, -1056.7, 1770),
  plataEste: linea(-1124.3, 1705.6, -1142, 1756), plataOeste: linea(-1153, 1754.1, -1134.5, 1702.6),
  soriaOeste: linea(-1081.8, 1879.6, -1060.6, 1780.1), ballivianSur: linea(-1134.5, 1702.6, -1210.4, 1672.9),
  plataSurEste: linea(-1146.1, 1766.2, -1180.1, 1862.4), plataSurOeste: linea(-1188.7, 1854.6, -1156.8, 1764.2),
  sanFelipePotosi: linea(-702.3, 1845.1, -801.5, 1828.7), sanFelipePagador: linea(-618.3, 1861.4, -691.9, 1847),
  potosiEste: linea(-801.5, 1828.7, -814, 1928.2), pagadorOeste: linea(-726.8, 1941.3, -702.3, 1845.1), pagadorEste: linea(-691.9, 1847, -716.3, 1943.2),
  velascoOeste: linea(-642.5, 1958.2, -618.3, 1861.4), velascoEste: linea(-606, 1862.8, -629.9, 1958.4),
  tarapacaOeste: linea(223.6, 959.7, 243.7, 886.5), santaBarbaraSur: linea(-907.4, 2046, -1010.1, 2027.2),
  velascoSurOeste: linea(-675.7, 2076.6, -648.5, 1967.8), velascoSurEste: linea(-633.7, 1973.7, -660.2, 2079.7),
}
// Calle, separación de la fachada y [abscisa, alto, porte] de cada árbol.
const podados = [
  ['sanFelipeSur', 1.35, [[17.3, 3.8, 'copa'], [22.6, 3.6, 'copa'], [27.6, 4.6], [32.5, 5.4], [39.2, 4.8], [45, 5.6], [54.3, 5.6], [60.2, 4.8], [74.6, 5.8]]],
  ['sanFelipeNorte', 1.4, [[72, 6.8]]],
  ['plataOeste', 1.2, [[19, 2.7, 'copa'], [22.2, 2.8, 'copa']]],
  ['soriaOeste', 1.4, [[24, 5.4], [38, 5.8], [47, 5.2], [58.4, 5.4], [69, 5.6], [78.6, 5.4], [87.4, 5.8], [95.6, 5.4]]],
  ['plataSurEste', 1.3, [[13, 5.6], [21.5, 5.2], [30, 5.8], [38.4, 5.4], [55, 5.6]]],
  ['sanFelipePotosi', 1.35, [[5, 5.8], [8, 5.2, 'copa'], [11.5, 5.6], [29.5, 6.2], [37, 5.4], [53, 5.8], [59.5, 5.2, 'copa'], [70, 6], [74, 5.4]]],
  ['sanFelipePagador', 1.35, [[10.5, 5.8], [28, 5.4], [45, 6], [51.5, 5.2, 'copa'], [57, 5.6], [63.5, 5.8]]],
  ['velascoOeste', 1.4, [[8, 6.2], [14, 5.8], [26, 6.4], [38, 5.6], [43, 6], [62, 6.4], [74, 5.8], [85, 6.2], [92, 5.6]]],
  ['velascoEste', 1.4, [[2, 6], [48, 6.4], [54, 5.8], [60, 6.2], [66.5, 5.6], [71, 6], [95, 5.8]]],
  ['velascoSurOeste', 1.4, [[14.6, 6], [21.5, 6.4], [27.4, 5.4], [45.3, 7], [52.3, 7.2], [63.8, 5.8], [89.8, 7], [100.8, 5.8]]],
  ['velascoSurEste', 1.4, [[4.8, 12], [20.8, 11.4], [35.5, 10.8], [81.6, 9.6], [88, 11], [103.5, 9]]],
]
// Matas y arbolitos del callejón ajardinado que baja de Santa Bárbara: [x, z, alto].
const jardin = [
  [-1013.6, 2036.6, 4.2], [-1015.4, 2040, 3.8], [-1016.2, 2048.7, 4.6], [-1021.9, 2060.9, 3.6], [-1023.2, 2065.6, 3.4], [-1020.6, 2066.9, 4.6],
  [-1021.4, 2071.7, 4.8], [-1024.9, 2076.9, 3.8], [-1030.1, 2094.7, 3.6], [-1031.8, 2098.1, 4], [-1024.9, 2100.3, 3.8], [-1027.1, 2104.2, 4.4],
]
// Farolas de brazo de Velasco Galvarro, con su poste naranja.
const farolas = [['velascoSurOeste', 1.6, [19.3, 60, 99.4]], ['velascoOeste', 1.6, [32, 68]]]
const palos = [
  ['sanFelipeSur', 1.5, [[4.8, 9, 0xc3bfb4], [31, 7.2, 0xc3bfb4], [48.8, 10.4, 0x8a6448]]], ['sanFelipeNorte', 1.5, [[7.8, 8.8, 0x9a7a4a], [40.3, 7.6, 0xa9a69c], [79, 7.8, 0xb9b6ac]]],
  ['plataEste', 1.35, [[49.8, 7.6, 0x9a7a52], [12, 7.4, 0x9a7a52]]], ['plataOeste', 1.35, [[28.4, 8.2, 0xb5b2a8]]], ['soriaOeste', 1.5, [[98.6, 7.4, 0xc3bfb4], [64, 7.6, 0xc3bfb4], [30, 7.6, 0x8a6448]]],
  ['plataSurOeste', 1.35, [[88.6, 9.2, 0xc3bfb4], [52, 8, 0x8a6448]]], ['ballivianSur', 1.4, [[10, 6.4, 0xb5b2a8], [35.8, 6.6, 0xb5b2a8], [52.8, 7.2, 0xc3bfb4]]],
  ['sanFelipePotosi', 1.5, [[28, 8.4, 0xc3bfb4], [62, 8.2, 0x8a6448], [91, 8, 0xb9b6ac], [98, 9, 0xc3bfb4]]], ['sanFelipePagador', 1.5, [[51, 8.6, 0xc3bfb4]]],
  ['potosiEste', 1.35, [[39, 8.2, 0x9a7a52], [80, 8, 0xb5b2a8]]], ['pagadorEste', 1.35, [[20, 8.4, 0xc3bfb4], [95.5, 8.8, 0xb9b6ac]]],
  ['tarapacaOeste', 1.6, [[4.6, 7.4, 0xc3bfb4], [6.4, 6.8, 0xb9b6ac], [46.4, 8.6, 0xb5a08c]]],
  ['santaBarbaraSur', 1.5, [[3, 8, 0x8a6448], [36, 8, 0x8a6448], [69, 8, 0x8a6448], [101, 8, 0x8a6448]]],
  ['velascoSurOeste', 1.6, [[49.6, 7.2, 0x7a5a44], [95, 7.8, 0x7a5a44]]], ['velascoSurEste', 1.6, [[108.4, 11.4, 0x6b4a3c]]],
]
export function mobiliarioCinturon(conjunto) {
  gradasBallivian(conjunto)
  for (const [k, d, lista] of podados) for (const [s, h, porte = 'bare'] of lista) {
    const c = calles[k]
    conjunto(...c(s, d), 0, (_, arbol) => { arbol(0, 0, h, porte); return ({ caja }) => caja(0, .1, 0, .9, .08, .9, 0x7d6b52, -c.giro) }, { enAcera: true })
  }
  for (const [x, z, h] of jardin) conjunto(x, z, 0, (_, arbol) => { arbol(0, 0, h, 'copa'); return ({ caja }) => caja(0, .16, 0, 1.7, .2, 1.7, 0x7a7452, .3) })
  for (const [k, d, lista] of palos) for (const [s, h, color] of lista) {
    const c = calles[k]
    conjunto(...c(s, d), 0, (bloqueo) => {
      bloqueo(0, 0, .2)
      return ({ caja, tubo }) => {
        tubo(0, h / 2, 0, .12, h, color); caja(0, h - .5, 0, .1, .1, 1.7, tinte(color, .8), c.giro)
        for (const q of [-.7, -.3, .3, .7]) caja(Math.sin(c.giro) * q, h - .38, Math.cos(c.giro) * q, .07, .16, .07, 0x5b4a40)
        tubo(.02, h - 1.7, .2, .17, .55, 0x6d7072)
      }
    }, { enAcera: true })
  }
  for (const [k, d, lista] of farolas) for (const s of lista) {
    const c = calles[k], u = -Math.cos(c.giro), v = Math.sin(c.giro)
    conjunto(...c(s, d), 0, (bloqueo) => {
      bloqueo(0, 0, .2)
      return ({ tubo, viga, caja }) => {
        const brea = 0xb5622f
        tubo(0, 4.4, 0, .1, 8.8, brea); tubo(0, .5, 0, .14, 1, brea)
        viga([0, 8.7, 0], [u * 1.7, 10.7, v * 1.7], .09, brea); caja(u * 1.9, 10.75, v * 1.9, .26, .16, .6, 0x8d8f8c, c.giro + Math.PI / 2)
      }
    }, { enAcera: true })
  }
}
// Coches arrimados al bordillo: [calle, separación, abscisas].
const flota = ['hatch', 'wagon', 'jeep', 'sedan', 'micro', 'wagon', 'hatch'], pinturas = [0xd9dcdc, 0x3a4450, 0xf0efe8, 0x8f2f2f, 0x5f87a6, 0xb9bcbc, 0x2b2c30]
export function cochesCinturon(aparcado) {
  let n = 0
  for (const [k, d, lista] of [
    ['soriaOeste', 3.1, [13, 19.4, 27, 41.8, 52.6, 63.2, 73.8, 82.6]], ['sanFelipeSur', 3, [16.6, 65]], ['plataSurEste', 2.9, [9.4, 44]], ['plataSurOeste', 2.9, [66, 91.4]], ['plataEste', 2.7, [33.8]], ['ballivianSur', 3, [24, 56.6]],
    ['sanFelipePotosi', 3, [41, 66]], ['sanFelipePagador', 3, [20]], ['potosiEste', 2.9, [22, 57]], ['pagadorOeste', 2.9, [24, 63]], ['pagadorEste', 2.9, [41]],
    ['velascoOeste', 3.1, [19.6, 55.4, 79]], ['velascoEste', 3.1, [30, 82]], ['velascoSurOeste', 3.1, [73.6, 80.6]], ['velascoSurEste', 3.1, [59.6]],
  ]) for (const s of lista) { const c = calles[k]; aparcado(...c(s, d), c.giro + (n % 3 ? 0 : Math.PI), flota[n % 7], pinturas[(n * 3) % 7], 0x2879ae, 50100 + (n >> 2)); n++ }
}
