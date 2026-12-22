// Regenera src/world/<zona>/ids.js: la lista de alzados singulares que el juego
// pide al acercarse. Un estilo registrado que falte ahí sale como casa genérica
// en la partida, aunque las escenas de prueba lo enseñen bien.
//   node scripts/estilos.js [zona ...]
import { writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const todas = ['noreste', 'este', 'sureste', 'oeste']
const zonas = process.argv.length > 2 ? process.argv.slice(2) : todas
const server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, logLevel: 'error', appType: 'custom' })
try {
  for (const zona of zonas) {
    if (!todas.includes(zona)) throw Error('Zona desconocida: ' + zona)
    const { groups } = await server.ssrLoadModule(`/src/world/${zona}/estilos.js`)
    const ids = [...new Set(groups.flatMap(Object.keys))].sort((a, b) => a.localeCompare(b, 'es'))
    await writeFile(`src/world/${zona}/ids.js`, `// Generado por scripts/estilos.js a partir de estilos.js: no editar a mano.\nexport default '${ids.join(' ')}'\n`)
    console.log(zona, ids.length, 'estilos')
  }
} finally {
  await server.close()
}
