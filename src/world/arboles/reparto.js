import { zonas } from './zonas'

// Del trazado viejo llegan un porte (pelado, podado, copa, pino...) y una
// altura. Aquí se decide la especie según la calle: una alameda es de una
// sola especie, y sus pies sólo cambian en lo avanzado que va el brote.
const { sin, min, max } = Math

// Ruido suave a lo largo de la calle: los tramos brotan por rachas.
const racha = (x, z) => 0.5 + 0.28 * sin(x * 0.031 + z * 0.019) + 0.22 * sin(z * 0.043 - x * 0.012 + 1.7)
const azar = (x, z) => {
  const n = sin(x * 12.9898 + z * 78.233) * 43758.5453
  return n - Math.floor(n)
}

// Olmo de acera. hoja es la parte de la calle que ya brotó: 0, toda de varas.
function olmo(x, z, h, hoja) {
  const t = 0.62 * racha(x, z) + 0.38 * azar(x, z)
  const alto = min(8.8, max(4.6, h * 0.93))
  if (t < hoja * 0.62) return ['olmoVerde', alto]
  if (t < hoja) return ['brote', alto]
  return [azar(z, x) < 0.14 ? 'mocho' : alto > 7.4 ? 'olmoAlto' : 'olmo', alto]
}

const porte = {
  bare: (x, z, h) => olmo(x, z, h, 0.62),
  pruned: (x, z, h) => olmo(x, z, h, 0.62),
  thin: (x, z, h) => olmo(x, z, h, 0.7),
  pine: (x, z, h) => (h < 4 ? ['cono', h] : ['pino', max(6.2, h)]),
  broad: (x, z, h) => ['cipres', h],
  // Copas de jardín: bajas en bola o kiswara, medianas en hoja y muy altas de ciprés.
  copa: (x, z, h) => (h < 3.5 ? ['bola', max(2.6, h)] : h < 5 ? [azar(x, z) < 0.5 ? 'kiswara' : 'bola', h] : h < 10 ? ['frondoso', h] : ['cipres', h]),
}

export function reparto(x, z, h, estilo) {
  for (const { caja: [x0, z0, x1, z1], hoja, especies } of zonas) {
    if (x < x0 || x > x1 || z < z0 || z > z1) continue
    const e = especies?.[estilo] ?? especies?.todo
    if (e) return typeof e === 'string' ? [e, h] : e(x, z, h)
    if (hoja !== undefined && estilo !== 'copa' && estilo !== 'pine') return olmo(x, z, h, hoja)
  }
  return porte[estilo]?.(x, z, h) ?? [estilo, h]
}
