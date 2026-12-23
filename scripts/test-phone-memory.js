import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST_DIR = path.join(ROOT, 'dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
}

// Memory & stability ceilings for portrait phone mode (iPhone 14: 390x844 @3x).
// iOS Jetsam terminates Safari WebContent+GPU around ~1.2-1.5 GB physical footprint;
// keeping WebGL + retained 2D canvases well under these limits leaves ample headroom
// for Metal/WebKit overhead, JSC heap, and long multi-street sessions.
const LIMITS = {
  settledWebGLMB: 150,
  traveledWebGLMB: 180,
  maxTexturesMB: 75,
  maxBuffersMB: 100,
  maxRetained2DCanvasMB: 20,
  maxTravelTextureGrowthMB: 35,
  maxPanningReactCommits: 10,
}

function startDistServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0]
      let filePath = path.join(DIST_DIR, cleanUrl === '/' ? 'index.html' : decodeURIComponent(cleanUrl))
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html')
      }
      const ext = path.extname(filePath)
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
      fs.createReadStream(filePath).pipe(res)
    })
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      resolve({ server, url: `http://127.0.0.1:${port}/` })
    })
  })
}

const PROBE_SCRIPT = () => {
  const perf = {
    textures: new Map(),
    renderbuffers: new Map(),
    buffers: new Map(),
    canvases: [],
    glErrors: [],
    shaderErrors: [],
    programErrors: [],
    contextLost: 0,
    reactCommits: 0,
    drawingBuffer: { w: 0, h: 0 },
  }
  window.__PHONE_MEM__ = perf

  if (!window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
      supportsFiber: true,
      inject() { return 1 },
      onCommitFiberRoot() { perf.reactCommits++ },
      onCommitFiberUnmount() {},
      onPostCommitFiberRoot() {},
    }
  }

  const origCreate = document.createElement.bind(document)
  document.createElement = function (tag, opts) {
    const el = origCreate(tag, opts)
    if (String(tag).toLowerCase() === 'canvas') {
      perf.canvases.push({ ref: new WeakRef(el), ctx: 'none' })
    }
    return el
  }

  const origGetContext = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (type, attrs) {
    const ctx = origGetContext.call(this, type, attrs)
    const entry = perf.canvases.find((c) => c.ref.deref() === this)
    if (entry) entry.ctx = type
    else perf.canvases.push({ ref: new WeakRef(this), ctx: type })
    if (ctx && (type === 'webgl2' || type === 'webgl')) hookGL(ctx, this)
    return ctx
  }

  function bppForFormat(gl, internalformat, format, type) {
    const f = internalformat
    if (f === gl.R8 || f === gl.LUMINANCE || f === gl.ALPHA || f === gl.RED) return 1
    if (f === gl.RG8 || f === gl.R16F || f === gl.RG || f === gl.DEPTH_COMPONENT16) return 2
    if (f === gl.RGBA16F || f === gl.RGB16F || f === gl.RG32F || f === gl.DEPTH32F_STENCIL8) return 8
    if (f === gl.RGBA32F || f === gl.RGB32F) return 16
    if (type === gl.FLOAT) return format === gl.RED ? 4 : 16
    if (type === gl.HALF_FLOAT) return format === gl.RED ? 2 : 8
    return 4
  }

  const hooked = new WeakSet()
  function hookGL(gl, canvas) {
    if (hooked.has(gl)) return
    hooked.add(gl)
    canvas.addEventListener('webglcontextlost', () => { perf.contextLost++ })

    let boundTex2D = null, boundTexCube = null, boundRb = null
    const boundBuf = {}
    const wrap = (name, fn) => {
      const orig = gl[name]
      if (orig) gl[name] = function (...args) { return fn.call(this, orig, ...args) }
    }

    wrap('createTexture', function (orig) {
      const t = orig.call(this)
      if (t) perf.textures.set(t, { w: 0, h: 0, bpp: 4, mip: false, bytes: 0 })
      return t
    })
    wrap('deleteTexture', function (orig, t) {
      if (t) perf.textures.delete(t)
      return orig.call(this, t)
    })
    wrap('bindTexture', function (orig, target, t) {
      if (target === gl.TEXTURE_2D) boundTex2D = t
      else if (target === gl.TEXTURE_CUBE_MAP) boundTexCube = t
      return orig.call(this, target, t)
    })
    function recordTex(target, level, internalformat, w, h, format, type) {
      const t = target === gl.TEXTURE_2D ? boundTex2D : boundTexCube
      if (!t || level !== 0) return
      const info = perf.textures.get(t)
      if (!info) return
      const bpp = bppForFormat(gl, internalformat, format, type)
      const faces = target === gl.TEXTURE_2D ? 1 : 6
      info.w = w; info.h = h; info.bpp = bpp
      info.bytes = Math.round(w * h * bpp * faces * (info.mip ? 4 / 3 : 1))
    }
    wrap('texImage2D', function (orig, ...args) {
      const target = args[0], level = args[1], internalformat = args[2]
      let w = 0, h = 0, format = 0, type = 0
      if (args.length === 6) {
        format = args[3]; type = args[4]
        w = args[5]?.width || 0; h = args[5]?.height || 0
      } else {
        w = args[3]; h = args[4]; format = args[6]; type = args[7]
      }
      const res = orig.apply(this, args)
      recordTex(target, level, internalformat, w, h, format, type)
      return res
    })
    wrap('texStorage2D', function (orig, target, levels, internalformat, w, h) {
      const res = orig.call(this, target, levels, internalformat, w, h)
      const t = target === gl.TEXTURE_2D ? boundTex2D : boundTexCube
      if (t && perf.textures.has(t)) {
        perf.textures.get(t).mip = levels > 1
        recordTex(target, 0, internalformat, w, h, 0, 0)
      }
      return res
    })
    wrap('generateMipmap', function (orig, target) {
      const res = orig.call(this, target)
      const t = target === gl.TEXTURE_2D ? boundTex2D : boundTexCube
      const info = t && perf.textures.get(t)
      if (info && !info.mip) {
        info.mip = true
        const faces = target === gl.TEXTURE_2D ? 1 : 6
        info.bytes = Math.round(info.w * info.h * info.bpp * faces * (4 / 3))
      }
      return res
    })
    wrap('createRenderbuffer', function (orig) {
      const rb = orig.call(this)
      if (rb) perf.renderbuffers.set(rb, { bytes: 0 })
      return rb
    })
    wrap('deleteRenderbuffer', function (orig, rb) {
      if (rb) perf.renderbuffers.delete(rb)
      return orig.call(this, rb)
    })
    wrap('bindRenderbuffer', function (orig, target, rb) {
      boundRb = rb
      return orig.call(this, target, rb)
    })
    wrap('renderbufferStorage', function (orig, target, internalformat, w, h) {
      const res = orig.call(this, target, internalformat, w, h)
      const info = boundRb && perf.renderbuffers.get(boundRb)
      if (info) info.bytes = w * h * bppForFormat(gl, internalformat, 0, 0)
      return res
    })
    wrap('renderbufferStorageMultisample', function (orig, target, samples, internalformat, w, h) {
      const res = orig.call(this, target, samples, internalformat, w, h)
      const info = boundRb && perf.renderbuffers.get(boundRb)
      if (info) info.bytes = w * h * bppForFormat(gl, internalformat, 0, 0) * Math.max(1, samples)
      return res
    })
    wrap('createBuffer', function (orig) {
      const b = orig.call(this)
      if (b) perf.buffers.set(b, 0)
      return b
    })
    wrap('deleteBuffer', function (orig, b) {
      if (b) perf.buffers.delete(b)
      return orig.call(this, b)
    })
    wrap('bindBuffer', function (orig, target, b) {
      boundBuf[target] = b
      return orig.call(this, target, b)
    })
    wrap('bufferData', function (orig, target, dataOrSize, usage, ...rest) {
      const res = orig.call(this, target, dataOrSize, usage, ...rest)
      const b = boundBuf[target]
      if (b && perf.buffers.has(b)) {
        const bytes = typeof dataOrSize === 'number' ? dataOrSize : (dataOrSize?.byteLength || 0)
        perf.buffers.set(b, bytes)
      }
      return res
    })
    wrap('compileShader', function (orig, s) {
      const res = orig.call(this, s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        perf.shaderErrors.push(String(gl.getShaderInfoLog(s)).slice(0, 200))
      }
      return res
    })
    wrap('linkProgram', function (orig, p) {
      const res = orig.call(this, p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        perf.programErrors.push(String(gl.getProgramInfoLog(p)).slice(0, 200))
      }
      return res
    })
    for (const drawFn of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
      wrap(drawFn, function (orig, ...args) {
        perf.drawingBuffer.w = gl.drawingBufferWidth
        perf.drawingBuffer.h = gl.drawingBufferHeight
        return orig.apply(this, args)
      })
    }
    perf._gl = gl
  }

  window.__READ_PHONE_MEM__ = () => {
    if (perf._gl) {
      const err = perf._gl.getError()
      if (err !== 0) perf.glErrors.push(`gl.getError=${err}`)
    }
    let texBytes = 0, rbBytes = 0, bufBytes = 0, canvas2DBytes = 0, live2DCount = 0
    let maxTexW = 0, maxTexH = 0
    for (const t of perf.textures.values()) {
      texBytes += t.bytes
      if (t.w * t.h > maxTexW * maxTexH) { maxTexW = t.w; maxTexH = t.h }
    }
    for (const r of perf.renderbuffers.values()) rbBytes += r.bytes
    for (const b of perf.buffers.values()) bufBytes += b
    for (const entry of perf.canvases) {
      const c = entry.ref.deref()
      if (!c) continue
      if (entry.ctx === '2d' || entry.ctx === 'none') {
        if (c.width > 0 && c.height > 0) {
          canvas2DBytes += c.width * c.height * 4
          live2DCount++
        }
      }
    }
    const dbBytes = perf.drawingBuffer.w * perf.drawingBuffer.h * 8
    const mb = (n) => +(n / 1048576).toFixed(2)
    return {
      webglMB: mb(texBytes + rbBytes + bufBytes + dbBytes),
      texMB: mb(texBytes),
      texCount: perf.textures.size,
      rbMB: mb(rbBytes),
      bufMB: mb(bufBytes),
      bufCount: perf.buffers.size,
      canvas2DMB: mb(canvas2DBytes),
      live2DCount,
      maxTex: `${maxTexW}x${maxTexH}`,
      reactCommits: perf.reactCommits,
      glErrors: perf.glErrors.slice(),
      shaderErrors: perf.shaderErrors.slice(),
      programErrors: perf.programErrors.slice(),
      contextLost: perf.contextLost,
    }
  }
}

let server = null
let url = process.env.ORURO_URL
if (!url) {
  if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    const started = await startDistServer()
    server = started.server
    url = started.url
  } else {
    url = new URL('../Carnaval de Oruro.html', import.meta.url).href
  }
}

// Los lienzos se sueltan al subir cada textura: medir cuando dejan de cambiar.
async function asentado(page) {
  let mem = await page.evaluate(() => window.__READ_PHONE_MEM__())
  for (let i = 0, quietas = 0; i < 10 && quietas < 2; i++) {
    await page.waitForTimeout(1500)
    const ahora = await page.evaluate(() => window.__READ_PHONE_MEM__())
    quietas = ahora.live2DCount === mem.live2DCount ? quietas + 1 : 0
    mem = ahora
  }
  return mem
}

const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: process.env.CHROME_ARGS?.split(' '),
})

const errors = []
try {
  // 1) Phone profile (iPhone 14 portrait: 390x844 @3x)
  const phoneCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  })
  const phone = await phoneCtx.newPage()
  phone.setDefaultTimeout(20000)
  phone.on('pageerror', (e) => {
    console.error('phone pageerror:', e.message)
    errors.push('pageerror: ' + e.message)
  })
  phone.on('console', (m) => {
    if (m.type() === 'error') {
      console.error('phone console.error:', m.text().slice(0, 140))
      errors.push('console: ' + m.text().slice(0, 140))
    }
  })
  await phone.addInitScript(PROBE_SCRIPT)
  const cdp = await phoneCtx.newCDPSession(phone)

  await phone.goto(url, { waitUntil: 'domcontentloaded' })
  await phone.locator('canvas.world').waitFor({ timeout: 30000 })
  await phone.waitForTimeout(5000)
  const settled = await phone.evaluate(() => window.__READ_PHONE_MEM__())
  console.log('Phone settled:', settled)

  // Pan view around (the exact user trigger)
  const commitsBeforePan = settled.reactCommits
  for (let i = 0; i < 6; i++) {
    const dx = i % 2 === 0 ? -130 : 120
    const dy = i % 3 === 0 ? -50 : 35
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: 215, y: 380, id: 1 }],
    })
    for (let s = 1; s <= 12; s++) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: 215 + (dx * s) / 12, y: 380 + (dy * s) / 12, id: 1 }],
      })
      await phone.waitForTimeout(25)
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await phone.waitForTimeout(200)
  }
  const afterPan = await phone.evaluate(() => window.__READ_PHONE_MEM__())
  const panCommits = afterPan.reactCommits - commitsBeforePan
  console.log('Phone after panning:', afterPan, 'panCommits:', panCommits)

  // Travel across 4 distant zones to verify unloading and bounded VRAM
  for (const place of ['Santuario del Socavón', 'Mercado Campero', 'La Rotonda', 'Plaza 10 de Febrero']) {
    await phone.getByRole('button', { name: 'Abrir mapa' }).click()
    await phone.waitForTimeout(350)
    await phone.getByRole('button', { name: place }).first().click()
    await phone.waitForTimeout(2200)
  }
  await phone.locator('.cambiar-vista').click()
  await phone.waitForTimeout(1200)
  await phone.locator('.cambiar-vista').click()
  await phone.waitForTimeout(800)

  const afterTravel = await asentado(phone)
  console.log('Phone after 4 travels + aerial:', afterTravel)
  await phoneCtx.close()

  // 2) Verify iPad keeps full coarse quality (2048x2304 ground map, 2048x2048 facades)
  // while still freeing 2D canvas backing stores after upload.
  const ipadCtx = await browser.newContext({
    viewport: { width: 820, height: 1180 },
    deviceScaleFactor: 2,
    isMobile: false,
    hasTouch: true,
  })
  const ipad = await ipadCtx.newPage()
  ipad.setDefaultTimeout(20000)
  ipad.on('pageerror', (e) => errors.push('ipad pageerror: ' + e.message))
  await ipad.addInitScript(PROBE_SCRIPT)
  await ipad.goto(url, { waitUntil: 'domcontentloaded' })
  await ipad.locator('canvas.world').waitFor({ timeout: 30000 })
  await ipad.waitForTimeout(5000)
  const ipadMem = await asentado(ipad)
  console.log('iPad settled:', ipadMem)
  await ipadCtx.close()

  // Assertions
  assert.deepEqual(errors, [], `Unexpected errors: ${errors.join('; ')}`)
  assert.deepEqual(afterTravel.glErrors, [], `WebGL errors: ${afterTravel.glErrors.join('; ')}`)
  assert.deepEqual(afterTravel.shaderErrors, [], `Shader errors: ${afterTravel.shaderErrors.join('; ')}`)
  assert.deepEqual(afterTravel.programErrors, [], `Program errors: ${afterTravel.programErrors.join('; ')}`)
  assert.equal(afterTravel.contextLost, 0, 'WebGL context lost')

  assert.ok(
    afterPan.webglMB <= LIMITS.settledWebGLMB,
    `Phone WebGL after panning ${afterPan.webglMB} MB exceeds ${LIMITS.settledWebGLMB} MB`,
  )
  assert.ok(
    afterTravel.webglMB <= LIMITS.traveledWebGLMB,
    `Phone WebGL after 4 travels ${afterTravel.webglMB} MB exceeds ${LIMITS.traveledWebGLMB} MB`,
  )
  assert.ok(
    afterTravel.texMB <= LIMITS.maxTexturesMB,
    `Phone textures ${afterTravel.texMB} MB exceeds ${LIMITS.maxTexturesMB} MB`,
  )
  assert.ok(
    afterTravel.bufMB <= LIMITS.maxBuffersMB,
    `Phone buffers ${afterTravel.bufMB} MB exceeds ${LIMITS.maxBuffersMB} MB`,
  )
  assert.ok(
    afterTravel.canvas2DMB <= LIMITS.maxRetained2DCanvasMB,
    `Phone retained 2D canvases ${afterTravel.canvas2DMB} MB exceeds ${LIMITS.maxRetained2DCanvasMB} MB`,
  )
  assert.ok(
    afterTravel.texMB - settled.texMB <= LIMITS.maxTravelTextureGrowthMB,
    `Phone texture growth after 4 travels (+${(afterTravel.texMB - settled.texMB).toFixed(1)} MB) exceeds ${LIMITS.maxTravelTextureGrowthMB} MB`,
  )
  assert.ok(
    panCommits <= LIMITS.maxPanningReactCommits,
    `Phone React commits during panning (${panCommits}) exceeds ${LIMITS.maxPanningReactCommits}`,
  )
  // iPad must keep full-resolution textures (2048x2304 ground map) while also releasing 2D canvases
  assert.equal(ipadMem.maxTex, '2048x2304', `iPad max texture degraded to ${ipadMem.maxTex}`)
  assert.ok(
    ipadMem.canvas2DMB <= 25,
    `iPad retained 2D canvases ${ipadMem.canvas2DMB} MB exceeds 25 MB`,
  )

  console.log('OK · memoria gráfica en móvil bajo presupuesto, descarga al viajar y calidad iPad intacta')
} finally {
  await browser.close()
  server?.close()
}
