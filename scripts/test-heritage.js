import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
const server = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0, hmr: false, open: false },
  logLevel: 'error',
})
const errors = []
const portable = process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href
try {
  await server.listen()
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/checks.html', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<body></body>' }),
  )
  await page.goto(server.resolvedUrls.local[0] + 'checks.html')
  const result = await page.evaluate(async () => {
    const { nearest, sample, meters, project, clear } = await import('/src/world/path.js')
    const { createLandmarks } = await import('/src/world/landmarks.js')
    const { createCity } = await import('/src/world/city.js')
    const { createFiesta } = await import('/src/world/fiesta.js')
    const { createStands } = await import('/src/world/stands.js')
    const { createTraffic } = await import('/src/world/traffic.js')
    const { findPath } = await import('/src/world/navigation.js')
    const T = await import('/node_modules/three/build/three.module.js')
    const scene = new T.Scene(),
      festival = new T.Group()
    const city = createCity(scene),
      marks = createLandmarks(scene, project, festival)
    const { church, cloister, plaza, hill } = marks
    const stands = createStands(festival, sample, meters, clear)
    const fiesta = createFiesta(festival, city),
      traffic = createTraffic(scene, city)
    const fixed = [...marks.obstacles, ...marks.festivalObstacles, ...fiesta.obstacles]
    const block = (x, z) =>
      city.blocked(x, z) ||
      church.blocked(x, z) ||
      cloister.blocked(x, z) ||
      hill.blocked(x, z) ||
      plaza.blocked(x, z) ||
      stands.blocked(x, z) ||
      fixed.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + 0.19) ** 2)
    const issues = []
    for (let m = 0; m <= meters; m += 0.25) {
      const { x, z } = sample(m)
      if ((block(x, z) || traffic.blocked(x, z)) && issues.length < 40) issues.push(m)
    }
    const check = (a, b) => {
      const waypoints = findPath(a.x, a.z, b.x, b.z, block)
      if (!waypoints.length || Math.hypot(waypoints.at(-1).x - b.x, waypoints.at(-1).z - b.z) > 0.08)
        return false
      for (const stop of waypoints) {
        for (let t = 0; t <= 1; t += 0.01) {
          if (block(a.x + (stop.x - a.x) * t, a.z + (stop.z - a.z) * t)) return false
        }
        a = stop
      }
      return true
    }
    const foyer = sample(meters)
    const path = [
      foyer,
      church.entrance,
      church.exit,
      church.nave,
      church.altar,
      church.exit,
      church.entrance,
      foyer,
    ]
    const checks = path.slice(1).map((p, i) => check(path[i], p))
    const staircase = []
    for (let i = 8; i >= -1; i -= 0.04) {
      const h = church.floor(
        church.entrance.x + i * Math.sin(church.exit.yaw),
        church.entrance.z + i * Math.cos(church.exit.yaw),
      )
      if (!staircase.includes(h)) staircase.push(h)
    }
    const widths = [347, 777, 1640, 1775, 2154, 2450, 2720].map((m) => {
      const p = sample(m)
      const edges = [1, -1].map((side) => {
        let offset = 0
        for (; offset < 27; offset += 0.02)
          if (
            city.blocked(p.x + side * offset * Math.cos(p.yaw), p.z - side * offset * Math.sin(p.yaw))
          )
            break
        return +offset.toFixed(2)
      })
      return [m, ...edges]
    })
    // Follow the open lane to the left of Junín's projecting steps.
    // Check the actual surface used by the walker, including the transitions
    // between the ground, the hill and the side street.
    const { civicaFloor } = await import('/src/world/civica.js')
    const { hillFloor } = await import('/src/world/hill.js')
    const az = Math.atan2(8.24, 7.78)
    const hillChecks = []
    for (const lateral of [5.75, 6.25, 6.75]) {
      let lastHeight = 0
      for (let i = 0; i <= 108; i++) {
        const t = i / 4
        const u =
          (t < 5.4 ? -0.978 + 0.15 * t + 0.113 * t * t : 3.127 + (t - 5.4) * 1.054) - lateral
        const x = -1410.72 + u * Math.cos(az) - t * Math.sin(az)
        const z = 932.29 - u * Math.sin(az) - t * Math.cos(az)
        const h = hillFloor(x, z) || church.floor(x, z) || civicaFloor(x, z)
        if (block(x, z) || traffic.blocked(x, z) || !Number.isFinite(h) || Math.abs(h - lastHeight) > 0.16)
          throw Error('Paso interrumpido en Junín a ' + t + ' m, lateral ' + lateral)
        lastHeight = h
      }
      hillChecks.push(+lastHeight.toFixed(2))
    }
    const result = {
      hillChecks,
      samples: Math.floor(meters * 4) + 1,
      issues,
      widths,
      checks,
      staircase,
      inside: church.inside(church.nave.x, church.nave.z),
      outside: !church.inside(foyer.x, foyer.z),
      height: church.floor(church.nave.x, church.nave.z),
      door: nearest(church.entrance.x, church.entrance.z).index,
    }
    for (const obj of [traffic, fiesta, stands, marks, city]) obj.dispose()
    return result
  })
  console.log(JSON.stringify(result))
  assert.deepEqual(result.issues, [])
  assert.ok(result.hillChecks.every((height) => height > 6.5))
  assert.ok(result.checks.every(Boolean) && result.inside && result.outside)
  assert.ok(result.staircase.length >= 7 && result.height > 0.8)
  assert.equal(result.door, 13)
  for (const [m, l, r] of result.widths) {
    if (m < 1400) assert.ok(l + r > 23 && l + r < 26)
    else if (m === 2154) assert.ok(r > 7 && r < 9)
    else assert.ok(l + r > 9 && l + r < 12)
  }
  await page.close()
  if (!process.argv.includes('--geometry')) {
    const view = await browser.newPage({
      viewport: { width: 980, height: 665 },
      reducedMotion: 'reduce',
    })
    view.on('pageerror', (e) => errors.push(e.message))
    if (portable.startsWith('file:')) await view.context().setOffline(true)
    view.setDefaultTimeout(65000)
    await view.goto(portable + '#socavon')
    const hit = (name) => view.getByRole('button', { name, exact: true })
    await hit('Entrar al Santuario').click()
    await hit('Detener visita').waitFor()
    await hit('Salir al atrio').waitFor()
    assert.match(await view.locator('.walk-index').innerText(), /interior/i)
    await hit('Ir al altar').click()
    await hit('Detener visita').waitFor()
    await hit('Salir al atrio').waitFor()
    await hit('Vista aérea').click()
    await hit('A pie').click()
    await hit('Salir al atrio').click()
    await hit('Detener visita').waitFor()
    await hit('Entrar al Santuario').waitFor()
    assert.doesNotMatch(await view.locator('.walk-index').innerText(), /interior/i)
    await view.close()
  }
  assert.deepEqual(errors, [])
  console.log('OK · eje transitable, medidas de calles, escaleras, puerta, bancos, altar y salida')
} finally {
  await server.close()
  await browser.close()
}
