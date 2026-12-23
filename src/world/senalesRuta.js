// Semáforos de los cruces de la ruta: metro del cruce y, si la acera queda más
// lejos que el borde de la calzada, lo que se retira el poste hacia ella.
import { profileAt, sample } from './path'
import { subirALaAcera } from './seguirMuro'

const cruces = [
  204, 291, 415, 556, 673, 1105, 1223, 1318, 1385, 1603, 1690, 1818, 1908, [2011, 2.8], [2113, 0.65],
  [2190.8, 1.9], 2401, 2490, 2585,
]
export const senalesRuta = cruces.map((c) => {
  const [metro, retiro = 0.35] = [c].flat()
  const p = sample(metro + 6.7), perfil = profileAt(metro + 6.7), a = -perfil.right - retiro
  const cos = Math.cos(p.yaw), sen = Math.sin(p.yaw), [x, z] = subirALaAcera([p.x + a * cos, p.z - a * sen])
  return { p, a: (x - p.x) * cos - (z - p.z) * sen, cerca: perfil.left < 6, x, z }
})
