import { calzada, tramos } from '../ejesCentro'
import { random } from '../path'
import { pintura } from './ciudadPintura'
import { ACEITE, PARCHE, PARCHE_VIEJO, tonoDeParche } from './pintura'
import { materialEn } from './plano'
import { enLinea, red } from './red'
import { HEXAGONAL, TIERRA } from './tipos'
import { usoDeCalle } from './uso'

// Las calles del recorrido las visten rutaEste.js y rutaOeste.js.
const RECORRIDO = /^(Av\. 6 de Agosto|Bolívar|Av\. Petot|Petot|Av\. Civica)$/

// Lo que ya viste pavimentoCentro.js: una línea por cuadra.
const vestidas = () => tramos.filter((t) => t.lado === 'O' || t.lado === 'N').map((t) => {
  const [x, z] = t.punto(t.L / 2, calzada(t, t.L / 2).centro)
  return { x, z, dx: t.dx, dz: t.dz, L: t.L }
})

// El bloque no se cuartea: se levanta para meter un tubo y se tapa con cemento o con
// asfalto, y donde esperan los coches guarda el aceite.
function usoDeBloque(e, { punto, L, semi, giro, semilla }) {
  const r = random(semilla + 5), poner = (pieza, s, d, a, l, vuelta, color, sesgo) => e.poner(pieza, ...punto(s, d), giro + vuelta, a, l, color, sesgo)
  const cemento = [0xcbc3b4, 0xb9b1a2, 0xd6cfc1], lado = r() < 0.5 ? -1 : 1
  for (const s of [5 + 4 * r(), L - 5 - 4 * r()]) if (r() < 0.7) poner(ACEITE, s, (r() - 0.5) * semi, 1 + 0.9 * r(), 1.5 + 1.6 * r(), r() - 0.5, 0xffffff)
  if (r() < 0.55) for (let s = 8 + 30 * r(); s < L - 6; s += 25 + 50 * r()) {
    const color = r() < 0.6 ? cemento[Math.floor(r() * 3)] : tonoDeParche(0.3 + 0.6 * r())
    if (r() < 0.6) poner(PARCHE_VIEJO, s, lado * semi * 0.55, 0.45 + 0.35 * r(), semi * 0.86, Math.PI / 2, color, [(r() - 0.5) * 0.3, (r() - 0.5) * 0.3])
    else poner(PARCHE, s, (r() - 0.5) * semi, 0.8 + 1.2 * r(), 1 + 1.8 * r(), (r() - 0.5) * 0.2, color, [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5])
  }
}

export function marcas(e) {
  pintura(e)
  const centro = vestidas()
  for (const a of red().arcos) {
    if (a.corta || a.largo < 30 || RECORRIDO.test(a.nombre)) continue
    const m = enLinea(a.puntos, a.largo / 2), material = materialEn(m.x, m.z)
    if (material === TIERRA || (a.nombre === 'Adolfo Mier' && m.x < -985)) continue
    const punto = (s, d) => {
      const q = enLinea(a.puntos, a.bocas[0] + s)
      return [q.x - q.dz * (a.centro + d), q.z + q.dx * (a.centro + d)]
    }
    const calle = { punto, L: a.largo - a.bocas[0] - a.bocas[1], semi: a.semi, giro: Math.atan2(m.dx, m.dz), semilla: Math.abs(Math.round(m.x * 13 + m.z * 7)) }
    if (material === HEXAGONAL) usoDeBloque(e, calle)
    const ya = centro.some((t) => {
      const x = t.x - m.x, z = t.z - m.z
      return Math.abs(t.dx * m.dx + t.dz * m.dz) > 0.9 && Math.hypot(x, z) < (t.L + a.largo) / 2 && Math.abs(x * m.dz - z * m.dx) < 5
    })
    if (!ya) usoDeCalle(e, { ...calle, asfalto: !material, obra: 0.8 })
  }
}
