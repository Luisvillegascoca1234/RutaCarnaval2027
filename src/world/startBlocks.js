import data from './trazaCentro'
import {bordeOeste,manzanasOeste} from './bordeOeste'
import { ajustarBase, aplicarOchavas, originalRing, registrarOriginal } from './lineaMunicipal'
import { frentePlaza } from './frentePlaza'
import { ensancharAceras } from './acerasAncho'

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

function prepararBase(ring, nuevo, tipo) {
  const base = bordeOeste(ring)
  const desplazado = frentePlaza(base).map(v => shifts.get(v.join()) || v)
  const recortado = desplazado.some(([x, z]) => Math.hypot(x + 1043, z - 1140) < 2)
    ? desplazado.map(v => mercantilEsquina.get(v.join()) || v)
    : desplazado
  const ajustado = ajustarBase(recortado, tipo)
  fuentes.set(ajustado, desplazado)
  if (nuevo || base !== ring) anteriores.set(ajustado, nuevo ? [] : ring)
  return ajustado
}

const baseBlocks = [...data.blocks, ...manzanasOeste].map(([type, ...rings], i) => [
  type,
  ...rings.map(r => prepararBase(r, i >= data.blocks.length, type)),
])

const ensanchados = ensancharAceras(baseBlocks, fuenteDe)

const blocks = ensanchados.map(([type, ...rings], i) => [
  type,
  ...rings.map((r, j) => {
    const prev = baseBlocks[i][j + 1]
    const fuente = fuenteDe(prev)
    const recorte = anteriores.get(prev)
    const final = aplicarOchavas(r, fuente)
    registrarOriginal(final, originalRing(final) === final ? fuente : originalRing(final))
    if (recorte) anteriores.set(final, recorte)
    return final
  }),
])

export default {
  ...data,
  blocks,
}
