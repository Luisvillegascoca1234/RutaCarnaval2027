// Isletas de la avenida Brasil y de la Rotonda Ex-Terminal. Sin dependencias: lo
// leen la geometría de las manzanas y el mobiliario. Ejes de OpenStreetMap y
// anchos de la vista aérea.
export const medianaBrasil = [
  [[169.9, 258], [167.8, 270.5], 4.2],
  [[164.9, 285], [143.3, 370.5], 4.4],
  [[140.4, 381], [136, 398], 3.6],
]
export const rotondaTerminal = [170, 236, 3.7]

// Contorno de una isleta con los dos extremos redondos.
export function isleta([x, z], [a, b], ancho, n = 8) {
  const r = ancho / 2, L = Math.hypot(a - x, b - z), u = (a - x) / L, v = (b - z) / L, t = Math.atan2(v, u)
  const arco = (cx, cz, t0) => Array.from({ length: n + 1 }, (_, i) => {
    const q = t0 + i * Math.PI / n
    return [+(cx + r * Math.cos(q)).toFixed(2), +(cz + r * Math.sin(q)).toFixed(2)]
  })
  return [...arco(a - u * r, b - v * r, t - Math.PI / 2), ...arco(x + u * r, z + v * r, t + Math.PI / 2)]
}
