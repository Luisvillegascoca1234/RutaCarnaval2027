import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const stops = JSON.parse(await readFile(new URL('../src/route-data.json', import.meta.url)))
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', args: process.env.CHROME_ARGS?.split(' ') })
const errors = []
const url = process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href
async function open(mobile = false) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1366, height: 768 },
    hasTouch: mobile,
    isMobile: mobile,
  })
  page.setDefaultTimeout(10000)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text().slice(0, 140))
  })
  const start = Date.now()
  await page.addInitScript(() => {
    if (location.protocol !== 'about:')
      localStorage.setItem('oruro-debug', '{"activo":true,"velocidad":1}')
  })
  await page.goto(url + '#3d')
  await page.locator('.con-carnaval .hud-datos').waitFor({ timeout: 45000 })
  console.log(mobile ? 'Mobile' : 'Desktop', 'first frame', Date.now() - start, 'ms')
  return page
}
try {
  const page = await open()
  const head = page.locator('.hud-lugar h2')
  const at = async (i) => {
    await page.getByRole('button', { name: 'Parada siguiente', exact: true }).click()
    await page.waitForFunction(
      (name) => document.querySelector('.hud-lugar h2').textContent === name,
      stops[i].name,
    )
  }
  const datos = (p) => p.locator('.hud-datos').innerText().then((t) => t.split(', alto')[0])
  const loc = () => datos(page)
  const key = async (code, duration) => {
    await page.keyboard.down(code)
    await page.waitForTimeout(duration)
    await page.keyboard.up(code)
    await page.waitForTimeout(240)
  }
  // Tras el primer cuadro la página se para casi un segundo al preparar las
  // cuadras cercanas: mantener la tecla hasta que se note el paso.
  const first = await loc()
  await page.keyboard.down('w')
  await page.waitForFunction(
    (a) => document.querySelector('.hud-datos').innerText.split(', alto')[0] !== a,
    first,
  )
  await key('w', 850)
  assert.notEqual(await loc(), first)
  await page.keyboard.down('Shift')
  await key('w', 800)
  await page.keyboard.up('Shift')
  await page.keyboard.press('r')
  await page.waitForFunction((n) => document.querySelector('.hud-lugar h2').textContent === n, stops[0].name)
  await page.mouse.move(710, 390)
  await page.mouse.down()
  await page.mouse.move(440, 440, { steps: 8 })
  await page.mouse.up()
  await key('ArrowLeft', 260)
  await page.getByText('Seguir ruta', { exact: true }).click()
  await page.getByText('Pausar', { exact: true }).click()
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click()
  await page.getByText('Atardecer', { exact: true }).click()
  await page.getByText('Día', { exact: true }).click()
  await page.keyboard.press('Escape')
  for (let i = 1; i < stops.length; i++) {
    await at(i)
    console.log(i + 1, await head.innerText(), await loc())
  }
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click()
  await page.getByRole('button', { name: 'Carnaval', exact: true }).click()
  await page.getByText('Plano', { exact: true }).click()
  await page.waitForSelector('.map-host')
  assert.equal(await page.locator('select').inputValue(), '13')
  await page.getByText('En 3D', { exact: true }).click()
  await page.waitForSelector('.world')
  await page.waitForTimeout(600)
  assert.equal(await head.innerText(), stops[13].name)
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click()
  await page.getByRole('button', { name: 'Carnaval', exact: true }).click()
  await page.locator('.brand').click()
  await page.getByText('Ver la entrada en 3D', { exact: true }).click()
  await page.waitForSelector('.world')
  await page.waitForTimeout(500)
  await page.close()
  const phone = await open(true)
  const box = await phone.locator('.stick').boundingBox()
  const cdp = await phone.context().newCDPSession(phone)
  const inicio = await datos(phone)
  const pos = { x: box.x + box.width / 2, y: box.y + box.height / 2 - 35 }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pos] })
  await phone.waitForTimeout(1300)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  assert.notEqual(await datos(phone), inicio)
  await phone.close()
  assert.deepEqual(errors, [])
  console.log('OK · paseo 3D, 14 paradas, teclado, ratón, controles táctiles, luz y seguimiento')
} finally {
  await browser.close()
}
