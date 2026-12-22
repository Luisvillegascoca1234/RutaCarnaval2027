import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { findPath } from '../src/world/navigation.js'
import { LUGARES } from '../src/world/lugares.js'

const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: process.env.CHROME_ARGS?.split(' '),
})
const url = process.env.ORURO_URL || new URL('../Carnaval de Oruro.html', import.meta.url).href
const errors = []
async function open(mobile = false, hash = '') {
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
  // Las coordenadas del modo debug sirven para comprobar cada movimiento.
  await page.addInitScript(() => {
    if (!localStorage.getItem('oruro-debug'))
      localStorage.setItem('oruro-debug', '{"activo":true,"velocidad":1}')
  })
  await page.goto(url + hash)
  await page.locator('.hud-datos').waitFor({ timeout: 45000 })
  return page
}
const lugar = (page, nombre) =>
  page.waitForFunction((n) => document.querySelector('.hud-lugar h2')?.textContent === n, nombre)
const sitio = async (page) =>
  (await page.locator('.hud-datos').innerText()).match(/-?\d+(?:\.\d+)?/g).slice(0, 3).map(Number)
const lejos = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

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
  const canvas = page.locator('.mapa-plano canvas')
  const mapa = async () => {
    await page.keyboard.press('m')
    await button(LUGARES[0].nombre).waitFor()
    await page.waitForTimeout(250)
  }
  // Se empieza a pie, en la plaza y sin desfile.
  await lugar(page, 'Plaza 10 de Febrero')
  assert.ok(await page.locator('.walk.street-level:not(.con-carnaval)').isVisible())
  const plaza = await sitio(page)

  await mapa()
  assert.equal(await page.locator('.mapa-lista button').count(), LUGARES.length)
  const box = await canvas.boundingBox()
  await page.mouse.click(box.x + 60, box.y + box.height - 60)
  await page.locator('.mapa-ayuda.fuera').waitFor()
  assert.ok(await canvas.isVisible(), 'fuera del límite no se viaja')
  await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.6)
  await canvas.waitFor({ state: 'detached' })
  await button('Volver a donde estaba').waitFor()
  await page.waitForTimeout(300)
  assert.ok(lejos(await sitio(page), plaza) > 100)
  await button('Volver a donde estaba').click()
  await lugar(page, 'Plaza 10 de Febrero')
  await page.waitForTimeout(300)
  assert.ok(lejos(await sitio(page), plaza) < 2)

  await mapa()
  await button('La Rotonda').click()
  await lugar(page, 'La Rotonda')
  await mapa()
  await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.6, { button: 'right' })
  await page.keyboard.press('Escape')
  await page.locator('.ficha.marcador').click()
  await page.locator('.ficha.marcador').waitFor({ state: 'detached' })

  // Debug: la velocidad multiplica el paso y volar gana altura.
  const andar = async (tecla) => {
    const antes = await sitio(page)
    await page.keyboard.down(tecla)
    await page.waitForTimeout(900)
    await page.keyboard.up(tecla)
    await page.waitForTimeout(350)
    const fin = await sitio(page)
    return [lejos(fin, antes), fin[2] - antes[2]]
  }
  await page.keyboard.press('Escape')
  await page.getByLabel('Atravesar paredes').check()
  await page.keyboard.press('Escape')
  const [normal] = await andar('w')
  for (let i = 0; i < 9; i++) await button('Más rápido').click()
  assert.equal(await page.locator('.velocidad output').innerText(), '10×')
  await page.locator('.world').focus()
  const [rapido] = await andar('s')
  assert.ok(rapido > normal * 4, 'velocidad ' + normal + ' → ' + rapido)
  await page.keyboard.press('Escape')
  await page.getByLabel('Volar').check()
  await page.keyboard.press('Escape')
  assert.ok((await andar('Space'))[1] > 8)
  await page.keyboard.press('Escape')
  await page.getByLabel('Modo debug').uncheck()
  assert.equal(await page.locator('.hud-datos').count(), 0)
  await page.getByLabel('Modo debug').check()
  await page.getByLabel('Volar').uncheck()
  await page.getByLabel('Atravesar paredes').uncheck()
  await page.getByRole('slider').fill('1')

  // Vista aérea y caminar con un clic.
  await button('Aérea').click()
  await page.keyboard.press('Escape')
  await page.waitForSelector('.aerial')
  await mapa()
  await button('Plaza 10 de Febrero').click()
  await lugar(page, 'Plaza 10 de Febrero')
  await page.waitForTimeout(1200)
  await page.mouse.click(720, 620)
  await page.waitForSelector('.trip')
  await page.waitForFunction(() => !document.querySelector('.trip'), null, { timeout: 15000 })
  await button('Orientar al norte').click()
  await button('Alejar').click()
  await button('Acercar').click()
  await page.keyboard.press('v')
  await page.waitForSelector('.street-level')

  // Carnaval: una entrada en Ajustes y vuelta al mismo sitio.
  const antes = await sitio(page)
  await button('Ajustes').click()
  await button('Carnaval').click()
  await button('Ver la entrada en 3D').click()
  await lugar(page, 'Av. Héroes del Chaco')
  await button('Pausar').click()
  await page.keyboard.press('v')
  await page.keyboard.press('r')
  await page.locator('.tag-0 strong').waitFor()
  await page.locator('.tag-0 strong').click({ force: true })
  await button('Acompañar al grupo').click()
  await page.waitForSelector('.trip')
  await page.waitForTimeout(750)
  await button('Detener caminata').click()
  await button('Ajustes').click()
  await button('Carnaval').click()
  await button('Volver a la ciudad').click()
  await page.locator('.walk:not(.con-carnaval) .hud-datos').waitFor()
  assert.ok(lejos(await sitio(page), antes) < 3)
  await page.close()
  console.log(
    'OK · mapa, límites, viaje y regreso, marcador, velocidad, vuelo, vista aérea y carnaval aparte',
  )

  const phone = await open(true)
  const toque = (name) => phone.getByRole('button', { name, exact: true }).tap()
  await toque('Abrir mapa')
  await toque('Colegio Anglo Americano')
  await lugar(phone, 'Colegio Anglo Americano')
  const session = await phone.context().newCDPSession(phone)
  const touch = (type, ...puntos) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: puntos.map(([x, y], id) => ({ x, y, id })),
    })
  // Cada gesto lleva los dedos de un sitio a otro en doce pasos.
  const gesto = async (desde, hasta) => {
    await touch('touchStart', desde[0])
    if (desde[1]) await touch('touchStart', ...desde)
    for (let i = 1; i <= 12; i++)
      await touch(
        'touchMove',
        ...desde.map(([x, y], n) => [
          x + ((hasta[n][0] - x) * i) / 12,
          y + ((hasta[n][1] - y) * i) / 12,
        ]),
      )
    await touch('touchEnd')
    await phone.waitForTimeout(350)
  }
  const aPie = () => phone.locator('.street-level').isVisible()
  // En primera persona ningún gesto de dos dedos cambia la vista.
  await gesto([[80, 415], [310, 415]], [[180, 415], [210, 415]])
  assert.ok(await aPie(), 'juntar los dedos no sale de primera persona')
  await gesto([[60, 330], [300, 480]], [[60, 330], [120, 480]])
  assert.ok(await aPie(), 'girar con una palma apoyada no cambia la vista')
  await toque('Vista aérea')
  await phone.waitForSelector('.aerial')
  await phone.waitForTimeout(1200)
  const lejano = '.zoom-tools [aria-label=Alejar][disabled]'
  const cercano = '.zoom-tools [aria-label=Acercar][disabled]'
  // Separar los dedos se detiene en la distancia mínima, sin bajar a pie.
  for (let i = 0; i < 2; i++)
    await gesto([[180, 415], [210, 415]], [[30, 415], [360, 415]])
  await phone.waitForSelector(cercano)
  assert.ok(!(await aPie()), 'acercar con los dedos no baja a primera persona')
  // Un dedo quieto y otro que gira: no hay zoom.
  await gesto([[60, 330], [300, 480]], [[60, 330], [120, 480]])
  assert.equal(await phone.locator(cercano).count(), 1, 'girar no cambia la distancia')
  for (let i = 0; i < 2; i++)
    await gesto([[40, 415], [350, 415]], [[180, 415], [205, 415]])
  await phone.waitForSelector(lejano)
  await toque('Primera persona')
  await phone.waitForSelector('.street-level')
  await phone.close()
  assert.deepEqual(errors, [])
  console.log('OK · viajar, girar con varios dedos, zoom aéreo y botón de vista en móvil')
} finally {
  await browser.close()
}
