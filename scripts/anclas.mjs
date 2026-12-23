// Vistas cuyo ancla ha quedado contra un muro, un puesto o un poste. Las lista
// todas y, con --fija, las recoloca en el sitio libre más próximo y lo escribe en
// su JSON. Se usa después de regenerar la traza: node scripts/anclas.mjs [--fija]
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const fija = process.argv.includes('--fija')
const app = await createServer({ configFile: false, server: { host: '127.0.0.1', port: 0, hmr: false }, logLevel: 'error' })
await app.listen()
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
let malas = []
try {
  const page = await browser.newPage(), server = app.resolvedUrls.local[0]
  await page.route('**/anclas.html', (r) => r.fulfill({ contentType: 'text/html', body: '<body></body>' }))
  await page.goto(server + 'anclas.html')
  malas = await page.evaluate(async () => {
    const { streetViews, orientStreet } = await import('/src/world/vistasCentro.js')
    const { linkedView, viewHash, registerView } = await import('/src/world/references.js')
    const { nearest, project, streetName } = await import('/src/world/path.js')
    const { zonaPaseo } = await import('/src/world/ejesCentro.js')
    const { createCity } = await import('/src/world/city.js')
    const { createTraffic } = await import('/src/world/traffic.js')
    const { createLandmarks } = await import('/src/world/landmarks.js')
    const T = await import('/node_modules/three/build/three.module.js')
    const scene = new T.Scene(), city = createCity(scene), traffic = createTraffic(scene, city)
    const hitos = createLandmarks(scene, project, Object.assign(new T.Group(), { visible: false }))
    const ocupado = (x, z) =>
      !zonaPaseo(x, z, nearest(x, z).dist) || city.blocked(x, z) || traffic.blocked(x, z) ||
      [hitos.hill, hitos.cloister, hitos.church, hitos.plaza].some((l) => l.blocked(x, z)) ||
      hitos.obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.19) ** 2)
    const miradas = ['', 'izquierda', 'derecha', 'atras']
    // Lo mismo que exige registerView para no mover la cámara, en los cuatro sentidos.
    const cabe = (v, x, z) => !ocupado(x, z) && [0, 1, 2, 3].every((k) => !ocupado(x + 0.65 * Math.cos((k * Math.PI) / 2), z + 0.65 * Math.sin((k * Math.PI) / 2))) &&
      miradas.every((d) => {
        const w = linkedView(viewHash(orientStreet(v, d))), yaw = Math.PI - ((w.heading + 0) * Math.PI) / 180
        return !ocupado(x + Math.sin(yaw) * 0.42, z + Math.cos(yaw) * 0.42)
      })
    const lista = []
    for (const v of streetViews) {
      const { x, z } = v.anchor
      const bien = !ocupado(x, z) && miradas.every((d) => {
        const pose = registerView(linkedView(viewHash(orientStreet(v, d))), ocupado)
        return pose && Math.hypot(x - pose.x, z - pose.z) <= 0.01 && pose.correction < 15
      })
      if (bien) continue
      let sitio = null
      for (let r = 0.1; r < 4 && !sitio; r += 0.1)
        for (let k = 0; k < 24 && !sitio; k++) {
          const X = x + r * Math.cos((k * Math.PI) / 12), Z = z + r * Math.sin((k * Math.PI) / 12)
          if (cabe(v, X, Z) && streetName(X, Z) === streetName(x, z)) sitio = [X - x, Z - z]
        }
      lista.push({ id: v.id, calle: v.street, x, z, sitio })
    }
    return lista
  })
} finally {
  await browser.close()
  await app.close()
}
const archivos = ['vistasCentro.json', ...['noreste', 'este', 'sureste', 'oeste'].map((z) => z + '/vistas.json')]
const textos = await Promise.all(archivos.map((f) => readFile('src/world/' + f, 'utf8')))
for (const { id, calle, x, z, sitio } of malas) {
  console.log(id, calle, x.toFixed(2), z.toFixed(2), sitio ? 'a ' + Math.hypot(...sitio).toFixed(1) + ' m' : 'SIN SITIO')
  if (!fija || !sitio) continue
  const i = textos.findIndex((t) => t.includes(`"id":"${id}"`) || t.includes(`"id": "${id}"`))
  const desde = textos[i].search(new RegExp(`"id": ?"${id}"`))
  const cola = textos[i].slice(desde).replace(/("anchor": ?\{\s*"x": ?)(-?[\d.]+)(,\s*"z": ?)(-?[\d.]+)/, (_, a, X, b, Z) => a + +(+X + sitio[0]).toFixed(3) + b + +(+Z + sitio[1]).toFixed(3))
  textos[i] = textos[i].slice(0, desde) + cola
}
if (fija) await Promise.all(archivos.map((f, i) => writeFile('src/world/' + f, textos[i])))
console.log(malas.length + ' vistas por recolocar')
if (malas.length && !fija) process.exitCode = 1
