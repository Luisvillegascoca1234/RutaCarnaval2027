// Suelo de las plazuelas de la zona sureste: [primer vértice del contorno, color]. Las que
// figuran aquí no reciben césped ni arbolado al azar: van dibujadas en mobiliario.js.
export const suelosSureste = [
  ['-416.6,1902.3', 0xb9b2a2], // patio del colegio de San Felipe
  ['-391.35,1241.58', 0xa89a80], // colegio al norte de Ayacucho
  ['-334.9,895.75', 0xaba191], // playa de maniobra
  ['-304.54,897.45', 0xa8987b], ['-281.56,916.17', 0xa8987b], // cancha y graderío de Montesinos
  ['-268.8,1511.94', 0x9a9282], // solar entre Bolívar y Sucre
  ['-182.84,835.03', 0xb5ad9c], // plazuela de Herrera
  ['-178.01,1777.2', 0xaaa190], // patio de la nave deportiva
]

// Calzadas de bloque hexagonal, cuadra por cuadra según las panorámicas de 2015-2016. El resto
// de la zona es asfalto, incluidos los cruces de la Av. Brasil hasta la Adolfo Mier.
// [semiancho, x, z, x, z…]: basta con que cubra hasta el cordón, la acera se dibuja encima.
const bloquesHexagonales = [
  [7.4, -314, 1182, -204.7, 1217.2], // Ayacucho
  [5.7, -204.7, 1217.2, -116, 1248.2],
  [5.7, -96.5, 1254.3, 7.8, 1289.8, 126, 1328.4],
  [9.4, -268, 1295.3, -229.1, 1307.1], // Junín
  [7.7, -229.1, 1307.1, -141, 1335.9],
  [6.6, -120, 1342.6, -16.9, 1374.9, 92, 1407.4],
  [6, -349, 1339.2, -247.2, 1368.7, -157.5, 1399.2], // Adolfo Mier
  [7, -137, 1405.2, -34.5, 1437.3, 50, 1462.8],
  [7, -374, 1442.6, -272.2, 1471.7, -180.3, 1500.6, -62.5, 1534.9, 52, 1571.2], // Bolívar
  [4.4, -350.5, 1570.1, -302, 1583.2], // Sucre
  [6.5, -302, 1583.2, -203.8, 1614.9],
  [6, -376, 1675.5, -328.9, 1687.8, -229.4, 1714.8], // Murguía
  [5.4, -398, 1790.2, -358.4, 1798.8, -256.3, 1821.5], // Aldana
  [5.1, -204.7, 1217.2, -229.1, 1307.1, -247.2, 1368.7, -272.2, 1471.7], // Raika Bakovic
  [5.1, -272.2, 1471.7, -302, 1583.2, -328.9, 1687.8, -356, 1790, -384, 1897],
  [6.2, 119, 1326.1, 74.2, 1470, 43, 1577], // Tarapacá
  [4.6, 7.8, 1289.8, -16.9, 1374.9, -34.5, 1437.3], // Tejerina
  [8.4, -34.5, 1437.3, -62.5, 1534.9],
  [9.2, -166, 1475, -203.8, 1614.9, -229.4, 1714.8], // Av. Brasil
  [11.4, -229.4, 1714.8, -256.3, 1821.5],
  [9.8, -260, 1821, -287.8, 1929.6],
]
// El mismo dato como condición GLSL. Solo se evalúa dentro del recuadro de esas calles.
export const hexagonalSureste = () => {
  const n = (v) => v.toFixed(2)
  const tramos = bloquesHexagonales.flatMap(([ancho, ...p]) => {
    const lista = []
    for (let i = 0; i + 3 < p.length; i += 2) {
      const [x, z, a, b] = p.slice(i, i + 4)
      const largo = Math.hypot(a - x, b - z)
      lista.push(`bloque(roadXY-vec2(${n(x)},${n(z)}),vec3(${((a - x) / largo).toFixed(5)},` +
        `${((b - z) / largo).toFixed(5)},${n(largo)}),${n(ancho)})`)
    }
    return lista
  })
  return `(roadXY.x> -400. && roadXY.x<130. && roadXY.y>1176. && roadXY.y<1932. && (${tramos.join('||')}))`
}
