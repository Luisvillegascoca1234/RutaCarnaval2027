// Datos de partida de scripts/relieve-oeste.py: la rasante sin la corrección del
// oeste, las manzanas de la zona y las aristas que ya tienen fachada propia.
//   node scripts/rasante-oeste.mjs rasante.json fijos.json
import { createServer } from 'vite'
import fs from 'node:fs'
const v = await createServer({ root: process.cwd(), configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
try {
  const L = (p) => v.ssrLoadModule('/src/world/' + p)
  const { altitude, alzaOeste } = await L('grade.js'), data = (await L('startBlocks.js')).default
  const { originalRing } = await L('lineaMunicipal.js'), { frentes } = await L('cuadras.js'), { acerasOeste } = await L('oeste/aceras.js')
  const { plazaPlots } = await L('frentePlaza.js'), arch = await L('architecture.js')
  await arch.preloadAllZones?.()
  const { nivelPetot } = await L('cuestaPetot.js'), { cotaEscalinata } = await L('petotSurSubida.js')
  const A = .958, B = .287, K = A * A + B * B, s0 = -560, t0 = -1148, paso = 14, columnas = 116, filas = 160
  const punto = (i, j) => { const s = s0 + paso * i, t = t0 + paso * j; return [-1040 + (-A * s - B * t) / K, 1131 + (-B * s + A * t) / K] }
  const antes = (x, z) => altitude(x, z) - (alzaOeste?.(x, z) ?? 0)
  const rasante = [], perfiles = []
  for (let j = 0; j < filas; j++) {
    const fila = []
    for (let i = 0; i < columnas; i++) {
      const [x, z] = punto(i, j), y = antes(x, z)
      fila.push(+y.toFixed(3))
      // Cuesta de Petot sobre Caro: cotas absolutas. Escalinata del sur: sobre la rasante.
      const p = x + 1188.68, q = z - 669.45, t = (p * 21.35 - q * 67.98) / 71.25, w = Math.abs(p * 67.98 + q * 21.35) / 71.25
      if (t > 22 && t < 84 && w < 17) perfiles.push([j * columnas + i, +(nivelPetot(t) - .3 - y).toFixed(3)])
      const a = x + 1432.6, b = z - 1430.9, s = b * .944 - a * .3298, d = Math.abs(a * .944 + b * .3298)
      if (s > -14 && s < 88 && d < 20) perfiles.push([j * columnas + i, +Math.max(0, cotaEscalinata(Math.max(0, Math.min(73, s))) - .3).toFixed(3)])
    }
    rasante.push(fila)
  }
  const mias = new Set(acerasOeste.map((q) => q.x + ',' + q.z))
  const enGradas = new Set(['-1436.44,1430.46', '-1450.5,1493.43'])
  const barrio = [], hechas = [], fijos = []
  for (const [t, ...rings] of data.blocks) {
    if (t !== 1) continue
    for (const ring of rings) {
      const r = originalRing(ring), cx = r.reduce((q, p) => q + p[0], 0) / r.length, cz = r.reduce((q, p) => q + p[1], 0) / r.length
      if (!(cx < -1100 || (cx < -640 && cz > 430 && cz < 830))) continue
      const ajena = cx > -1180 && cz < 560
      let hecha = true
      r.forEach((a, k) => {
        const c = r[(k + 1) % r.length], len = Math.hypot(c[0] - a[0], c[1] - a[1]), id = a.join()
        if (len < 4) return
        let ok = (frentes.has(id) && !mias.has(id)) || plazaPlots(...a)
        if (!ok) {
          const m = Math.max(1, Math.round(len / 8)), u = (c[0] - a[0]) / len, w = (c[1] - a[1]) / len
          let n = 0
          for (let j = 0; j < m; j++) { const q = (j + .5) * len / m, l = { x: a[0] + u * q, z: a[1] + w * q, u, v: w, width: Math.min(8, len / m), h: 6, seed: 7 }; try { arch.dressLot(l) } catch { /* sin estudio */ } if (l.front) n++ }
          ok = n / m >= .5 && !mias.has(id)
        }
        if (!ok) hecha = ajena
        else if (!enGradas.has(id)) fijos.push([a, c])
      })
      ;(hecha ? hechas : barrio).push(ring)
    }
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ s0, t0, paso, columnas, filas, rasante, perfiles, barrio, hechas }))
  fs.writeFileSync(process.argv[3], JSON.stringify(fijos))
  console.log({ perfiles: perfiles.length, barrio: barrio.length, hechas: hechas.length, fijos: fijos.length })
} finally { await v.close() }
