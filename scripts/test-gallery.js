import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server = await preview({
  preview: { port: 0, host: '127.0.0.1' },
  logLevel: 'error',
})
const b = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome', args: process.env.CHROME_ARGS?.split(' ') })
const errors = []
const comparar = async (page) => {
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click()
  await page.getByLabel('Comparar con Street View').click()
}
try {
  for (const [url, ids] of [
    [new URL('../vistas/Oruro-a-pie.html', import.meta.url).href, [81, 100, 49, 41]],
    [server.resolvedUrls.local[0] + 'vistas/Oruro-a-pie.html', [48, 156, 125, 2, 38, 101]],
  ]) {
    const local = url.startsWith('file:')
    const page = await b.newPage({
      viewport: local ? { width: 1320, height: 790 } : { width: 414, height: 870 },
      hasTouch: !local,
    })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.location().url + ' ' + e.text().slice(0, 300))
    })
    page.setDefaultTimeout(30000)
    await page.addInitScript(() => {
      if (location.protocol !== 'about:')
        localStorage.setItem('oruro-debug', '{"activo":true,"velocidad":1}')
    })
    if (local) await page.context().setOffline(true)
    await page.goto(new URL('Fachadas.html', url).href)
    assert.equal(await page.locator('img').count(), 24)
    await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())))
    for (const target of [
      'vista-1',
      'vista-3',
      'vista-8',
      'vista-125',
      'vista-133',
      'vista-146',
      'vista-48',
      'mercado',
      'velasco',
      'vista-49-atras',
      'vista-62',
      'vista-93-catedral',
      'vista-95-derecha',
      'vista-97-derecha',
      'vista-100-derecha',
      'vista-101',
      'vista-154',
      'vista-156',
    ]) {
      const entry = await page.locator('a[href$="#' + target + '"]').getAttribute('href')
      assert.equal(entry, (local ? '../Carnaval%20de%20Oruro.html#' : '../index.html#') + target)
    }
    await page.locator('a[href$="#vista-93-catedral"]').click()
    await comparar(page)
    const tower = page.getByRole('button', { name: 'Catedral', exact: true })
    assert.equal(await tower.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('.reference select').inputValue(), '92')
    assert.ok(
      await page
        .locator('.look-around button')
        .evaluateAll((items) => items.every((el) => el.scrollWidth <= el.clientWidth + 1)),
    )
    await page.screenshot({
      path: 'qa/clock-' + (local ? 'local' : 'mobile') + '.jpg',
      quality: 89,
    })
    await page.getByRole('button', { name: 'Original', exact: true }).click()
    await page.waitForFunction(() => location.hash === '#vista-93')
    await tower.click()
    await page.waitForFunction(() => location.hash === '#vista-93-catedral')
    console.log('Catedral', local ? 'archivo local' : 'cámara móvil')
    for (const id of ids) {
      await page.goto(url)
      const cards = page.locator('section a')
      assert.equal(await cards.count(), 156)
      const href = await cards.nth(id - 1).getAttribute('href')
      assert.ok(href.endsWith('#vista-' + id))
      const side =
        id === 49
          ? 'atras'
          : id === 125
            ? 'derecha'
            : [2, 38, 41, 81].includes(id)
              ? 'izquierda'
              : ''
      if (side) {
        await page.locator('button[data-side=' + side + ']').click()
        assert.ok(
          (await cards.nth(id - 1).getAttribute('href')).endsWith('#vista-' + id + '-' + side),
        )
        const src = await cards
          .nth(id - 1)
          .locator('i')
          .evaluate((el) => getComputedStyle(el).backgroundImage)
        assert.ok(src.includes('/registro/' + side + '-'))
        await page.evaluate(async (url) => {
          const img = new Image()
          img.src = url.slice(5, -2)
          await img.decode()
        }, src)
      }
      await cards.nth(id - 1).click()
      await page.locator('.street-level:not(.con-carnaval)').waitFor()
      await page.waitForFunction(
        () => /alto \d/.test(document.querySelector('.hud-datos')?.innerText),
        null,
        { timeout: 10000 },
      )
      await page.waitForTimeout(450)
      const current = await page.locator('.hud-datos').innerText()
      console.log(local ? 'offline' : 'web', id, page.url(), current)
      if (local) {
        await comparar(page)
        assert.equal(await page.locator('.reference select').inputValue(), String(id - 1))
        if (side) assert.ok(await page.locator('.look-around [aria-pressed=true]').isVisible())
      }
      await page.screenshot({ path: 'qa/link-' + id + '.jpg', quality: 87 })
    }
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await b.close()
  await server.close()
}
