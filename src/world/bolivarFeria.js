// Puestos arrimados a las tiendas de la feria de la Bolívar: la mesa y el toldo
// van siempre; el género, sólo de cerca.
import { HIERRO, MADERA, TELA } from './materia'
import { signFrames } from './bolivarRotulos'
import { azar, enPercha, frente, lonaCorta, sobreMesa } from './generoMercado'

const tablas = [0x29588e, 0x44766b, 0x8a6a49, 0x3d6f94, 0x9a4f3c]
const manteles = [0x8f2b46, 0x2f4c78, 0x33716f, 0xc5492f]
const fondo = 0.66, d = 0.72

export function puestosFeria(w, box, quad, genero) {
  const { clave, puestos } = w.front.feria, W = w.width
  if (!genero && !w.front.feria.calamina) signFrames(clave, W, box)
  puestos.forEach(([t, ancho, rubro, lona, cuelga], j) => {
    const x = W * (0.5 - t), a = x - ancho / 2, b = x + ancho / 2, n = Math.abs(clave) * 7 + j * 13, tabla = tablas[n % 5]
    if (genero) {
      frente(genero, a, b, 0.14, 0.96, d + fondo / 2 + 0.012, n % 3, n % 3 ? TELA | manteles[n % 4] : MADERA | tabla, azar(n))
      sobreMesa(genero, rubro, a, b, 1.037, d, fondo, n)
      if (cuelga) enPercha(genero, rubro, a + 0.1, b - 0.1, 2.08, d + 0.18, n)
      return
    }
    box(x, 0.55, d, ancho, 0.84, fondo, MADERA | tabla)
    box(x, 1, d, ancho + 0.03, 0.07, fondo + 0.03, MADERA | 0xcdb594)
    for (const s of [a + 0.04, b - 0.04]) {
      box(s, 1.13, 1.42, 0.045, 2.05, 0.045, HIERRO | 0x4a4d50)
      box(s, 2.24, 0.83, 0.036, 0.036, 1.2, HIERRO | 0x4a4d50)
    }
    lonaCorta(quad, a - 0.12, b + 0.12, 2.47, 2.16, 0.27, 1.5, TELA | lona, n)
  })
}
