// Isletas de la avenida Brasil y de la Rotonda Ex-Terminal. Sin dependencias: lo
// leen la geometría de las manzanas y el mobiliario. Ejes de OpenStreetMap y
// anchos de la vista aérea.
export const medianaBrasil = [
  [[169.9, 258], [167.8, 270.5], 4.2],
  [[164.9, 285], [143.3, 370.5], 4.4],
  [[140.4, 381], [136, 398], 3.6],
]
export const rotondaTerminal = [170, 236, 3.7]

// Plataforma peatonal del sur de la terminal, de Raika Bakovic a Brasil (OSM
// 842037808): rodea el jardín de la nave y acaba en las dos esquinas de Aroma.
export const plataformaTerminal = [
  [39.58, 348.47], [38.45, 355.57], [40.72, 356.99], [44.97, 356.7], [65.68, 344.5], [68.24, 338.83], [76.2, 340.7], [92.4, 344.3], [101.5, 346.3],
  [97.3, 348.9], [112.5, 375.9], [120.5, 370.8], [123.2, 369.3], [126.7, 373.3], [124.2, 382.2], [122.1, 385.2], [118.6, 386.4], [114.8, 385.6],
  [112.6, 385.1], [92.2, 351.7], [72.9, 346.6], [39.4, 366.9], [37.2, 366.4], [32.8, 365.3], [29.9, 362.8], [29, 359.5], [29.7, 355.8],
  [31.9, 350.5], [46.96, 341.38],
]

// Contorno de una isleta con los dos extremos redondos.
export function isleta([x, z], [a, b], ancho, n = 8) {
  const r = ancho / 2, L = Math.hypot(a - x, b - z), u = (a - x) / L, v = (b - z) / L, t = Math.atan2(v, u)
  const arco = (cx, cz, t0) => Array.from({ length: n + 1 }, (_, i) => {
    const q = t0 + i * Math.PI / n
    return [+(cx + r * Math.cos(q)).toFixed(2), +(cz + r * Math.sin(q)).toFixed(2)]
  })
  return [...arco(a - u * r, b - v * r, t - Math.PI / 2), ...arco(x + u * r, z + v * r, t + Math.PI / 2)]
}
