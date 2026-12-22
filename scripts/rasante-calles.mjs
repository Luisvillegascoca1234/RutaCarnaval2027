// Datos de partida de scripts/relieve-calles.py: la sección de cada calle con
// aceras al oeste de La Plata, cada 3 m, sobre la rasante sin esa corrección.
//   node scripts/rasante-calles.mjs calles.json
import { createServer } from 'vite'
import fs from 'node:fs'
const v = await createServer({ root: process.cwd(), configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
try {
  const { altitude, alzaCalles } = await v.ssrLoadModule('/src/world/grade.js'), { tramos } = await v.ssrLoadModule('/src/world/ejesCentro.js')
  const h = (p) => +(altitude(...p) - (alzaCalles?.(...p) ?? 0)).toFixed(3), secciones = []
  for (const t of tramos) if (t.x0 < -820) for (let s = 0; s <= t.L; s += 3)
    secciones.push({ calle: t.calle, mitad: t.mitad, p: [0, .5, 1, 1.5, 2].map((k) => t.punto(s, k * t.mitad)).map(([x, z]) => [+x.toFixed(2), +z.toFixed(2), h([x, z])]) })
  fs.writeFileSync(process.argv[2], JSON.stringify(secciones))
} finally { await v.close() }
