import { altitude } from './grade'
import { gradasCerro } from './pisoGradas'
import { CHAPA, HORMIGON, tabla } from './oeste/materia'

const huella = 0xb3a99b, huellaB = 0xa99e90, canto = 0xd2c7b4, frente = 0x90867a
const zanca = 0x9b9184, hierro = 0x4c5250
const materia = { mapa: tabla([HORMIGON, [huella, huellaB, canto, frente, zanca]], [CHAPA, [hierro]]) }

// Peldaños de hormigón de bordillo a bordillo y pasamanos en el eje. Las
// aceras quedan a los lados como rampas al pie de las puertas.
export function subidasDelCerro(conjunto) {
  for (const { origen, giro, punto, ancho, desde, vuelos, remate, libre } of gradasCerro) {
    conjunto(...origen, giro, (disco) => {
      if (!libre) for (const q of vuelos)
        for (let s = q.s + 0.2; s < q.arriba; s += 0.4) disco(s, 0, 0.09)
      return ({ paño, viga, tubo }) => {
        const pie = (s, d) => altitude(...punto(s, d)) - 0.12
        const losa = (a, b, bajo, alto, color) => {
          paño([a, alto, -ancho], [a, alto, ancho], [b, alto, ancho], [b, alto, -ancho], color)
          for (const d of [-ancho, ancho])
            paño([a, alto, d], [b, alto, d], [b, pie(b, d), d], [a, pie(a, d), d], zanca)
          if (alto - bajo < 0.01) return
          paño([a, bajo, -ancho], [a, bajo, ancho], [a, alto, ancho], [a, alto, -ancho], frente)
          paño([a, alto + 0.004, -ancho], [a, alto + 0.004, ancho], [a + 0.05, alto + 0.004, ancho], [a + 0.05, alto + 0.004, -ancho], canto)
        }
        // El último descanso baja hasta la calzada con una losa alabeada.
        const { fin, alto: cima } = vuelos.at(-1), borde = fin + remate
        const calle = (d) => altitude(...punto(borde, d)) + 0.01
        for (const [d, e] of remate ? [[-ancho, 0], [0, ancho]] : [])
          paño([fin, cima, d], [fin, cima, e], [borde, calle(e), e], [borde, calle(d), d], huella)
        for (const d of remate ? [-ancho, ancho] : [])
          paño([fin, cima, d], [borde, calle(d), d], [borde, pie(borde, d), d], [fin, pie(fin, d), d], zanca)
        const [primero] = vuelos
        if (primero.s > desde) losa(desde, primero.s, primero.cota, primero.cota, huella)
        for (const q of vuelos) {
          const paso = (q.arriba - q.s) / q.peldaños, alto = (q.alto - q.cota) / q.peldaños
          for (let k = 0; k < q.peldaños; k++)
            losa(q.s + k * paso, q.s + (k + 1) * paso, q.cota + k * alto, q.cota + (k + 1) * alto, k % 2 ? huella : huellaB)
          losa(q.arriba, q.fin, q.alto, q.alto, huella)
          if (libre) continue
          for (const h of [0.52, 0.93])
            viga([q.s + 0.12, q.cota + alto + h, 0], [q.arriba - 0.12, q.alto + h, 0], 0.045, hierro)
          for (const t of [0, 0.5, 1]) {
            const s = q.s + 0.12 + (q.arriba - q.s - 0.24) * t
            const y = q.cota + alto + (q.alto - q.cota - alto) * t
            tubo(s, y + 0.44, 0, 0.026, 1, hierro)
          }
        }
      }
    }, { cotaAbsoluta: true, materia })
  }
}
