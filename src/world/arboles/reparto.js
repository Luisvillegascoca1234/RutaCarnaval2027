import { streetName } from '../path'
import { calles, zonas } from './zonas'

// Del trazado viejo llegan un porte (pelado, podado, copa, pino...) y una
// altura. Aquí se decide [especie, alto, forma] según la calle: una alameda es
// de una sola especie. Es verano: todos los caducos van cargados de hoja.
const { sin, min, max } = Math

const azar = (x, z) => {
  const n = sin(x * 12.9898 + z * 78.233) * 43758.5453
  return n - Math.floor(n)
}

// Olmo de acera. mocho es la parte de la calle recién podada, con el brote en
// los muñones; fuera de las calles con nombre propio, uno de cada cuarenta no
// llegó a brotar.
function olmo(x, z, h, tipo, mocho = 0.06, seco = 0) {
  const alto = min(8.8, max(tipo === 'olmoAlto' ? 6.6 : 4.6, h * 0.93)), t = azar(z, x)
  if (t < seco) return ['seco', alto]
  if (t < seco + mocho) return ['mocho', min(6.4, alto)]
  return [tipo ?? (alto > 7.4 ? 'olmoAlto' : 'olmo'), alto]
}
const comun = (x, z, h) => olmo(x, z, h, undefined, 0.06, 0.025)

const porte = {
  bare: comun,
  pruned: comun,
  thin: comun,
  pine: (x, z, h) => (h < 4 ? ['cono', h] : ['pino', max(6.2, h)]),
  broad: (x, z, h) => ['cipres', h],
  // Copas de jardín: bajas en bola o kiswara, medianas en hoja y muy altas de ciprés.
  copa: (x, z, h) => (h < 3.5 ? ['bola', max(2.6, h)] : h < 5 ? [azar(x, z) < 0.5 ? 'kiswara' : 'bola', h] : h < 10 ? ['frondoso', h] : ['cipres', h]),
}

function aplicar({ tipo, mocho, especies }, x, z, h, estilo) {
  const e = especies?.[estilo] ?? (deAcera.has(estilo) ? especies?.acera : undefined)
  if (e) return typeof e === 'string' ? [e, h] : e(x, z, h, azar(x, z))
  if (tipo && deAcera.has(estilo)) return olmo(x, z, h, tipo, mocho)
}
const deAcera = new Set(['bare', 'pruned', 'thin'])

export function reparto(x, z, h, estilo) {
  if (!porte[estilo]) return [estilo, h]
  for (const zona of zonas) {
    const [x0, z0, x1, z1] = zona.caja
    if (x < x0 || x > x1 || z < z0 || z > z1 || zona.fuera?.(x, z)) continue
    const e = aplicar(zona, x, z, h, estilo)
    if (e) return e
  }
  const calle = calles[streetName(x, z)]
  return (calle && aplicar(calle, x, z, h, estilo)) || porte[estilo](x, z, h)
}
