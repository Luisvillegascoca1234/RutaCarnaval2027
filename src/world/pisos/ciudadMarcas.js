import { calzada, tramos } from '../ejesCentro'
import { GRIETA, PIEL } from './pintura'
import { materialEn } from './plano'
import { enLinea, red } from './red'
import { TIERRA } from './tipos'
import { tramo, usoDeCalle } from './uso'

// Las calles del recorrido las visten rutaEste.js y rutaOeste.js.
const RECORRIDO = /^(Av\. 6 de Agosto|Bolívar|Av\. Petot|Petot|Av\. Civica)$/

// Lo que ya viste pavimentoCentro.js: una línea por cuadra.
const vestidas = () => tramos.filter((t) => t.lado === 'O' || t.lado === 'N').map((t) => {
  const [x, z] = t.punto(t.L / 2, calzada(t, t.L / 2).centro)
  return { x, z, dx: t.dx, dz: t.dz, L: t.L }
})

export function marcas(e) {
  const centro = vestidas()
  for (const a of red().arcos) {
    if (a.corta || a.largo < 30 || RECORRIDO.test(a.nombre)) continue
    const m = enLinea(a.puntos, a.largo / 2)
    if (a.nombre === 'Adolfo Mier' && m.x < -985) continue
    const ya = centro.some((t) => {
      const x = t.x - m.x, z = t.z - m.z
      return Math.abs(t.dx * m.dx + t.dz * m.dz) > 0.9 && Math.hypot(x, z) < (t.L + a.largo) / 2 && Math.abs(x * m.dz - z * m.dx) < 5
    })
    const material = materialEn(m.x, m.z)
    if (ya || material === TIERRA) continue
    const punto = (s, d) => {
      const q = enLinea(a.puntos, a.bocas[0] + s)
      return [q.x - q.dz * (a.centro + d), q.z + q.dx * (a.centro + d)]
    }
    usoDeCalle(e, { punto, L: a.largo - a.bocas[0] - a.bocas[1], semi: a.semi, giro: Math.atan2(m.dx, m.dz), semilla: Math.abs(Math.round(m.x * 13 + m.z * 7)), asfalto: !material, obra: 0.8 })
  }
}
