import * as T from 'three'
import { isPhone } from '../gpuMemory'
import { divideGrade } from '../grade'
import { random } from '../path'

// Lo que va pegado al piso: pintura vial, remiendos, juntas, tapas y la mugre del bordillo.
// Una sola lámina y un solo material para toda la ciudad.

// Mezcla de un remiendo según su edad: 0 recién echada, casi negra; 1 como la calle vieja.
export const tonoDeParche = (edad) => new T.Color().setRGB(0.25 + 0.39 * edad, 0.247 + 0.385 * edad, 0.244 + 0.37 * edad, T.SRGBColorSpace).getHex()

// Piezas sueltas: se colocan con poner(). Las cuatro primeras son trazos de pintura.
export const TRAZO = 0, PARCHE = 4, PARCHE_VIEJO = 5, TAPA = 6, SUMIDERO = 7, ACEITE = 8, PIEL = 9, VALVULA = 10, REGISTRO = 11, GRIETA = 12
// Piezas corridas: se colocan con cinta(), de cualquier largo.
export const JUNTA = 13, BREA = 14, CUNETA = 15, BADEN = 16, RODADA = 17

const LADO = 1024, FONDO = 1088, VUELTA = 6 // metros que cubre una vuelta de las corridas
const casilla = [
  [0, 0, 122, 424], [124, 0, 122, 424], [248, 0, 122, 424], [372, 0, 122, 424],
  [500, 0, 258, 300], [764, 0, 260, 300],
  [0, 428, 300, 300], [304, 428, 150, 300], [458, 428, 280, 300], [742, 428, 282, 300],
  [0, 732, 90, 90], [94, 732, 180, 110], [278, 732, 746, 110],
  [0, 846, 1024, 24], [0, 874, 1024, 36], [0, 914, 1024, 50], [0, 968, 1024, 54], [0, 1026, 1024, 60],
]
// Las que tapan a otras van después y un pelo más altas.
const CAPA = [2, 2, 2, 2, 0, 0, 3, 3, 1, 0, 3, 3, 1, 1, 1, 0, 0, 0], ALTO = [0.003, 0.004, 0.005, 0.006]

export class Estampas {
  capas = [0, 1, 2, 3].map(() => ({ p: [], u: [], c: [], i: [] }))
  color = new T.Color()
  cara(pieza, puntos, uv, color) {
    const { p, u, c, i } = this.capas[CAPA[pieza]], n = p.length / 3, y = ALTO[CAPA[pieza]], { r, g, b } = this.color.set(color)
    puntos.forEach(([x, z, h], k) => {
      p.push(x, h ?? this.cota ?? y, z)
      u.push(...uv[k])
      c.push(r, g, b)
    })
    // Cara hacia arriba, venga como venga el contorno.
    const [a, b1, d] = puntos, alReves = (b1[0] - a[0]) * (d[1] - a[1]) - (b1[1] - a[1]) * (d[0] - a[0]) < 0
    if (alReves) i.push(n, n + 1, n + 2, n, n + 2, n + 3)
    else i.push(n, n + 2, n + 1, n, n + 3, n + 2)
  }
  // giro: atan2(dx, dz) del lado largo. ancho y largo en metros. sesgo: metros que se
  // adelanta un costado en cada punta, para que los cortes no salgan todos a escuadra.
  // trozo: qué parte del dibujo toma a lo largo; sin las puntas, varias piezas empalman.
  poner(pieza, x, z, giro, ancho, largo, color = 0xffffff, [antes, luego] = [0, 0], [t0, t1] = [0, 1]) {
    const u = Math.cos(giro), v = Math.sin(giro), [a, b, w, h] = casilla[pieza], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    this.cara(
      pieza,
      q.map(([i, j]) => {
        const l = (j * largo + i * (j < 0 ? antes : luego)) / 2
        return [x + (i * u * ancho) / 2 + l * v, z + l * u - (i * v * ancho) / 2]
      }),
      q.map(([i, j]) => [(a + 0.5 + ((i + 1) / 2) * (w - 1)) / LADO, 1 - (b + 0.5 + (1 - (j < 0 ? t0 : t1)) * (h - 1)) / FONDO]),
      color,
    )
  }
  // Lo mismo sobre la acera: tapas de medidores, tierra de los árboles.
  enAcera(...datos) {
    this.cota = 0.135
    this.poner(...datos)
    this.cota = null
  }
  // De p a q con el ancho dado, centrada en la línea. desde: metros de avance de la pieza.
  cinta(pieza, [x, z], [a, b], ancho, color = 0xffffff, desde = 0) {
    const d = Math.hypot(a - x, b - z), nx = (-(b - z) / d) * ancho * 0.5, nz = ((a - x) / d) * ancho * 0.5
    this.banda(pieza, [[x - nx, z - nz], [a - nx, b - nz], [a + nx, b + nz], [x + nx, z + nz]], desde, desde + d, color)
  }
  // Lo mismo por una línea quebrada o curva, sin costuras en los quiebros.
  curva(pieza, linea, ancho, color = 0xffffff, desde = 0) {
    const lado = linea.map(([x, z], i) => {
      const [a, b] = linea[Math.max(0, i - 1)], [e, f] = linea[Math.min(linea.length - 1, i + 1)], L = Math.hypot(e - a, f - b) || 1
      return [((b - f) / L) * ancho * 0.5, ((e - a) / L) * ancho * 0.5]
    })
    for (let i = 1; i < linea.length; i++) {
      const [x, z] = linea[i - 1], [a, b] = linea[i], [p, q] = lado[i - 1], [u, v] = lado[i], d = Math.hypot(a - x, b - z)
      this.banda(pieza, [[x - p, z - q], [a - u, b - v], [a + u, b + v], [x + p, z + q]], desde, (desde += d), color)
    }
  }
  // Rampa de garaje: cuña de cemento al pie del bordillo. (u, v) apunta a la calzada.
  rampa([x, z], [u, v], ancho, fondo = 0.5, color = 0xd8d2c6) {
    const m = ancho / 2, q = (t, f, h) => [x - v * t + u * f, z + u * t + v * f, h], alto = 0.122, pie = 0.012
    this.banda(BADEN, [q(-m, 0, alto), q(m, 0, alto), q(m + 0.12, fondo, pie), q(-m - 0.12, fondo, pie)], 0.4, 0.4 + ancho, color)
    for (const k of [-1, 1]) this.banda(BADEN, [q(k * m, 0, alto), q(k * (m + 0.12), fondo, pie), q(k * (m + 0.14), 0, pie), q(k * m, 0, alto)], 1, 1.5, 0xaaa59b)
  }
  // Cuatro puntos: el canto cercano de principio a fin y el lejano de fin a principio.
  banda(pieza, puntos, s, t, color = 0xffffff) {
    const [, b, , h] = casilla[pieza], arriba = 1 - (b + 0.5) / FONDO, abajo = 1 - (b + h - 0.5) / FONDO
    this.cara(pieza, puntos, [[s / VUELTA, arriba], [t / VUELTA, arriba], [t / VUELTA, abajo], [s / VUELTA, abajo]], color)
  }
  malla(nombre, orden) {
    const p = [], u = [], c = [], i = []
    for (const q of this.capas) {
      const n = p.length / 3
      for (const v of q.p) p.push(v)
      for (const v of q.u) u.push(v)
      for (const v of q.c) c.push(v)
      for (const v of q.i) i.push(n + v)
    }
    if (!i.length) return null
    divideGrade(p, i, u, c)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(u, 2))
    const tinte = new Uint8Array((c.length / 3) * 4).fill(255)
    for (let k = 0, j = 0; k < c.length; j++) {
      for (let q = 0; q < 3; q++) tinte[j++] = c[k++] * 255 + 0.5
    }
    g.setAttribute('color', new T.BufferAttribute(tinte, 4, true))
    g.setIndex(i)
    // Todo mira hacia arriba: la cuesta más empinada apenas cambia la luz.
    g.setAttribute('normal', new T.BufferAttribute(Int8Array.from({ length: (p.length / 3) * 4 }, (_, k) => (k % 4 === 1 ? 127 : 0)), 4, true))
    g.userData.sinCortes = true
    const malla = new T.Mesh(g, materialPintura())
    malla.name = nombre
    malla.receiveShadow = true
    malla.renderOrder = orden
    return malla
  }
}

let material = null
export function materialPintura() {
  if (material) return material
  material = new T.MeshLambertMaterial({
    map: lamina(),
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -0.65,
    polygonOffsetUnits: -1,
  })
  // La misma corrección de sol y sombra que lleva el suelo (ground.js): sin ella un parche
  // en sombra salía más claro que el asfalto que lo rodea.
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      #if NUM_DIR_LIGHTS > 0
        float sombra=1.-smoothstep(.08,.49,dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))/
          max(.015,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))));
        float dia=smoothstep(.1,.6,-inverseTransformDirection(directionalLights[0].direction,viewMatrix).z);
        outgoingLight*=mix(vec3(1.),mix(vec3(1.2,1.17,1.13),vec3(.391,.484,.563),sombra),dia);
      #endif
      #include <opaque_fragment>`,
    )
  }
  material.customProgramCacheKey = () => 'pintura-suelo-1'
  material.addEventListener('dispose', () => {
    material.map.dispose()
    material = null
  })
  return material
}

function lamina() {
  const e = isPhone() ? 0.5 : 1, cv = document.createElement('canvas')
  cv.width = LADO * e
  cv.height = FONDO * e
  const c = cv.getContext('2d')
  c.scale(e, e)
  const r = random(97311)
  const en = (pieza, pintar) => {
    const [x, y, w, h] = casilla[pieza]
    c.save()
    c.beginPath()
    c.rect(x, y, w, h)
    c.clip()
    c.translate(x, y)
    pintar(w, h)
    c.restore()
  }
  const motas = (w, h, n, color, talla) => {
    c.fillStyle = color
    c.beginPath()
    for (let k = 0; k < n; k++) c.rect(r() * w, r() * h, 0.8 + talla * r() ** 3, 0.8 + talla * r() ** 3)
    c.fill()
  }
  for (let i = 0; i < 4; i++) en(i, trazo)
  // Claros los dos: el año lo pone el color con que se colocan (tonoDeParche).
  en(PARCHE, (w, h) => remiendo(w, h, '#b9b5adb4', '#2a2623', 2600, 1))
  en(PARCHE_VIEJO, (w, h) => remiendo(w, h, '#bab5ab7a', '#57504a', 2600, 0.55))
  en(TAPA, tapa)
  en(SUMIDERO, rejilla)
  en(ACEITE, aceite)
  en(PIEL, piel)
  en(VALVULA, () => {
    disco(45, 45, 43, '#8c867b'), disco(45, 45, 33, '#262320'), disco(45, 45, 30, '#5d564d'), disco(45, 45, 9, '#2a2624')
    motas(90, 90, 160, '#0003', 3)
  })
  en(REGISTRO, (w, h) => {
    c.fillStyle = '#38332e'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#6f685d'
    c.fillRect(4, 4, w - 8, h - 8)
    c.fillStyle = '#2a2622'
    c.fillRect(9, 9, w - 18, h - 18)
    c.fillStyle = '#a19a8d'
    c.fillRect(11, 11, w - 22, h - 22)
    motas(w, h, 420, '#4a433a55', 5)
    motas(w, h, 260, '#d8d2c455', 3)
    c.fillStyle = '#292521'
    c.fillRect(26, h / 2 - 4, 16, 8)
    c.fillRect(w - 42, h / 2 - 4, 16, 8)
  })
  en(GRIETA, (w, h) => {
    grieta(4, h * 0.5, 0, w - 8, 1.7, h)
    for (let k = 0; k < 7; k++) grieta(60 + r() * (w - 160), h * 0.5, (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.7), 40 + r() * 80, 0.9, h)
  })
  // Junta de losa: canal de sello negro, con los cantos comidos a trechos.
  en(JUNTA, (w, h) => {
    corrida(w, h, 5.5, 0.9, '#1d1a18d8', 0.5)
    for (let k = 0; k < 26; k++) mancha(r() * w, h / 2 + (r() - 0.5) * 5, 3 + 9 * r() ** 3, '#2a2520', 0.55)
  })
  // Grieta sellada con brea: un hilo que serpentea, engorda donde se cargó y casi se corta
  // donde ya saltó, con alguna gota fuera.
  en(BREA, (w, h) => {
    const onda = (q) => Array.from({ length: q }, (_, k) => [k + 1 + Math.floor(r() * 3) * (k > 2), r() * 7, 1 / (k + 1) ** 0.6])
    const de = (f, x) => f.reduce((s, [k, q, a]) => s + a * Math.sin((x / w) * k * Math.PI * 2 + q), 0)
    const eje = onda(14), gordo = onda(9), mella = onda(24)
    for (const [parte, color] of [[1.9, '#2a262330'], [1, '#1a1716a0']])
      for (let x = 0; x < w; x++) {
        const g = Math.max(0.5, 2.3 + 0.85 * de(gordo, x) + 0.5 * de(mella, x)) * parte
        c.fillStyle = color
        c.fillRect(x, h / 2 + 2.6 * de(eje, x) + 0.35 * de(mella, x + 90) - g / 2, 1, g)
      }
    for (let k = 0; k < 26; k++) mancha(r() * w, h / 2 + (r() - 0.5) * 24, 1.5 + 2.5 * r(), '#1a1716', 0.4)
  })
  en(CUNETA, mugre)
  // Badén de hormigón: losa clara con juntas cada tres metros y el fondo mojado de siempre.
  en(BADEN, (w, h) => {
    c.fillStyle = '#a19b8f'
    c.fillRect(0, 0, w, h)
    const g = c.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#2b241d99')
    g.addColorStop(0.2, '#3a322833')
    g.addColorStop(0.62, '#3a322800')
    g.addColorStop(1, '#2b241d55')
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    motas(w, h, 2600, '#3c342b33', 4)
    motas(w, h, 1500, '#e2dccf33', 3)
    c.fillStyle = '#28221dcc'
    c.fillRect(0, 0, 2, h)
    c.fillRect(w / 2, 0, 2, h)
    c.fillRect(0, h - 2.5, w, 2.5)
  })
  // Goma y polvo negro de las ruedas: hebras largas que se deshacen hacia los cantos.
  en(RODADA, (w, h) => {
    for (let k = 0; k < 210; k++) {
      const y = h * (0.5 + 0.46 * (r() + r() - 1)), x = r() * w, largo = 60 + 420 * r(), fuerza = 1 - Math.abs(y / h - 0.5) * 2
      for (const d of [0, -w]) {
        const g = c.createLinearGradient(x + d, 0, x + d + largo, 0)
        g.addColorStop(0, '#1f1b1800')
        g.addColorStop(0.5, `rgba(31,27,24,${0.17 * fuerza * r()})`)
        g.addColorStop(1, '#1f1b1800')
        c.fillStyle = g
        c.fillRect(x + d, y, largo, 0.8 + 4 * r())
      }
    }
  })
  const t = new T.CanvasTexture(cv)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  t.wrapS = T.RepeatWrapping
  t.onUpdate = () => (cv.width = cv.height = 0)
  return t

  function disco(x, y, radio, color) {
    c.beginPath()
    c.arc(x, y, radio, 0, 7)
    c.fillStyle = color
    c.fill()
  }
  function mancha(x, y, radio, color, alfa) {
    const g = c.createRadialGradient(x, y, 0, x, y, radio)
    g.addColorStop(0, color)
    g.addColorStop(1, color + '00')
    c.globalAlpha = alfa
    c.fillStyle = g
    c.fillRect(x - radio, y - radio, 2 * radio, 2 * radio)
    c.globalAlpha = 1
  }
  // Pintura gastada a lo largo: se va por el árido y por donde pisan las ruedas.
  function trazo(w, h) {
    c.fillStyle = '#f7f4ea'
    c.fillRect(3, 3, w - 6, h - 6)
    motas(w, h, 500, '#4c40311c', 9)
    c.globalCompositeOperation = 'destination-out'
    for (let k = 0; k < 46; k++) {
      c.fillStyle = `rgba(0,0,0,${0.1 + r() * 0.34})`
      c.fillRect(r() * w, r() * h - 60, r() * 8, 30 + r() * 210)
    }
    motas(w, h, 1500, '#0009', 4)
    motas(w, h, 900, '#000d', 3)
    for (let k = 0; k < 22; k++) {
      const x = r() * w, y = r() * h
      c.fillStyle = '#000a'
      c.beginPath()
      for (let j = 0; j < 26; j++) c.rect(x + (r() - 0.5) * 22, y + (r() - 0.5) * 46, 1 + r() * 3, 1 + r() * 7)
      c.fill()
    }
    for (let k = 0; k < 60; k++) {
      const v = r() < 0.5 ? 0 : 1
      c.fillStyle = '#000c'
      c.fillRect(v ? w - 3 - r() * 5 : 0, r() * h, 8, 1 + r() * 12)
    }
    c.globalCompositeOperation = 'source-over'
  }
  // Corte a sierra relleno: borde de brea, mezcla más oscura y un canto hundido.
  function remiendo(w, h, relleno, filo, granos, marcado) {
    const borde = new Path2D()
    const lado = (x0, y0, x1, y1) => {
      for (let k = 0; k <= 9; k++) borde.lineTo(x0 + ((x1 - x0) * k) / 9 + (r() - 0.5) * 5, y0 + ((y1 - y0) * k) / 9 + (r() - 0.5) * 5)
    }
    lado(9, 9, w - 9, 9), lado(w - 9, 9, w - 9, h - 9), lado(w - 9, h - 9, 9, h - 9), lado(9, h - 9, 9, 9)
    borde.closePath()
    c.fillStyle = relleno
    c.fill(borde)
    c.save()
    c.clip(borde)
    motas(w, h, granos, '#0005', 3)
    motas(w, h, granos, '#cfc8ba3c', 2.4)
    for (let k = 0; k < 6; k++) mancha(r() * w, r() * h, 30 + 50 * r(), '#8d8475', 0.16)
    c.restore()
    c.lineJoin = 'round'
    c.strokeStyle = filo
    for (const [g, a] of [[9, 0.35], [4.5, 0.75]]) {
      c.globalAlpha = a * marcado
      c.lineWidth = g
      c.stroke(borde)
    }
    c.globalAlpha = 1
  }
  // Tapa redonda con su collar de hormigón y un remiendo de asfalto alrededor.
  function tapa() {
    const m = 150
    c.save()
    c.globalAlpha = 0.5
    c.beginPath()
    for (let k = 0; k <= 30; k++) c.lineTo(m + Math.cos(k * 0.2094) * (140 + 8 * r()), m + Math.sin(k * 0.2094) * (140 + 8 * r()))
    c.fillStyle = '#2b2927'
    c.fill()
    c.restore()
    disco(m, m, 128, '#958f84')
    for (let k = 0; k < 420; k++) {
      const a = r() * 7, d = 98 + 30 * r()
      c.fillStyle = r() < 0.6 ? '#4a443b40' : '#cfc9bc40'
      c.fillRect(m + Math.cos(a) * d, m + Math.sin(a) * d, 1 + r() * 3, 1 + r() * 3)
    }
    c.strokeStyle = '#3a342d90'
    c.lineWidth = 1.6
    for (const a of [0.5, 2.7, 4.4]) c.beginPath(), c.moveTo(m + 96 * Math.cos(a), m + 96 * Math.sin(a)), c.lineTo(m + 129 * Math.cos(a + 0.09), m + 129 * Math.sin(a + 0.09)), c.stroke()
    disco(m, m, 97, '#1f1c19'), disco(m, m, 92, '#6d665b'), disco(m, m, 86, '#4b453d')
    c.save()
    c.beginPath()
    c.arc(m, m, 84, 0, 7)
    c.clip()
    c.translate(m, m)
    c.rotate(0.4)
    for (let i = -7; i <= 7; i++)
      for (let j = -7; j <= 7; j++) {
        c.fillStyle = '#7b7368'
        c.fillRect(i * 13 - 4.5, j * 13 - 4.5, 9, 9)
        c.fillStyle = '#a59c8d'
        c.fillRect(i * 13 - 4.5, j * 13 - 4.5, 9, 1.8)
      }
    c.restore()
    disco(m, m, 27, '#4b453d'), disco(m - 42, m, 5, '#171411'), disco(m + 42, m, 5, '#171411')
    c.fillStyle = '#8d8475'
    c.font = 'bold 15px Arial'
    c.textAlign = 'center'
    c.fillText('SeLA', m, m + 5)
  }
  function rejilla(w, h) {
    c.fillStyle = '#8f897d'
    c.fillRect(0, 0, w, h)
    motas(w, h, 500, '#443d3440', 4)
    c.fillStyle = '#2f2a25'
    c.fillRect(13, 13, w - 26, h - 26)
    c.fillStyle = '#0d0b0a'
    c.fillRect(19, 19, w - 38, h - 38)
    for (let y = 26; y < h - 24; y += 17) {
      c.fillStyle = '#5c544a'
      c.fillRect(17, y, w - 34, 8)
      c.fillStyle = '#8f8576'
      c.fillRect(17, y, w - 34, 2)
    }
    c.fillStyle = '#6b6257'
    c.fillRect(w / 2 - 4, 17, 8, h - 34)
    mancha(30, h - 40, 34, '#6a5a45', 0.8)
  }
  function aceite(w, h) {
    for (let k = 0; k < 60; k++) mancha(w / 2 + (r() - 0.5) * w * 0.5, h / 2 + (r() - 0.5) * h * 0.5, 4 + 62 * r() ** 2.4, '#1c1512', 0.12 + 0.2 * r())
    for (let k = 0; k < 90; k++) {
      const a = r() * 7, d = r() ** 0.7 * w * 0.44
      disco(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 0.8 + 3.4 * r() ** 4, '#17110ea0')
    }
  }
  // Asfalto cuarteado: celdas de un palmo que se abren desde el centro.
  function piel(w, h) {
    const lado = 9, nudo = []
    for (let j = 0; j <= lado; j++) for (let i = 0; i <= lado; i++) nudo.push([(i + (r() - 0.5) * 0.75) * (w / lado), (j + (r() - 0.5) * 0.75) * (h / lado)])
    mancha(w / 2, h / 2, w * 0.48, '#241e19', 0.3)
    c.lineCap = 'round'
    const raya = (a, b) => {
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = Math.hypot(m[0] / w - 0.5, m[1] / h - 0.5) * 2
      if (q > 0.6 + 0.35 * r()) return
      c.strokeStyle = `rgba(28,23,19,${0.85 - 0.6 * q})`
      c.lineWidth = 0.9 + 2.2 * r() * (1 - q)
      c.beginPath()
      c.moveTo(...a)
      c.lineTo(m[0] + (r() - 0.5) * 9, m[1] + (r() - 0.5) * 9)
      c.lineTo(...b)
      c.stroke()
    }
    for (let j = 0; j <= lado; j++)
      for (let i = 0; i <= lado; i++) {
        const k = j * (lado + 1) + i
        if (i < lado && r() < 0.86) raya(nudo[k], nudo[k + 1])
        if (j < lado && r() < 0.86) raya(nudo[k], nudo[k + lado + 1])
      }
  }
  function grieta(x, y, giro, largo, grueso, h) {
    const p = new Path2D()
    p.moveTo(x, y)
    for (let s = 0; s < largo; s += 4) {
      const a = giro + (r() - 0.5) * 2
      x += Math.cos(a) * 4
      y = Math.max(6, Math.min(h - 6, y + Math.sin(a) * 4))
      p.lineTo(x, y)
    }
    c.lineJoin = c.lineCap = 'round'
    c.strokeStyle = '#2a231c2c'
    c.lineWidth = grueso * 3.6
    c.stroke(p)
    c.strokeStyle = '#1f1a1690'
    c.lineWidth = grueso
    c.stroke(p)
  }
  // Banda corrida de ancho irregular que empalma consigo misma.
  function corrida(w, h, grueso, vaiven, color, comido) {
    const n = 64, f = Array.from({ length: n }, () => [(r() - 0.5) * vaiven, 1 + (r() - 0.5) * 0.5 * comido])
    f.push(f[0])
    c.fillStyle = color
    c.beginPath()
    f.forEach(([d, g], k) => c.lineTo((k * w) / n, h / 2 + d - (grueso * g) / 2))
    for (let k = n; k >= 0; k--) c.lineTo((k * w) / n, h / 2 + f[k][0] + (grueso * f[k][1]) / 2)
    c.fill()
  }
  // Al pie del bordillo: barro negro en el rincón, polvo que se va deshaciendo y basura menuda.
  function mugre(w, h) {
    const n = 96, fondo = Array.from({ length: n }, () => 0.45 + 0.5 * r())
    const g = (k) => fondo[((k % n) + n) % n]
    for (let k = 0; k < n; k++) {
      const ancho = w / n, alto = h * (0.25 * g(k - 1) + 0.5 * g(k) + 0.25 * g(k + 1))
      const q = c.createLinearGradient(0, 0, 0, alto)
      q.addColorStop(0, '#1c150fd8')
      q.addColorStop(0.16, '#33291e9c')
      q.addColorStop(0.45, '#6b5b4666')
      q.addColorStop(1, '#8a785f00')
      c.fillStyle = q
      c.fillRect(k * ancho - 0.5, 0, ancho + 1, alto)
    }
    for (let k = 0; k < 900; k++) {
      const y = h * r() ** 2.2
      c.fillStyle = r() < 0.55 ? '#231b1470' : '#a8977b60'
      c.fillRect(r() * w, y, 0.8 + 2.4 * r() ** 3, 0.8 + 1.8 * r() ** 3)
    }
    // Un papel, una hoja, un vaso aplastado.
    for (let k = 0; k < 9; k++) {
      c.save()
      c.translate(r() * w, 4 + r() * h * 0.35)
      c.rotate(r() * 3)
      c.fillStyle = ['#d9d4c8', '#b8a06a', '#8c9a5b', '#c9c2b4'][k % 4]
      c.fillRect(-3, -1.6, 4 + 3 * r(), 3)
      c.restore()
    }
  }
}
