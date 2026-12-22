import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { readFile } from 'node:fs/promises'
const json = async (file) =>
  JSON.parse(await readFile(new URL('../src/' + file + '.json', import.meta.url)))
const stops = await json('route-data'),
  views = await json('panoramas')
assert.equal(stops.length, 14)
assert.equal(new Set(views.map((v) => v.pano)).size, 14)
for (const [i, v] of views.entries()) {
  const s = stops[i]
  assert.equal(v.name, s.name)
  assert.ok(Math.hypot((v.lat - s.lat) * 111200, (v.lng - s.lng) * 105800) < 50)
  assert.ok(
    v.embedUrl.startsWith('https://www.google.com/maps/embed?pb=') && v.embedUrl.includes(v.pano),
  )
}
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: process.env.CHROME_ARGS?.split(' '),
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.setDefaultTimeout(7500)
const click = (name) => page.getByRole('button', { name, exact: true }).click()
const view = (i) => page.locator('nav button').nth(i).click()
async function at(i) {
  await page.getByRole('heading', { name: stops[i].name, exact: true }).waitFor()
}
try {
  await page.goto(
    (process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href) + '#guia',
  )
  await page.waitForSelector('h1')
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((im) => {
        im.loading = 'eager'
        return im.decode()
      }),
    )
  })
  assert.equal(await page.locator('.card').count(), 14)
  await click('Activar música')
  await page.waitForFunction(() => document.querySelector('audio').currentTime > 0)
  await click('Silenciar música')
  await click('Acerca del recorrido')
  await click('Cerrar')
  await click('Iniciar recorrido')
  await at(0)
  await click('Pausar recorrido')
  await click('Leer sobre esta parada')
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog', { state: 'detached' })
  await page.keyboard.press('ArrowRight')
  await at(1)
  await click('Ampliar mapa')
  await page.locator('.pin').nth(8).click()
  assert.equal(await page.locator('select').inputValue(), '8')
  await page.locator('select').selectOption('13')
  await click('Ver escena')
  await at(13)
  await click('Repetir recorrido')
  await at(0)
  await view(1)
  await click('Reproducir recorrido')
  const movingDot = page.locator('.map-board .leaflet-overlay-pane path').last()
  const start = await movingDot.getAttribute('d')
  await page.waitForFunction(
    (d) =>
      document
        .querySelector('.map-board .leaflet-overlay-pane path:last-child')
        ?.getAttribute('d') !== d,
    start,
  )
  // Fast forward the indicator, exercising the same animationend events as normal playback.
  await page.addStyleTag({ content: '.countdown circle{animation-duration:.18s!important}' })
  await page.waitForFunction(() => document.querySelector('select')?.value === '13')
  await click('Ver escena')
  await at(13)
  await click('Repetir recorrido')
  await at(13)
  await click('Carnaval de Oruro, volver a la portada')
  await view(3)
  await at(0)
  await click('Reproducir recorrido')
  await at(13)
  assert.ok((await page.locator('iframe').getAttribute('src')).includes(views[13].pano))
  await click('Ver llegada')
  await at(13)
  await page.context().setOffline(true)
  await view(3)
  await page.locator('.offline').waitFor()
  await click('Ver mapa')
  await page.waitForSelector('.leaflet-tile-loaded')
  await page.context().setOffline(false)
  await click('Carnaval de Oruro, volver a la portada')
  const sizes = [
    [320, 640],
    [360, 740],
    [390, 844],
    [412, 915],
    [768, 1024],
    [820, 1180],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1745, 866],
    [1920, 1080],
  ]
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    for (const selector of ['.brand', '.utilities', '.a-la-ciudad', 'nav button:last-child', '.launch']) {
      const isVisible = await page.locator(selector).evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect()
        return el.contains(document.elementFromPoint(x + width / 2, y + height / 2))
      })
      assert.ok(isVisible, selector + ' not clickable at ' + width)
    }
  }
  assert.deepEqual(errors, [])
  console.log(
    'OK · 14 paradas, panorámicas, controles, música, mapa, desconexión y ' +
      sizes.length +
      ' tamaños',
  )
} finally {
  await browser.close()
}
