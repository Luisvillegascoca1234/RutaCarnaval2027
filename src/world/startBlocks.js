import data from './trazaCentro'
import {bordeOeste,manzanasOeste} from './bordeOeste'
import { manzanasSur } from './bordeSur'
import { ajustarBase, aplicarOchavas, originalRing, registrarOriginal } from './lineaMunicipal'
import { aceraRecova } from './aceraRecova'
import { frentePlaza } from './frentePlaza'
import { ensancharAceras } from './acerasAncho'
import { manzanasMier } from './oeste/trazado'
import cinturon from './cinturon.json'
import { manzanasNoreste } from './noreste/trazado'
import { desplazar } from './anchosMedidos'
import { ajustarPostel } from './colegiosTrazado'
import { desplazarVillarroel } from './anchosVillarroel'
import { desplazarBolivar } from './anchosBolivar'
import { desplazarNorte } from './anchosNorte'
import { desplazarZonas } from './anchosZonas'
import { desplazarPanamericana } from './anchosPanamericana'
import { continuar } from './continuidad'
import { bordePadilla, esAceraPadilla } from './pisoPadilla'
import { rematar } from './rematarAceras'

// The mapped western frontage diverges from the track visible in the panoramas.
// Keep the raw polygons intact and adjust the pavement and building together.
// Use matching coordinates so reordered source polygons never shift other blocks.
const shifts = new Map(
  [
    [-13.46, -3.46],
    [-57.37, 162.57],
    [-14.63, -4.95],
    [-58.42, 160.71],
    [-5, -1.28],
    [16.88, -87.2],
    [-6.08, -3.11],
    [15.43, -87.59],
  ].map(([x, z]) => [
    x + ',' + z,
    [
      x + (x === -5 || x === -6.08 || x > 0 ? -3.26 : 4.75),
      z + (x === -5 || x === -6.08 || x > 0 ? -0.87 : 1.26),
    ],
  ]),
)
const anteriores = new WeakMap()
export const recorteInicial = ring => anteriores.get(ring)

const fuentes = new WeakMap()
const fuenteDe = ring => fuentes.get(ring) || originalRing(ring)

const mercantilEsquina = new Map([
  ['-1042.55,1139.25', [-1041.23, 1134.56]],
  ['-1044.06,1140.06', [-1044.76, 1136.88]],
  ['-1041.28,1140.28', [-1039.98, 1135.64]],
  ['-1043.7,1141.77', [-1044.46, 1138.53]],
])

// Recortes en el entorno del Socavón: despejan El Tobogán y su escalinata,
// el Mirador/Calvario, las gradas de Junín y la U.E. Nuestra Señora del Socavón.
const recortesSocavon = new Map([
  ['-1495.69,922.75', [[-1433.42, 883.39], [-1425.42, 806], [-1405.61, 811.23], [-1414.16, 867.76], [-1417.6, 886.5], [-1432.6, 885.48]]],
  ['-1497.42,921.99', [[-1431.84, 882.68], [-1424.11, 807.89], [-1407.29, 812.34], [-1415.64, 867.52], [-1419, 885], [-1431.02, 885.85]]],
  ['-1412.22,937.1', [[-1407.48, 903.51], [-1401.53, 869.83], [-1393.49, 816.69], [-1347.37, 833.37], [-1375.99, 918.7], [-1390.56, 918.35], [-1392.01, 916.26], [-1404.81, 904.18]]],
  ['-1410.72,932.29', [[-1405.98, 904.7], [-1400.04, 870.07], [-1392.28, 818.72], [-1349.26, 834.29], [-1377.06, 917.17], [-1390.96, 916.84], [-1392.09, 915.77], [-1404.96, 903.62]]],
  ['-1570.93,1009.08', [[-1570.93, 1009.08], [-1556.25, 1000.7], [-1539.74, 985.9], [-1528.37, 989.37], [-1529, 1029.5], [-1540.73, 1034.91], [-1542.44, 1035.01], [-1543.59, 1036.29], [-1543.49, 1038.01], [-1542.2, 1039.16], [-1500.44, 1053.65], [-1518.43, 1099.08], [-1589.87, 1077.41], [-1590.71, 1074.67], [-1595.03, 1072.37], [-1604.82, 1071.42], [-1607.66, 1072.03], [-1583.9, 1011.68], [-1579.1, 1011.29]]],
  ['-1570.35,1010.48', [[-1570.35, 1010.48], [-1555.37, 1001.92], [-1539.37, 987.58], [-1529.41, 990.62], [-1530, 1030], [-1540.52, 1033.39], [-1543.15, 1033.55], [-1545.12, 1035.76], [-1544.95, 1038.72], [-1542.97, 1040.48], [-1502.41, 1054.55], [-1519.32, 1097.25], [-1588.67, 1076.2], [-1589.46, 1073.64], [-1594.59, 1070.9], [-1605.24, 1069.97], [-1582.85, 1013.1]]],
])

function prepararBase(ring, nuevo, tipo) {
  const base = recortesSocavon.get(ring[0].join()) ?? bordeOeste(ring)
  const desplazado = frentePlaza(base).map(v => shifts.get(v.join()) || v)
  const recortado = desplazado.some(([x, z]) => Math.hypot(x + 1043, z - 1140) < 2)
    ? desplazado.map(v => mercantilEsquina.get(v.join()) || v)
    : desplazado
  const ajustado = ajustarBase(recortado, tipo)
  fuentes.set(ajustado, recortado)
  if (nuevo || base !== ring) anteriores.set(ajustado, nuevo ? [] : ring)
  return ajustado
}

const baseBlocks = [...data.blocks, ...manzanasOeste, ...manzanasSur].map(([type, ...rings], i) => [
  type,
  ...rings.map(r => prepararBase(r, i >= data.blocks.length, type)),
])

const ensanchados = ensancharAceras(baseBlocks, fuenteDe)

// Cada anillo antes de la corrección medida, para volver a calcularla.
export const trazo = []
const sinAnchos = new WeakMap()
// El mismo contorno, con sus ochavas, antes de medir el ancho de las calles. La
// malla de casas interiores y sus excepciones se declararon sobre él.
export const contornoPrevio = (ring) => sinAnchos.get(ring)?.() || ring
const blocks = ensanchados.map(([type, ...rings], i) => [
  type,
  ...rings.map((r, j) => {
    const prev = baseBlocks[i][j + 1]
    const fuente = fuenteDe(prev)
    const recorte = anteriores.get(prev)
    if (!type) r = aceraRecova(r, fuente)
    trazo.push([type, r, fuente])
    const desplazado = desplazarZonas(ajustarPostel(desplazar(r, fuente, type), fuente, type), fuente, type)
    const final = aplicarOchavas(desplazado, fuente)
    registrarOriginal(final, originalRing(final) === final ? fuente : originalRing(final))
    if (desplazado !== r) sinAnchos.set(final, () => aplicarOchavas(r, fuente))
    if (recorte) anteriores.set(final, recorte)
    return final
  }),
])

const medir = (ring, type) => {
  const base = ajustarBase(ring, type)
  trazo.push([type, base, ring])
  const final = [desplazarVillarroel, desplazarBolivar, desplazarNorte, desplazarPanamericana, continuar].reduce((r, capa) => capa(r, ring, type), desplazar(base, ring, type))
  if (final !== base) {
    registrarOriginal(final, ring)
    sinAnchos.set(final, () => base)
  }
  return final
}

const manzanas = blocks.filter(([tipo, ring]) => tipo || !esAceraPadilla(originalRing(ring)))
manzanas.push([0, bordePadilla])
for (const [type, ...rings] of [...manzanasMier, ...cinturon.blocks, ...manzanasNoreste])
  manzanas.push([type, ...rings.map((ring) => medir(ring, type))])

// Los picos y los lazos del bordillo se arreglan sobre el contorno ya definitivo.
const muros = manzanas.flatMap(([type, ...rings]) => (type ? rings.flat() : []))
const acabadas = manzanas.map(([type, ...rings]) => type ? [type, ...rings] : [type, ...rings.map((ring) => {
  const fuente = originalRing(ring), [puntos, base] = rematar(ring, fuente, muros)
  if (puntos.length === ring.length && puntos.every((p, i) => p === ring[i])) return ring
  registrarOriginal(puntos, base)
  if (anteriores.has(ring)) anteriores.set(puntos, anteriores.get(ring))
  return puntos
})])

// Las manzanas que rodean la ciudad (scripts/cinturon.py) van al final: ni
// las semillas ni las aceras de lo que ya existe cambian. Sólo se corrigen las
// aristas que declara el trazado de su zona.
export default {
  ...data,
  blocks: acabadas,
}
