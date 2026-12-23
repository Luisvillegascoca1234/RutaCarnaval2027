import { streetName } from '../path'
import { calles, zonas } from './zonas'

// Del trazado viejo llegan un porte (pelado, podado, copa, pino...) y una
// altura. Aquí se decide [especie, alto, forma] según la calle: una alameda es
// de una sola especie, y sus pies sólo cambian en lo avanzado que va el brote.
const { sin, min, max } = Math

// Ruido suave a lo largo de la calle: los tramos brotan por rachas.
const racha = (x, z) => 0.5 + 0.28 * sin(x * 0.031 + z * 0.019) + 0.22 * sin(z * 0.043 - x * 0.012 + 1.7)
const azar = (x, z) => {
  const n = sin(x * 12.9898 + z * 78.233) * 43758.5453
  return n - Math.floor(n)
}

// Olmo de acera. hoja es la parte de la calle que ya brotó: 0, toda de varas.
// tipo fija el porte de los que siguen pelados.
function olmo(x, z, h, hoja, tipo) {
  const t = 0.4 * racha(x, z) + 0.6 * azar(x, z)
  const alto = min(8.8, max(tipo === 'olmoAlto' ? 6.6 : 4.6, h * 0.93))
  if (t < hoja * 0.62) return ['olmoVerde', alto]
  if (t < hoja) return ['brote', alto]
  if (tipo) return [tipo, alto]
  return [azar(z, x) < 0.14 ? 'mocho' : alto > 7.4 ? 'olmoAlto' : 'olmo', alto]
}

const porte = {
  bare: (x, z, h) => olmo(x, z, h, 0.68),
  pruned: (x, z, h) => olmo(x, z, h, 0.68),
  thin: (x, z, h) => olmo(x, z, h, 0.7),
  pine: (x, z, h) => (h < 4 ? ['cono', h] : ['pino', max(6.2, h)]),
  broad: (x, z, h) => ['cipres', h],
  // Copas de jardín: bajas en bola o kiswara, medianas en hoja y muy altas de ciprés.
  copa: (x, z, h) => (h < 3.5 ? ['bola', max(2.6, h)] : h < 5 ? [azar(x, z) < 0.5 ? 'kiswara' : 'bola', h] : h < 10 ? ['frondoso', h] : ['cipres', h]),
}

function aplicar({ hoja, tipo, especies }, x, z, h, estilo) {
  const e = especies?.[estilo] ?? (deAcera.has(estilo) ? especies?.acera : undefined)
  if (e) return typeof e === 'string' ? [e, h] : e(x, z, h, azar(x, z))
  if ((hoja ?? tipo) !== undefined && deAcera.has(estilo)) return olmo(x, z, h, hoja ?? 0.66, tipo)
}
const deAcera = new Set(['bare', 'pruned', 'thin'])

export function reparto(x, z, h, estilo) {
  if (!porte[estilo]) return [estilo, h]
  for (const zona of zonas) {
    const [x0, z0, x1, z1] = zona.caja
    if (x < x0 || x > x1 || z < z0 || z > z1) continue
    const e = aplicar(zona, x, z, h, estilo)
    if (e) return e
  }
  const calle = calles[streetName(x, z)]
  return (calle && aplicar(calle, x, z, h, estilo)) || porte[estilo](x, z, h)
}
