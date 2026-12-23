import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', args: process.env.CHROME_ARGS?.split(' ') })
const url = process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href
const errors = []
try {
  await mkdir('qa', { recursive: true })
  const page = await browser.newPage({ viewport: { width: 1454, height: 954 } })
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(45000)
  const isFile = url.startsWith('file:')
  if (isFile) await page.context().setOffline(true)
  const click = (name) => page.getByRole('button', { name, exact: true }).click()
  // Capturas limpias: sólo la escena.
  const interfaz = (visible) =>
    page.evaluate((v) => {
      for (const el of document.querySelectorAll('.walk > :not(.world)'))
        el.style.visibility = v ? '' : 'hidden'
    }, visible)
  const comparar = async () => {
    await click('Ajustes')
    await page.getByLabel('Comparar con Street View').click()
  }
  const shot = async (name) => {
    await page.waitForTimeout(800)
    await page.screenshot({ path: 'qa/' + name + '.jpg', quality: 94 })
  }
  await page.addInitScript(() => {
    if (location.protocol !== 'about:')
      localStorage.setItem('oruro-debug', '{"activo":true,"velocidad":1}')
  })
  await page.goto(url + '#adolfo-mier')
  await page.locator('.walk:not(.con-carnaval)').waitFor()
  await interfaz(false)
  await shot('766-Adolfo-Mier')
  await interfaz(true)
  await comparar()
  const choice = page.locator('.reference-steps select')
  const current = () => page.locator('.reference span').first().innerText()
  // La lista llega con un import() posterior: se espera antes de contarla.
  await page.waitForFunction(
    () => document.querySelectorAll('.reference-steps select option').length > 125,
  )
  const count = await choice.locator('option').count()
  assert.ok(count > 125)
  assert.equal(await current(), '766 Adolfo Mier')
  const i = Number(await choice.inputValue())
  await choice.selectOption(String(i + 1))
  await page.waitForFunction(() => location.hash === '#vista-101')
  await page.waitForFunction(
    () => document.querySelector('.reference span').innerText === '794 Adolfo Mier',
  )
  await interfaz(false)
  await shot('794-Adolfo-Mier')
  await interfaz(true)
  for (const [num, photo] of [
    [97, '735-Adolfo-Mier'],
    [100, 'Farmacia'],
  ]) {
    await choice.selectOption(String(num - 1))
    await click('Derecha')
    await page.waitForFunction((n) => location.hash === '#vista-' + n + '-derecha', num)
    await interfaz(false)
    await shot(photo)
    await interfaz(true)
    await click('Original')
  }
  await choice.selectOption('92')
  await click('Catedral')
  await page.waitForFunction(() => location.hash === '#vista-93-catedral')
  assert.equal(await current(), 'Catedral de Oruro')
  assert.ok(
    (await page.locator('.reference a').getAttribute('href')).includes('heading=66&pitch=27'),
  )
  await interfaz(false)
  await shot('Catedral')
  await interfaz(true)
  await click('Siguiente referencia')
  await page.waitForFunction(() => location.hash === '#vista-94')
  await click('Derecha')
  await shot('Bisa-comparacion')
  await choice.selectOption('94')
  await page.waitForFunction(() => location.hash === '#vista-95-derecha')
  await interfaz(false)
  await shot('Bisa')
  await interfaz(true)
  await click('Original')
  await choice.selectOption('48')
  await click('Atrás')
  await page.waitForFunction(() => location.hash === '#vista-49-atras')
  assert.ok((await page.locator('.reference a').getAttribute('href')).includes('heading=106'))
  await interfaz(false)
  await shot('Pagador-mercado')
  await interfaz(true)
  await click('Derecha')
  await click('Referencia anterior')
  await page.waitForFunction(() => location.hash === '#vista-48-derecha')
  await click('Izquierda')
  await page.waitForFunction(() => location.hash === '#vista-48-izquierda')
  await click('Original')
  await page.waitForFunction(() => location.hash === '#vista-48')
  await interfaz(false)
  await shot('Mercado-flores')
  await interfaz(true)
  await choice.selectOption(String(i))
  await page.waitForFunction(() => location.hash === '#adolfo-mier')
  await click('Referencia anterior')
  await page.waitForFunction(
    (v) => +document.querySelector('.reference-steps select').value === v,
    i - 1,
  )
  await click('Siguiente referencia')
  await page.waitForFunction(
    (v) => +document.querySelector('.reference-steps select').value === v,
    i,
  )
  await click('Alinear cámara 3D con la panorámica')
  await shot('comparacion')
  for (const target of [0, 2, 7, 17, 61, 88, 120, 124, 132, 145, 153, count - 1, i]) {
    await choice.selectOption(String(target))
    await page.waitForTimeout(720)
    assert.equal(+(await choice.inputValue()), target)
    console.log(target, await current(), await page.locator('.hud-datos').innerText())
    const captures = {
      0: 'Heroes',
      2: 'Esquina',
      7: 'Villarroel',
      61: 'Bolivar',
      124: 'Bolivar-Camacho',
      132: 'Petot',
      145: 'Civica',
      153: 'Junin',
      [count - 1]: 'Atrio',
    }
    if (captures[target]) {
      await interfaz(false)
      await shot(captures[target])
      await interfaz(true)
    }
  }
  await click('Cerrar referencia')
  await page.setViewportSize({ width: 390, height: 844 })
  await comparar()
  await shot('comparacion-movil')
  await click('Derecha')
  await page.waitForFunction((i) => location.hash === '#vista-' + (i + 1) + '-derecha', i)
  await click('Original')
  await click('Cerrar referencia')
  await page.setViewportSize({ width: 1454, height: 954 })
  for (const [hash, name] of [
    ['mercado', 'Campero'],
    ['velasco', 'Velasco'],
  ]) {
    await page.goto('about:blank')
    await page.goto(url + '#' + hash)
    await page.locator('.walk:not(.con-carnaval)').waitFor()
    await interfaz(false)
    await page.locator('.edge').waitFor({ state: 'hidden' })
    await shot(name)
    await interfaz(true)
  }
  // La misma plaza con las comparsas.
  await click('Ajustes')
  await click('Carnaval')
  await click('Ver la entrada en 3D')
  for (let n = 0; n < 8; n++) await click('Parada siguiente')
  await page.waitForFunction(
    () => document.querySelector('.hud-lugar h2').textContent === 'Plaza 10 de Febrero',
  )
  await interfaz(false)
  await shot('766-Entrada')
  assert.deepEqual(errors, [])
  console.log(
    'OK, ' +
      count +
      ' puntos de comparación, anterior y siguiente, saltos entre calles y acceso directo.',
  )
} finally {
  await browser.close()
}
