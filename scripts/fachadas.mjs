// Fachadas que no siguieron a su muro cuando la capa de continuidad lo corrió.
//   node scripts/fachadas.mjs [x0,z0,x1,z1] [--min 0.4]
// Levanta la ciudad dos veces, con la capa y sin ella, y la mira desde arriba: una
// altura cada 20 cm. A lo largo de cada muro movido compara las dos y avisa de
//   hueco    la fachada está, pero detrás ya no hay casa
//   cae      donde había fachada no queda nada
//   estorba  algo macizo salió a la acera (un puesto que cambió de sitio también cuenta)
//   cambia   la casa tiene otra altura: el sorteo le dio una distinta
// Los números son: sitio, largo del tramo, metros que se corrió el muro y desde dónde mirarlo
// (x, z, rumbo).
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { mundo } from './cuadras.mjs'

const args = process.argv.slice(2), k = args.indexOf('--min'), MIN = k < 0 ? 0.4 : +args[k + 1]
const zona = args.find((a) => /^-?\d.*,/.test(a))?.split(',').map(Number) || [-1e4, -1e4, 1e4, 1e4]
const G = 96, PX = 480, M = PX / G, { hypot, floor, max, min, abs, sign } = Math

// Los muros que se corrieron, antes y después, vértice a vértice.
const [S, A, Z, P] = await mundo(process.cwd(), ['startBlocks', 'anchosMedidos', 'anchosZonas', 'colegiosTrazado'])
const muros = [], baldosas = new Map()
for (const [t, r, f] of S.trazo) {
  if (!t) continue
  const b = P.ajustarPostel(A.desplazar(r, f, t), f, t), a = Z.sinContinuar(b, f, t), d = Z.desplazarZonas(b, f, t)
  const giro = sign(a.reduce((s, [x, z], i) => { const [p, q] = a[(i + 1) % a.length]; return s + x * q - p * z }, 0))
  a.forEach((p, i) => {
    const j = (i + 1) % a.length, q = a[j], L = hypot(q[0] - p[0], q[1] - p[1]), x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2
    const corre = max(hypot(d[i][0] - p[0], d[i][1] - p[1]), hypot(d[j][0] - q[0], d[j][1] - q[1]))
    if (L < 4 || corre < MIN || x < zona[0] || z < zona[1] || x > zona[2] || z > zona[3]) return
    muros.push({ antes: [p, q], ahora: [d[i], d[j]], L, giro, corre })
    for (const [u, v] of [p, q, d[i], d[j], [x, z]]) for (const e of [-7, 7]) for (const g of [-7, 7]) {
      const c = floor((u + e) / G), h = floor((v + g) / G)
      baldosas.set(c + ',' + h, [c, h])
    }
  })
}
const lista = [...baldosas.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1])

async function alturas(conCapa) {
  const cacheDir = await mkdtemp(tmpdir() + '/fachadas-')
  const sinCapa = { name: 'sin-capa', enforce: 'pre', load: (id) => (!conCapa && id.split('?')[0].endsWith('/src/world/continuidad.json') ? '{"muros":{},"bordillos":{},"ejes":{}}' : null) }
  const app = await createServer({ configFile: false, cacheDir, plugins: [sinCapa], logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } })
  await app.listen()
  const mapa = new Map(), paginas = 2
  await Promise.all(Array.from({ length: paginas }, async (_, n) => {
    const page = await navegador.newPage()
    page.on('pageerror', (e) => console.log('ERROR', e.message))
    page.on('console', (m) => m.text().startsWith('sin terminar') && console.log(m.text()))
    await page.route('**/vacio.html', (r) => r.fulfill({ contentType: 'text/html', body: '<body></body>' }))
    await page.goto(app.resolvedUrls.local[0] + 'vacio.html')
    await page.evaluate(async ([G, PX]) => {
      const T = await import('/node_modules/three/build/three.module.js')
      const { createCity } = await import('/src/world/city.js'), { createLandmarks } = await import('/src/world/landmarks.js')
      const { project } = await import('/src/world/path.js')
      const escena = new T.Scene(), ciudad = createCity(escena), hitos = createLandmarks(escena, project, Object.assign(new T.Group(), { visible: false }))
      const pinta = new T.WebGLRenderer(), lienzo = new T.WebGLRenderTarget(PX, PX), camara = new T.OrthographicCamera(-G / 2, G / 2, G / 2, -G / 2, 1, 400)
      camara.up.set(0, 0, -1)
      pinta.setClearColor(0, 1)
      // La altura en centímetros, repartida en dos canales.
      escena.overrideMaterial = new T.ShaderMaterial({
        side: T.DoubleSide,
        vertexShader: `varying float alto;
          void main() {
            vec4 w = vec4(position, 1.);
            #ifdef USE_INSTANCING
            w = instanceMatrix * w;
            #endif
            w = modelMatrix * w; alto = w.y; gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: `varying float alto;
          void main() { float h = clamp(alto * 100. + 1000., 0., 65535.), a = floor(h / 256.); gl_FragColor = vec4(a / 255., (h - a * 256.) / 255., 0., 1.); }`,
      })
      await new Promise((r) => setTimeout(r, 2500))
      window.baldosa = async (x, z) => {
        // Las casas llegan por celdas y sus fachadas por módulos: hay que esperarlas todas.
        for (let i = 0, listo = 0; i < 400 && listo < 4; i++) {
          ciudad.update(x, z)
          hitos.update(0, x, z, false, true)
          await new Promise((r) => setTimeout(r, 5))
          listo = ciudad.hasPending() ? 0 : listo + 1
          if (i === 399) console.log('sin terminar', x, z)
        }
        camara.position.set(x, 300, z)
        camara.lookAt(x, 0, z)
        camara.updateMatrixWorld()
        // El relieve lo pone el juego al dibujar: aquí la ciudad queda plana. Los cerros y el
        // horizonte, mallas de más de 500 m que ya traen su altura, la taparían.
        escena.traverse((o) => {
          o.frustumCulled = false
          if (!o.isMesh || o.isInstancedMesh) return
          if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere()
          if (o.geometry.boundingSphere.radius > 500) o.visible = false
        })
        pinta.setRenderTarget(lienzo)
        pinta.clear()
        pinta.render(escena, camara)
        const B = new Uint8Array(PX * PX * 4), O = new Uint8Array(PX * PX * 2)
        pinta.readRenderTargetPixels(lienzo, 0, 0, PX, PX, B)
        for (let j = 0; j < PX; j++) for (let i = 0; i < PX; i++) {
          const f = ((PX - 1 - j) * PX + i) * 4
          O[j * PX + i] = Math.max(0, Math.min(255, Math.round((B[f] * 256 + B[f + 1] - 1000) / 10)))
        }
        let t = ''
        for (let i = 0; i < PX * PX; i += 8192) t += String.fromCharCode(...O.subarray(i, Math.min(PX * PX, i + 8192)))
        return btoa(t)
      }
    }, [G, PX])
    const suyas = lista.slice(floor((n * lista.length) / paginas), floor(((n + 1) * lista.length) / paginas))
    for (const [c, h] of suyas)
      mapa.set(c + ',' + h, Buffer.from(await page.evaluate(([x, z]) => window.baldosa(x, z), [(c + 0.5) * G, (h + 0.5) * G]), 'base64'))
    await page.close()
  }))
  await app.close()
  await rm(cacheDir, { recursive: true, force: true })
  return (x, z) => {
    const c = floor(x / G), h = floor(z / G), m = mapa.get(c + ',' + h)
    return m ? m[floor((z - h * G) * M) * PX + floor((x - c * G) * M)] / 10 : 0
  }
}

const navegador = await chromium.launch({ channel: process.platform === 'darwin' ? 'chrome' : 'chromium', args: ['--enable-gpu', '--use-angle=' + (process.platform === 'darwin' ? 'metal' : 'gl')] })
const [antes, ahora] = await Promise.all([alturas(false), alturas(true)])
await navegador.close()

const PASO = 0.4, avisos = []
for (const m of muros) {
  const perfil = ([p, q], alto, s) => {
    const L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, t = s / m.L
    const x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t, nx = -uz * m.giro, nz = ux * m.giro
    const a = (d) => alto(x + nx * d, z + nz * d)
    return { x, z, ux, uz, nx, nz, frente: max(a(-0.4), a(-0.2), a(0), a(0.2), a(0.4)), fondo: [1, 1.4, 1.8, 2.2, 2.6].map(a), acera: [-0.7, -0.9, -1.1, -1.3].map(a) }
  }
  const tramos = {}
  const cuenta = (tipo, si, s, o) => {
    const t = (tramos[tipo] ??= [])
    if (si) t.at(-1)?.fin > s - PASO * 1.6 ? Object.assign(t.at(-1), { fin: s }) : t.push({ ini: s, fin: s, o })
  }
  for (let s = 1; s < m.L - 1; s += PASO) {
    const a = perfil(m.antes, antes, s), d = perfil(m.ahora, ahora, s)
    const huecos = (o) => o.fondo.filter((h) => h < 1.5).length
    cuenta('hueco', d.frente > 2 && huecos(d) - huecos(a) >= 2, s, d)
    cuenta('cae', a.frente > 2 && d.frente < 1.2, s, d)
    // Solo el primer 1,8 m: más adentro ya asoman las casas del patio, que no se corren con el muro.
    const alta = (o) => max(...o.fondo.slice(0, 3))
    cuenta('cambia', a.frente > 2 && d.frente > 2 && abs(alta(a) - alta(d)) > 1.2, s, d)
    cuenta('estorba', d.acera.filter((h) => h > 0.45).length - a.acera.filter((h) => h > 0.45).length >= 3, s, d)
  }
  for (const [tipo, l] of Object.entries(tramos)) for (const t of l) {
    const largo = t.fin - t.ini + PASO
    // Las casas se corren con su muro: en las medianeras hay hasta 4 m de desfase.
    if (largo < (tipo === 'cambia' ? 5 : 1.1)) continue
    // Desde la acera de al lado, a 8 m del tramo y mirándolo.
    const { x, z, ux, uz, nx, nz } = t.o, k = t.ini > 9 ? -8 : largo + 8, X = x + ux * k - nx * 3.5, Z0 = z + uz * k - nz * 3.5
    const vx = x + (ux * largo) / 2 - X, vz = z + (uz * largo) / 2 - Z0
    avisos.push({ tipo, x, z, largo, corre: m.corre, camara: [X.toFixed(1), Z0.toFixed(1), ((Math.atan2(vx, -vz) * 180) / Math.PI + 360).toFixed(0) % 360].join() })
  }
}
avisos.sort((a, b) => a.tipo.localeCompare(b.tipo) || b.largo - a.largo)
for (const a of avisos) console.log([a.tipo.padEnd(8), a.x.toFixed(0) + ',' + a.z.toFixed(0), a.largo.toFixed(1) + ' m', 'corre ' + a.corre.toFixed(1), 'cámara ' + a.camara].join('  '))
console.log(muros.length, 'muros corridos,', lista.length, 'baldosas,', avisos.length, 'avisos')
