import { aldeasNoreste } from './aldeas'
import { ferrocarrilNoreste } from './ferrocarril'
import { plazasNoreste } from './plazas'
import { dentro, patios } from './trazado'

// Tierra apisonada de los dos recintos abiertos, en losetas que siguen su contorno,
// con manchas de paja brava. Cada grupo queda en su celda.
function terreno(conjunto, borde, color, matas) {
  const lado = 11, grupo = 5 * lado, xs = borde.map((p) => p[0]), zs = borde.map((p) => p[1])
  for (let X = Math.min(...xs); X < Math.max(...xs); X += grupo) for (let Z = Math.min(...zs); Z < Math.max(...zs); Z += grupo) {
    const filas = []
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
      const x = X + i * lado, z = Z + j * lado
      if (![[x, z], [x + lado, z], [x, z + lado], [x + lado, z + lado]].every(([a, b]) => dentro(borde, a, b))) continue
      const previa = filas.at(-1)
      if (previa && previa[2] === j && previa[1] === i) previa[1]++
      else filas.push([i, i + 1, j])
    }
    if (filas.length) conjunto(X, Z, 0, () => ({ paño, globo }) => {
      for (const [a, b, j] of filas) {
        paño([a * lado, .15, (j + 1) * lado], [b * lado, .15, (j + 1) * lado], [b * lado, .15, j * lado], [a * lado, .15, j * lado], color)
        for (let k = 0; k < matas * (b - a); k++) {
          const t = Math.abs(Math.sin(X * 3.1 + Z * 1.7 + a * 5.3 + j * 9.7 + k * 12.9)), r = .5 + t * .9
          globo((a + (b - a) * (t * 7.3 % 1)) * lado, .12, (j + t * 13.7 % 1) * lado, r, [0x8d8350, 0xa3955f, 0x77753f][k % 3], r * .3)
        }
      }
    })
  }
}

// Árboles, postes, escaleras, muros y puestos de la zona noreste.
// conjunto(x, z, giro, dibujar) es el de jardinesNorte.js.
export function conjuntosNoreste(conjunto) {
  terreno(conjunto, patios[0], 0xb7a283, .5)
  terreno(conjunto, patios[1], 0xb39c76, 1.4)
  plazasNoreste(conjunto)
  ferrocarrilNoreste(conjunto)
  aldeasNoreste(conjunto)
}

// Coches parados: aparcado(x, z, giro, tipo, color, franja, extension). La
// extensión es un identificador de grupo y no puede repetirse entre zonas.
export function aparcadosNoreste(aparcado) {}
