import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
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
  const shot = async (name) => {
    await page.waitForTimeout(800)
    await page.screenshot({ path: 'qa/' + name + '.jpg', quality: 94 })
  }
  await page.goto(url + '#adolfo-mier')
  await page.locator('.facades[aria-pressed=true]').waitFor()
  await click('Ocultar guía')
  await shot('766-Adolfo-Mier')
  await click('Mostrar guía')
  await click('Comparar con Street View')
  const choice = page.locator('.reference-steps select')
  const current = () => page.locator('.reference span').first().innerText()
  const count = await choice.locator('option').count()
  assert.ok(count > 125)
  assert.equal(await current(), '766 Adolfo Mier')
  const i = Number(await choice.inputValue())
  await choice.selectOption(String(i + 1))
  await page.waitForFunction(() => location.hash === '#vista-101')
  await page.waitForFunction(
    () => document.querySelector('.reference span').innerText === '794 Adolfo Mier',
  )
  await click('Ocultar guía')
  await shot('794-Adolfo-Mier')
  await click('Mostrar guía')
  for (const [num, photo] of [
    [97, '735-Adolfo-Mier'],
    [100, 'Farmacia'],
  ]) {
    await choice.selectOption(String(num - 1))
    await click('Derecha')
    await page.waitForFunction((n) => location.hash === '#vista-' + n + '-derecha', num)
    await click('Ocultar guía')
    await shot(photo)
    await click('Mostrar guía')
    await click('Original')
  }
  await choice.selectOption('92')
  await click('Catedral')
  await page.waitForFunction(() => location.hash === '#vista-93-catedral')
  assert.equal(await current(), 'Catedral de Oruro')
  assert.ok(
    (await page.locator('.reference a').getAttribute('href')).includes('heading=66&pitch=27'),
  )
  await click('Ocultar guía')
  await shot('Catedral')
  await click('Mostrar guía')
  await click('Siguiente referencia')
  await page.waitForFunction(() => location.hash === '#vista-94')
  await click('Derecha')
  await shot('Bisa-comparacion')
  await choice.selectOption('94')
  await page.waitForFunction(() => location.hash === '#vista-95-derecha')
  await click('Ocultar guía')
  await shot('Bisa')
  await click('Mostrar guía')
  await click('Original')
  await choice.selectOption('48')
  await click('Atrás')
  await page.waitForFunction(() => location.hash === '#vista-49-atras')
  assert.ok((await page.locator('.reference a').getAttribute('href')).includes('heading=106'))
  await click('Ocultar guía')
  await shot('Pagador-mercado')
  await click('Mostrar guía')
  await click('Derecha')
  await click('Referencia anterior')
  await page.waitForFunction(() => location.hash === '#vista-48-derecha')
  await click('Izquierda')
  await page.waitForFunction(() => location.hash === '#vista-48-izquierda')
  await click('Original')
  await page.waitForFunction(() => location.hash === '#vista-48')
  await click('Ocultar guía')
  await shot('Mercado-flores')
  await click('Mostrar guía')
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
    console.log(target, await current(), await page.locator('.walk-index').innerText())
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
      await click('Ocultar guía')
      await shot(captures[target])
      await click('Mostrar guía')
    }
  }
  await click('Cerrar referencia')
  await click('Mostrar carnaval')
  await shot('766-Entrada')
  await page.setViewportSize({ width: 390, height: 844 })
  await click('Ver 766 Adolfo Mier')
  await click('Comparar con Street View')
  await shot('comparacion-movil')
  await click('Derecha')
  await page.waitForFunction((i) => location.hash === '#vista-' + (i + 1) + '-derecha', i)
  await click('Original')
  await click('Cerrar referencia')
  await click('Mostrar carnaval')
  await page.setViewportSize({ width: 1454, height: 954 })
  for (const [hash, name] of [
    ['mercado', 'Campero'],
    ['velasco', 'Velasco'],
  ]) {
    await page.goto('about:blank')
    await page.goto(url + '#' + hash)
    await page.locator('.facades[aria-pressed=true]').waitFor()
    await click('Ocultar guía')
    await page.locator('.edge').waitFor({ state: 'hidden' })
    await shot(name)
    await click('Mostrar guía')
    await click('Mostrar carnaval')
    await page.waitForFunction(() => location.hash === '#3d')
  }
  assert.deepEqual(errors, [])
  console.log(
    'OK, ' +
      count +
      ' puntos de comparación, anterior y siguiente, saltos entre calles y acceso directo.',
  )
} finally {
  await browser.close()
}
