import { altitude } from './grade.js'

// El eje de OSM 314860180 se recorre hacia el oeste. s se mide desde
// el pie de las gradas y d es positivo hacia la casa verde de Soria.
export const pie = [-717.8, 775.45]
export const giroGradas = Math.atan2(-5.95, -93.91)
const u = Math.cos(giroGradas), v = Math.sin(giroGradas)
export const puntoGrada = (s, d = 0) => [pie[0] + u*s - v*d, pie[1] + v*s + u*d]
export const terreno = s => altitude(...puntoGrada(s))
export const largoGradas = 78.79
export const semianchoGradas = 3.75
export const zocaloGradas = 0.16

// Entre Soria y La Plata hay unos trece metros. La vista de 2008 muestra
// nueve gradas en el primer tramo, diez en el segundo y al menos ocho en
// el tercero; el resto se reparte sobre la ladera con la misma contrahuella.
const tramos = [
  [1.324, 5.441, 9],
  [7.851, 12.416, 10],
  [16.72, 21.312, 10],
  [27.51, 31.72, 11],
  [38.839, 43.112, 11],
  [49.84, 54.08, 12],
  [61.242, 65.49, 10],
  [70.36, 74.437, 5],
]
// El primer descanso va a nivel mientras la calle ya sube bajo él.
const arranque = Math.max(terreno(0), terreno(tramos[0][0]) - zocaloGradas + 0.02)
const contrahuella = (terreno(largoGradas) - arranque) / tramos.reduce((n, t) => n + t[2], 0)
// Cada fila guarda principio, fin, número de peldaños y cota superior.
let peldaños = 0
export const vuelos = tramos.map(([a, b, n]) => [a, b, n, arranque + contrahuella * (peldaños += n)])
export const cotaPie = arranque

// La cámara y los pies suben por la envolvente de las huellas.
// La rasante ya mueve el terreno completo al renderizar.
export function pisoMontesinos(x,z) {
  if (x < -798 || x > -717 || z < 766 || z > 780) return 0
  const dx = x-pie[0], dz = z-pie[1]
  const s = dx*u + dz*v
  if (s < 0 || s > largoGradas || Math.abs(dz*u - dx*v) > semianchoGradas) return 0
  let alto = arranque
  for (const [a,b,,cota] of vuelos) {
    if (s <= a) break
    if (s < b) {
      alto += (cota-alto) * (s-a)/(b-a)
      break
    }
    alto = cota
  }
  return zocaloGradas + alto - terreno(s)
}
