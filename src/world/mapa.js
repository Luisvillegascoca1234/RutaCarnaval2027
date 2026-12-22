// Plano de la ciudad para el minimapa y el mapa grande. El borde claro no se
// dibuja a mano: sale de la misma función que pone las paredes invisibles, así
// que crece solo cuando se abren calles nuevas.
import city from './trazaCentro'
import { isPhone } from './gpuMemory'
import { zonaPaseo } from './ejesCentro'
import { nearest, vertices, nodes } from './path'

export const COLOR = {
  fuera: '#1b2327',
  trama: '#28343a',
  callesFuera: '#303c42',
  suelo: '#46555b',
  manzana: '#38454b',
  parque: '#53695a',
  calle: '#74868c',
  avenida: '#8b9ca1',
  borde: '#e9e2d0',
  aviso: '#ff7a5c',
  jugador: '#ffcb54',
  marcador: '#7fd8d0',
  claro: '#f3f1ea',
}
const PASO = 10

const enZona = (x, z) => zonaPaseo(x, z, nearest(x, z).dist)

function trazar(puntos, cerrado = true) {
  const p = new Path2D()
  puntos.forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z)))
  if (cerrado) p.closePath()
  return p
}
const superficie = (r) =>
  r.reduce((a, p, i) => {
    const q = r[(i + 1) % r.length]
    return a + p[0] * q[1] - q[0] * p[1]
  }, 0) / 2

function simplificar(p, tolerancia) {
  if (p.length < 3) return p
  const [a, b] = [p[0], p.at(-1)],
    L = Math.hypot(b[0] - a[0], b[1] - a[1])
  let mayor = 0,
    k = 0
  for (let i = 1; i < p.length - 1; i++) {
    const d = L
      ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L
      : Math.hypot(p[i][0] - a[0], p[i][1] - a[1])
    if (d > mayor) {
      mayor = d
      k = i
    }
  }
  if (mayor <= tolerancia) return [a, b]
  return [
    ...simplificar(p.slice(0, k + 1), tolerancia).slice(0, -1),
    ...simplificar(p.slice(k), tolerancia),
  ]
}

// Contorno por cuadrados: cada celda aporta los lados que separan un punto
// transitable de uno que no lo es. Los patios de manzana quedan como huecos
// y no cuentan como límite.
const LADOS = {
  1: ['BL'], 2: ['RB'], 3: ['RL'], 4: ['TR'], 5: ['TL', 'BR'], 6: ['TB'], 7: ['TL'],
  8: ['LT'], 9: ['BT'], 10: ['LB', 'RT'], 11: ['RT'], 12: ['LR'], 13: ['BR'], 14: ['LB'],
}
function contorno() {
  const xs = [],
    zs = []
  for (const [, , pts] of city.roads)
    for (const [x, z] of pts) {
      xs.push(x)
      zs.push(z)
    }
  const X = Math.min(...xs) - 60,
    Z = Math.min(...zs) - 60
  const W = Math.ceil((Math.max(...xs) + 60 - X) / PASO),
    H = Math.ceil((Math.max(...zs) + 60 - Z) / PASO)
  const malla = new Uint8Array((W + 1) * (H + 1))
  for (let j = 1; j < H; j++)
    for (let i = 1; i < W; i++) malla[j * (W + 1) + i] = enZona(X + i * PASO, Z + j * PASO) ? 1 : 0
  const tramos = new Map()
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const n = j * (W + 1) + i
      const caso = malla[n] * 8 + malla[n + 1] * 4 + malla[n + W + 2] * 2 + malla[n + W + 1]
      const punto = { T: [i + 0.5, j], R: [i + 1, j + 0.5], B: [i + 0.5, j + 1], L: [i, j + 0.5] }
      for (const [a, b] of LADOS[caso] || []) {
        const k = punto[a].join()
        if (!tramos.has(k)) tramos.set(k, [])
        tramos.get(k).push(punto[b])
      }
    }
  const anillos = []
  for (const inicio of tramos.keys())
    while (tramos.get(inicio).length) {
      const anillo = []
      let k = inicio
      while (tramos.get(k)?.length) {
        const p = tramos.get(k).pop()
        anillo.push([X + p[0] * PASO, Z + p[1] * PASO])
        k = p.join()
      }
      anillos.push(anillo)
    }
  const mayor = anillos.reduce((a, b) => (Math.abs(superficie(b)) > Math.abs(superficie(a)) ? b : a))
  const signo = Math.sign(superficie(mayor))
  return anillos
    .filter((r) => superficie(r) * signo > 1500)
    .map((r) => simplificar(r, PASO * 0.55))
}

let datos = null
function plano() {
  if (datos) return datos
  const limites = contorno()
  const xs = limites.flat().map(([x]) => x),
    zs = limites.flat().map(([, z]) => z)
  const juntar = (lista) => {
    const todo = new Path2D()
    for (const p of lista) todo.addPath(p)
    return todo
  }
  const calles = (avenida) =>
    juntar(city.roads.filter(([, t]) => (t === 6) === avenida).map(([, , p]) => trazar(p, false)))
  datos = {
    limite: juntar(limites.map((r) => trazar(r))),
    calles: calles(false),
    avenidas: calles(true),
    manzanas: juntar(city.blocks.map(([, r]) => trazar(r))),
    parques: city.parks.map((r) => trazar(r)),
    ruta: trazar(vertices.map((p) => [p.x, p.z]), false),
    caja: {
      x0: Math.min(...xs),
      x1: Math.max(...xs),
      z0: Math.min(...zs),
      z1: Math.max(...zs),
    },
  }
  return datos
}
export const caja = () => plano().caja

let lienzo = null
const dentro = (camino, x, z) => {
  lienzo ??= document.createElement('canvas').getContext('2d')
  return lienzo.isPointInPath(camino, x, z)
}
export const jugable = (x, z) => dentro(plano().limite, x, z)

/** Punto de la calle o plaza que corresponde a un clic en el mapa, o null si
 * queda fuera. Un clic sobre una manzana lleva a la calle más cercana. */
export function destino(x, z) {
  const p = plano()
  if (!jugable(x, z)) return null
  let mejor = null,
    d = Infinity
  for (const [, , pts] of city.roads)
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = pts[i - 1],
        dx = pts[i][0] - a,
        dz = pts[i][1] - b
      const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)))
      const u = a + t * dx,
        v = b + t * dz
      const n = Math.hypot(x - u, z - v)
      if (n < d && enZona(u, v)) {
        d = n
        mejor = { x: u, z: v, yaw: Math.atan2(dx, dz) }
      }
    }
  if (!mejor) return null
  if (d < 6 || p.parques.some((r) => dentro(r, x, z))) return { ...mejor, x, z }
  return mejor
}

let trama = null
function rayado(g) {
  if (!trama) {
    trama = document.createElement('canvas')
    trama.width = trama.height = 10
    const c = trama.getContext('2d')
    c.strokeStyle = COLOR.trama
    c.lineWidth = 1.3
    c.beginPath()
    for (const o of [-10, 0, 10]) {
      c.moveTo(o - 2, 12)
      c.lineTo(o + 12, -2)
    }
    c.stroke()
  }
  return g.createPattern(trama, 'repeat')
}

/** Fondo del plano. `escala` son píxeles de pantalla por metro y `k` la
 * densidad del lienzo; (cx, cz) queda en el centro. */
export function pintarPlano(g, w, h, cx, cz, escala, k, { aviso = false, ruta = false } = {}) {
  const p = plano(),
    s = escala * k
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.fillStyle = COLOR.fuera
  g.fillRect(0, 0, w * k, h * k)
  g.fillStyle = rayado(g)
  g.fillRect(0, 0, w * k, h * k)
  g.lineCap = g.lineJoin = 'round'
  g.setTransform(s, 0, 0, s, (w * k) / 2 - cx * s, (h * k) / 2 - cz * s)
  g.strokeStyle = COLOR.callesFuera
  g.lineWidth = 7
  g.stroke(p.calles)
  g.stroke(p.avenidas)
  g.save()
  g.clip(p.limite)
  g.fillStyle = COLOR.suelo
  g.fillRect(p.caja.x0, p.caja.z0, p.caja.x1 - p.caja.x0, p.caja.z1 - p.caja.z0)
  g.fillStyle = COLOR.manzana
  g.fill(p.manzanas)
  g.fillStyle = COLOR.parque
  for (const r of p.parques) g.fill(r)
  g.strokeStyle = COLOR.calle
  g.lineWidth = Math.max(8, 1.3 / escala)
  g.stroke(p.calles)
  g.strokeStyle = COLOR.avenida
  g.lineWidth = Math.max(13, 2 / escala)
  g.stroke(p.avenidas)
  if (ruta) {
    g.strokeStyle = COLOR.jugador
    g.lineWidth = Math.max(5, 2.4 / escala)
    g.stroke(p.ruta)
  }
  g.restore()
  g.strokeStyle = '#f3f1ea22'
  g.lineWidth = 11 / escala
  g.stroke(p.limite)
  g.strokeStyle = aviso ? COLOR.aviso : COLOR.borde
  g.lineWidth = 2.2 / escala
  g.stroke(p.limite)
}

export function pintarJugador(g, x, y, yaw, tam = 1) {
  g.save()
  g.translate(x, y)
  g.rotate(Math.PI - yaw)
  g.scale(tam, tam)
  g.fillStyle = COLOR.jugador + '45'
  g.beginPath()
  g.moveTo(0, 0)
  g.arc(0, 0, 38, -2.1, -1.04)
  g.fill()
  g.fillStyle = COLOR.jugador
  g.strokeStyle = COLOR.fuera
  g.lineWidth = 2.5
  g.beginPath()
  g.moveTo(0, -13)
  g.lineTo(9, 10)
  g.lineTo(0, 5)
  g.lineTo(-9, 10)
  g.closePath()
  g.stroke()
  g.fill()
  g.restore()
}

export function pintarMarcador(g, x, y, tam = 1) {
  g.fillStyle = COLOR.marcador
  g.strokeStyle = COLOR.fuera
  g.lineWidth = 2 * tam
  g.beginPath()
  g.moveTo(x, y - 10 * tam)
  g.lineTo(x + 7 * tam, y)
  g.lineTo(x, y + 10 * tam)
  g.lineTo(x - 7 * tam, y)
  g.closePath()
  g.fill()
  g.stroke()
}

// El minimapa se redibuja diez veces por segundo: recorta una copia ya
// pintada en lugar de volver a trazar toda la ciudad.
const MINI = { escala: 0.32, k: 2, margen: 320 }
let copia = null
function fondoMini() {
  if (copia) return copia
  // El teléfono guarda la copia a media resolución; el encuadre no cambia.
  const k = isPhone() ? 1 : MINI.k
  const c = caja(),
    w = (c.x1 - c.x0 + MINI.margen * 2) * MINI.escala,
    h = (c.z1 - c.z0 + MINI.margen * 2) * MINI.escala
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.ceil(w * k)
  lienzo.height = Math.ceil(h * k)
  pintarPlano(lienzo.getContext('2d'), w, h, (c.x0 + c.x1) / 2, (c.z0 + c.z1) / 2, MINI.escala, k)
  copia = { lienzo, x0: c.x0 - MINI.margen, z0: c.z0 - MINI.margen, s: MINI.escala * MINI.k, amplia: MINI.k / k }
  return copia
}
export function minimapa(canvas, { x, z, yaw, marcador, carnaval }) {
  const g = canvas.getContext('2d'),
    f = fondoMini(),
    w = canvas.width,
    h = canvas.height
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.fillStyle = COLOR.fuera
  g.fillRect(0, 0, w, h)
  const en = (a, b) => [(a - x) * f.s + w / 2, (b - z) * f.s + h / 2]
  g.drawImage(
    f.lienzo,
    w / 2 - (x - f.x0) * f.s,
    h / 2 - (z - f.z0) * f.s,
    f.lienzo.width * f.amplia,
    f.lienzo.height * f.amplia,
  )
  if (carnaval) {
    g.save()
    g.setTransform(f.s, 0, 0, f.s, w / 2 - x * f.s, h / 2 - z * f.s)
    g.strokeStyle = COLOR.jugador
    g.lineWidth = 7
    g.lineJoin = 'round'
    g.stroke(plano().ruta)
    g.fillStyle = COLOR.claro
    for (const n of nodes) {
      g.beginPath()
      g.arc(n.x, n.z, 9, 0, Math.PI * 2)
      g.fill()
    }
    g.restore()
  }
  if (marcador) {
    const [u, v] = en(marcador.x, marcador.z)
    pintarMarcador(g, Math.max(20, Math.min(w - 20, u)), Math.max(24, Math.min(h - 24, v)), 1.8)
  }
  pintarJugador(g, w / 2, h / 2, yaw, 1.8)
}

/** Rótulos de calle que caben en la vista actual, sin repetirlos cerca. */
export function rotulos(ancho, w, h, aPantalla, libre) {
  const puestos = new Map(),
    salida = []
  for (const [nombre, , pts] of city.roads) {
    if (!nombre) continue
    const largo = ancho(nombre)
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = aPantalla(...pts[i - 1]),
        [c, d] = aPantalla(...pts[i])
      const x = (a + c) / 2,
        y = (b + d) / 2
      if (x < 0 || y < 0 || x > w || y > h || Math.hypot(c - a, d - b) < largo * 0.7) continue
      if ((puestos.get(nombre) || []).some((q) => Math.hypot(q[0] - x, q[1] - y) < 260)) continue
      if (!jugable((pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2)) continue
      if (!libre(x, y, largo * 0.8, 20)) continue
      puestos.set(nombre, [...(puestos.get(nombre) || []), [x, y]])
      let giro = Math.atan2(d - b, c - a)
      if (giro > Math.PI / 2) giro -= Math.PI
      if (giro < -Math.PI / 2) giro += Math.PI
      salida.push({ nombre, x, y, giro })
    }
  }
  return salida
}
