// Pisos de la segunda mitad del recorrido: plaza, Presidente Montes, Petot, Cívica, Junín y Santuario.
// Según las panorámicas de agosto de 2015: toda la calzada es asfalto viejo menos la Linares.
import { AMBAR, plazaPoint } from '../frentePlaza'
import { ACEITE, GRIETA, PARCHE, PARCHE_VIEJO, PIEL, REGISTRO, SUMIDERO, TAPA, tonoDeParche } from './pintura'
import { CEMENTO, HEXAGONAL, LOSETA, MOSAICO } from './tipos'
import { pasoPeatonal, tramo, usoDeCalle } from './uso'

const { PI, atan2, cos, hypot, sin } = Math, MEDIA = PI / 2

export const calzadas = [
  [HEXAGONAL, 4.7, -1371.6, 924.6, -1355.7, 870], // Linares, de la curva de Junín hacia el norte
]

// Por el bordillo, en metros de la plaza (u hacia La Plata, v hacia Sucre).
const plaza = (tipo, color, ...uv) => [tipo, color, ...uv.flatMap((_, i) => (i % 2 ? [] : plazaPoint(uv[i], uv[i + 1])))]
const GRIS = 0x9c9a94, CLARO = 0xb4afa3, ROJIZO = 0xa88a7a

export const aceras = [
  // La Plata, Mier y Bolívar frente a la plaza: mosaico menudo gris.
  plaza(MOSAICO, GRIS, 60.9, -44.8, 58.5, 2.8), plaza(MOSAICO, GRIS, 58.1, 20.5, 56.6, 41),
  plaza(MOSAICO, GRIS, 52.2, -52.5, -35.5, -51.9),
  plaza(MOSAICO, GRIS, -31.9, 50.8, 45.2, 50.8),
  // La Plata y Montes al norte de Mier.
  plaza(CEMENTO, ROJIZO, 60.1, -56.4, 63.4, -139.3), plaza(CEMENTO, null, 57.8, -138.3, 54.4, -54.6),
  plaza(CEMENTO, null, -34.5, -141.8, -37.7, -54.2), plaza(CEMENTO, null, -42.7, -54.9, -38.8, -141.3),
  // Montes al sur de Bolívar: cemento a un lado, losas con franja de mosaico al otro.
  plaza(LOSETA, CLARO, -40.7, 137.8, -37.4, 57), plaza(CEMENTO, null, -42.1, 56.5, -45.3, 139.4),
  // Mier de Montes a Petot, las dos aceras de cemento.
  [CEMENTO, null, -1040.9, 1140.6, -1290.7, 1064.1], [CEMENTO, CLARO, -1043.3, 1148.7, -1126.5, 1120, -1224, 1090.8, -1306.9, 1064],
  // Mier de Petot a la Cívica: losas grandes al norte y cemento basto al sur.
  [CEMENTO, CLARO, -1312.5, 1055.3, -1352.8, 1041.8], [CEMENTO, 0x99938a, -1320.2, 1059.8, -1370.6, 1042.1],
  // Petot de Bolívar a Mier.
  [CEMENTO, CLARO, -1335.2, 1149.8, -1309.7, 1065.4], [CEMENTO, CLARO, -1343.8, 1146.5, -1318.8, 1062.5],
  // Junín hasta el pie del Santuario.
  [CEMENTO, null, -1366.2, 920.7, -1338.3, 932.5, -1286.2, 952.3], [CEMENTO, null, -1390.3, 918.4, -1377.5, 918.7],
]

// Metros de la Cívica: x hacia la gradería, z de Mier a Junín.
const CIVICA = [-1372.122, 1037.372], RUMBO = 2.857026
const civica = (x, z) => [CIVICA[0] + cos(RUMBO) * x + sin(RUMBO) * z, CIVICA[1] - sin(RUMBO) * x + cos(RUMBO) * z]
const recta = (punto, a, b, c, d, semi, semilla) => tramo(...punto(a, b), ...punto(c, d), semi, semilla)

const BLANCO = 0xe9e5da, GASTADO = 0xcdc9be

export function marcas(e, stamp) {
  esquinasDePlaza(e)
  // Los tres carriles de la plaza, fuera de las plazas de estacionar. Su asfalto está entero:
  // ni remiendos ni brea, sólo alguna grieta fina.
  for (const [a, b, c, d, semi, semilla] of [
    [57.2, -34, 53.9, 34, 3.3, 611], [43, -48.7, -27, -48.7, 3.3, 877], [-41.8, -34, -41.9, 33, 3, 1291],
  ]) usoDeCalle(e, { ...recta(plazaPoint, a, b, c, d, semi, semilla), obra: 0, sumideros: false })
  for (const [u, v, giro, largo] of [[14.5, -49.6, 0.1, 2.6], [27, -45.9, 1.4, 2.2], [-41, -10.5, 0.06, 2.4], [-42.8, 9, 1.52, 3], [-39.6, 21, 0.2, 2.1], [58.9, -13, 0.2, 2.4], [55.6, 11, -0.12, 2.7]])
    e.poner(GRIETA, ...plazaPoint(u, v), giro - 0.3, largo, 0.42)
  // Rejilla en la esquina de Mier con La Plata.
  e.poner(SUMIDERO, ...plazaPoint(60.4, -51.2), 0.5, 0.52, 1.1)
  petot(e)
  avenidaCivica(e)
  subidaAlSantuario(e, stamp)
}

// Quien da la vuelta a la plaza dobla siempre a la izquierda: flecha curva y raya de alto
// en cada esquina, y un triángulo amarillo donde se cruzan los dos pasos.
function esquinasDePlaza(e) {
  const punto = plazaPoint, girar = (dx, dz) => atan2(dx, dz)
  const raya = (a, b, c, d) => {
    const [x, z] = punto(a, b), [X, Z] = punto(c, d)
    e.poner(1, (x + X) / 2, (z + Z) / 2, girar(X - x, Z - z), 0.36, hypot(X - x, Z - z), BLANCO)
  }
  raya(-28.9, -52, -29.6, -40.4)
  raya(48.6, -35.4, 60.2, -36)
  raya(-45.3, 34.2, -33.6, 34)
  raya(38.2, 39.4, 37.6, 50.5)
  // u, v del arranque y hacia dónde se circula.
  for (const [u, v, a, b] of [[-19.6, -47.3, -1, 0], [55.6, -26.4, 0, -1], [-40.8, 24.6, 0, 1], [28.4, 46.9, 1, 0]]) flecha(e, (s, d) => punto(u + a * s + b * d, v + b * s - a * d))
  for (const t of [[-33.6, -40.4, -38.4, -40.6, -33.8, -45.2], [42.6, 39.2, 47.4, 39.3, 42.7, 43.8]])
    for (let i = 0; i < 6; i += 2) {
      const [x, z] = punto(t[i], t[i + 1]), [X, Z] = punto(t[(i + 2) % 6], t[(i + 3) % 6])
      e.poner(2, (x + X) / 2, (z + Z) / 2, girar(X - x, Z - z), 0.42, hypot(X - x, Z - z) + 0.2, AMBAR)
    }
  // Al otro lado de la calzada se aparca en fila: recova, Mier norte y La Plata este.
  for (const [a, b, c, d] of [[-43.1, -31, -43.1, 30], [33, -50, -24, -49.8], [55.2, 30, 57.9, -30]]) {
    const L = hypot(c - a, d - b)
    for (let s = 0; s < L - 3; s += 5.7) {
      const t = (s + 1.6) / L
      e.poner(Math.round(s) % 4, ...punto(a + (c - a) * t, b + (d - b) * t), girar(...[0, 1].map((k) => punto(c, d)[k] - punto(a, b)[k])), 0.12, 3.1, GASTADO)
    }
  }
  // Rayado amarillo donde no se para, junto al bordillo de La Plata.
  for (const v of [-31.6, -30.7]) e.poner(1, ...punto(58.9, v), -0.3 - 1.05, 0.13, 2.2, AMBAR)
  // Desde Montes hasta la Petot, la fila va pegada al norte.
  for (const p of [[-1047, 1144.8, -1125, 1118.4], [-1134, 1115.6, -1212, 1090.8], [-1224, 1088, -1306.9, 1060.6]]) {
    const mier = tramo(...p, 2.7)
    for (let s = 9; s < mier.L - 7; s += 5.6) e.poner(Math.round(s) % 4, ...mier.punto(s, 0.7), mier.giro, 0.1, 2.2, GASTADO)
  }
}

// Flecha de giro a la izquierda: el asta se curva y acaba en punta. punto(avance, izquierda)
const LAMINA = [[0.012, 0.99], [0.108, 0.99], [0.108, 0.62], [0.012, 0.62]]
function flecha(e, punto) {
  const eje = (t) => [5.2 * t - 0.7 * t * t, 2.1 * t * t]
  const canto = (t, w) => {
    const [a, b] = eje(t), [c, d] = eje(t + 0.01), l = hypot(c - a, d - b)
    return [a - ((d - b) / l) * w, b + ((c - a) / l) * w]
  }
  const n = 6
  for (let k = 0; k < n; k++) {
    const t = (k / n) * 0.78, s = ((k + 1) / n) * 0.78, w = 0.2 + 0.11 * t, q = 0.2 + 0.11 * s
    const uv = LAMINA.map(([a], i) => [a, 0.99 - (0.37 * (i < 2 ? k : k + 1)) / n])
    e.cara(k % 4, [punto(...canto(t, w)), punto(...canto(t, -w)), punto(...canto(s, -q)), punto(...canto(s, q))], uv, BLANCO)
  }
  const punta = punto(...eje(1.12))
  e.cara(0, [punto(...canto(0.76, 0.8)), punto(...canto(0.76, -0.8)), punta, punta], LAMINA, BLANCO)
}

// Asfalto de los más viejos: lo parte una grieta por el eje y las de frío lo cuadriculan.
function petot(e) {
  const p = tramo(-1337.4, 1141, -1313.2, 1060, 4.6)
  grietaLarga(e, p, 0.3, 2, p.L - 6)
  for (const [s, d, a, l] of [[13, -2.4, 3, 3.4], [37, 2.2, 2.6, 3.8], [58, -1.9, 3.2, 2.8], [71, 2.6, 2.4, 3]]) e.poner(PIEL, ...p.punto(s, d), p.giro + s, a, l)
  pasoPeatonal(e, { ...p, s: p.L - 2, alto: -1, semilla: 5 })
  // Mier de Petot a la Cívica, con las tapas de la red antes de la avenida.
  const m = tramo(-1318, 1057, -1362, 1042, 3.2)
  grietaLarga(e, m, -0.4, 3, m.L - 4)
  for (const [s, d] of [[27, 0.9], [38, -1.2]]) e.poner(TAPA, ...m.punto(s, d), m.giro, 1.02, 1.02)
}

function grietaLarga(e, { punto, giro }, eje, a, b) {
  for (let s = a, k = 0; s < b; s += 4.7, k++) e.poner(GRIETA, ...punto(s + 2.4, eje + 0.35 * sin(k * 2.3)), giro + MEDIA + 0.07 * sin(k * 1.7), 5.1, 0.72)
}

// Losa enorme y sin sombra: grietas de lado a lado, goteo donde esperan los minibuses al
// pie de la gradería y remiendos de las zanjas que bajan de los servicios.
function avenidaCivica(e) {
  const este = recta(civica, -12.6, 6, -12.6, 99, 4.6, 431), oeste = recta(civica, 9.6, 8, 9.6, 78, 1, 977)
  usoDeCalle(e, { ...este, obra: 0.8, sumideros: true })
  grietaLarga(e, este, 2.2, 4, 88)
  grietaLarga(e, oeste, 0, 2, 66)
  for (const [x, z, giro, largo] of [[-3, 10.5, 0.2, 9], [4, 13.6, 0.1, 8], [-5, 94.5, -0.2, 8], [3, 98.5, 0.12, 9], [-13, 41, 0.1, 8], [-12, 72, -0.16, 8.6]])
    e.poner(GRIETA, ...civica(x, z), RUMBO + giro, largo, 0.8)
  for (const [x, z, a, l] of [[-14.6, 33, 1.5, 2.6], [-15, 39.5, 1.2, 1.9], [-14.4, 58, 1.7, 2.8], [2, 92.6, 1.6, 2.4], [-7, 12.4, 1.5, 2.2]]) e.poner(ACEITE, ...civica(x, z), RUMBO, a, l)
  e.poner(PARCHE_VIEJO, ...civica(4.6, 93.4), RUMBO + 0.04, 1.3, 2.3, tonoDeParche(0.7))
  e.poner(REGISTRO, ...civica(-16.4, 49), RUMBO, 0.62, 0.62)
}

// La curva de Junín y la plaza del Folklore, donde paran las movilidades del Santuario.
function subidaAlSantuario(e, stamp) {
  for (let m = 2953, k = 0; m < 3062; m += 4.8, k++) stamp(GRIETA, m, -0.7 + 0.5 * sin(k * 1.9), 5.2, 0.74, 0xffffff, MEDIA)
  for (const [m, d, l] of [[2966, 0.4, 6.4], [2981, -0.6, 7], [3009, 0.8, 7.4], [3024, 0, 7.8], [3041, 1.4, 8], [3056, -1, 7]]) stamp(GRIETA, m, d, l, 0.74, 0xffffff, 0.14 * sin(m))
  for (const [m, d, a, l] of [[2973, 2, 0.8, 2.1], [3015, -2.2, 1.1, 2.4], [3048, 2.4, 0.9, 1.7]]) stamp(PARCHE_VIEJO, m, d, a, l, tonoDeParche(0.75))
  stamp(PARCHE, 3031, 1.6, 1.2, 1.5, tonoDeParche(0.3))
  for (const [m, d] of [[2962, 1.8], [2990, -2], [3012, 2.4], [3020, -5.4], [3027, -5.8], [3034, 3.4], [3040, -6], [3046, -5.2], [3052, 3]]) stamp(ACEITE, m, d, 1.2 + 0.5 * sin(m), 1.9 + 0.6 * cos(m))
  stamp(TAPA, 2976, 1.1, 1.02, 1.02)
  stamp(TAPA, 3037, -1.2, 1.02, 1.02)
  // Explanada donde aparcan: x y z de la Cívica, rumbo y metros de cada grieta y mancha.
  for (const [x, z, giro, largo] of [[52, 39, 1.3, 9], [56.5, 47, 0.3, 10], [50.5, 55, 1.7, 9.4], [57, 63, 0.9, 10], [71, 50, 0.2, 9], [75, 60, 1.5, 9.6], [66, 37, 0.5, 9]]) e.poner(GRIETA, ...civica(x, z), RUMBO + giro, largo, 0.86)
  for (const [x, z, a, l] of [[50.2, 36, 1.1, 1.8], [50.6, 42.5, 1.5, 2.4], [50, 49, 1.2, 2], [51, 60.5, 1.6, 2.6], [50.4, 67, 1.2, 1.9], [60, 70, 1.4, 2.3]]) e.poner(ACEITE, ...civica(x, z), RUMBO + MEDIA, a, l)
  const salida = tramo(...civica(58.6, 32.6), ...civica(58.6, 60), 7)
  pasoPeatonal(e, { ...salida, s: 1.8, semi: 6.4, franja: 0.5, semilla: 9 })
}
