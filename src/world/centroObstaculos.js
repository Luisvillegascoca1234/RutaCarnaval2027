// Pure geometry/layout metadata split out of surtidor.js and edificiosEstacion.js
// so mobiliarioCentro.js does not statically pull in heavy facade builders.
const largo = Math.hypot(10.02, 0.96),
  c = 10.02 / largo,
  s = 0.96 / largo
const mundo = (a, d) => [-134.32 + c * a + s * d, 70.25 - s * a + c * d]
const islas = [1.72, 8.21]

export function obstaculosSurtidor(disco) {
  for (const a of islas) for (let d = -18.036; d < -0.881; d += 0.428) disco(...mundo(a, d), 0.784)
  for (let d = -13.98; d < -6.23; d += 0.321) disco(...mundo(-2.12, d), 0.438)
}

export function abierto(p, i) {
  return (
    p.quiosco ||
    (p.instrumentos && i % 2 === 0) ||
    [
      1, 4, 5, 7, 8, 11, 12, 14, 18, 23, 32, 35, 40, 48, 49, 54, 56, 58, 59, 67, 68, 70, 76, 78,
      81, 83, 86,
    ].includes(p.inicio + i)
  )
}
