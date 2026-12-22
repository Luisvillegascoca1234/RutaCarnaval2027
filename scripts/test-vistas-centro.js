import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const app = await createServer({
  configFile: false,
  server: { host: '127.0.0.1', port: 0, hmr: false },
  logLevel: 'error',
})
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', args: process.env.CHROME_ARGS?.split(' ') })
const errors = []
const aliases = ['#plaza-sur', '#6-de-octubre', '#potosi', '#pagador']

// Incluir el rectángulo completo del visor externo y el crédito del
// minimapa. Sus esquinas también deben quedar libres de otros controles.
async function checkLayout(page) {
  const issues = await page.evaluate(async () => {
    await document.fonts.ready
    const elements = document.querySelectorAll(
      'button:not(.map-tag), select, .stick, iframe, .reference a, .reference span, .hud-lugar, .map-note, .street-text h2, .street-text small, .street .tools a',
    )
    const visible = [...elements].filter((el) => el.checkVisibility({ visibilityProperty: true }))
    const name = (el) => el.getAttribute('aria-label') || el.className || el.innerText || el.tagName
    const problems = []
    for (const [i, el] of visible.entries()) {
      const a = el.getBoundingClientRect()
      if (a.x < -1 || a.y < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1)
        problems.push([innerWidth, innerHeight, 'Fuera de pantalla', name(el)])
      for (const prev of visible.slice(0, i)) {
        if (prev.contains(el)) continue
        const b = prev.getBoundingClientRect()
        if (
          Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
        )
          problems.push([innerWidth, innerHeight, 'Solape', name(el), name(prev)])
      }
    }
    return problems
  })
  assert.deepEqual(issues, [])
}

try {
  await app.listen()
  const server = app.resolvedUrls.local[0]
  const url = process.env.ORURO_URL || server
  const check = await browser.newPage()
  await check.route('**/registro.html', (r) =>
    r.fulfill({ contentType: 'text/html', body: '<body></body>' }),
  )
  await check.goto(server + 'registro.html')
  const stats = await check.evaluate(async (aliases) => {
    const { streetViews, streetById, streetGroups, orientStreet } = await import(
      '/src/world/vistasCentro.js'
    )
    const { views, linkedView, nearbyView, viewHash, registerView } = await import(
      '/src/world/references.js'
    )
    const { nearest, project } = await import('/src/world/path.js')
    const { zonaPaseo } = await import('/src/world/ejesCentro.js')
    const { createCity } = await import('/src/world/city.js')
    const { createTraffic } = await import('/src/world/traffic.js')
    const { createLandmarks } = await import('/src/world/landmarks.js')
    const T = await import('/node_modules/three/build/three.module.js')
    const scene = new T.Scene()
    const city = createCity(scene)
    const traffic = createTraffic(scene, city)
    const landmarks = createLandmarks(
      scene,
      project,
      Object.assign(new T.Group(), { visible: false }),
    )
    const blocked = (x, z) =>
      !zonaPaseo(x, z, nearest(x, z).dist) ||
      city.blocked(x, z) ||
      traffic.blocked(x, z) ||
      [landmarks.hill, landmarks.cloister, landmarks.church, landmarks.plaza].some((l) =>
        l.blocked(x, z),
      ) ||
      landmarks.obstacles.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + 0.19) ** 2)

    // Los enlaces publicados de la Entrada siguen siendo independientes.
    for (const [i, v] of views.entries()) {
      if (linkedView('#vista-' + (i + 1)) !== v) throw Error('Cambió la vista ' + (i + 1))
    }
    if (streetViews.length !== streetById.size) throw Error('Identificador duplicado')
    let maximum = 0
    for (const view of streetViews) {
      if (streetGroups.get(view.street)[view.index] !== view) throw Error(view.id)
      const { x, z } = view.anchor
      const position = nearest(x, z)
      if (blocked(x, z)) throw Error('Ancla ocupada ' + view.id)
      if (position.dist > 12) {
        const near = nearbyView({ ...position, x, z })
        if (!near.id || Math.hypot(x - near.anchor.x, z - near.anchor.z) > 0.001)
          throw Error('Proximidad ' + view.id)
      }
      for (const [direction, offset] of [
        ['', 0],
        ['izquierda', -90],
        ['derecha', 90],
        ['atras', 180],
      ]) {
        const framed = orientStreet(view, direction)
        const hash = viewHash(framed)
        const v = linkedView(hash)
        if (
          v?.id !== view.id ||
          (v.direction || '') !== direction ||
          Math.abs(v.heading - ((view.heading + offset + 360) % 360)) > 1e-8 ||
          !v.embedUrl.includes('!1s' + view.pano + '!') ||
          !v.embedUrl.includes('!3f' + v.heading + '!4f' + v.pitch + '!') ||
          new URL(v.url).searchParams.get('pano') !== view.pano
        )
          throw Error('Enlace ' + hash)
        const pose = registerView(v, blocked)
        if (!pose || blocked(pose.x, pose.z) || Math.hypot(x - pose.x, z - pose.z) > 0.01)
          throw Error('Encuadre ' + hash)
        maximum = Math.max(maximum, pose.correction)
      }
    }
    // Una obstrucción nueva sólo permite corregir dentro de la misma cuadra.
    const sample = linkedView('#6-de-octubre')
    const { x, z } = sample.anchor
    const test = registerView(sample, (a, b) => Math.hypot(a - x, b - z) < 1)
    if (!test || Math.hypot(test.x - x, test.z - z) > 4 || registerView(sample, () => true))
      throw Error('Desvío fuera de la calle')
    return {
      route: views.length,
      local: streetViews.length,
      streets: streetGroups.size,
      maximum,
      vistas: aliases.map((hash) => linkedView(hash)),
      longest: streetViews.reduce((a, b) => (a.name.length > b.name.length ? a : b)),
      choices: streetGroups.get(sample.street).length,
      first: sample,
      next: streetGroups.get(sample.street)[sample.index + 1],
    }
  }, aliases)
  await check.close()
  assert.equal(stats.route, 156)
  assert.equal(new Set(stats.vistas.map((v) => v.id)).size, aliases.length)
  assert.ok(stats.maximum < 15)
  assert.ok(stats.next)

  // El visor externo se simula. Abrir el mapa o seleccionar una calle
  // no debe contactar a Google.
  const external = []
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, hasTouch: true })
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(45000)
  await page.route('https://www.google.com/**', (r) => {
    external.push(r.request().url())
    return r.fulfill({ contentType: 'text/html', body: '<body></body>' })
  })
  const click = (name) => page.getByRole('button', { name, exact: true }).click()
  const hash = (value) => page.waitForFunction((v) => location.hash === v, value)
  const point = ({ name, street }) =>
    page.waitForFunction(
      ([a, b]) =>
        document.querySelector('.street-level:not(.con-carnaval) .hud-lugar h2')?.textContent === a &&
        document.querySelector('.hud-lugar p')?.textContent === b,
      [name, street],
    )
  const comparar = async () => {
    await click('Ajustes')
    await page.getByLabel('Comparar con Street View').click()
  }
  await page.addInitScript(() => {
    if (location.protocol !== 'about:')
      localStorage.setItem('oruro-debug', '{"activo":true,"velocidad":1}')
  })
  for (const [i, view] of stats.vistas.entries()) {
    await page.goto(url + aliases[i])
    await point(view)
    assert.equal(await page.locator('.edge').count(), 0)
  }
  await page.goto(url + '#calle-' + stats.first.id)
  await point(stats.first)
  assert.equal(external.length, 0)
  await comparar()
  const ref = page.locator('.reference-steps select')
  assert.equal(await ref.locator('option').count(), stats.choices)
  assert.equal(await ref.inputValue(), String(stats.first.index))
  await click('Derecha')
  await click('Siguiente referencia')
  await hash('#calle-' + stats.next.id + '-derecha')
  await point(stats.next)
  assert.ok((await page.locator('.reference iframe').getAttribute('src')).includes(stats.next.pano))
  assert.equal(await page.locator('.look-around [aria-pressed=true]').innerText(), 'Derecha')
  await click('Original')
  await page.locator('.world').focus()
  await page.keyboard.down('w')
  await hash('#ciudad')
  await page.keyboard.up('w')
  await click('Alinear cámara 3D con la panorámica')
  await point(stats.next)
  await click('Cerrar referencia')
  await page.goto(url + '#vista-93-catedral')
  await comparar()
  assert.equal(await ref.locator('option').count(), 156)
  assert.equal(await ref.inputValue(), '92')
  await click('Cerrar referencia')
  const longHash = '#calle-' + encodeURIComponent(stats.longest.id)
  await page.goto(url + longHash)
  await point(stats.longest)
  await page.context().setOffline(true)
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    await checkLayout(page)
    await page.getByRole('button', { name: 'Ajustes', exact: true }).tap()
    await page.locator('.ajustes').waitFor()
    await page.getByLabel('Comparar con Street View').click()
    await page.locator('.reference p').waitFor()
    await checkLayout(page)
    await page.getByRole('button', { name: 'Atrás', exact: true }).tap()
    await hash(longHash + '-atras')
    await click('Original')
    await click('Cerrar referencia')
  }
  await page.context().setOffline(false)
  await click('Ajustes')
  await click('Carnaval')
  await click('Street View')
  await page.locator('.street iframe').waitFor()
  for (const [width, height] of [
    [320, 568],
    [568, 320],
  ]) {
    await page.setViewportSize({ width, height })
    await checkLayout(page)
  }
  await click('En 3D')
  await hash('#3d')
  await page.locator('.con-carnaval .hud-datos').waitFor()
  while (await page.getByRole('button', { name: 'Parada anterior', exact: true }).isEnabled())
    await click('Parada anterior')
  await page.keyboard.press('v')
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    const etiqueta = page.locator('.map-tag strong').filter({ visible: true }).first()
    await etiqueta.waitFor()
    await page.waitForTimeout(400)
    await etiqueta.click({ force: true })
    await page.locator('.map-note').waitFor()
    await checkLayout(page)
    await click('Cerrar ficha')
  }
  await click('Salir')
  await page.locator('.walk:not(.con-carnaval)').waitFor()
  assert.deepEqual(errors, [])
  console.log(
    'OK · ' +
      stats.local +
      ' vistas en ' +
      stats.streets +
      ' calles y plazas · 4 orientaciones · ' +
      stats.route +
      ' referencias originales · escritorio, móvil y sin conexión',
  )
} finally {
  await browser.close()
  await app.close()
}
