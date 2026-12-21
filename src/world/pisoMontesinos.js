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

// Del primer tramo se cuentan nueve contrahuellas. Se reparte el
// desnivel restante en tramos más cortos y descansos cada vez mayores.
// Cada fila guarda principio, fin, número de peldaños y cota superior.
export const vuelos = [
  [1.324, 5.441, 9, 1.318],
  [7.851, 12.416, 10, 2.542],
  [16.72, 21.312, 8, 3.526],
  [27.51, 31.72, 7, 4.436],
  [38.839, 43.112, 7, 5.323],
  [49.84, 54.08, 7, 6.157],
  [61.242, 65.49, 6, 6.92],
  [70.36, 74.437, 6, terreno(largoGradas)],
]

// La cámara y los pies suben por la envolvente de las huellas.
// La rasante ya mueve el terreno completo al renderizar.
export function pisoMontesinos(x,z) {
  if (x < -798 || x > -717 || z < 766 || z > 780) return 0
  const dx = x-pie[0], dz = z-pie[1]
  const s = dx*u + dz*v
  if (s < 0 || s > largoGradas || Math.abs(dz*u - dx*v) > semianchoGradas) return 0
  let alto = 0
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
