// Regenera src/world/este/patios.js. Las casas interiores de cada manzana son
// genéricas y nacen a tres metros de la línea municipal: delante de una casa
// retranqueada taparían su fachada. Aquí se anota, por acera, hasta qué fondo
// debe quedar libre cada predio cuya casa está tras un jardín o una tapia.
//   node scripts/patios-este.js
import { writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false }, logLevel: 'error', appType: 'custom' })
try {
  const { originalRing } = await server.ssrLoadModule('/src/world/lineaMunicipal.js')
  const ciudad = (await server.ssrLoadModule('/src/world/city.json')).default
  const { acerasEste } = await server.ssrLoadModule('/src/world/este/aceras.js')
  const aristas = new Map()
  for (const [tipo, anillo] of ciudad.blocks) {
    if (tipo !== 1) continue
    const r = originalRing(anillo), area = r.reduce((s, a, k) => s + a[0] * r[(k + 1) % r.length][1] - r[(k + 1) % r.length][0] * a[1], 0)
    r.forEach((a, k) => aristas.set(a.join(), [a, r[(k + 1) % r.length], area > 0]))
  }
  const filas = []
  for (const acera of acerasEste) {
    const arista = aristas.get([acera.x, acera.z].join())
    if (!arista) continue
    // El interior queda a la izquierda del sentido anotado: normal (-v, u).
    const [a, b] = arista[2] ? arista : [arista[1], arista[0]]
    const largo = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (b[0] - a[0]) / largo, v = (b[1] - a[1]) / largo
    const invertir = Math.abs(v) > Math.abs(u) ? v > 0 : u > 0
    const predios = invertir ? acera.predios : [...acera.predios].reverse()
    // De una media cuadra sólo cuenta su tramo: el resto conserva sus lotes.
    const propio = predios.reduce((s, p) => s + p.width, 0), escala = acera.conservar ? 1 : largo / propio, tramos = []
    let s = acera.conservar && (acera.retorno === 'inicio') === invertir ? largo - propio : 0
    for (const p of predios) {
      const fin = s + p.width * escala, casas = [p.casa ?? []].flat()
      if (casas.length) {
        const fondo = Math.ceil(Math.max(...casas.map((c) => c.d + Math.min(12, c.hondo ?? 8) / 2)) + 5.5), previo = tramos.at(-1)
        if (previo && previo[2] === fondo && Math.abs(previo[1] - s) < .1) previo[1] = +fin.toFixed(1)
        else tramos.push([+s.toFixed(1), +fin.toFixed(1), fondo])
      }
      s = fin
    }
    if (tramos.length) filas.push([+a[0].toFixed(1), +a[1].toFixed(1), +u.toFixed(4), +v.toFixed(4), ...tramos.flat()])
  }
  await writeFile('src/world/este/patios.js', `// Generado por scripts/patios-este.js: no editar a mano.
// Cada fila es una acera: vértice, dirección con el interior a la izquierda y,
// por cada predio retranqueado, abscisas de inicio y fin y fondo despejado.
const filas = ${JSON.stringify(filas).replaceAll('],[', '],\n  [').replace('[[', '[\n  [').replace(']]', '],\n]')}
export const retranqueos = (x, z) => filas.some(([a, b, u, v, ...t]) => {
  const s = (x - a) * u + (z - b) * v, d = (z - b) * u - (x - a) * v
  if (d < 0 || d > 40) return false
  for (let i = 0; i < t.length; i += 3) if (s > t[i] - 3 && s < t[i + 1] + 3 && d < t[i + 2]) return true
  return false
})
`)
  console.log(filas.length, 'aceras con retranqueo')
} finally {
  await server.close()
}
