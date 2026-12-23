import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', args: process.env.CHROME_ARGS?.split(' ') })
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
    const { altitude } = await import('/src/world/grade.js')
    const { createLandmarks } = await import('/src/world/landmarks.js')
    const { createCity } = await import('/src/world/city.js')
    const { createFiesta } = await import('/src/world/fiesta.js')
    const { createStands } = await import('/src/world/stands.js')
    const { createTraffic } = await import('/src/world/traffic.js')
    const { findPath } = await import('/src/world/navigation.js')
    const { toboganToWorld, TOBOGAN_LENGTH } = await import('/src/world/tobogan.js')
    const T = await import('/node_modules/three/build/three.module.js')
    const scene = new T.Scene(),
      festival = new T.Group()
    const city = createCity(scene),
      marks = createLandmarks(scene, project, festival)
    const { church, cloister, tobogan, plaza, hill } = marks
    const stands = createStands(festival, sample, meters, clear)
    const fiesta = createFiesta(festival, city),
      traffic = createTraffic(scene, city)
    const blockBase = (x, z) =>
      city.blocked(x, z) ||
      church.blocked(x, z) ||
      cloister.blocked(x, z) ||
      tobogan.blocked(x, z) ||
      hill.blocked(x, z) ||
      plaza.blocked(x, z) ||
      marks.obstacles.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + 0.19) ** 2)
    const block = (x, z) =>
      blockBase(x, z) ||
      stands.blocked(x, z) ||
      marks.festivalObstacles.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + 0.19) ** 2) ||
      fiesta.obstacles.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + 0.19) ** 2)
    const surface = (x, z) =>
      church.floor(x, z) ||
      tobogan.floor(x, z) ||
      cloister.floor(x, z) ||
      marks.hillFloor(x, z) ||
      marks.civicaFloor(x, z)
    const heightAt = (x, z) => altitude(x, z) + surface(x, z)
    const issues = []
    for (let m = 0; m <= meters; m += 0.25) {
      const { x, z } = sample(m)
      if ((block(x, z) || traffic.blocked(x, z)) && issues.length < 40) issues.push(m)
    }
    const check = (a, b, blk = block) => {
      const waypoints = findPath(a.x, a.z, b.x, b.z, blk, heightAt)
      if (!waypoints.length || Math.hypot(waypoints.at(-1).x - b.x, waypoints.at(-1).z - b.z) > 0.08)
        return false
      let cur = a
      for (const stop of waypoints) {
        for (let t = 0; t <= 1; t += 0.01) {
          if (blk(cur.x + (stop.x - cur.x) * t, cur.z + (stop.z - cur.z) * t)) return false
        }
        cur = stop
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
    // Follow the open lane on Calle Baptista (juninSlope) measuring true physical climb
    // (altitude + local surface) from t = 0..27 m.
    const az = Math.atan2(8.24, 7.78)
    const hillChecks = []
    for (const lateral of [5.75, 6.25, 6.75]) {
      let baseHeight = null
      let lastHeight = null
      for (let i = 0; i <= 108; i++) {
        const t = i / 4
        const u =
          (t < 5.4 ? -0.978 + 0.15 * t + 0.113 * t * t : 3.127 + (t - 5.4) * 1.054) - lateral
        const x = -1410.72 + u * Math.cos(az) - t * Math.sin(az)
        const z = 932.29 - u * Math.sin(az) - t * Math.cos(az)
        const h = heightAt(x, z)
        if (baseHeight === null) baseHeight = lastHeight = h
        if (
          block(x, z) ||
          traffic.blocked(x, z) ||
          !Number.isFinite(h) ||
          Math.abs(h - lastHeight) > 0.16
        )
          throw Error('Paso interrumpido en Junín a ' + t + ' m, lateral ' + lateral)
        lastHeight = h
      }
      hillChecks.push(+(lastHeight - baseHeight).toFixed(2))
    }

    // (a) El Tobogán: parallel west stairs (s = 46..0, r = -3.4), Mirador, and 3-stage chute (s = 0..46, r = 0.78).
    let tobStairMaxStep = 0,
      tobStairClimb = 0,
      tobChuteMaxStep = 0,
      tobChuteDrop = 0
    {
      let prev = null,
        first = null
      for (let s = 46.5; s >= -2.5; s -= 0.25) {
        const [x, z] = toboganToWorld(s, -3.4)
        if (blockBase(x, z)) throw Error('Escalinata de El Tobogán bloqueada en s=' + s)
        const h = heightAt(x, z)
        if (first === null) first = prev = h
        tobStairMaxStep = Math.max(tobStairMaxStep, Math.abs(h - prev))
        prev = h
      }
      tobStairClimb = +(prev - first).toFixed(2)
    }
    {
      let prev = null,
        first = null
      for (let s = 0; s <= TOBOGAN_LENGTH + 2.5; s += 0.25) {
        const [x, z] = toboganToWorld(s, 0.78)
        if (blockBase(x, z)) throw Error('Pista de El Tobogán bloqueada en s=' + s)
        const h = heightAt(x, z)
        if (first === null) first = prev = h
        tobChuteMaxStep = Math.max(tobChuteMaxStep, Math.abs(h - prev))
        prev = h
      }
      tobChuteDrop = +(first - prev).toFixed(2)
    }

    // (b) Adolfo Mier continuous climb from Av. Cívica South (lx = 0..58) to Plaza del Folklore South.
    const civStart = project([-17.9680793, -67.1181127])
    const civEnd = project([-17.9671616, -67.1178305])
    const civYaw = Math.atan2(civEnd.x - civStart.x, civEnd.z - civStart.z)
    const civToWorld = (lx, lz) => [
      civStart.x + Math.cos(civYaw) * lx + Math.sin(civYaw) * lz,
      civStart.z - Math.sin(civYaw) * lx + Math.cos(civYaw) * lz,
    ]
    let mierClimb = 0,
      mierMaxStep = 0
    {
      let first = null,
        prev = null
      for (let lx = 0; lx <= 58; lx += 0.5) {
        const [x, z] = civToWorld(lx, 0)
        if (blockBase(x, z)) throw Error('Adolfo Mier bloqueada en lx=' + lx)
        const h = heightAt(x, z)
        if (first === null) first = prev = h
        if (h < prev - 0.05) throw Error('Adolfo Mier pierde altura en lx=' + lx)
        mierMaxStep = Math.max(mierMaxStep, Math.abs(h - prev))
        prev = h
      }
      mierClimb = +(prev - first).toFixed(2)
    }

    // (c) Av. Cívica south (lz = 11.4) & north (lz = 72.2) grandstand stairs (unblocked even during festival).
    const civicaStairClimbs = []
    let civicaStairMaxStep = 0
    for (const lz of [11.4, 72.2]) {
      let first = null,
        prev = null,
        peak = -Infinity
      for (let lx = 0; lx <= 36; lx += 0.25) {
        const [x, z] = civToWorld(lx, lz)
        if (block(x, z)) throw Error('Grada de Cívica bloqueada en lx=' + lx + ', lz=' + lz)
        const h = heightAt(x, z)
        if (first === null) first = prev = h
        if (h > peak) peak = h
        civicaStairMaxStep = Math.max(civicaStairMaxStep, Math.abs(h - prev))
        prev = h
      }
      civicaStairClimbs.push(+(peak - first).toFixed(2))
    }

    // (d) Elevation-aware A* routes across Av. Cívica -> Plaza -> Atrio -> Santuario and Plaza -> Tobogán -> Mirador -> Chute.
    const [civMidX, civMidZ] = civToWorld(0, 50)
    const [mirX, mirZ] = toboganToWorld(-2.5, -3.4)
    const [chuteTopX, chuteTopZ] = toboganToWorld(0.5, 0.78)
    const [chuteBotX, chuteBotZ] = toboganToWorld(46.0, 0.78)
    const routeChecks = {
      civicaToPlaza: check({ x: civMidX, z: civMidZ }, { x: -1425, z: 972 }, blockBase),
      plazaToChurch: check({ x: -1425, z: 972 }, church.entrance, blockBase),
      plazaToMirador: check({ x: -1425, z: 955 }, { x: mirX, z: mirZ }, blockBase),
      miradorToChuteTop: check({ x: mirX, z: mirZ }, { x: chuteTopX, z: chuteTopZ }, blockBase),
      chuteTopToPlaza: check({ x: chuteTopX, z: chuteTopZ }, { x: chuteBotX, z: chuteBotZ }, blockBase),
    }

    const result = {
      hillChecks,
      tobStairClimb,
      tobStairMaxStep: +tobStairMaxStep.toFixed(3),
      tobChuteDrop,
      tobChuteMaxStep: +tobChuteMaxStep.toFixed(3),
      mierClimb,
      mierMaxStep: +mierMaxStep.toFixed(3),
      civicaStairClimbs,
      civicaStairMaxStep: +civicaStairMaxStep.toFixed(3),
      routeChecks,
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
  assert.ok(result.tobStairClimb > 10 && result.tobStairMaxStep <= 0.25)
  assert.ok(result.tobChuteDrop > 10 && result.tobChuteMaxStep <= 0.25)
  assert.ok(result.mierClimb > 8 && result.mierMaxStep <= 0.2)
  assert.ok(result.civicaStairClimbs.every((c) => c > 5.8) && result.civicaStairMaxStep <= 0.25)
  assert.ok(Object.values(result.routeChecks).every(Boolean), JSON.stringify(result.routeChecks))
  assert.ok(result.checks.every(Boolean) && result.inside && result.outside)
  assert.ok(result.staircase.length >= 7 && result.height > 0.8)
  assert.equal(result.door, 13)
  for (const [m, l, r] of result.widths) {
    // Av. 6 de Agosto: unos 29 m entre muros en las fotos; véase fuentes-anchos.md.
    if (m < 1400) assert.ok(Math.abs(l + r - 29) < 0.6, `m ${m}: ${l + r}`)
    else if (m === 2154) assert.ok(r > 7 && r < 9)
    // Anchos medidos cuadra a cuadra; véase fuentes-ruta.md y fuentes-anchos.md.
    else {
      const medido = { 1640: 11, 1775: 10.1, 2450: 10, 2720: 14.1 }[m]
      assert.ok(Math.abs(l + r - medido) < 0.6, `m ${m}: ${l + r}`)
    }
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
    assert.equal(await view.locator('.hud-lugar h2').innerText(), 'Santuario del Socavón')
    await hit('Ir al altar').click()
    await hit('Detener visita').waitFor()
    await hit('Salir al atrio').waitFor()
    await view.keyboard.press('v')
    await view.locator('.aerial').waitFor()
    await hit('Primera persona').click()
    await hit('Salir al atrio').click()
    await hit('Detener visita').waitFor()
    await hit('Entrar al Santuario').waitFor()
    await view.close()
  }
  assert.deepEqual(errors, [])
  console.log('OK · eje transitable, medidas de calles, escaleras, puerta, bancos, altar y salida')
} finally {
  await server.close()
  await browser.close()
}
