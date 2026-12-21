import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { findPath } from '../src/world/navigation.js'
import { readFile } from 'node:fs/promises'

const data = JSON.parse(await readFile(new URL('../src/route-data.json', import.meta.url)))
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
const url = process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href
const errors = []
async function open(mobile = false) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: mobile,
    isMobile: mobile,
  })
  page.setDefaultTimeout(16000)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 180))
  })
  if (url.startsWith('file:')) await page.context().setOffline(true)
  await page.goto(url)
  await page.waitForSelector('.aerial .world')
  await page.waitForFunction(
    (name) => document.querySelector('.pick h2')?.textContent === name,
    data[8].name,
  )
  await page.waitForSelector('.facades[aria-pressed="true"]')
  return page
}
try {
  const blocked = (x, z) => x >= 2 && x <= 4 && z >= -2 && z <= 2
  const moves = findPath(0, 0, 7, 0, blocked)
  assert.ok(moves.length >= 2)
  assert.deepEqual(moves.at(-1), { x: 7, z: 0 })
  let a = { x: 0, z: 0 }
  for (const b of moves) {
    for (let f = 0; f <= 1; f += 0.005)
      assert.ok(!blocked(a.x * (1 - f) + f * b.x, a.z * (1 - f) + f * b.z))
    a = b
  }
  assert.equal(findPath(0, 0, 10, 0, () => true).length, 0)
  const page = await open()
  const button = (name) => page.getByRole('button', { name, exact: true })
  const distance = () => page.locator('.walk-index').innerText()
  assert.equal(await page.locator('.tag-0 strong').isVisible(), false)
  await page.mouse.click(720, 620)
  await page.waitForSelector('.trip')
  await page.waitForFunction(() => !document.querySelector('.trip'), null, { timeout: 15000 })
  const place = await distance()
  await button('A pie').click()
  await page.waitForSelector('.street-level')
  await page.waitForTimeout(950)
  assert.equal(await distance(), place)
  await page.keyboard.press('v')
  await page.waitForSelector('.aerial')
  assert.equal(await distance(), place)
  await button('Orientar al norte').click()
  await button('Alejar').click()
  await button('Acercar').click()
  await button('Comparar con Street View').click()
  if (url.startsWith('file:')) await page.locator('.reference p').waitFor()
  else await page.locator('.reference iframe').waitFor()
  await button('Cerrar referencia').click()
  await button('Simular entrada del carnaval').click()
  await page.waitForFunction(
    (name) => document.querySelector('.pick h2')?.textContent === name,
    data[0].name,
  )
  assert.equal(await page.locator('.facades').getAttribute('aria-pressed'), 'false')
  await button('Pausar').waitFor()
  await page.waitForTimeout(750)
  await button('Pausar').click()
  await page.keyboard.press('r')
  await page.waitForFunction(() => document.querySelector('.walk-index')?.textContent.includes('1 m'))
  const initial = await distance()
  await page.locator('.tag-0 strong').waitFor()
  await page.locator('.tag-0 strong').click({ force: true })
  await button('Acompañar al grupo').click()
  await page.waitForSelector('.trip')
  await page.waitForTimeout(750)
  await button('Detener caminata').click()
  await page.keyboard.press('r')
  await page.waitForTimeout(350)
  await page.mouse.click(809, 327)
  await page.waitForSelector('.trip')
  await page.waitForFunction(() => !document.querySelector('.trip'), null, { timeout: 15000 })
  assert.notEqual(await distance(), initial)
  await button('Ver fachadas sin graderías').click()
  assert.equal(await page.locator('.facades').getAttribute('aria-pressed'), 'true')
  await page.waitForTimeout(400)
  assert.equal(await page.locator('.tag-0 strong').isVisible(), false)
  for (let i = 0; i < data.length; i++) {
    await page.locator('.pick select').selectOption(String(i))
    await page.waitForFunction(
      (name) => document.querySelector('.pick h2')?.textContent === name,
      data[i].name,
    )
    await page.waitForTimeout(150)
  }
  await button('Mostrar carnaval').click()
  await button('Plano').click()
  await page.waitForSelector('.map-host')
  await page.locator('.map-detail select').selectOption('6')
  await button('Caminar aquí').click()
  await page.waitForSelector('.aerial .world')
  assert.equal(await page.locator('.pick h2').innerText(), data[6].name)
  await page.close()
  console.log(
    'OK · inicio en plaza sin danzarines, simulación de entrada, grupos móviles, ambas perspectivas, fachadas en las 14 paradas y plano',
  )
  const phone = await open(true)
  await phone.touchscreen.tap(195, 580)
  await phone.waitForSelector('.trip')
  await phone.waitForTimeout(850)
  await phone.locator('.camera-mode').tap()
  await phone.waitForSelector('.street-level')
  await phone.locator('.camera-mode').tap()
  await phone.waitForSelector('.aerial')
  await phone.waitForTimeout(950)
  const session = await phone.context().newCDPSession(phone)
  const touch = (type, delta) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: delta
        ? [
            { x: 195 - delta, y: 415 },
            { x: 195 + delta, y: 415 },
          ]
        : [],
    })
  await touch('touchStart', 120)
  for (let gap = 110; gap > 20; gap -= 10) await touch('touchMove', gap)
  await touch('touchEnd', 0)
  await phone.waitForSelector('.zoom-tools button[disabled]')
  await phone.getByRole('button', { name: 'Simular entrada del carnaval', exact: true }).tap()
  await phone.waitForFunction(
    (name) => document.querySelector('.pick h2')?.textContent === name,
    data[0].name,
  )
  await phone.getByRole('button', { name: 'Pausar', exact: true }).waitFor()
  await phone.close()
  assert.deepEqual(errors, [])
  console.log('OK · caminar tocando la calle, zoom con dos dedos, cambio de cámara y simulación en móvil')
} finally {
  await browser.close()
}
