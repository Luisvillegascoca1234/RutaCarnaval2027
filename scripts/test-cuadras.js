// Las fachadas de una cuadra siguen en la siguiente: ningún salto de más de 0,7 m al
// cruzar una calle, salvo los quiebres reales de scripts/quiebres-*.txt con su prueba.
// Si falla: node scripts/desfases.mjs 0.7, corregir la medida o apuntar el quiebre, y
// node scripts/continuidad.mjs para volver a casar las cuadras.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { abiertas, casa, dentroDe, excepciones, manzanas, mundo, parejas } from './cuadras.mjs'

const LIMITE = 0.7
const [{ default: ciudad }] = await mundo()
const continuidad = JSON.parse(await readFile(new URL('../src/world/continuidad.json', import.meta.url), 'utf8'))
const lista = await excepciones(), { anillos, lados } = manzanas(abiertas(ciudad.blocks, 1))
const saltos = parejas(lados), fallos = []
for (const p of saltos) {
  if (Math.abs(p.t) <= LIMITE || casa(lista, p, ['quiebre', 'salto', 'falso'])) continue
  fallos.push(`${p.x.toFixed(0)},${p.z.toFixed(0)} rumbo ${p.rumbo}: ${p.t.toFixed(2)} m`)
}
assert.ok(saltos.length > 1400, 'Faltan cruces: sólo se emparejaron ' + saltos.length)
assert.deepEqual(fallos, [], 'Fachadas que no casan al otro lado del cruce')

// Casar una esquina no puede meter una manzana dentro de otra ni soltarla lejos de su sitio.
for (const [capa, tope] of [['muros', 6], ['bordillos', 6]])
  for (const [k, [x, z]] of Object.entries(continuidad[capa])) assert.ok(Math.hypot(x, z) <= tope, `${capa} ${k} se corre ${Math.hypot(x, z).toFixed(1)} m`)
const solapes = []
for (const r of anillos) for (const p of r.ring) {
  const o = anillos.find((c) => c !== r && !c.patio && !r.patio && p[0] > c.x0 && p[0] < c.x1 && p[1] > c.z0 && p[1] < c.z1 && dentroDe(c.ring, ...p))
  if (!o) continue
  const hondo = Math.min(...o.e.map((a) => { const t = Math.max(0, Math.min(a.L, (p[0] - a.p[0]) * a.ux + (p[1] - a.p[1]) * a.uz)); return Math.hypot(a.p[0] + a.ux * t - p[0], a.p[1] + a.uz * t - p[1]) }))
  if (hondo > 0.3) solapes.push(p.map((v) => v.toFixed(1)).join() + ' ' + hondo.toFixed(2) + ' m')
}
assert.deepEqual(solapes, [], 'Manzanas metidas una dentro de otra')
console.log(saltos.length, 'cruces de acera ·', lista.filter((e) => e.tipo === 'quiebre' || e.tipo === 'salto').length, 'quiebres reales')
