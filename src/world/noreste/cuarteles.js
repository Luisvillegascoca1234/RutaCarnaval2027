import { cuartelCamacho } from './cuartelCamacho'
import { hospitalObrero } from './hospitalObrero'

// Interior del regimiento RA-1 «Eliodoro Camacho», Hospital Obrero Nº 4 y
// Liceo Antofagasta sobre Oblitas.
export function cuartelesNoreste(conjunto) {
  hospitalObrero(conjunto)
  cuartelCamacho(conjunto)
  // Liceo Antofagasta: los pinos y el pabellón ocre que asoman tras el muro de
  // Oblitas, situados con tres panorámicas; y el empedrado del callejón vecino.
  for (const [x, z, h] of [[-612.1, 35.4, 9], [-617.6, 34.6, 9.2]]) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, 'pine'); return () => {} })
  conjunto(-625.6, 40.6, 0, () => ({ caja }) => {
    caja(0, 3.2, 0, 11, 6.4, 8, 0xd9ab5c); caja(0, 6.5, -.3, 12, .22, 9, 0xe4e4e0); caja(0, 3.1, -4.5, 11, .16, 1, 0xe4e0d4)
    for (const y of [1.7, 4.7]) for (const a of [-3.7, 0, 3.7]) { caja(a, y, -4.03, 2, 1.3, .06, 0xeceeee); caja(a, y, -4.07, 1.8, 1.1, .06, 0x5c7a90) }
    for (let a = -5.4; a < 5.5; a += .9) caja(a, 3.6, -4.95, .05, .9, .05, 0xeceeee)
    caja(0, 4.05, -4.95, 11, .06, .06, 0xeceeee)
  })
  conjunto(-759.5, -4, 0, () => ({ paño }) => paño([-2, .15, -20], [2, .15, -20], [2, .15, 16], [-2, .15, 16], 0x8f8c86))
}
