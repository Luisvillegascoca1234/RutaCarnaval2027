import { jardineras } from '../anchosPanamericana'
import { random } from '../path'
import { BREA, GRIETA, PARCHE, PARCHE_VIEJO, PIEL, TAPA, tonoDeParche } from './pintura'
import { cuadra, enLinea, red } from './red'
import { pasoPeatonal } from './uso'

// Lo que se ve pintado, cuarteado o sellado en las fotos de cada cuadra, fuera de lo que ya
// ponen pavimentoCentro.js y las tablas del recorrido.
//   [x, z, marcas] con x, z en el medio de la cuadra. Las medidas van en metros: s desde la
//   primera boca (negativo, desde la última) y d desde el eje, positivo a la derecha.
//   raya, linea: d de cada discontinua blanca y de cada corrida amarilla · doble: amarilla al eje
//   paso, alto: [s, a qué lado para el coche] · pare: [s, d, sentido] · rombo: [s, d, sentido]
//   flecha: [s, d, sentido, gira a la izquierda] · parches: [s, d, ancho, largo] · tapas: [s, d]
//   cebra: s de la que ya estaba, para cortar ahí las líneas · tenue: pintura casi borrada
//   piel, grieta, brea: cuánta (0 a 1)
const cuadras = [
  // La Paz
  [-729, -53, { raya: [0] }],
  [-717, 74, { raya: [0.2] }],
  [-739, -166, { raya: [0] }],
  [-707, 200, { raya: [0] }],
  [-697, 325, { raya: [0] }],
  [-683, 445, { raya: [0] }],
  // Soria Galvarro
  [-774, 975, { raya: [0.2], linea: [1.95], rombo: [[62, 0.3, 1]], cebra: [83] }],
  [-808, 1066, { raya: [0.2], linea: [1.95], cebra: [88] }],
  [-839, 1156, { raya: [0] }],
  [-885, 1274, { raya: [0.6], linea: [5.2], cebra: [17] }],
  // Cochabamba, Caro, Herrera y Montesinos
  [-1079, 821, { paso: [[-0.2, -1]] }],
  [-344, 1049, { raya: [0] }],
  [-323, 971, { raya: [0.3], linea: [2.2], cebra: [86] }],
  [-419, 939, { raya: [0.3], linea: [2.2] }],
  [-145, 774, { raya: [-0.5] }],
  [-65, 797, { raya: [-0.5] }],
  [67, 833, { rombo: [[92, 2.6, 1]] }],
  [-484, 816, { raya: [-0.6], tenue: true }],
  [-393, 835, { raya: [-0.6], tenue: true }],
  // Sargento Flores y la villa del norte
  [-669, -210, { raya: [-1, 1] }],
  [-671, -199, { raya: [0], tenue: true }],
  [-146, -26, { tapas: [[10, 1.7]] }],
  [-80, -182, { raya: [0.4], flecha: [[-9, 0.4, 1, 1]] }],
  [22, -310, { raya: [-0.5], linea: [2.3] }],
  [-45, -184, { raya: [0] }],
  [102, -165, { raya: [0] }],
  [116, -224, { raya: [0] }],
  [39, -242, { raya: [0], piel: 0.15 }],
  // Tejerina, León y el sur
  [202, 683, { raya: [-1.8, 1.8], tenue: true }],
  [-1219, 1506, { raya: [0] }],
  [-1140, 1593, { raya: [0] }],
  [-1198, 1572, { raya: [0] }],
  [103, 595, { raya: [0], tenue: true }],
  [164, 611, { raya: [0], tenue: true }],
  [203, 621, { raya: [0], tenue: true }],
  // Del centro al cerro
  [-1530, 1149, { raya: [0] }],
  [-831, 851, { raya: [0.3] }],
  [-1085, 1574, { raya: [0] }],
  [-1480, 1266, { raya: [0] }],
  [-1505, 1341, { raya: [0] }],
  [-1088, 1433, { raya: [0] }],
  [-1234, 1419, { paso: [[-0.2, -1]], flecha: [[-9, -0.8, 1]] }],
  [-1585, 1182, { paso: [[0.2, 1]] }],
  [-170, 394, { paso: [[0.2, 1]] }],
  [-228, 276, { alto: [[2.4, -1]] }],
  // 6 de Octubre: dos sentidos y paradas pintadas
  [-435, -263, { doble: true, cebra: [10] }],
  [-453, -147, { doble: true, pare: [[25.5, -2.4, -1]], cebra: [20] }],
  [-468, -51, { doble: true, cebra: [128] }],
  [-560, 564, { doble: true, pare: [[55.5, 2.2, 1]], cebra: [61] }],
  [-575, 666, { doble: true, cebra: [58] }],
  // Raika Bakovic, con la escuela a media cuadra
  [-13, 495, { doble: true, paso: [[76, 0]], pare: [[70.5, 2.9, 1]], rombo: [[62, 2.9, 1]] }],
  [116, 10, { brea: 0.7 }],
  [128, -37, { brea: 0.7 }],
  [136, -72, { brea: 0.8, paso: [[0.2, 0]], parches: [[13, -0.4, 1.1, 2.6]] }],
  [144, -104, { raya: [-0.6], tenue: true, brea: 0.6 }],
  [153, -134, { brea: 0.6, piel: 0.35 }],
  [167, -189, { grieta: 0.6, piel: 0.3 }],
  [152, -276, { raya: [-0.6], tenue: true }],
  [121, -345, { linea: [2.1] }],
  [-101, 841, { paso: [[0.2, 1]] }],
  // Potosí
  [-418, 323, { paso: [[-0.2, -1]], brea: 0.7 }],
  [-431, 435, { brea: 0.8 }],
  [-450, 562, { linea: [2.2] }],
  [-404, 206, { brea: 1 }],
  // Velasco Galvarro
  [-241, 453, { linea: [2.8], flecha: [[40, 0.9, 1]] }],
  [-274, 581, { linea: [2.7], cebra: [3] }],
  [-301, 681, { linea: [2.5] }],
  [-328, 781, { linea: [2.4], flecha: [[-12, 0.9, 1]] }],
  // Avenida Brasil: asfalto cuarteado de punta a punta
  [-41, 989, { piel: 1 }],
  [-33, 991, { piel: 0.6, parches: [[96, -4.6, 1, 6.5], [88, -3.8, 1.6, 2.2]] }],
  [-9, 863, { piel: 0.75, grieta: 0.5 }],
  [-59, 1083, { piel: 0.5 }],
  [147, 325, { piel: 1, grieta: 0.4 }],
  [159, 339, { piel: 0.4 }],
  [173, 283, { piel: 0.5, parches: [[12, 3.6, 1.7, 3.4], [16, 2.4, 1.1, 1.6]] }],
  // Héroes del Chaco
  [67, -252, { piel: 1 }],
  [4, -17, { piel: 0.4, grieta: 0.5 }],
  // Rodríguez, San Felipe y pasajes
  [161, 470, { parches: [[90, 1.4, 1.5, 3], [94, -0.6, 0.8, 1.7]] }],
  [314, 636, { grieta: 0.6 }],
  [-839, 1814, { grieta: 0.6 }],
]

// Bordillos pintados de amarillo: Caro, dos cuadras de Soria Galvarro y Montesinos.
const amarillos = [
  [-282.5, 981.84, -365.55, 952.75, -366.47, 952.34, -379.75, 947.9, -380.71, 947.63, -453.86, 923.57],
  [-892.23, 1293.67, -919.73, 1376.22, -920.16, 1377.13],
  [-761.19, 934.39, -791.06, 1012.9, -791.55, 1013.78],
  [-508.25, 814.77, -448.79, 828.39, -447.84, 828.73, -434.99, 831.55, -433.94, 831.35, -432.92, 831.37, -431.93, 831.52, -382.72, 840.36],
]

const BLANCO = 0xe8e4d7, TENUE = 0xaaa79f, AMBAR = 0xe7b657
const { PI, abs, atan2, ceil, floor, hypot, max, min, round, sin } = Math
const LAMINA = [[0.012, 0.99], [0.108, 0.99], [0.108, 0.62], [0.012, 0.62]]

// Letras en una celda de ancho y alto 1.
const LETRAS = [
  [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.48], [0, 0.48, 1, 0.48]],
  [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.36, 0.8, 0.36]],
  [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.48], [0, 0.48, 1, 0.48], [0.4, 0.48, 1, 0]],
  [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.52, 0.8, 0.52], [0, 0, 1, 0]],
]

// Panamericana: cebras de Petot y de Camacho, de acera a acera por el hueco de la
// jardinera, y el sombreado amarillo donde se juntan las dos calzadas.
function panamericana(e) {
  const [a, b, c] = jardineras
  for (const [p, q, vieja, nueva] of [[a.at(-1), b[0], 8.6, 9], [b.at(-1), c[0], 9.4, 9]]) {
    const L = hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L, x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2
    const giro = atan2(dx, dz)
    for (const [semi, d] of [[vieja / 2 - 0.3, -vieja / 2 - 0.3], [nueva / 2 - 0.3, nueva / 2 + 0.3]])
      pasoPeatonal(e, { punto: (s, t) => [x + dx * s - dz * (t + d), z + dz * s + dx * (t + d)], semi, giro, s: 0, color: BLANCO, semilla: round(abs(x + d)) })
  }
  const fin = c.at(-1), junta = [fin, [-1354.6, 1632], [-1347.6, 1645]]
  junta.slice(1).forEach(([x, z], i) => {
    const [u, v] = junta[i], L = hypot(x - u, z - v), n = round(L / 1.9)
    for (let k = i ? 0 : 1; k < n; k++) e.poner(k % 4, u + ((x - u) * k) / n, v + ((z - v) * k) / n, atan2(x - u, z - v) + 0.95, 0.4, 3, AMBAR)
  })
}

export function pintura(e) {
  panamericana(e)
  const { arcos } = red(), medios = arcos.map((a) => enLinea(a.puntos, a.largo / 2))
  for (const [x, z, marcas] of cuadras) {
    let cual = 0
    medios.forEach((m, i) => { if (hypot(m.x - x, m.z - z) < hypot(medios[cual].x - x, medios[cual].z - z)) cual = i })
    pintarCuadra(e, arcos[cual], marcas)
  }
}

function pintarCuadra(e, a, { raya = [], linea = [], doble, paso = [], alto = [], pare = [], rombo = [], flecha = [], parches = [], tapas = [], cebra = [], piel, grieta, brea, tenue }) {
  const { L, semi, punto: medido } = cuadra(a), r = random(abs(round(a.puntos[0][0] * 5 + a.puntos[0][1] * 3)) + 7)
  const desde = (s) => (s < 0 ? L + s : s), punto = (s, d) => medido(desde(s), d)
  const giro = (s) => { const q = enLinea(a.puntos, a.bocas[0] + desde(s)); return atan2(q.dx, q.dz) }
  const trazo = ([x, z], [X, Z], ancho, color, trozo) => e.poner(floor(r() * 4), (x + X) / 2, (z + Z) / 2, atan2(X - x, Z - z), ancho, hypot(X - x, Z - z), color, undefined, trozo)
  // Vista por quien llega: u a su derecha y v hacia delante.
  const frente = (s, d, sentido) => (u, v) => medido(desde(s) + sentido * v, d + sentido * u)
  const blanco = tenue ? TENUE : BLANCO

  // Ninguna línea pisa un paso de peatones.
  const cortes = [...cebra, ...paso.map(([s]) => desde(s))].sort((a, b) => a - b), libre = (s) => cortes.every((c) => abs(c - s) > 3.6)
  for (const d of raya) for (let s = 4 + 2 * r(); s < L - 5; s += 5.7) if (r() > (tenue ? 0.25 : 0.06) && libre(s + 1.3)) trazo(punto(s, d), punto(s + 2.2 + 0.8 * r(), d), 0.12, blanco)
  const seguida = (d, ancho, color) => [0, ...cortes, L].forEach((c, i, todos) => {
    const a = i ? c + 2 : 0, b = todos[i + 1] === L ? L : todos[i + 1] - 2, n = ceil((b - a) / 6)
    for (let k = 0; k < n; k++) trazo(medido(a + (k * (b - a)) / n, d), medido(a + ((k + 1) * (b - a)) / n, d), ancho, color, [0.02, 0.98])
  })
  for (const d of linea) seguida(d, 0.1, AMBAR)
  if (doble) for (const d of [-0.117, 0.117]) seguida(d, 0.096, AMBAR)
  for (const [s, lado] of paso) pasoPeatonal(e, { punto, semi, giro: giro(s), s: desde(s), alto: lado, color: blanco, semilla: round(L) })
  for (const [s, lado] of alto) for (const k of [0, lado * 1.1]) trazo(punto(s + k, -semi + 0.3), punto(s + k, semi - 0.3), 0.24, blanco)
  for (const [s, d, sentido] of pare) {
    const p = frente(s, d, sentido)
    LETRAS.forEach((letra, i) => letra.forEach(([x, y, X, Y]) => {
      const u = (i - 1.5) * 0.74 - 0.24, tumbada = y === Y, k = tumbada ? 0.08 : 0
      trazo(p(u + x * 0.48 - k, (y - 0.5) * 2.3), p(u + X * 0.48 + k, (Y - 0.5) * 2.3), tumbada ? 0.32 : 0.16, BLANCO)
    }))
  }
  for (const [s, d, sentido] of rombo) escuela(e, frente(s, d, sentido), trazo)
  for (const [s, d, sentido, gira] of flecha) {
    const p = frente(s, d, sentido), cara = (...q) => e.cara(0, q, LAMINA, blanco)
    trazo(p(0, -1.9), p(0, gira ? 0.5 : 0.7), 0.24, blanco)
    if (gira) cara(p(0.12, 0.45), p(-0.7, 1.05), p(-0.7, 1.35), p(0.12, 0.85)), cara(p(-0.65, 0.62), p(-0.65, 1.78), p(-1.5, 1.2), p(-1.5, 1.2))
    else cara(p(-0.45, 0.6), p(0.45, 0.6), p(0, 1.9), p(0, 1.9))
  }

  for (const [s, d, ancho, largo] of parches) e.poner(r() < 0.5 ? PARCHE : PARCHE_VIEJO, ...punto(s, d), giro(s), ancho, largo, tonoDeParche(0.25 + 0.5 * r()), [r() - 0.5, r() - 0.5])
  for (const [s, d] of tapas) e.poner(TAPA, ...punto(s, d), r() * 6, 1.5, 1.5)
  // El asfalto se cuartea bajo las ruedas, por rachas: donde la base cedió se abre entero.
  if (piel) {
    const fase = r() * 7, huellas = a.carriles.flatMap((c) => [c - 0.75, c + 0.75]).map((d) => max(1.2 - semi, min(semi - 1.2, d)))
    for (const [i, d] of huellas.entries()) for (let s = 1.5; s < L - 1; s += 1.3 + 0.5 * r()) {
      const racha = 0.5 + 0.28 * sin(s / 7.3 + fase + i * 0.6) + 0.22 * sin(s / 2.9 + fase * 3 + i)
      if (racha < 1 - piel * 0.78) continue
      const talla = 1.5 + 1.2 * r() * (0.4 + 0.6 * piel)
      e.poner(PIEL, ...punto(s, d + (r() - 0.5) * 0.7), r() * 6.3, talla, talla * (1 + 0.3 * r()))
    }
  }
  // La del eje, donde se juntan las dos pasadas de asfalto, y las de frío, de lado a lado.
  const vaiven = (s) => 0.22 * sin(s / 3.1) + 0.14 * sin(s / 1.3 + 2)
  if (grieta) {
    for (let s = 3; s < L - 5; s += 4.7) if (r() < grieta + 0.2) e.poner(GRIETA, ...punto(s + 2.4, vaiven(s)), giro(s) + PI / 2 + 0.07 * sin(s), 5.1, 0.72)
    for (let s = 6 + 8 * r(); s < L - 4; s += (7 + 9 * r()) / grieta) e.poner(GRIETA, ...punto(s, (r() - 0.5) * semi * 0.6), giro(s) + (r() - 0.5) * 0.3, semi * (1 + 0.6 * r()), 0.7)
  }
  if (brea) {
    for (let s = 2 + 10 * r(); s < L - 8; ) {
      const hasta = min(L - 1, s + 9 + 22 * r()), linea = [], d = (r() - 0.5) * 0.5
      for (let t = s; t < hasta; t += 1.4) linea.push(punto(t, d + vaiven(t)))
      if (linea.length > 1) e.curva(BREA, linea, 0.32, 0xffffff, s)
      s = hasta + (4 + 14 * r()) / brea
    }
    for (let s = 5 + 9 * r(); s < L - 4; s += (6 + 9 * r()) / brea) {
      const lado = r() < 0.5 ? -1 : 1, desde = lado * (semi - 0.3), hasta = r() < 0.5 ? 0 : -lado * semi * (0.4 + 0.5 * r()), sesgo = (r() - 0.5) * 2.4
      e.curva(BREA, [0, 0.25, 0.5, 0.75, 1].map((t) => punto(s + sesgo * t + 0.35 * (r() - 0.5), desde + (hasta - desde) * t)), 0.3, 0xffffff, s * 1.7)
    }
  }
}

// Rombo de zona escolar: dos niños de la mano dentro del marco amarillo.
function escuela(e, p, trazo) {
  const w = 1.05, h = 2.1, marco = [[0, -h], [w, 0], [0, h], [-w, 0]]
  marco.forEach(([u, v], i) => trazo(p(u, v), p(...marco[(i + 1) % 4]), 0.17, AMBAR))
  for (const [u, k] of [[-0.3, 0.9], [0.3, 1.05]]) {
    const q = (x, y) => p(u + x * k, y * k - 0.1), caja = (...c) => e.cara(1, c.map((v) => q(...v)), LAMINA, AMBAR)
    caja([-0.1, 0.52], [0.1, 0.52], [0.1, 0.84], [-0.1, 0.84])
    caja([-0.2, -0.22], [0.2, -0.22], [0.11, 0.46], [-0.11, 0.46])
    for (const x of [-0.08, 0.08]) trazo(q(x, -0.24), q(x * 1.6, -0.78), 0.08, AMBAR)
    trazo(q(0.1, 0.36), q(0.27, -0.04), 0.07, AMBAR), trazo(q(-0.1, 0.36), q(-0.27, -0.04), 0.07, AMBAR)
  }
}

// true donde el bordillo va de amarillo; null donde manda la regla general.
export const bordilloPintado = (x, z) => amarillos.some((p) => p.some((_, i) => {
  if (i % 2 || i + 3 >= p.length) return false
  const [a, b, c, d] = p.slice(i, i + 4), L = hypot(c - a, d - b), s = ((x - a) * (c - a) + (z - b) * (d - b)) / L
  return s > -1 && s < L + 1 && abs((x - a) * (d - b) - (z - b) * (c - a)) < 0.7 * L
})) || null
