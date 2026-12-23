import * as T from 'three'
import { random } from '../path'
import { LADO, PASO_UV } from './atlas'

const { sin, cos, PI, hypot, min, max, round, floor, ceil } = Math
export const suma = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
export const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const unidad = (a) => {
  const l = hypot(...a) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
export const mezcla = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
export const rumbo = (a, alza) => [cos(a) * cos(alza), sin(alza), sin(a) * cos(alza)]
const perpendicular = (d) => unidad(cruz(d, Math.abs(d[1]) > 0.94 ? [1, 0, 0] : [0, 1, 0]))

// Fracción de piezas pequeñas que guarda cada nivel de detalle. Las de
// aHoja.w mayor desaparecen antes; el sombreador ya las ha encogido a cero
// cuando se cambia de nivel.
export const NIVELES = [1, 0.46, 0.2, 0.075]
const PRIORIDAD_MAXIMA = 0.86
// Las mallas se guardan en unidades de ESCALA metros para caber en 16 bits.
export const ESCALA = 16

const matices = new Map()
const lineal = (hex) => {
  if (!matices.has(hex)) {
    const c = new T.Color(hex)
    matices.set(hex, [c.r, c.g, c.b])
  }
  return matices.get(hex)
}

export class Modelo {
  constructor(semilla, calidad = 1) {
    this.r = random(semilla)
    this.calidad = calidad
    // Con menos ramilletes, cada uno cubre algo más.
    this.talla = calidad ** -0.45
    this.v = []
    this.grupos = []
  }
  entre(a, b) {
    return a + (b - a) * this.r()
  }
  // Vector unitario al azar, repartido por igual en la esfera.
  azar() {
    const y = this.r() * 2 - 1, a = this.r() * 2 * PI, q = Math.sqrt(1 - y * y)
    return [q * cos(a), y, q * sin(a)]
  }
  vertice(p, despegue, n, color, k, u, v, prioridad) {
    this.v.push(p[0], p[1], p[2], ...despegue, n[0], n[1], n[2], color[0] * k, color[1] * k, color[2] * k, u, v, prioridad)
    return this.v.length / 15 - 1
  }
  // clase: 'cerca' sólo en los dos primeros niveles, 'lejos' en los demás.
  grupo(caras, prioridad, clase) {
    this.grupos.push({ caras, prioridad, clase })
  }
  // Recorrido que se va enderezando hacia el cielo y tuerce un poco.
  arco(p, dir, largo, { n = 5, sube = 0.4, tuerce = 0.12 } = {}) {
    const pts = [p]
    let d = unidad(dir), q = p
    for (let i = 0; i < n; i++) {
      d = unidad(suma(suma(d, [0, 1, 0], sube / n), this.azar(), tuerce))
      q = suma(q, d, largo / n)
      pts.push(q)
    }
    pts.fin = d
    return pts
  }
  // Rama continua: los anillos se transportan a lo largo de la curva, sin
  // cortes ni escalones en los codos.
  tubo(pts, radios, { lados = 6, tono, prioridad = 0, corteza = 0, raiz = 0, tapa, lejos = prioridad === 0, sombra = 1 } = {}) {
    const radio = typeof radios === 'function' ? radios : (t) => {
      const x = t * (radios.length - 1), i = min(radios.length - 2, floor(x))
      return radios[i] + (radios[i + 1] - radios[i]) * (x - i)
    }
    const hacer = (P, lados, clase) => {
      const total = P.reduce((s, p, i) => (i ? s + hypot(...resta(p, P[i - 1])) : 0), 0)
      const medio = radio(0.5), contorno = 2 * PI * medio
      const vueltas = max(1, min(3, round(contorno / 0.5)))
      const largoV = (contorno / vueltas) * (LADO / 120)
      const caras = [], fase = this.r() * 6.28, arranque = this.r()
      let normal = null, s = 0, previa = null
      const tinte = lineal(tono)
      P.forEach((p, i) => {
        const d = unidad(resta(P[min(P.length - 1, i + 1)], P[max(0, i - 1)]))
        if (i) s += hypot(...resta(p, P[i - 1]))
        normal = normal ? unidad(suma(normal, d, -punto(normal, d))) : perpendicular(d)
        const b = cruz(d, normal), t = s / total, r = radio(t), fila = []
        const k = (0.88 + 0.2 * this.r()) * (typeof sombra === 'function' ? sombra(p) : sombra)
        for (let w = 0; w < vueltas; w++) {
          const desde = round((w * lados) / vueltas), hasta = round(((w + 1) * lados) / vueltas)
          for (let j = desde; j <= hasta; j++) {
            const a = (j * 2 * PI) / lados
            // Tronco acanalado, con las raíces marcadas al pie.
            const bulto = raiz * max(0, 1 - s / 0.62) ** 2 * (0.75 + 0.5 * cos(3 * a + fase) + 0.22 * cos(5 * a - fase))
              + (medio > 0.055 ? 0.07 * sin(2 * a + fase + s * 1.9) + 0.05 * sin(5 * a + s * 2.7) : 0)
            const n = suma([normal[0] * cos(a), normal[1] * cos(a), normal[2] * cos(a)], b, sin(a))
            const h = r * (1 + bulto), off = [n[0] * h, n[1] * h, n[2] * h]
            const u = (corteza * 128 + 4 + (120 * (j - desde)) / (hasta - desde)) / LADO
            fila.push(this.vertice(suma(p, off), off, n, tinte, k * (0.93 + 0.12 * sin(5 * a + fase)), u, arranque + s / largoV, prioridad))
          }
        }
        if (previa) for (let j = 0; j < fila.length - 1; j++) {
          if (Math.abs(this.v[fila[j] * 15] - this.v[fila[j + 1] * 15]) + Math.abs(this.v[fila[j] * 15 + 2] - this.v[fila[j + 1] * 15 + 2]) + Math.abs(this.v[fila[j] * 15 + 1] - this.v[fila[j + 1] * 15 + 1]) < 1e-6) continue
          caras.push(previa[j], fila[j], previa[j + 1], previa[j + 1], fila[j], fila[j + 1])
        }
        previa = fila
        if (i === P.length - 1 && tapa) {
          const c = this.vertice(suma(p, d, r * 0.28), [0, 0, 0], d, lineal(tapa), 1, (corteza * 128 + 64) / LADO, arranque, prioridad)
          const borde = fila.map((q) => {
            const o = q * 15, x = this.v
            return this.vertice(x.slice(o, o + 3), x.slice(o + 3, o + 6), d, lineal(tapa), 0.86, x[o + 12], x[o + 13], prioridad)
          })
          for (let j = 0; j < borde.length - 1; j++) caras.push(borde[j], c, borde[j + 1])
        }
      })
      this.grupo(caras, prioridad, clase)
    }
    if (lejos) {
      hacer(pts, lados, 'cerca')
      hacer(pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1), max(3, min(5, ceil(lados / 2))), 'lejos')
    } else hacer(pts, lados)
  }
  prioridad(desde = 0) {
    return (desde + (1 - desde) * this.r()) * PRIORIDAD_MAXIMA + 0.004
  }
  // Ramillete de hojas: un plano alabeado con centro c y semiejes a (ancho)
  // y b (hacia la punta). La normal es la de la masa de la copa.
  hoja(c, a, b, tesela, normal, tono, luz, prioridad = this.prioridad()) {
    const x = 256 + (tesela % 3) * 256 + 5, y = floor(tesela / 3) * 256 + 5
    a = a.map((v) => v * this.talla)
    b = b.map((v) => v * this.talla)
    const e = cruz(a, b), l = hypot(...e) || 1, comba = (0.2 * hypot(...a)) / l
    const giro = this.r() < 0.5 ? -1 : 1, color = lineal(tono), idx = []
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const off = suma(suma([a[0] * s, a[1] * s, a[2] * s], b, t), e, s * t * comba)
      idx.push(this.vertice(suma(c, off), off, unidad(suma(normal, off, 0.42 / (hypot(...off) || 1))), color, luz * (t > 0 ? 1.1 : 0.8),
        (x + (s * giro > 0 ? 246 : 0)) / LADO, 1 - (y + (t > 0 ? 0 : 246)) / LADO, prioridad))
    }
    this.grupo([idx[0], idx[1], idx[2], idx[0], idx[2], idx[3]], prioridad)
  }
  // Vara con ramillas, sujeta por el pie y curvada hacia arriba.
  // Al alejarse sólo cambia de ancho: el alto de la copa no debe variar.
  vara(p, dir, largo, ancho, tesela, tono, luz, { sube = 0.3, prioridad = this.prioridad(), normal } = {}) {
    const x = 256 + (tesela % 3) * 256 + 5, y = floor(tesela / 3) * 256 + 5, color = lineal(tono)
    const d = unidad(dir), g = this.r() * PI, w0 = perpendicular(d), w1 = cruz(d, w0)
    const w = suma([w0[0] * cos(g), w0[1] * cos(g), w0[2] * cos(g)], w1, sin(g))
    ancho *= this.talla
    const giro = this.r() < 0.5 ? -1 : 1, filas = [], n = normal || unidad(suma(d, [0, 0.8, 0]))
    let q = p, e = d
    for (let i = 0; i < 3; i++) {
      const pareja = []
      for (const s of [-1, 1]) {
        const k = suma(q, w, (s * ancho) / 2), off = resta(k, q)
        pareja.push(this.vertice(k, off, unidad(suma(n, w, s * 0.35)), color, luz * [0.62, 0.92, 1.12][i],
          (x + (s * giro > 0 ? 246 : 0)) / LADO, 1 - (y + 246 - 123 * i) / LADO, prioridad))
      }
      filas.push(pareja)
      q = suma(q, e, largo / 2)
      e = unidad(suma(e, [0, 1, 0], sube))
    }
    const caras = []
    for (let i = 0; i < 2; i++) caras.push(filas[i][0], filas[i][1], filas[i + 1][0], filas[i + 1][0], filas[i][1], filas[i + 1][1])
    this.grupo(caras, prioridad)
  }
  // Atributos compactos (28 bytes por vértice) comunes a los cuatro niveles.
  terminar(nombre) {
    const total = this.v.length / 15
    const i16 = new Int16Array(total * 10), i8 = new Int8Array(total * 4), u8 = new Uint8Array(total * 4)
    const caja = new T.Box3(), aux = new T.Vector3(), v = this.v
    const corto = (x) => max(-32767, min(32767, round((x / ESCALA) * 32767)))
    for (let k = 0; k < total; k++) {
      const o = k * 15, h = k * 10, b = k * 4
      for (let j = 0; j < 3; j++) {
        i16[h + j] = corto(v[o + j])
        i16[h + 4 + j] = corto(v[o + 3 + j])
        i8[b + j] = round(v[o + 6 + j] * 127)
        u8[b + j] = max(0, min(255, round(v[o + 9 + j] * 255)))
      }
      i16[h + 7] = round(v[o + 14] * 32767)
      i16[h + 8] = round(v[o + 12] * PASO_UV)
      i16[h + 9] = round(v[o + 13] * PASO_UV)
      caja.expandByPoint(aux.set(v[o], v[o + 1], v[o + 2]))
    }
    const cortos = new T.InterleavedBuffer(i16, 10)
    const atributos = {
      position: new T.InterleavedBufferAttribute(cortos, 3, 0, true),
      aHoja: new T.InterleavedBufferAttribute(cortos, 4, 4, true),
      uv: new T.InterleavedBufferAttribute(cortos, 2, 8, false),
      normal: new T.InterleavedBufferAttribute(new T.InterleavedBuffer(i8, 4), 3, 0, true),
      color: new T.InterleavedBufferAttribute(new T.InterleavedBuffer(u8, 4), 3, 0, true),
    }
    const niveles = NIVELES.map((parte, n) => {
      const g = new T.BufferGeometry(), indice = []
      for (const { caras, prioridad, clase } of this.grupos) {
        if (prioridad > parte || clase === (n < 2 ? 'lejos' : 'cerca')) continue
        for (const c of caras) indice.push(c)
      }
      for (const [k, a] of Object.entries(atributos)) g.setAttribute(k, a)
      g.setIndex(new T.BufferAttribute(new (total > 65535 ? Uint32Array : Uint16Array)(indice), 1))
      g.boundingSphere = new T.Sphere(new T.Vector3(), 1)
      return g
    })
    this.v = this.grupos = null
    return { nombre, niveles, alto: caja.max.y, radio: max(-caja.min.x, caja.max.x, -caja.min.z, caja.max.z), vertices: total, triangulos: niveles.map((g) => g.index.count / 3) }
  }
}
