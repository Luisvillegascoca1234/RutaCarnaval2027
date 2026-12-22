import cinturon from './cinturon.json'
import { manzanasNoreste } from './noreste/trazado'
import { random } from './path'
import { cuadra } from './predios'
import { serie } from './este/serie'
import { norte, sur } from './este/lote'
import { medianerasZonas } from './zonas'

// Fachadas de las manzanas que rodean la ciudad. Se ven desde el límite del
// paseo y no se pisan. Las que quedan a la vista se levantan predio a predio en
// la carpeta de su zona y sustituyen a éstas; el resto son casas estimadas,
// sobrias y sin rótulos, con las proporciones de los barrios de al lado.
const cerrada = { sinEje: true, sinInicio: true, sinFin: true, arboles: [], postes: [], aparcar: [] }
const recintos = new Set(cinturon.recintos)
const muros = 'bcbclgsyblccgsvz', techos = 'nnnpprrkn'
const barrio = 'bbbbbddddmmjtbdbq', cerco = 'wwmwwb'

export function rellenoCinturon() {
  const aceras = []
  for (const [tipo, ...rings] of [...cinturon.blocks, ...manzanasNoreste]) {
    if (!tipo) continue
    const tipos = recintos.has(rings[0][0].join()) ? cerco : barrio
    for (const ring of rings) ring.forEach(([x, z], i) => {
      const [a, b] = ring[(i + 1) % ring.length], L = Math.hypot(a - x, b - z)
      if (L < 1.5 || medianerasZonas.has(x + ',' + z)) return
      const r = random(Math.round(Math.abs(x * 31 + z * 17) * 7) + i), de = (t) => t[Math.floor(r() * t.length)]
      const lotes = Math.max(1, Math.round(L / 9.6)), pesos = Array.from({ length: lotes }, () => .72 + r() * .56)
      const suma = pesos.reduce((p, q) => p + q, 0)
      let fin = 0
      const texto = pesos.map((p, k) => {
        fin = k === lotes - 1 ? L : fin + (p / suma) * L
        const w = (p / suma) * L, t = w < 4 ? 'w' : tipos === cerco ? de(cerco) : k % (lotes - 1 || 1) ? de(barrio) : de('bbdddt')
        return t + fin.toFixed(1) + de(muros) + ('wm'.includes(t) ? 'n' : de(techos))
      }).join(' ')
      const u = a - x, v = b - z
      aceras.push((Math.abs(v) > Math.abs(u) ? v > 0 : u > 0) ? sur(x + ',' + z, serie(0, texto), { ...cerrada }) : norte(x + ',' + z, serie(0, texto), { ...cerrada }))
    })
  }
  return cuadra('CINTURÓN', '', '', ...aceras)
}
