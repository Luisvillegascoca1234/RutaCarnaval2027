// Cuánto salta la línea de fachada de una cuadra a la siguiente en cada cruce.
//   node scripts/desfases.mjs [mínimo] [x,z,radio | x0,z0,x1,z1] [--bordillos]
// «antes» es el salto del trazado previo a los anchos medidos.
import { abiertas, casa, excepciones, manzanas, mundo, parejas } from './cuadras.mjs'

const args = process.argv.slice(2).filter((a) => a[0] !== '-' || /^-\d/.test(a)), tipo = process.argv.includes('--bordillos') ? 0 : 1
const minimo = +(args[0] ?? 0.7), zona = (args[1] || '').split(',').map(Number)
const [M] = await mundo(), ex = await excepciones()
const salto = (l) => parejas(manzanas(l).lados)
const previo = salto(M.trazo.filter((b) => b[0] === tipo)), ahora = salto(abiertas(M.default.blocks, tipo))
const antes = (p) => previo.filter((q) => Math.hypot(q.x - p.x, q.z - p.z) < 9 && Math.abs(((q.rumbo - p.rumbo + 540) % 360) - 180) < 15).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]?.t
const en = (p) => (zona.length === 4 ? p.x >= zona[0] && p.z >= zona[1] && p.x < zona[2] && p.z < zona[3] : zona.length === 3 ? Math.hypot(p.x - zona[0], p.z - zona[1]) < zona[2] : true)
const res = (v) => [0.5, 0.7, 1, 2, 3, 5].map((u) => `>${u} m: ${v.filter((q) => Math.abs(q.t) > u).length}`).join('  ')
const L = ahora.filter(en).map((p) => ({ ...p, antes: antes(p), nota: casa(ex, p, ['quiebre', 'salto', 'falso']) })).sort((a, b) => Math.abs(b.t) - Math.abs(a.t))
console.log('PREVIO', previo.filter(en).length, res(previo.filter(en)))
console.log('AHORA ', L.length, res(L))
console.log('sin apuntar >0,7 m:', L.filter((q) => Math.abs(q.t) > 0.7 && !q.nota).length, ' empeora >1 m:', L.filter((q) => q.antes != null && Math.abs(q.t) - Math.abs(q.antes) > 1).length)
for (const q of L.filter((q) => Math.abs(q.t) >= minimo)) console.log([q.x.toFixed(0), q.z.toFixed(0), 'rumbo ' + q.rumbo, 'salto ' + q.t.toFixed(2), 'antes ' + (q.antes?.toFixed(2) ?? '?'), 'cruce ' + q.g.toFixed(1), 'giro ' + q.giro.toFixed(1), q.nota ? q.nota.tipo + ': ' + q.nota.prueba : ''].join('  '))
