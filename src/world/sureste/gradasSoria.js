import { altitude } from '../grade'
import { seguirMuro } from '../seguirMuro'

// Gradas de la acera oeste de Soria Galvarro al salir de Aldana, al pie del muro de
// piedra (panorámicas Hew71H y KnfoN, 2015): peldaños de cemento y pretil bajo del
// lado de la cuesta. El relieve sube algo menos que en la foto, y por eso las
// huellas son más largas: cada peldaño se queda en la rasante de su borde alto.
const inicio = seguirMuro([-985.78, 1568.58]), fin = seguirMuro([-1040.38, 1720.16])
const largo = Math.hypot(fin[0] - inicio[0], fin[1] - inicio[1])
const u = (fin[0] - inicio[0]) / largo, v = (fin[1] - inicio[1]) / largo
const giro = Math.atan2(v, u), desde = 2.2, hasta = 16.2, pasos = 14, acera = .16
// s avanza cuesta arriba; d sale del muro hacia la calzada.
const cota = (s, d) => altitude(inicio[0] + u * s + v * d, inicio[1] + v * s - u * d)

export function gradasSoria(conjunto) {
  conjunto(inicio[0], inicio[1], giro, (obstaculo) => {
    for (let s = desde + .5; s < hasta; s += .3) obstaculo(s, -1.52, .02)
    return ({ paño }) => {
      const paso = (hasta - desde) / pasos, cemento = 0xb7b1a5, a = -.02, b = -1.42
      for (let i = 0; i < pasos; i++) {
        const s = desde + i * paso, q = s + paso, y = cota(q, .7) + acera + .012, bajo = cota(s, .7) + acera - .05
        paño([s, y, a], [q, y, a], [q, y, b], [s, y, b], i % 2 ? cemento : 0xbfb9ad)
        paño([s, bajo, b], [s, bajo, a], [s, y, a], [s, y, b], 0x8d887f)
        // Pretil: cara a la calle, cara a las gradas y remate.
        const t = y + .42, w = -1.58, p = cota(s, 1.6) - .1
        paño([q, p, w], [s, p, w], [s, t, w], [q, t, w], 0x5b7fa6)
        paño([s, y, b], [q, y, b], [q, t, b], [s, t, b], 0x8fa3b5)
        paño([s, t, b], [q, t, b], [q, t, w], [s, t, w], 0xc9c4b8)
        paño([s, p, w], [s, p, b], [s, t, b], [s, t, w], 0x5b7fa6)
      }
      const t = cota(hasta, .7) + acera + .432
      paño([hasta, t - .6, b], [hasta, t - .6, -1.58], [hasta, t, -1.58], [hasta, t, b], 0x5b7fa6)
    }
  }, { cotaAbsoluta: true })
}
