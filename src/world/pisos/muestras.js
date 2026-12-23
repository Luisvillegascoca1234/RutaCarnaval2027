import * as T from 'three'
import { isPhone } from '../gpuMemory'
import { random } from '../path'

// Cuatro materiales por muestra, uno en cada canal, en gris: el color lo pone el sombreador.
// Así el suelo lee una sola vez, sea cual sea su material. 0,5 es el tono medio.
//   calzada, 4 m: rojo asfalto · verde hormigón · azul empedrado · alfa piedra labrada
//   acera, celdas: rojo loseta · verde cemento · azul mosaico · alfa laja
let dados = null
class Capa {
  constructor(n) {
    this.n = n
    this.d = new Float32Array(n * n)
  }
  // Granos sueltos más un vecino a medias: árido que no se vuelve ruido de pantalla.
  // Los ocho materiales leen la misma tirada de dados desde sitios distintos.
  grano(r, fuerza, suave = 0.5) {
    const { d, n } = this, total = n * n
    if (dados?.length !== total) dados = Float32Array.from({ length: total }, () => r() - 0.5)
    let j = Math.floor(r() * total), antes = dados[j]
    const uno = fuerza * (1 - suave), otro = fuerza * suave
    for (let k = 0; k < total; k++) {
      if (++j === total) j = 0
      const v = dados[j]
      d[k] += uno * v + otro * antes
      antes = v
    }
    return this
  }
  // Nubes repetibles de n nudos por lado.
  nube(r, nudos, fuerza) {
    const { n, d } = this, g = Float32Array.from({ length: nudos * nudos }, () => (r() - 0.5) * fuerza)
    const fila = new Float32Array(nudos + 1), nudo = new Uint16Array(n), peso = new Float32Array(n)
    for (let x = 0; x < n; x++) {
      const u = (x * nudos) / n, e = u - (nudo[x] = u)
      peso[x] = e * e * (3 - 2 * e)
    }
    for (let y = 0, k = 0; y < n; y++) {
      const f = peso[y], a = nudo[y] * nudos, b = ((nudo[y] + 1) % nudos) * nudos
      for (let i = 0; i < nudos; i++) fila[i] = g[a + i] + (g[b + i] - g[a + i]) * f
      fila[nudos] = fila[0]
      for (let x = 0; x < n; x++, k++) {
        const i = nudo[x], p = fila[i]
        d[k] += p + (fila[i + 1] - p) * peso[x]
      }
    }
    return this
  }
  // hacer(dx, dy, k) sobre un recuadro que da la vuelta por los bordes.
  sello(cx, cy, rx, ry, hacer) {
    const { n } = this, m = n - 1 // n es potencia de dos
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) hacer(x - cx, y - cy, (y & m) * n + (x & m))
  }
  piedrita(cx, cy, radio, tono) {
    const { d } = this
    this.sello(cx, cy, radio + 1, radio + 1, (x, y, k) => {
      const v = radio + 0.5 - Math.sqrt(x * x + y * y)
      if (v > 0) d[k] += tono * Math.min(1, v)
    })
  }
  linea(x, y, giro, pasos, tono, r, grueso = 0.6) {
    for (let k = 0; k < pasos; k++) {
      giro += (r() - 0.5) * 0.9
      x += Math.cos(giro) * 1.5
      y += Math.sin(giro) * 1.5
      this.piedrita(x, y, grueso * (0.6 + 0.6 * r()), tono)
    }
  }
}

function juntar(capas) {
  const { n } = capas[0], bytes = new Uint8Array(n * n * 4)
  capas.forEach(({ d }, c) => {
    let suma = 0
    for (let k = 0; k < d.length; k++) suma += d[k]
    const medio = 0.5 - suma / d.length
    for (let k = 0; k < d.length; k++) bytes[k * 4 + c] = Math.max(0, Math.min(255, (d[k] + medio) * 255))
  })
  const t = new T.DataTexture(bytes, n, n)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.anisotropy = 4
  t.needsUpdate = true
  // La copia en memoria ya no hace falta cuando está en la gráfica.
  t.onUpdate = () => (t.source.data = { width: n, height: n, data: null })
  return t
}

export function muestraCalzada() {
  const n = isPhone() ? 512 : 1024, e = n / 1024, r = random(676)
  const asfalto = new Capa(n).grano(r, 0.3, 0.35).nube(r, 180, 0.11).nube(r, 71, 0.03)
  // Árido visto: piedra clara lavada por las ruedas y huecos donde ya saltó.
  for (let k = 0; k < 9000; k++) {
    const q = r()
    asfalto.piedrita(r() * n, r() * n, (0.7 + 1.5 * r() ** 3) * e, q < 0.62 ? 0.1 + 0.16 * r() : -0.12 - 0.14 * r())
  }
  const hormigon = new Capa(n).grano(r, 0.13, 0.5).nube(r, 210, 0.05).nube(r, 47, 0.06).nube(r, 13, 0.06)
  for (let k = 0; k < 1500; k++) hormigon.piedrita(r() * n, r() * n, (0.4 + 1.1 * r() ** 4) * e, r() < 0.7 ? -0.2 : 0.12)
  return juntar([asfalto, hormigon, cantos(n, r), adoquines(n, r)])
}

// Piedra de río de doce a veinte centímetros, asentada en tierra.
function cantos(n, r) {
  const c = new Capa(n), lado = 24, paso = n / lado
  c.grano(r, 0.12).nube(r, 90, 0.08)
  const base = c.d.slice()
  const alto = new Float32Array(n * n)
  for (let j = 0; j < lado; j++)
    for (let i = 0; i < lado; i++) {
      const cx = (i + 0.5 + (j % 2) * 0.5 + (r() - 0.5) * 0.3) * paso, cy = (j + 0.5 + (r() - 0.5) * 0.3) * paso
      const a = paso * (0.5 + 0.2 * r()), b = paso * (0.4 + 0.16 * r()), g = r() * Math.PI, u = Math.cos(g), v = Math.sin(g), tono = (r() - 0.5) * 0.34, cuadra = 0.7 * r()
      c.sello(cx, cy, a, a, (x, y, k) => {
        // Entre óvalo y losange: ningún canto rodado es una elipse.
        const p = ((x * u + y * v) / a) ** 2, s = ((y * u - x * v) / b) ** 2, q = p + s + cuadra * (p * p + s * s - p - s), h = 1 - q * Math.sqrt(q)
        if (h <= alto[k]) return
        alto[k] = h
        // La luz pega en la cabeza del canto y el borde se pierde en la junta.
        c.d[k] = base[k] + 0.1 + tono + 0.5 * (Math.min(1, h * 1.15) - 0.6) - 0.2 * ((x + y) / paso) * (1 - 0.6 * h)
      })
    }
  for (let k = 0; k < alto.length; k++) if (!alto[k]) c.d[k] = base[k] - 0.26
  return c
}

// Piedra labrada en hiladas trabadas de doce centímetros y medio.
function adoquines(n, r) {
  const c = new Capa(n), filas = 32, alto = n / filas
  c.grano(r, 0.16).nube(r, 128, 0.1)
  for (let j = 0; j < filas; j++) {
    const cortes = [r() * 0.03]
    while (cortes.at(-1) < 0.95) cortes.push(cortes.at(-1) + 0.042 + 0.026 * r())
    cortes.forEach((a, i) => {
      const b = i + 1 < cortes.length ? cortes[i + 1] : cortes[0] + 1, ancho = (b - a) * n, tono = (r() - 0.5) * 0.24, comba = (r() - 0.5) * 0.16
      c.sello(a * n + ancho / 2, (j + 0.5) * alto, ancho / 2, alto / 2, (x, y, k) => {
        // Cantos matados: la esquina se redondea y la junta queda honda.
        const dx = Math.max(0, Math.abs(x) - ancho / 2 + alto * 0.24), dy = Math.max(0, Math.abs(y) - alto * 0.26), q = Math.sqrt(dx * dx + dy * dy) / (alto * 0.24)
        c.d[k] += q < 1 ? tono + (comba * x) / ancho + 0.1 - 0.2 * q * q * q * q : -0.42 * Math.min(1, (q - 1) * 5) - 0.1
      })
    })
  }
  return c
}

// Dieciséis por dieciséis piezas de 64 puntos; el cemento, cuatro por cuatro paños de 256.
export function muestraAcera() {
  const n = isPhone() ? 512 : 1024, e = n / 1024, r = random(37)
  const loseta = new Capa(n).grano(r, 0.12).nube(r, 160, 0.06), mosaico = new Capa(n).grano(r, 0.13).nube(r, 160, 0.06)
  const laja = new Capa(n).grano(r, 0.18).nube(r, 110, 0.13), cemento = new Capa(n).grano(r, 0.1, 0.6).nube(r, 256, 0.05).nube(r, 60, 0.05).nube(r, 16, 0.05)
  const m = n / 16
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < 16; i++) {
      const x0 = (i + 0.5) * m, y0 = (j + 0.5) * m
      const pieza = (c, junta, hondo, relieve) => {
        const tono = (r() - 0.5) * 0.13, sesgo = (r() - 0.5) * 0.08
        c.sello(x0 - 0.5, y0 - 0.5, m / 2, m / 2, (x, y, k) => {
          const borde = (m / 2 - Math.max(Math.abs(x), Math.abs(y))) / e
          if (borde < junta) c.d[k] -= hondo
          else c.d[k] += tono + (sesgo * x) / m + (borde < junta + 1.3 ? (x + y < 0 ? 0.1 : -0.12) : 0) + relieve(x / m, y / m)
        })
      }
      pieza(loseta, 1.1, 0.3, () => 0)
      // Baldosa de nueve tacos con el canal gastado.
      pieza(mosaico, 1, 0.26, (x, y) => {
        const a = Math.abs((((x + 0.5) * 4) % 1) - 0.5), b = Math.abs((((y + 0.5) * 4) % 1) - 0.5), q = Math.max(a, b)
        return q > 0.4 ? -0.17 : q > 0.31 ? 0.07 : 0.03
      })
      pieza(laja, 1.8, 0.32, () => 0)
      if (r() < 0.05) loseta.linea(x0 - m / 2, y0 + (r() - 0.5) * m, (r() - 0.5) * 1.2, 50 * e, -0.24, r, 0.5)
    }
  const M = n / 4
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
      const tono = (r() - 0.5) * 0.09, x0 = i * M, y0 = j * M
      // Peinado de escoba, atravesado al paso, con el ancho de cada pasada.
      const peine = Float32Array.from({ length: M + 1 }, () => (r() - 0.5) * 0.1)
      const onda = r() * 9
      for (let y = 0; y < M; y++)
        for (let x = 0; x < M; x++) {
          const borde = Math.min(x, y, M - 1 - x, M - 1 - y) / e, k = (y0 + y) * n + x0 + x
          const lomo = peine[Math.floor(Math.abs(x + 2 * e * Math.sin(y * 0.021 / e + onda))) % M]
          // Junta hecha con la llana: ranura y un ribete liso a cada lado.
          cemento.d[k] += tono + (borde < 1.6 ? -0.3 : borde < 9 ? 0.05 : lomo)
        }
      for (let k = 0; k < 11; k++) cemento.piedrita(x0 + r() * M, y0 + r() * M, (1 + 3 * r() ** 2) * e, -0.05 - 0.09 * r())
      if (r() < 0.3) cemento.linea(x0 + (r() < 0.5 ? 0 : M), y0 + r() * M, r() * 6, 170 * e, -0.17, r, 0.5)
    }
  return juntar([loseta, cemento, mosaico, laja])
}
