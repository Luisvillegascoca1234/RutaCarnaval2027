import { seguirTrazado } from './seguirMuro'

// Las construcciones macizas (portadas, torres, casas) no se pueden estirar punto
// por punto: se trasladan enteras lo que se movió el punto (s, d) en que apoyan,
// y se dibujan con la opción `entero` de jardinesNorte.js.
export function moverEntero(x, z, giro, s = 0, d = 0) {
  const a = x + s * Math.cos(giro) - d * Math.sin(giro), b = z + s * Math.sin(giro) + d * Math.cos(giro), [p, q] = seguirTrazado(a, b)
  return [x + p - a, z + q - b, giro]
}
