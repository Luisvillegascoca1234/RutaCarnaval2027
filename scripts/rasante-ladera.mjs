// Datos de partida de scripts/relieve-ladera.py y relieve-cuestas.py: el suelo sin
// la corrección de la ladera, el cerro que lleva encima, lo que ya suman las
// cuestas, la rasante completa y los contornos que no se mueven.
//   node scripts/rasante-ladera.mjs ladera.json
import { createServer } from 'vite'
import fs from 'node:fs'
const exportar = { name: 'campos', transform: (t, id) => id.endsWith('/hill.js') ? t + '\nexport { getGallo, getSierra, westernRange }' : undefined }
const v = await createServer({ root: process.cwd(), configFile: false, plugins: [exportar], server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
try {
  const L = (p) => v.ssrLoadModule('/src/world/' + p)
  const { altitude, alzaLadera, alzaCuestas, alzaCalles, alzaPagador } = await L('grade.js'), data = (await L('startBlocks.js')).default
  const { getGallo, getSierra, westernRange } = await L('hill.js')
  const campos = [getGallo(), getSierra(), ...westernRange()]
  const A = .958, B = .287, K = A * A + B * B, s0 = -560, t0 = -1148, paso = 14, columnas = 116, filas = 160
  const cerro = (x, z) => Math.max(0, ...campos.map((f) => f.at(x, z)))
  const suelo = [], alto = [], cuestas = [], total = []
  for (let j = 0; j < filas; j++) for (let i = 0; i < columnas; i++) {
    const s = s0 + paso * i, t = t0 + paso * j, x = -1040 + (-A * s - B * t) / K, z = 1131 + (-B * s + A * t) / K
    const pag = alzaPagador?.(x, z) ?? 0
    suelo.push(+(altitude(x, z) - (alzaLadera?.(x, z) ?? 0) - (alzaCalles?.(x, z) ?? 0) - pag).toFixed(3))
    total.push(+(altitude(x, z) - (alzaCalles?.(x, z) ?? 0) - pag).toFixed(3))
    cuestas.push(+(alzaCuestas?.(x, z) ?? 0).toFixed(3))
    alto.push(+cerro(x, z).toFixed(3))
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ s0, t0, paso, columnas, filas, suelo, cerro: alto, cuestas, total,
    hechas: [...data.blocks.flatMap(([, ...r]) => r), ...data.parks].filter((q) => q.length > 3) }))
} finally { await v.close() }
