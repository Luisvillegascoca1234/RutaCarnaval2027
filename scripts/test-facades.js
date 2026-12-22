import { chromium } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
const app = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0, hmr: false },
  logLevel: 'error',
})
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
const errors = []
try {
  await mkdir('qa', { recursive: true })
  await app.listen()
  const page = await browser.newPage()
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 360))
  })
  await page.route('**/quality.html', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<body></body>' }),
  )
  await page.goto(app.resolvedUrls.local[0] + 'quality.html')
  const each = process.argv.includes('--references')
  const direction =
    process.argv.find((arg) => ['izquierda', 'derecha', 'atras'].includes(arg)) || ''
  const summary = await page.evaluate(
    async ({ each, direction }) => {
      const { nodes, sample, project, meters } = await import('/src/world/path.js')
      const { createSky } = await import('/src/world/sky.js'),
        { createCity } = await import('/src/world/city.js')
      const { createTraffic } = await import('/src/world/traffic.js'),
        { createLandmarks } = await import('/src/world/landmarks.js')
      const { mier } = await import('/src/world/mierView.js')
      const T = await import('/node_modules/three/build/three.module.js')
      const scene = new T.Scene(),
        renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
      renderer.setSize(720, 450)
      const sky = createSky(scene, renderer),
        optics = (await import('/src/world/optics.js')).createOptics(renderer),
        city = createCity(scene),
        traffic = createTraffic(scene, city),
        landmarks = createLandmarks(
          scene,
          project,
          Object.assign(new T.Group(), { visible: false }),
        )
      const camera = new T.PerspectiveCamera(66, 1.6, 0.07, 4800)
      const sheets = []
      const {
        views: points,
        registerView,
        orientView,
        linkedView,
      } = await import('/src/world/references.js')
      const views = points.map((v, i) => {
        const view = orientView(i, direction)
        const hash = '#vista-' + (i + 1) + (direction ? '-' + direction : '')
        if (
          linkedView(hash)?.heading !== view.heading ||
          !view.embedUrl.includes('!1s' + v.pano + '!')
        )
          throw Error(hash)
        return view
      })
      const blocked = (x, z) =>
        city.blocked(x, z) ||
        traffic.blocked(x, z) ||
        [landmarks.hill, landmarks.cloister, landmarks.church, landmarks.plaza].some((o) =>
          o.blocked(x, z),
        ) ||
        landmarks.obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.19) ** 2)
      const poses = views.map((v) => registerView(v, blocked))
      // Confirm the diagonal wall, pavement and lights at 794 Mier are
      // registered in the same space as their rendered meshes.
      const { seguirMuro } = await import('/src/world/seguirMuro.js')
      const [cx, cz] = seguirMuro([-1044.025, 1139.07])
      for (let j = -8; j <= 8; j++) {
        const x = cx + 0.836 * j * 0.182,
          z = cz - 0.549 * j * 0.182
        if (!city.blocked(x - 0.165, z - 0.251) || blocked(x + 0.515, z + 0.784))
          throw Error('Acceso de la esquina de Mier y Presidente Montes, muestra ' + j)
      }
      for (const [x, z] of [
        [-1049.2, 1140.13],
        [-1039.24, 1130.22],
        [-1054.93, 1138.49],
      ]) {
        if (blocked(...seguirMuro([x, z]))) throw Error('Acera ocupada en ' + x + ', ' + z)
      }
      window.snap = (m, angle, i) => {
        const { x, z, yaw, pitch } = each ? poses[i] : sample(m)
        camera.position.set(x, each ? views[i].eye || 2.36 : 2.19, z)
        camera.rotation.set(each ? pitch : 0.095, yaw + Math.PI + angle, 0, 'YXZ')
        camera.fov = each ? views[i].fov || 66 : 66
        camera.updateProjectionMatrix()
        camera.updateMatrixWorld()
        sky.update(0, x, z)
        city.update(x, z)
        traffic.update(0, x, z, true, camera, landmarks)
        landmarks.update(0, x, z, false, each)
        const triangles = optics.render(scene, camera)
        const k = Math.floor(i / 12)
        if (!sheets[k]) {
          const cv = document.createElement('canvas')
          cv.width = 1440
          cv.height = 1200
          sheets[k] = cv
        }
        const c = sheets[k].getContext('2d'),
          u = (i % 3) * 480,
          v = Math.floor((i % 12) / 3) * 300
        c.drawImage(renderer.domElement, u, v, 480, 300)
        c.fillStyle = '#131820cd'
        c.fillRect(u, v, 80, 19)
        c.fillStyle = '#fff'
        c.font = '13px Arial'
        c.fillText(Math.round(m) + ' m', u + 8, v + 14)
        return triangles
      }
      window.sheet = (k) => sheets[k].toDataURL('image/jpeg', 0.9).split(',')[1]
      const p = mier.anchor
      return {
        meters,
        conflicts: poses.flatMap(({ x, z }, i) => (blocked(x, z) ? [i] : [])),
        adjusted: poses.filter((p) => p.correction > 0.05).length,
        registered: each ? views.map((v) => v.at) : [],
        labels: each ? views.map((v) => [Math.round(v.at), v.name]) : [],
        panoramas: views.length,
        maxGap: Math.round(Math.max(...views.slice(1).map((v, i) => v.at - views[i].at))),
        stores: city.storeCount,
        positions: nodes.map((n, i) => Math.min(meters - 23, n.meter + (i === 0 ? 1 : 0.5))),
        blocked: city.blocked(p.x, p.z) || traffic.blocked(p.x, p.z),
      }
    },
    { each, direction },
  )
  console.log({ ...summary, labels: undefined, registered: summary.registered.length })
  if (each && !direction) await writeFile('qa/points.json', JSON.stringify(summary.labels))
  assert.deepEqual(summary.conflicts, [])
  assert.ok(!summary.blocked && summary.stores >= 22)
  const shots = each
    ? summary.registered
    : [
        ...summary.positions,
        53,
        148,
        268,
        350,
        466,
        576,
        757,
        867,
        989,
        1170,
        1252,
        1433,
        1550,
        1641,
        1740,
        1848,
        1930,
        2023,
        2176,
        2269,
        2466,
        2554,
        2647,
        2736,
        2821,
        2915,
        3010,
        3052,
      ].sort((a, b) => a - b)
  let i = 0,
    max = 0
  for (const m of shots) {
    const a = each || summary.positions.includes(m) ? 0 : m === 2269 ? -0.61 : i % 2 ? 0.58 : -0.59
    const triangles = await page.evaluate((p) => window.snap(...p), [m, a, i])
    max = Math.max(max, triangles)
    if (i % 12 === 11 || i === shots.length - 1) {
      const k = Math.floor(i / 12)
      await writeFile(
        (each ? 'qa/registro-' + (direction ? direction + '-' : '') : 'qa/audit-') + k + '.jpg',
        Buffer.from(await page.evaluate((k) => window.sheet(k), k), 'base64'),
      )
      console.log('vistas', i + 1, 'hasta', m)
    }
    i++
  }
  console.log('max triangles', max)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await app.close()
}
